#!/usr/bin/env node
// ponytail — Antigravity lifecycle hook (SessionStart + PreInvocation).
//
// Reads Antigravity's camelCase JSON payload on stdin, tracks per-conversation
// state by conversationId so parallel chats, Plan mode, and Swarm workers never
// clobber each other, and injects Ponytail + Brain instructions via injectSteps.

const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');
const { fileURLToPath } = require('url');
const {
  getConfigDir,
  getDefaultMode,
  parsePonytailCommand,
  writeDefaultMode,
} = require('./ponytail-config');
const { getPonytailInstructions } = require('./ponytail-instructions');
const { handleBrainSubcommand } = require('./ponytail-brain');

function resolveWorkspaceCwd(data) {
  const candidates = [
    data && data.cwd,
    data && Array.isArray(data.workspacePaths) ? data.workspacePaths[0] : '',
  ];
  for (const raw of candidates) {
    const val = typeof raw === 'string' ? raw.trim() : '';
    if (!val) continue;
    if (val.startsWith('file://')) {
      try {
        return fileURLToPath(val);
      } catch (_) {
        continue;
      }
    }
    return val;
  }
  return process.cwd();
}

function getSessionPath(conversationId) {
  const stateDir = process.env.PLUGIN_DATA || path.join(getConfigDir(), 'antigravity');
  const key = createHash('sha256').update(String(conversationId || 'default')).digest('hex');
  return path.join(stateDir, 'sessions', `${key}.json`);
}

function readState(file) {
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return {
        mode: typeof parsed.mode === 'string' ? parsed.mode : null,
        initialized: Boolean(parsed.initialized),
        lastTurnKey: typeof parsed.lastTurnKey === 'string' ? parsed.lastTurnKey : null,
      };
    }
  } catch (_) {}
  return { mode: null, initialized: false, lastTurnKey: null };
}

function writeState(file, state) {
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(state));
  } catch (_) {
    // Best-effort state persistence; never block a turn on disk errors.
  }
}

function emit(eventName, message) {
  const payload = message
    ? {
        injectSteps: [{ systemMessage: { systemMessage: message } }],
        ...(eventName === 'PreInvocation' ? { terminationBehavior: '' } : {}),
      }
    : {};
  try {
    fs.writeSync(1, JSON.stringify(payload));
  } catch (_) {
    // Ignore closed stdout / EPIPE on exit.
  }
}

function handleHook(rawInputText) {
  let data = {};
  try {
    const clean = String(rawInputText || '').replace(/^\uFEFF/, '').trim();
    if (clean) data = JSON.parse(clean);
  } catch (_) {
    emit('SessionStart', '');
    return;
  }

  const eventName = data.hookEventName === 'PreInvocation' ? 'PreInvocation' : 'SessionStart';
  const workspaceCwd = resolveWorkspaceCwd(data);
  const sessionPath = getSessionPath(data.conversationId);

  if (eventName === 'SessionStart') {
    const mode = getDefaultMode();
    writeState(sessionPath, { mode, initialized: true, lastTurnKey: null });
    emit('SessionStart', mode === 'off' ? '' : getPonytailInstructions(mode, workspaceCwd));
    return;
  }

  const state = readState(sessionPath);
  const rawInput = String(data.lastUserInput || '').trim();
  const turnKey = `${data.initialNumSteps ?? ''}:${rawInput}`;

  // PreInvocation fires before every model call in a tool loop; only act once per turn.
  if (state.initialized && state.lastTurnKey === turnKey) {
    emit('PreInvocation', '');
    return;
  }

  const cmd = parsePonytailCommand(rawInput, { allowBrainAlias: true });
  let message = '';

  if (cmd) {
    if (cmd.type === 'default') {
      const saved = writeDefaultMode(cmd.mode);
      if (saved) message = `PONYTAIL DEFAULT SET — new sessions start in ${saved}.`;
    } else if (cmd.type === 'brain') {
      message = handleBrainSubcommand(cmd.args, workspaceCwd);
    } else if (cmd.type === 'mode') {
      state.mode = cmd.mode;
      state.initialized = true;
      message = `PONYTAIL MODE CHANGED — level: ${cmd.mode}\n\n${getPonytailInstructions(cmd.mode, workspaceCwd)}`;
    } else if (cmd.type === 'off') {
      state.mode = 'off';
      state.initialized = true;
      message = 'PONYTAIL MODE OFF';
    } else if (cmd.type === 'bare') {
      if (state.mode && state.mode !== 'off') {
        message = state.initialized
          ? `PONYTAIL MODE ACTIVE — level: ${state.mode}`
          : getPonytailInstructions(state.mode, workspaceCwd);
      } else {
        const defaultMode = getDefaultMode();
        const nextMode = defaultMode === 'off' ? 'full' : defaultMode;
        state.mode = nextMode;
        message = `PONYTAIL MODE CHANGED — level: ${nextMode}\n\n${getPonytailInstructions(nextMode, workspaceCwd)}`;
      }
      state.initialized = true;
    }
  } else if (!state.initialized) {
    // Fallback if a conversation resumed or bypassed SessionStart (e.g., Plan mode or pre-existing chat).
    const mode = state.mode || getDefaultMode();
    state.mode = mode;
    state.initialized = true;
    if (mode !== 'off') {
      message = getPonytailInstructions(mode, workspaceCwd);
    }
  }

  state.lastTurnKey = turnKey;
  writeState(sessionPath, state);
  emit('PreInvocation', message);
}

let input = '';
let done = false;

function finish() {
  if (done) return;
  done = true;
  try {
    handleHook(input);
  } catch (_) {
    emit('SessionStart', '');
  }
}

process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => { finish(); process.exit(0); });
process.stdin.on('error', () => { finish(); process.exit(0); });
setTimeout(() => { finish(); process.exit(0); }, 1000);
