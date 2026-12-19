#!/usr/bin/env node
// Atomic Task claim / lease heartbeat / release for the Orca ICM workspace.
// Usage (run from icm/):
//   node _tools/claim_task.mjs claim ORCA-001 TASK-001 --agent engineer-a [--ttl-minutes 30] [--reclaim-expired]
//   node _tools/claim_task.mjs heartbeat ORCA-001 TASK-001 --agent engineer-a --token <token> [--ttl-minutes 30]
//   node _tools/claim_task.mjs release ORCA-001 TASK-001 --agent engineer-a --token <token> --status READY|REVIEW|BLOCKED [--note "..."]
//   node _tools/claim_task.mjs status ORCA-001 TASK-001
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import {
  ROOT, readRecord, setFrontmatterFields, appendLine, todayLocal, nowIso,
} from './lib.mjs';

function usage() {
  console.log(`Claim Task tool (atomic lease on work-items/<ITEM>/tasks/.claims/<TASK>.lock)

  claim <ORCA-###> <TASK-###> --agent <id> [--ttl-minutes 30] [--reclaim-expired]
  heartbeat <ORCA-###> <TASK-###> --agent <id> --token <token> [--ttl-minutes 30]
  release <ORCA-###> <TASK-###> --agent <id> --token <token> --status READY|REVIEW|BLOCKED [--note "..."]
  status <ORCA-###> <TASK-###>

Lock is created with exclusive create (wx). If a claim fails, nothing is written.
Expired locks may be taken over only with --reclaim-expired; old tokens are fenced out.
Run from the icm/ workspace root.`);
}

function parseArgs(argv) {
  const flags = {};
  const pos = [];
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') { flags.help = true; continue; }
    if (a === '--reclaim-expired') { flags.reclaim = true; continue; }
    if (a.startsWith('--')) {
      const key = a.slice(2);
      if (!['agent', 'token', 'status', 'note', 'ttl-minutes'].includes(key)) fail(`unknown option ${a}`, 1);
      const val = argv[i + 1];
      if (val === undefined || (val.startsWith('--') && key !== 'note')) fail(`missing value for ${a}`, 1);
      flags[key] = val;
      i += 1;
      continue;
    }
    pos.push(a);
  }
  return { flags, pos };
}

function fail(msg, code = 2) {
  console.error(`ERROR: ${msg}`);
  process.exit(code);
}

const { flags, pos } = parseArgs(process.argv.slice(2));
if (flags.help || pos.length === 0) { usage(); process.exit(flags.help ? 0 : 1); }
const [command, itemId, taskId] = pos;
if (!command || !/^ORCA-\d{3}$/.test(itemId || '') || !/^TASK-\d{3}$/.test(taskId || '')) {
  fail('expected <command> ORCA-### TASK-###', 1);
}
const itemDir = path.join(ROOT, 'work-items', itemId);
const ctxPath = path.join(itemDir, 'CONTEXT.md');
const tasksDir = path.join(itemDir, 'tasks');
const taskPath = path.join(tasksDir, `${taskId}.md`);
const lockDir = path.join(tasksDir, '.claims');
const lockPath = path.join(lockDir, `${taskId}.lock`);
const stageLogPath = path.join(itemDir, 'stage-log.md');

function readTask() {
  if (!fs.existsSync(taskPath)) fail(`task file does not exist: ${taskId}`);
  const r = readRecord(taskPath);
  r.data = r.data || {};
  return r;
}

function readItem() {
  if (!fs.existsSync(ctxPath)) fail(`work item does not exist: ${itemId}`);
  const r = readRecord(ctxPath);
  r.data = r.data || {};
  return r;
}

function updateTask(updates) {
  const text = fs.readFileSync(taskPath, 'utf8');
  fs.writeFileSync(taskPath, setFrontmatterFields(text, updates), 'utf8');
}

