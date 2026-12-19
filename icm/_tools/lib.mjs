// Shared helpers for Orca ICM workspace tools. Node standard library only.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function splitFrontmatter(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const lines = clean.split(/\r?\n/);
  if (lines[0] !== '---') return { hasFront: false, front: '', body: clean, eol: clean.includes('\r\n') ? '\r\n' : '\n' };
  let end = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].trim() === '---') { end = i; break; }
  }
  if (end === -1) return { hasFront: false, front: '', body: clean, eol: '\n' };
  return {
    hasFront: true,
    front: lines.slice(1, end).join('\n'),
    body: lines.slice(end + 1).join('\n'),
    eol: clean.includes('\r\n') ? '\r\n' : '\n',
  };
}

function splitTopLevel(value) {
  const parts = [];
  let cur = '';
  let quote = null;
  let escaped = false;
  for (const ch of value) {
    if (escaped) { cur += ch; escaped = false; continue; }
    if (ch === '\\' && quote === '"') { cur += ch; escaped = true; continue; }
    if (quote) {
      cur += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === ',') { parts.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim() !== '' || parts.length > 0) parts.push(cur.trim());
  return parts.filter((p) => p !== '');
}

export function parseScalar(raw) {
  let v = String(raw ?? '').trim();
  if (v === '') return null;
  if (v.startsWith('"') && v.endsWith('"') && v.length >= 2) {
    try { return JSON.parse(v); } catch { return v.slice(1, -1); }
  }
  if (v.startsWith("'") && v.endsWith("'") && v.length >= 2) {
    return v.slice(1, -1).replace(/''/g, "'");
  }
  if (v.startsWith('[') && v.endsWith(']')) {
    const inner = v.slice(1, -1).trim();
    if (inner === '') return [];
    return splitTopLevel(inner).map(parseScalar);
  }
  if (v === 'null' || v === '~') return null;
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (/^-?\d+$/.test(v)) return Number(v);
  // drop YAML comment on unquoted scalar
  const c = v.search(/\s+#/);
  if (c !== -1) v = v.slice(0, c).trim();
  return v;
}

export function parseFrontmatter(front) {
  const out = {};
  for (const line of front.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const m = line.match(/^([A-Za-z_][\w-]*):(?:\s*(.*))?$/);
    if (!m) continue;
    out[m[1]] = parseScalar(m[2] ?? '');
  }
  return out;
}

export function hasField(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

export function formatScalar(value) {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) return `[${value.map(formatScalar).join(', ')}]`;
  const s = String(value);
  if (s === '') return '""';
  if (/^[A-Za-z0-9_./-]+$/.test(s)) return s;
  return JSON.stringify(s);
}

export function setFrontmatterFields(text, updates) {
  const clean = text.replace(/^\uFEFF/, '');
  const eol = clean.includes('\r\n') ? '\r\n' : '\n';
  const lines = clean.split(/\r?\n/);
  if (lines[0] !== '---') throw new Error('file has no frontmatter');
  let end = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].trim() === '---') { end = i; break; }
  }
  if (end === -1) throw new Error('unclosed frontmatter');
  for (const [key, value] of Object.entries(updates)) {
    const re = new RegExp(`^${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:`);
    let idx = -1;
    for (let i = 1; i < end; i += 1) {
      if (re.test(lines[i])) { idx = i; break; }
    }
    const line = `${key}: ${formatScalar(value)}`;
    if (idx !== -1) lines[idx] = line;
    else { lines.splice(end, 0, line); end += 1; }
  }
  return lines.join(eol);
}

export function readText(file) {
  return fs.readFileSync(file, 'utf8');
}

export function readTextIfExists(file) {
  try { return fs.readFileSync(file, 'utf8'); } catch { return null; }
}

export function readRecord(file) {
  const text = readText(file);
  const { front, body, eol } = splitFrontmatter(text);
  return { text, front, body, eol, data: parseFrontmatter(front) };
}

export function appendLine(file, line) {
  let text = '';
  try { text = fs.readFileSync(file, 'utf8'); } catch { /* new file */ }
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  if (text && !text.endsWith('\n')) text += eol;
  text += line + eol;
  fs.writeFileSync(file, text, 'utf8');
}

export function todayLocal() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function nowIso() {
  return new Date().toISOString();
}

export function pad3(n) {
  return String(n).padStart(3, '0');
}

export function listDirs(parent) {
  try {
    return fs.readdirSync(parent, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  } catch { return []; }
}

export function listFiles(parent, suffix) {
  try {
    return fs.readdirSync(parent, { withFileTypes: true })
      .filter((e) => e.isFile() && e.name.endsWith(suffix))
      .map((e) => e.name);
  } catch { return []; }
}

export function isDate(s) {
  return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));
}
