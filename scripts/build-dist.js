#!/usr/bin/env node

const fs = require("fs/promises");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const FILES_TO_COPY = [
  "index.html",
  "styles.css",
  "app.js",
  "dashboard-feature.js",
  "robots.txt",
  "book-strip.jpg",
  "data/survey-manifest.min.json",
  "data/timeline-refinements.json"
];

const DIRS_TO_COPY = [
  "Book",
  "visual-survey/opaque-thumbs",
  "visual-survey/opaque-full"
];

async function removeDir(dir) {
  await fs.rm(dir, { recursive: true, force: true });
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function copyFileRelative(relPath) {
  const src = path.join(ROOT, relPath);
  const dest = path.join(DIST, relPath);
  await ensureDir(path.dirname(dest));
  await fs.copyFile(src, dest);
}

async function copyDirRelative(relPath) {
  const src = path.join(ROOT, relPath);
  const dest = path.join(DIST, relPath);
  await ensureDir(path.dirname(dest));
  await fs.cp(src, dest, { recursive: true });
}

async function writeNoJekyll() {
  await fs.writeFile(path.join(DIST, ".nojekyll"), "", "utf8");
}

async function main() {
  await removeDir(DIST);
  await ensureDir(DIST);

  for (const file of FILES_TO_COPY) {
    await copyFileRelative(file);
  }

  for (const dir of DIRS_TO_COPY) {
    await copyDirRelative(dir);
  }

  await writeNoJekyll();

  console.log(`Built deployable site in ${DIST}`);
  console.log("Included runtime files only.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