function updateItem(updates) {
  const text = fs.readFileSync(ctxPath, 'utf8');
  fs.writeFileSync(ctxPath, setFrontmatterFields(text, updates), 'utf8');
}

function appendProgress(line) {
  const text = fs.readFileSync(taskPath, 'utf8');
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  const start = lines.findIndex((l) => /^##\s+Progress\s*$/.test(l.trim()));
  if (start === -1) fail(`task ${taskId} has no ## Progress section`);
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i].trim())) { end = i; break; }
  }
  let at = end;
  while (at > start + 1 && lines[at - 1].trim() === '') at -= 1;
  lines.splice(at, 0, line);
  fs.writeFileSync(taskPath, lines.join(eol), 'utf8');
}

function readLock() {
  if (!fs.existsSync(lockPath)) return null;
  try { return JSON.parse(fs.readFileSync(lockPath, 'utf8')); } catch (e) {
    fail(`claim lock unreadable (${lockPath}): ${e.message}; inspect manually`);
  }
}

function ttlMs() {
  const raw = flags['ttl-minutes'] ?? '30';
  if (!/^\d+$/.test(raw) || Number(raw) < 1) fail('--ttl-minutes must be a positive integer');
  return Number(raw) * 60 * 1000;
}

function requireAgent() {
  if (typeof flags.agent !== 'string' || !flags.agent.trim()) fail('--agent <id> is required', 1);
  return flags.agent.trim();
}

function requireToken() {
  if (typeof flags.token !== 'string' || !flags.token.trim()) fail('--token <token> is required', 1);
  return flags.token.trim();
}

function taskFiles() {
  try {
    return fs.readdirSync(tasksDir).filter((n) => /^TASK-\d{3}\.md$/.test(n)).sort();
  } catch { return []; }
}

function taskStatuses() {
  const out = [];
  for (const f of taskFiles()) {
    const r = readRecord(path.join(tasksDir, f));
    out.push({ taskId: f.slice(0, -3), status: r.data.status });
  }
  return out;
}

function checkDeps(task) {
  const deps = Array.isArray(task.data.depends_on) ? task.data.depends_on : [];
  for (const dep of deps) {
    const p = path.join(tasksDir, `${dep}.md`);
    if (!fs.existsSync(p)) fail(`dependency ${dep} does not exist`);
    const d = readRecord(p).data;
    if (d.status !== 'DONE') fail(`dependency ${dep} is not DONE (status ${d.status})`);
  }
}

function syncItemAfterRelease(agent) {
  const item = readItem();
  if (item.data.current_stage !== 'DEVELOPMENT') return;
  if (!['READY', 'IN_PROGRESS'].includes(item.data.status)) return;
  const statuses = taskStatuses().map((t) => t.status);
  let desired = null;
  if (statuses.some((s) => s === 'IN_PROGRESS' || s === 'REVIEW')) desired = 'IN_PROGRESS';
  else if (statuses.some((s) => s === 'READY')) desired = 'READY';
  else if (statuses.some((s) => s === 'BLOCKED')) desired = 'BLOCKED';
  if (desired && desired !== item.data.status) {
    updateItem({ status: desired, assignee: null, updated: todayLocal() });
    appendLine(stageLogPath, `- ${todayLocal()} | STATUS | work item ${item.data.status} -> ${desired} (task-driven) | actor=${agent}`);
  }
}

