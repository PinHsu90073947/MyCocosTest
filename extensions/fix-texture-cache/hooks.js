'use strict';

const fs = require('fs');
const path = require('path');

// Project root: two levels up from this file (extensions/fix-texture-cache/hooks.js)
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');
const ASSETS_DIR = path.join(PROJECT_ROOT, 'assets');
const LIBRARY_DIR = path.join(PROJECT_ROOT, 'library');

function walk(dir, exts, out) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, exts, out);
    else if (exts.some(e => entry.name.endsWith(e))) out.push(full);
  }
  return out;
}

function ensureTextureCacheSymlinks() {
  if (!fs.existsSync(LIBRARY_DIR)) return { linked: 0, skipped: 0, reason: 'no library dir' };
  const metas = walk(ASSETS_DIR, ['.png.meta', '.jpg.meta'], []);
  let linked = 0;
  let skipped = 0;
  for (const metaPath of metas) {
    let meta;
    try {
      meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    } catch (_) { continue; }
    const tex = meta.subMetas && meta.subMetas['6c48a'];
    if (!tex) continue;
    const cs = tex.userData && tex.userData.compressSettings;
    if (!cs || !cs.useCompressTexture) continue;

    const inner = path.basename(metaPath, '.meta');
    const ext = path.extname(inner).toLowerCase();
    const uuid = meta.uuid;
    if (!uuid || !ext) continue;

    const prefix = uuid.slice(0, 2);
    const src = path.join(LIBRARY_DIR, prefix, `${uuid}${ext}`);
    const dst = path.join(LIBRARY_DIR, prefix, `${uuid}@6c48a${ext}`);

    if (!fs.existsSync(src)) { skipped++; continue; }

    try {
      if (fs.existsSync(dst) || fs.lstatSync(dst, { throwIfNoEntry: false })) {
        const st = fs.lstatSync(dst);
        if (st.isSymbolicLink() && fs.readlinkSync(dst) === path.basename(src)) continue;
        fs.unlinkSync(dst);
      }
    } catch (_) { /* dst doesn't exist; fine */ }

    try {
      fs.symlinkSync(path.basename(src), dst);
      linked++;
    } catch (e) {
      skipped++;
    }
  }
  return { linked, skipped };
}

exports.onBeforeBuild = async function (options) {
  const r = ensureTextureCacheSymlinks();
  console.log(`[fix-texture-cache] onBeforeBuild — linked=${r.linked}, skipped=${r.skipped}`);
};

// Some Cocos versions call this hook name too (defensive)
exports.onBeforeCompressSettings = async function (options) {
  const r = ensureTextureCacheSymlinks();
  console.log(`[fix-texture-cache] onBeforeCompressSettings — linked=${r.linked}, skipped=${r.skipped}`);
};

exports.load = function () {};
exports.unload = function () {};
