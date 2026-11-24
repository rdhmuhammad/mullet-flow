#!/usr/bin/env node
// Install, configure, or uninstall Mullet Flow (Ponytail + Brain) as a native
// Antigravity plugin (~/.gemini/config/plugins/mullet-flow) so rules, skills,
// and hooks load automatically across chats, Plan mode, and Swarm workers.

const fs = require('fs');
const os = require('os');
const path = require('path');
const {
  getBrainDir,
  getConfigPath,
  getDefaultMode,
  normalizeMode,
  writeBrainDir,
  writeDefaultMode,
} = require('../hooks/ponytail-config');
const { scanBrain } = require('../hooks/ponytail-brain');

const ROOT = path.join(__dirname, '..');
const PLUGIN_DIR_NAME = 'mullet-flow';
const MARKER_FILE = '.mullet-flow-managed';
const PLUGIN_ITEMS = ['plugin.json', 'hooks.json', 'rules', 'hooks', 'skills', 'package.json'];
const LOOSE_SKILL_NAMES = [
  'ponytail',
  'ponytail-audit',
  'ponytail-brain',
  'ponytail-debt',
  'ponytail-gain',
  'ponytail-help',
  'ponytail-review',
];

function getAntigravityConfigDir(override) {
  return path.resolve(
    override ||
      process.env.ANTIGRAVITY_CONFIG_DIR ||
      path.join(os.homedir(), '.gemini', 'config')
  );
}

function parseArgs(argv) {
  const opts = { action: argv[0] || 'status', link: false, cleanSkills: false };
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--link') opts.link = true;
    else if (a === '--clean-skills') opts.cleanSkills = true;
    else if (a === '--mode' && argv[i + 1]) opts.mode = argv[++i];
    else if (a === '--brain-dir' && argv[i + 1]) opts.brainDir = argv[++i];
    else if (a === '--brain-chars' && argv[i + 1]) opts.brainChars = Number(argv[++i]);
    else if (a === '--config-dir' && argv[i + 1]) opts.configDir = argv[++i];
  }
  return opts;
}

function isManagedTarget(targetDir) {
  try {
    const st = fs.lstatSync(targetDir);
    if (st.isSymbolicLink()) return true;
    if (st.isDirectory() && fs.existsSync(path.join(targetDir, MARKER_FILE))) return true;
  } catch (_) {}
  return false;
}

function removeManagedTarget(targetDir) {
  const st = fs.lstatSync(targetDir);
  if (st.isSymbolicLink()) {
    fs.unlinkSync(targetDir);
  } else {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }
}

function copyPluginFiles(targetDir) {
  fs.mkdirSync(targetDir, { recursive: true });
  for (const item of PLUGIN_ITEMS) {
    const src = path.join(ROOT, item);
    if (!fs.existsSync(src)) continue;
    fs.cpSync(src, path.join(targetDir, item), { recursive: true });
  }
  fs.writeFileSync(path.join(targetDir, MARKER_FILE), `installed from ${ROOT}\n`, 'utf8');
}

function writeBrainChars(chars) {
  if (!Number.isFinite(chars) || chars <= 0) return null;
  const configPath = getConfigPath();
  fs.mkdirSync(path.dirname(configPath), { recursive: true });
  let config = {};
  try {
    config = JSON.parse(fs.readFileSync(configPath, 'utf8').replace(/^\uFEFF/, ''));
    if (!config || typeof config !== 'object' || Array.isArray(config)) config = {};
  } catch (_) {}
  config.brainChars = Math.floor(chars);
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
  return config.brainChars;
}

function cleanLooseSkills(agConfigDir) {
  const skillsDir = path.join(agConfigDir, 'skills');
  const removed = [];
  if (!fs.existsSync(skillsDir)) return removed;

  for (const name of LOOSE_SKILL_NAMES) {
    const p = path.join(skillsDir, name);
    if (fs.existsSync(p)) {
      fs.rmSync(p, { recursive: true, force: true });
      removed.push(name);
    }
  }
  const strayManifest = path.join(skillsDir, 'plugin.json');
  if (fs.existsSync(strayManifest)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(strayManifest, 'utf8'));
      if (parsed && parsed.name === 'ponytail') {
        fs.unlinkSync(strayManifest);
        removed.push('plugin.json');
      }
    } catch (_) {}
  }
  return removed;
}

