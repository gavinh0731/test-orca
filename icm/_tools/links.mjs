#!/usr/bin/env node
// Check every local Markdown link and contract Inputs path from the icm workspace root.
// Node port of the icm-architect links.py check. Usage: node _tools/links.mjs [ROOT] [--skip FOLDER ...]
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib.mjs';

const args = process.argv.slice(2);
const skip = new Set(['node_modules', '_archive', '_templates', 'raw']);
let root = ROOT;
const positional = [];
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--skip') { i += 1; if (args[i]) skip.add(args[i]); }
  else positional.push(args[i]);
}
if (positional[0]) root = path.resolve(positional[0]);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') && dir !== root) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skip.has(entry.name)) continue;
      walk(full, out);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

function frontAndBody(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  if (lines[0] !== '---') return { front: '', body: lines.join('\n') };
  let end = -1;
  for (let i = 1; i < lines.length; i += 1) if (lines[i].trim() === '---') { end = i; break; }
  if (end === -1) return { front: '', body: lines.join('\n') };
  return { front: lines.slice(1, end).join('\n'), body: lines.slice(end + 1).join('\n') };
}

function outsideFences(body) {
  const out = [];
  let fence = null;
  for (const line of body.split('\n')) {
    const s = line.trimStart();
    if (s.startsWith('```') || s.startsWith('~~~')) {
      const mark = s.slice(0, 3);
      fence = fence === mark ? null : (fence || mark);
      continue;
    }
    if (fence === null) out.push(line);
  }
  return out;
}

function looksLikePath(s) {
  if (/[{}<>*?|]/.test(s) || /^[a-z]+:/.test(s)) return false;
  return s.includes('/') || /\.\w{1,5}$/.test(s);
}

const files = fs.readdirSync ? [] : [];
function collect() {
  // replicate os.walk but skip any path part in skip or starting with dot (except root itself)
  const out = [];
  const stack = [root];
  while (stack.length) {
    const dir = stack.pop();
    let entries = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name.startsWith('.') || skip.has(e.name)) continue;
        stack.push(full);
      } else if (e.isFile() && e.name.endsWith('.md')) {
        out.push(full);
      }
    }
  }
  return out.sort();
}

const broken = [];
let checked = 0;
const linkRe = /\[[^\]]*\]\((<[^>]+>|[^)\s]+)\)/g;
const tickRe = /`([^`\s]+)`/g;
const headingRe = /^(#{1,6})\s+(.*?)\s*#*\s*$/;

function checkLink(file, rel, target) {
  if (/^[a-z]+:/.test(target) || target.startsWith('#') || target.includes('{')) return;
  checked += 1;
  let targetNoHash = target.split('#')[0];
  try { targetNoHash = decodeURIComponent(targetNoHash); } catch { /* keep */ }
  const resolved = path.resolve(path.dirname(file), targetNoHash);
  if (!fs.existsSync(resolved)) broken.push(`${rel}: ${target}`);
}

for (const file of collect()) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');
  const { front, body } = frontAndBody(text);

  // frontmatter consumes/produces link fields
  for (const line of front.split(/\r?\n/)) {
    const m = line.match(/^(?:consumes|produces):\s*(.+)$/);
    if (!m) continue;
    for (const t of m[1].matchAll(/[^\s\[\],"']+\.md\b/g)) checkLink(file, rel, t[0]);
  }

  let inInputs = false;
  for (const line of outsideFences(body)) {
    const h = line.match(headingRe);
    if (h) {
      inInputs = h[2].trim().toLowerCase() === 'inputs';
      continue;
    }
    // @import pointer
    const imp = line.trim().match(/^@(\S+\.md)\s*$/);
    if (imp && !/^(~|\/|[A-Za-z]:)/.test(imp[1])) checkLink(file, rel, imp[1]);
    for (const m of line.matchAll(linkRe)) {
      let t = m[1];
      if (t.startsWith('<') && t.endsWith('>')) t = t.slice(1, -1);
      checkLink(file, rel, t);
    }
    if (inInputs && /^\s*[-*]\s/.test(line)) {
      const strict = line.toLowerCase().includes('reference');
      for (const m of line.matchAll(tickRe)) {
        const p = m[1];
        if (!looksLikePath(p)) continue;
        checked += 1;
        const hits = [path.resolve(path.dirname(file), p), path.resolve(root, p)];
        const ok = hits.some((h) => {
          if (fs.existsSync(h)) return true;
          if (!strict) {
            const parent = path.dirname(h);
            try { return fs.statSync(parent).isDirectory(); } catch { return false; }
          }
          return false;
        });
        if (!ok) broken.push(`${rel}: input \`${p}\``);
      }
    }
  }
}

for (const b of broken) console.log(b);
console.log(`${collect().length} files, ${checked} links and inputs checked, ${broken.length} broken`);
process.exit(broken.length ? 1 : 0);