if (command === 'claim') {
  const agent = requireAgent();
  const ttl = ttlMs();
  const item = readItem();
  const task = readTask();
  if (item.data.current_stage !== 'DEVELOPMENT') {
    fail(`work item ${itemId} is not in DEVELOPMENT (stage ${item.data.current_stage})`);
  }
  if (!['READY', 'IN_PROGRESS'].includes(item.data.status)) {
    fail(`work item ${itemId} status ${item.data.status} is not claimable`);
  }
  const reclaimingTaskState = flags.reclaim && task.data.status === 'IN_PROGRESS';
  if (task.data.status !== 'READY' && !reclaimingTaskState) {
    fail(`task ${taskId} status is ${task.data.status}, not READY (use --reclaim-expired only for an expired IN_PROGRESS lease)`);
  }
  if (task.data.status === 'READY' && task.data.assignee !== null) {
    fail(`READY task ${taskId} has an assignee; state is inconsistent, fix records first`);
  }
  checkDeps(task);

  fs.mkdirSync(lockDir, { recursive: true });
  const existing = readLock();
  let previousAgent = null;
  if (existing) {
    const expiresMs = Date.parse(existing.expires_at || '');
    if (!flags.reclaim) fail(`task ${taskId} is already claimed by ${existing.agent} until ${existing.expires_at}`);
    if (Number.isNaN(expiresMs) || expiresMs > Date.now()) {
      fail(`task ${taskId} claim by ${existing.agent} is still active until ${existing.expires_at}`);
    }
    if (!reclaimingTaskState) fail(`task ${taskId} status ${task.data.status} cannot reclaim; expected IN_PROGRESS with expired lock`);
    previousAgent = existing.agent;
    const aside = `${lockPath}.reclaimed.${Date.now()}.${Math.random().toString(36).slice(2, 8)}`;
    try { fs.renameSync(lockPath, aside); } catch (e) {
      fail(`reclaim race lost for ${taskId}: ${e.code || e.message}`);
    }
    try { fs.unlinkSync(aside); } catch { /* stale file left, harmless */ }
  }

  const now = new Date();
  const token = randomUUID();
  const lock = {
    task: taskId,
    work_item: itemId,
    agent,
    token,
    claimed_at: now.toISOString(),
    heartbeat_at: now.toISOString(),
    expires_at: new Date(now.getTime() + ttl).toISOString(),
  };
  try {
    fs.writeFileSync(lockPath, `${JSON.stringify(lock, null, 2)}\n`, { encoding: 'utf8', flag: 'wx' });
  } catch (e) {
    if (e.code === 'EEXIST') fail(`claim race lost for ${itemId}/${taskId}: another agent holds the lock`);
    fail(`cannot create claim lock: ${e.message}`);
  }

  try {
    const attempts = (Number.isInteger(task.data.attempts) ? task.data.attempts : 0) + 1;
    updateTask({
      status: 'IN_PROGRESS',
      assignee: agent,
      claimed_by: agent,
      claimed_at: lock.claimed_at,
      last_heartbeat: lock.heartbeat_at,
      claim_token: token,
      attempts,
      blocker: null,
      reviewed_by: null,
      review_result: null,
      updated: todayLocal(),
    });
    appendProgress(`- ${lock.claimed_at} | CLAIM | agent=${agent} | attempts=${attempts}${previousAgent ? ` | reclaimed expired claim from ${previousAgent}` : ''}`);

    if (item.data.status === 'READY') {
      updateItem({ status: 'IN_PROGRESS', assignee: null, updated: todayLocal() });
      appendLine(stageLogPath, `- ${todayLocal()} | START | DEVELOPMENT task ${taskId} claimed | actor=${agent}`);
    } else {
      updateItem({ updated: todayLocal() });
    }
  } catch (e) {
    try { fs.unlinkSync(lockPath); } catch { /* ignore */ }
    fail(`claim recorded but task update failed: ${e.message}`);
  }
  console.log(`CLAIMED ${itemId}/${taskId} by ${agent}; attempts=${(Number(task.data.attempts) || 0) + 1}; token=${token}; expires=${lock.expires_at}`);
  process.exit(0);
}

