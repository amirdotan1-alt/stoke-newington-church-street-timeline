#!/usr/bin/env node

const fs = require("fs/promises");
const path = require("path");
const { execFile } = require("child_process");
const { promisify } = require("util");

const execFileAsync = promisify(execFile);

const ROOT = path.resolve(__dirname, "..");
const TARGETS = [
  {
    label: "thumbs",
    dir: path.join(ROOT, "visual-survey", "opaque-thumbs"),
    maxWidth: 240,
    quality: 55
  },
  {
    label: "full",
    dir: path.join(ROOT, "visual-survey", "opaque-full"),
    maxWidth: 1400,
    quality: 72
  }
];
const requestedLabels = new Set(process.argv.slice(2).map((value) => String(value || "").toLowerCase()).filter(Boolean));

async function getFiles(dir) {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && /\.(jpe?g)$/i.test(entry.name))
      .map((entry) => path.join(dir, entry.name))
      .sort();
  } catch (_) {
    return [];
  }
}

async function getImageWidth(filePath) {
  const { stdout } = await execFileAsync("sips", ["-g", "pixelWidth", filePath], { maxBuffer: 1024 * 1024 });
  const match = stdout.match(/pixelWidth:\s*(\d+)/);
  return match ? Number(match[1]) : 0;
}

async function optimizeFile(filePath, { maxWidth, quality }) {
  const originalSize = (await fs.stat(filePath)).size;
  const width = await getImageWidth(filePath);
  const tmpPath = `${filePath}.tmp.jpg`;
  const args = ["-s", "format", "jpeg", "-s", "formatOptions", String(quality)];
  if (width > maxWidth) {
    args.push("--resampleWidth", String(maxWidth));
  }
  args.push(filePath, "--out", tmpPath);
  await execFileAsync("sips", args, { maxBuffer: 1024 * 1024 * 4 });
  const optimizedSize = (await fs.stat(tmpPath)).size;
  if (optimizedSize < originalSize) {
    await fs.rename(tmpPath, filePath);
    return { originalSize, optimizedSize, changed: true };
  }
  await fs.rm(tmpPath, { force: true });
  return { originalSize, optimizedSize: originalSize, changed: false };
}

async function optimizeTarget(target) {
  const files = await getFiles(target.dir);
  let beforeBytes = 0;
  let afterBytes = 0;
  let changed = 0;

  for (const filePath of files) {
    const result = await optimizeFile(filePath, target);
    beforeBytes += result.originalSize;
    afterBytes += result.optimizedSize;
    if (result.changed) changed += 1;
  }

  return {
    label: target.label,
    files: files.length,
    changed,
    beforeBytes,
    afterBytes,
    savedBytes: beforeBytes - afterBytes
  };
}

async function main() {
  const results = [];
  for (const target of TARGETS.filter((item) => !requestedLabels.size || requestedLabels.has(item.label))) {
    results.push(await optimizeTarget(target));
  }
  console.log(JSON.stringify(results, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
