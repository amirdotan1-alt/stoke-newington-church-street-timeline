#!/usr/bin/env node

const fs = require("fs/promises");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const targetArg = process.argv[2] || "dist";
const TARGET = path.resolve(ROOT, targetArg);

const SUSPICIOUS_PATHS = [
  "survey.csv",
  "data.js",
  "scripts",
  "tmp",
  "visual-survey/Originals",
  "visual-survey/asset-map.json",
  "visual-survey/asset-keys.json",
  "visual-survey/palettes.json",
  "README.md",
  "AGENTS.md"
];

async function walk(dir, base = dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(abs, base));
    } else if (entry.isFile()) {
      const stat = await fs.stat(abs);
      files.push({
        abs,
        rel: path.relative(base, abs),
        size: stat.size
      });
    }
  }
  return files;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function main() {
  const stat = await fs.stat(TARGET).catch(() => null);
  if (!stat || !stat.isDirectory()) {
    throw new Error(`Target directory not found: ${TARGET}`);
  }

  const files = await walk(TARGET);
  const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
  const topFiles = [...files].sort((a, b) => b.size - a.size).slice(0, 12);
  const suspicious = SUSPICIOUS_PATHS.filter(asyncPath => files.some((file) => file.rel === asyncPath || file.rel.startsWith(`${asyncPath}/`)));
  const jsonFiles = files.filter((file) => file.rel.endsWith(".json"));

  console.log(`Audit target: ${TARGET}`);
  console.log(`Files: ${files.length}`);
  console.log(`JSON files: ${jsonFiles.length}`);
  console.log(`Total size: ${formatBytes(totalBytes)}`);
  console.log("");
  console.log("Largest files:");
  topFiles.forEach((file) => {
    console.log(`- ${file.rel}: ${formatBytes(file.size)}`);
  });
  console.log("");
  if (suspicious.length) {
    console.log("Suspicious deploy paths found:");
    suspicious.forEach((relPath) => {
      console.log(`- ${relPath}`);
    });
    process.exitCode = 1;
    return;
  }
  console.log("No suspicious source files found in deploy target.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
