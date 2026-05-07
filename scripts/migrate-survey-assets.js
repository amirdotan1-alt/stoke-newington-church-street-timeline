#!/usr/bin/env node

const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const VISUAL_SURVEY_DIR = path.join(ROOT, "visual-survey");
const THUMBS_DIR = path.join(VISUAL_SURVEY_DIR, "thumbs");
const FULL_DIR = path.join(VISUAL_SURVEY_DIR, "full");
const OPAQUE_THUMBS_DIR = path.join(VISUAL_SURVEY_DIR, "opaque-thumbs");
const OPAQUE_FULL_DIR = path.join(VISUAL_SURVEY_DIR, "opaque-full");
const OUTPUT_MAP = path.join(VISUAL_SURVEY_DIR, "asset-map.json");

function normalizeAddress(value) {
  return String(value || "")
    .trim()
    .replace(/^(\d+)\s*([A-Za-z]+)$/, "$1$2")
    .replace(/^(\d+)([A-Za-z]+)$/, (_, num, suffix) => `${num}${String(suffix).toLowerCase()}`);
}

async function walkFiles(rootDir) {
  const output = [];
  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else {
        output.push(fullPath);
      }
    }
  }
  try {
    await walk(rootDir);
  } catch (_) {
    return [];
  }
  return output;
}

function opaqueName(kind, relativePath, ext) {
  const digest = crypto.createHash("sha1").update(`${kind}:${relativePath}`).digest("hex").slice(0, 20);
  return `${digest}${ext.toLowerCase()}`;
}

async function moveAsset(filePath, rootDir, targetRoot, kind, map) {
  const relative = path.relative(rootDir, filePath);
  const parts = relative.split(path.sep);
  const year = parts[0];
  const filename = parts[parts.length - 1];
  const ext = path.extname(filename) || ".jpg";
  const address = normalizeAddress(path.basename(filename, ext));
  if (!/^\d+[a-z]*$/i.test(address) || !/^\d{4}$/.test(year)) return;
  const tileKey = `${address}|${year}`.toLowerCase();
  const opaque = opaqueName(kind, relative, ext);
  const destination = path.join(targetRoot, opaque);
  await fs.mkdir(targetRoot, { recursive: true });
  try {
    await fs.access(destination);
    await fs.rm(filePath, { force: true });
  } catch (_) {
    await fs.rename(filePath, destination);
  }
  map[tileKey] = `./visual-survey/${path.basename(targetRoot)}/${opaque}`;
}

async function removeEmptyDirs(rootDir) {
  const entries = await fs.readdir(rootDir, { withFileTypes: true }).catch(() => []);
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(rootDir, entry.name);
    await removeEmptyDirs(dir);
  }
  const remaining = await fs.readdir(rootDir).catch(() => []);
  if (remaining.length === 0) {
    await fs.rmdir(rootDir).catch(() => {});
  }
}

async function main() {
  const thumbs = {};
  const full = {};
  const thumbFiles = await walkFiles(THUMBS_DIR);
  const fullFiles = await walkFiles(FULL_DIR);

  for (const filePath of thumbFiles) {
    await moveAsset(filePath, THUMBS_DIR, OPAQUE_THUMBS_DIR, "thumb", thumbs);
  }
  for (const filePath of fullFiles) {
    await moveAsset(filePath, FULL_DIR, OPAQUE_FULL_DIR, "full", full);
  }

  await removeEmptyDirs(THUMBS_DIR);
  await removeEmptyDirs(FULL_DIR);

  await fs.writeFile(
    OUTPUT_MAP,
    JSON.stringify(
      {
        thumbs,
        full
      },
      null,
      2
    )
  );

  console.log(
    JSON.stringify(
      {
        thumbs: Object.keys(thumbs).length,
        full: Object.keys(full).length,
        output: path.relative(ROOT, OUTPUT_MAP)
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