function install(opts) {
  if (opts.mode !== undefined) {
    const normalized = normalizeMode(opts.mode);
    if (!normalized) {
      throw new Error(`Invalid --mode "${opts.mode}". Expected one of: off, lite, full, ultra, max, ultra-max.`);
    }
    writeDefaultMode(normalized);
  }
  if (opts.brainDir !== undefined) {
    if (!writeBrainDir(opts.brainDir)) {
      throw new Error(`Invalid --brain-dir "${opts.brainDir}".`);
    }
  }
  if (opts.brainChars !== undefined) {
    if (!writeBrainChars(opts.brainChars)) {
      throw new Error(`Invalid --brain-chars "${opts.brainChars}".`);
    }
  }

  const agConfigDir = getAntigravityConfigDir(opts.configDir);
  const pluginsDir = path.join(agConfigDir, 'plugins');
  const targetDir = path.join(pluginsDir, PLUGIN_DIR_NAME);
  fs.mkdirSync(pluginsDir, { recursive: true });

  if (fs.existsSync(targetDir)) {
    if (!isManagedTarget(targetDir)) {
      throw new Error(`${targetDir} already exists and is not managed by Mullet Flow; move or remove it first.`);
    }
    removeManagedTarget(targetDir);
  }

  let method = 'copy';
  if (opts.link) {
    try {
      const linkType = process.platform === 'win32' ? 'junction' : 'dir';
      fs.symlinkSync(ROOT, targetDir, linkType);
      method = linkType;
    } catch (_) {
      copyPluginFiles(targetDir);
    }
  } else {
    copyPluginFiles(targetDir);
  }

  const removedSkills = opts.cleanSkills ? cleanLooseSkills(agConfigDir) : [];
  return {
    pluginDir: targetDir,
    method,
    configPath: getConfigPath(),
    defaultMode: getDefaultMode(),
    brainDir: getBrainDir(),
    removedSkills,
  };
}

function uninstall(opts) {
  const agConfigDir = getAntigravityConfigDir(opts.configDir);
  const targetDir = path.join(agConfigDir, 'plugins', PLUGIN_DIR_NAME);
  if (!fs.existsSync(targetDir)) return { removed: false, pluginDir: targetDir };
  if (!isManagedTarget(targetDir)) {
    throw new Error(`${targetDir} is not managed by Mullet Flow; refusing to remove it.`);
  }
  removeManagedTarget(targetDir);
  return { removed: true, pluginDir: targetDir };
}

function status(opts) {
  const agConfigDir = getAntigravityConfigDir(opts.configDir);
  const targetDir = path.join(agConfigDir, 'plugins', PLUGIN_DIR_NAME);
  const installed = fs.existsSync(targetDir);
  const { docs, invalid } = scanBrain(process.cwd());
  return {
    installed,
    pluginDir: targetDir,
    configPath: getConfigPath(),
    defaultMode: getDefaultMode(),
    brainDir: getBrainDir(),
    indexedDocs: docs.length,
    invalidDocs: invalid.length,
  };
}

if (require.main === module) {
  const opts = parseArgs(process.argv.slice(2));
  try {
    if (opts.action === 'install') {
      const res = install(opts);
      console.log(`Mullet Flow Antigravity plugin installed (${res.method}): ${res.pluginDir}`);
      console.log(`Config: ${res.configPath} (defaultMode=${res.defaultMode}, brainDir=${res.brainDir})`);
      if (res.removedSkills.length) {
        console.log(`Cleaned loose skills: ${res.removedSkills.join(', ')}`);
      }
    } else if (opts.action === 'uninstall') {
      const res = uninstall(opts);
      console.log(res.removed ? `Removed ${res.pluginDir}` : `Not installed at ${res.pluginDir}`);
    } else if (opts.action === 'status') {
      console.log(JSON.stringify(status(opts), null, 2));
    } else {
      console.error('Usage: node scripts/antigravity.js [install|uninstall|status] [--mode <level>] [--brain-dir <path>] [--brain-chars <n>] [--link] [--clean-skills]');
      process.exit(1);
    }
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

module.exports = { cleanLooseSkills, install, parseArgs, status, uninstall };
