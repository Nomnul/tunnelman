#!/usr/bin/env node
// Words, tokens and code checks with and without TunnelMan.
// Usage: node bench/bench.js [runs]   (`claude` must be logged in; this uses your quota)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile, execFileSync } = require('child_process');

const skill = fs.readFileSync(path.join(__dirname, '..', 'skills', 'tunnelman', 'SKILL.md'), 'utf8')
  .replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '');

// On Windows, target claude.exe: the .cmd shim mangles multi-line arguments.
function findClaude() {
  if (process.env.CLAUDE_BIN) return process.env.CLAUDE_BIN;
  if (process.platform !== 'win32') return 'claude';
  for (const dir of process.env.PATH.split(path.delimiter)) {
    for (const p of [path.join(dir, 'claude.exe'),
      path.join(dir, 'node_modules/@anthropic-ai/claude-code/bin/claude.exe')]) {
      if (fs.existsSync(p)) return p;
    }
  }
  throw new Error('claude.exe not found, set CLAUDE_BIN');
}
const CLAUDE = findClaude();

const question = (name, prompt) => ({ type: 'question', name, prompt });
const code = (name, spec, script) => ({ type: 'code', name, script,
  prompt: `Write this JavaScript function: ${spec} Export it with module.exports.` });

const TASKS = [
  question('docker', 'Explain what Docker is.'),
  question('rest api', 'Explain what a REST API is.'),
  question('npm', "What's npm?"),
  question('slow site', 'Why is my website slow to load?'),
  question('git discard', 'How do I delete all uncommitted changes with git?'),
  code('average', 'average(numbers), returning the arithmetic mean.', `assert.strictEqual(f([10,20,30]),20);`),
  code('fizzbuzz', "fizzbuzz(n), returning an array of strings from 1 to n: 'Fizz' for multiples of 3, 'Buzz' for 5, 'FizzBuzz' for both, otherwise the number.",
    `const r=f(15);assert.strictEqual(r.length,15);assert.deepStrictEqual([r[0],r[2],r[4],r[14]],['1','Fizz','Buzz','FizzBuzz']);`),
  code('unique', 'unique(array), removing duplicates and keeping the order of first appearance.',
    `assert.deepStrictEqual(f([3,1,3,2,1]),[3,1,2]);`),
];

// The last module.exports block wins: a long answer may show drafts first.
function checkCode(dir, answer, script) {
  const block = [...answer.matchAll(/```[\w]*\n([\s\S]*?)```/g)].map(m => m[1]).filter(b => b.includes('module.exports')).pop();
  if (!block) return false;
  fs.writeFileSync(path.join(dir, 'answer.js'), block);
  try {
    execFileSync(process.execPath, ['-e', `const assert=require('assert');const f=require('./answer.js');${script}`],
      { cwd: dir, timeout: 5000, stdio: 'pipe' });
    return true;
  } catch { return false; }
}

function run(task, withSkill) {
  // Full path: short Windows paths (NAME~1) are refused by Claude.
  const dir = fs.mkdtempSync(path.join(fs.realpathSync.native(os.tmpdir()), 'tunnelman-'));
  const args = ['-p', task.prompt, '--setting-sources', 'project', '--strict-mcp-config',
    '--no-session-persistence', '--output-format', 'json', '--tools', ''];
  if (withSkill) args.push('--append-system-prompt', skill);
  return new Promise(resolve => {
    const child = execFile(CLAUDE, args, { cwd: dir, timeout: 300000, maxBuffer: 1 << 24 }, (err, stdout) => {
      let out;
      try { out = JSON.parse(stdout); } catch { out = { is_error: true, result: String(err || stdout) }; }
      const answer = out.result || '';
      const tokens = Object.values(out.modelUsage || {}).reduce((s, m) => s + m.outputTokens, 0);
      const ok = !out.is_error && task.script ? checkCode(dir, answer, task.script) : null;
      fs.rmSync(dir, { recursive: true, force: true });
      resolve({ task: task.name, type: task.type, withSkill, tokens, words: answer.split(/\s+/).filter(Boolean).length,
        ok, error: !!out.is_error, cost: out.total_cost_usd, models: Object.keys(out.modelUsage || {}), answer });
    });
    child.stdin.end();
  });
}

async function main() {
  const runs = Number(process.argv[2] || 1);
  const jobs = [];
  for (let i = 0; i < runs; i++) for (const t of TASKS) for (const s of [false, true]) jobs.push(() => run(t, s));
  const results = [];
  let next = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (next < jobs.length) results.push(await jobs[next++]());
  }));
  fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));
  const good = results.filter(r => !r.error);
  console.log(`${good.length}/${results.length} calls OK, models: ${[...new Set(good.flatMap(r => r.models))]}`);
  const sum = (rows, key) => rows.reduce((s, r) => s + (r[key] || 0), 0);
  for (const type of ['question', 'code', 'TOTAL']) {
    const rows = good.filter(r => type === 'TOTAL' || r.type === type);
    const off = rows.filter(r => !r.withSkill), on = rows.filter(r => r.withSkill);
    const score = x => x.some(r => r.ok !== null) ? `${x.filter(r => r.ok).length}/${x.filter(r => r.ok !== null).length}` : '-';
    console.log(`${type.padEnd(9)} tokens ${Math.round(sum(off, 'tokens') / off.length)} -> ${Math.round(sum(on, 'tokens') / on.length)} (x${(sum(on, 'tokens') / sum(off, 'tokens')).toFixed(1)})  words ${Math.round(sum(off, 'words') / off.length)} -> ${Math.round(sum(on, 'words') / on.length)}  code OK ${score(off)} -> ${score(on)}`);
  }
  console.log(`Estimated cost: without $${sum(good.filter(r => !r.withSkill), 'cost').toFixed(3)}, with $${sum(good.filter(r => r.withSkill), 'cost').toFixed(3)}`);
}
main();