if (command === 'heartbeat') {
  const agent = requireAgent();
  const token = requireToken();
  const ttl = ttlMs();
  const task = readTask();
  if (task.data.status !== 'IN_PROGRESS') fail(`task ${taskId} is not IN_PROGRESS (status ${task.data.status})`);
  const lock = readLock();
  if (!lock) fail(`no claim lock for ${itemId}/${taskId}; lease lost`);
  if (lock.agent !== agent || lock.token !== token || task.data.claimed_by !== agent || task.data.claim_token !== token) {
    fail(`lease lost for ${itemId}/${taskId}: token/agent mismatch (fenced); do not continue writing`);
  }
  const now = new Date();
  lock.heartbeat_at = now.toISOString();
  lock.expires_at = new Date(now.getTime() + ttl).toISOString();
  fs.writeFileSync(lockPath, `${JSON.stringify(lock, null, 2)}\n`, 'utf8');
  updateTask({ last_heartbeat: lock.heartbeat_at, updated: todayLocal() });
  console.log(`HEARTBEAT ${itemId}/${taskId} by ${agent}; expires=${lock.expires_at}`);
  process.exit(0);
}

if (command === 'release') {
  const agent = requireAgent();
  const token = requireToken();
  const target = String(flags.status || '').toUpperCase();
  if (!['READY', 'REVIEW', 'BLOCKED'].includes(target)) fail('--status must be READY, REVIEW or BLOCKED', 1);
  const note = typeof flags.note === 'string' ? flags.note.trim() : '';
  if (target === 'BLOCKED' && !note) fail('--note is required for BLOCKED (blocker; owner; next action)', 1);
  const task = readTask();
  if (task.data.status !== 'IN_PROGRESS') fail(`task ${taskId} is not IN_PROGRESS (status ${task.data.status})`);
  const lock = readLock();
  if (!lock) fail(`no claim lock for ${itemId}/${taskId}; cannot release`);
  if (lock.agent !== agent || lock.token !== token || task.data.claimed_by !== agent || task.data.claim_token !== token) {
    fail(`lease lost or token mismatch for ${itemId}/${taskId}; release rejected (fenced)`);
  }
  const stamp = nowIso();
  const updates = {
    claimed_by: null,
    claim_token: null,
    claimed_at: null,
    last_heartbeat: null,
    updated: todayLocal(),
  };
  if (target === 'READY') {
    updates.status = 'READY';
    updates.assignee = null;
    updates.blocker = null;
    updates.reviewed_by = null;
    updates.review_result = null;
  } else if (target === 'BLOCKED') {
    updates.status = 'BLOCKED';
    updates.assignee = null;
    updates.blocker = note;
    updates.reviewed_by = null;
    updates.review_result = null;
  } else {
    updates.status = 'REVIEW';
    updates.blocker = null;
    // assignee stays the implementer for review traceability
    updates.reviewed_by = null;
    updates.review_result = null;
  }
  try {
    updateTask(updates);
    fs.unlinkSync(lockPath);
  } catch (e) {
    fail(`release failed for ${itemId}/${taskId}: ${e.message}; inspect lock/task state`);
  }
  appendProgress(`- ${stamp} | RELEASE ${target} | agent=${agent}${note ? ` | note=${note}` : ''}`);
  syncItemAfterRelease(agent);
  console.log(`RELEASED ${itemId}/${taskId} by ${agent} -> ${target}${note ? ` (${note})` : ''}`);
  process.exit(0);
}

if (command === 'status') {
  const task = readTask();
  const lock = readLock();
  const t = task.data;
  console.log(`${itemId}/${taskId}: status=${t.status} assignee=${t.assignee ?? '-'} blocker=${t.blocker ?? '-'} attempts=${t.attempts}`);
  if (lock) {
    const expired = Date.parse(lock.expires_at) <= Date.now();
    console.log(`lock: agent=${lock.agent} expires_at=${lock.expires_at}${expired ? ' (EXPIRED - reclaimable with --reclaim-expired)' : ''}`);
  } else {
    console.log('lock: none');
  }
  process.exit(0);
}

fail(`unknown command ${command}`, 1);
