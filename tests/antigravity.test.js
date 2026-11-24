#!/usr/bin/env node
// Tests for the Antigravity native plugin adapter: root hooks.json, rules/AGENTS.md,
// hooks/ponytail-antigravity.js (SessionStart + PreInvocation across Plan & Swarm
// sessions), and scripts/antigravity.js (configurable cross-machine installer).

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const root = path.join(__dirname, '..');
const hookScript = path.join(root, 'hooks', 'ponytail-antigravity.js');
const installerScript = path.join(root, 'scripts', 'antigravity.js');

function withTempEnv(fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ponytail-agy-'));
  const xdg = path.join(tmp, 'xdg');
  const pluginData = path.join(tmp, 'plugin-data');
  const agConfigDir = path.join(tmp, 'gemini-config');
  const workspace = path.join(tmp, 'workspace');
  const brainDir = path.join(tmp, 'brain-lib');
  fs.mkdirSync(workspace, { recursive: true });
  for (const folder of ['rules', 'patterns', 'architecture', 'snippets', 'configs']) {
    fs.mkdirSync(path.join(brainDir, folder), { recursive: true });
  }
  fs.writeFileSync(
    path.join(brainDir, 'rules', 'always-rule.md'),
    '---\ntitle: Always Rule\ntags: core\nwhen: always\n---\nEnforce global rule.',
  );
  fs.writeFileSync(
    path.join(brainDir, 'patterns', 'api.md'),
    '---\ntitle: API Pattern\ntags: api\nwhen: building endpoints\n---\nUse standard envelope.',
  );

  const env = {
    ...process.env,
    HOME: tmp,
    USERPROFILE: tmp,
    APPDATA: xdg,
    XDG_CONFIG_HOME: xdg,
    PLUGIN_DATA: pluginData,
    ANTIGRAVITY_CONFIG_DIR: agConfigDir,
    PONYTAIL_DEFAULT_MODE: '',
    PONYTAIL_BRAIN_DIR: '',
  };

  try {
    return fn({ tmp, xdg, pluginData, agConfigDir, workspace, brainDir, env });
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function runHook(env, payload) {
  return spawnSync(process.execPath, [hookScript], {
    env,
    input: JSON.stringify(payload),
    encoding: 'utf8',
    timeout: 5000,
  });
}

test('root Antigravity plugin files exist and satisfy plugin contract', () => {
  const plugin = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
  assert.equal(plugin.name, 'ponytail');

  const hooks = JSON.parse(fs.readFileSync(path.join(root, 'hooks.json'), 'utf8'));
  assert.ok(hooks['mullet-flow'], 'hooks.json must define mullet-flow hook');
  for (const event of ['SessionStart', 'PreInvocation']) {
    const handlers = hooks['mullet-flow'][event];
    assert.ok(Array.isArray(handlers) && handlers.length > 0, `missing ${event} handler`);
    assert.equal(handlers[0].command, 'node ./hooks/ponytail-antigravity.js');
  }

  const rules = fs.readFileSync(path.join(root, 'rules', 'AGENTS.md'), 'utf8');
  assert.doesNotMatch(rules, /^---/, 'plugin rules/AGENTS.md must not have frontmatter');
  assert.match(rules, /Plan mode/i);
  assert.match(rules, /Swarm mode/i);
});

test('SessionStart injects configured ultra-max + Brain rules per conversationId and workspace', () => withTempEnv(({ xdg, workspace, brainDir, env }) => {
  const cfgDir = path.join(xdg, 'ponytail');
  fs.mkdirSync(cfgDir, { recursive: true });
  fs.writeFileSync(
    path.join(cfgDir, 'config.json'),
    JSON.stringify({ defaultMode: 'ultra-max', brainDir }),
  );

  // Worker / Plan session passing file:// workspacePaths instead of cwd
  const res = runHook(env, {
    hookEventName: 'SessionStart',
    conversationId: 'swarm-worker-1',
    workspacePaths: [pathToFileURL(workspace).href],
  });
  assert.equal(res.status, 0, res.stderr);
  const out = JSON.parse(res.stdout);
  const msg = out.injectSteps[0].systemMessage.systemMessage;
  assert.match(msg, /^PONYTAIL MODE ACTIVE — level: ultra-max/);
  assert.match(msg, /Enforced Brain Rules \(Always Active\)/);
  assert.match(msg, /Enforce global rule\./);
  assert.match(msg, /patterns\/api\.md/);
  assert.match(msg, /Plan mode/i);
  assert.match(msg, /Swarm mode/i);
}));

test('PreInvocation deduplicates within a turn, handles /mullet-flow and /mullet-brain, and falls back when SessionStart was skipped', () => withTempEnv(({ xdg, workspace, brainDir, env }) => {
  const cfgDir = path.join(xdg, 'ponytail');
  fs.mkdirSync(cfgDir, { recursive: true });
  fs.writeFileSync(path.join(cfgDir, 'config.json'), JSON.stringify({ defaultMode: 'full', brainDir }));

  // First invocation without prior SessionStart initializes the session once
  let res = runHook(env, {
    hookEventName: 'PreInvocation',
    conversationId: 'plan-session-1',
    cwd: workspace,
    initialNumSteps: 0,
    invocationNum: 1,
    lastUserInput: 'Plan the feature',
  });
  assert.equal(res.status, 0, res.stderr);
  let out = JSON.parse(res.stdout);
  assert.match(out.injectSteps[0].systemMessage.systemMessage, /PONYTAIL MODE ACTIVE — level: full/);

  // Same turn (tool loop invocationNum=2) emits empty JSON
  res = runHook(env, {
    hookEventName: 'PreInvocation',
    conversationId: 'plan-session-1',
    cwd: workspace,
    initialNumSteps: 0,
    invocationNum: 2,
    lastUserInput: 'Plan the feature',
  });
  assert.deepEqual(JSON.parse(res.stdout), {});

  // Switch via /mullet-flow ultra-max
  res = runHook(env, {
    hookEventName: 'PreInvocation',
    conversationId: 'plan-session-1',
    cwd: workspace,
    initialNumSteps: 4,
    invocationNum: 1,
    lastUserInput: '/mullet-flow ultra-max',
  });
  out = JSON.parse(res.stdout);
  const switched = out.injectSteps[0].systemMessage.systemMessage;
  assert.match(switched, /PONYTAIL MODE CHANGED — level: ultra-max/);
  assert.match(switched, /Enforce global rule\./);

  // /mullet-brain search api
  res = runHook(env, {
    hookEventName: 'PreInvocation',
    conversationId: 'plan-session-1',
    cwd: workspace,
    initialNumSteps: 8,
    invocationNum: 1,
    lastUserInput: '/mullet-brain search api',
  });
  out = JSON.parse(res.stdout);
  assert.match(out.injectSteps[0].systemMessage.systemMessage, /PONYTAIL BRAIN SEARCH — query: "api" \(1 matches\)/);

  // /mullet-flow default ultra-max persists config without changing session
  res = runHook(env, {
    hookEventName: 'PreInvocation',
    conversationId: 'plan-session-1',
    cwd: workspace,
    initialNumSteps: 10,
    invocationNum: 1,
    lastUserInput: '/mullet-flow default ultra-max',
  });
  out = JSON.parse(res.stdout);
  assert.match(out.injectSteps[0].systemMessage.systemMessage, /PONYTAIL DEFAULT SET — new sessions start in ultra-max/);
  assert.equal(JSON.parse(fs.readFileSync(path.join(cfgDir, 'config.json'), 'utf8')).defaultMode, 'ultra-max');

  // Deactivate via stop mullet-flow
  res = runHook(env, {
    hookEventName: 'PreInvocation',
    conversationId: 'plan-session-1',
    cwd: workspace,
    initialNumSteps: 12,
    invocationNum: 1,
    lastUserInput: 'stop mullet-flow',
  });
  out = JSON.parse(res.stdout);
  assert.equal(out.injectSteps[0].systemMessage.systemMessage, 'PONYTAIL MODE OFF');
}));

test('ponytail-antigravity.js self-exits when stdin stays open', async () => {
  await withTempEnv(async ({ env }) => {
    const child = spawn(process.execPath, [hookScript], { env, stdio: ['pipe', 'ignore', 'ignore'] });
    const code = await new Promise((resolve, reject) => {
      const guard = setTimeout(() => {
        child.kill('SIGKILL');
        reject(new Error('ponytail-antigravity.js hung on open stdin'));
      }, 3000);
      child.on('exit', (c) => { clearTimeout(guard); resolve(c); });
      child.on('error', reject);
    });
    assert.equal(code, 0);
  });
});

test('antigravity installer configures mode/brainDir, installs plugin, cleans duplicate skills, and uninstalls cleanly', () => withTempEnv(({ xdg, agConfigDir, brainDir, env }) => {
  const skillsDir = path.join(agConfigDir, 'skills');
  fs.mkdirSync(path.join(skillsDir, 'ponytail'), { recursive: true });
  fs.writeFileSync(path.join(skillsDir, 'plugin.json'), JSON.stringify({ name: 'ponytail' }));
  fs.mkdirSync(path.join(skillsDir, 'custom-skill'), { recursive: true });

  const res = spawnSync(
    process.execPath,
    [installerScript, 'install', '--clean-skills', '--mode', 'ultra-max', '--brain-dir', brainDir],
    { env, encoding: 'utf8' },
  );
  assert.equal(res.status, 0, res.stderr);

  const pluginDir = path.join(agConfigDir, 'plugins', 'mullet-flow');
  assert.ok(fs.existsSync(path.join(pluginDir, 'plugin.json')));
  assert.ok(fs.existsSync(path.join(pluginDir, 'hooks.json')));
  assert.ok(fs.existsSync(path.join(pluginDir, 'rules', 'AGENTS.md')));
  assert.ok(fs.existsSync(path.join(pluginDir, 'hooks', 'ponytail-antigravity.js')));
  assert.equal(fs.existsSync(path.join(skillsDir, 'ponytail')), false);
  assert.equal(fs.existsSync(path.join(skillsDir, 'plugin.json')), false);
  assert.equal(fs.existsSync(path.join(skillsDir, 'custom-skill')), true, 'unrelated user skills must stay untouched');

  const cfg = JSON.parse(fs.readFileSync(path.join(xdg, 'ponytail', 'config.json'), 'utf8'));
  assert.equal(cfg.defaultMode, 'ultra-max');
  assert.equal(cfg.brainDir, brainDir);

  const un = spawnSync(process.execPath, [installerScript, 'uninstall'], { env, encoding: 'utf8' });
  assert.equal(un.status, 0, un.stderr);
  assert.equal(fs.existsSync(pluginDir), false);
}));
