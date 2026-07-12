#!/usr/bin/env node

const fs = require("fs/promises");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DETAIL_DIR = path.join(ROOT, "data", "shop-details");
const MANIFEST_PATH = path.join(ROOT, "data", "survey-manifest.min.json");

// Keep this aligned with the app's Photo Survey exclusion set.
const SURVEY_EXCLUDED_ADDRESSES = new Set([
  "8",
  "28",
  "34",
  "36",
  "38",
  "40",
  "60",
  "73",
  "109",
  "133",
  "137",
  "141",
  "143",
  "152",
  "184",
  "201"
]);

function compactSpace(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function normalizeSurveyAddressText(value) {
  return compactSpace(String(value || ""))
    .replace(/^(\d+)\s*([A-Za-z]+)$/, "$1$2")
    .replace(/^(\d+)([A-Za-z]+)$/, (_, num, suffix) => `${num}${String(suffix).toLowerCase()}`);
}

function parseSortKey(value) {
  const normalized = normalizeSurveyAddressText(value);
  const match = normalized.match(/^(\d+)([a-z]*)$/i);
  return {
    num: match ? Number(match[1]) : Number.MAX_SAFE_INTEGER,
    suffix: match ? match[2].toLowerCase() : normalized.toLowerCase()
  };
}

async function main() {
  const targetYear = Number(process.argv[2] || 2026);
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, "utf8"));
  const assetKeys = new Set(
    Array.isArray(manifest.assetKeys) ? manifest.assetKeys.map((entry) => String(entry || "").toLowerCase()) : []
  );
  const detailFiles = (await fs.readdir(DETAIL_DIR))
    .filter((name) => name.endsWith(".min.json"))
    .sort();

  const active = [];
  const missing = [];

  for (const fileName of detailFiles) {
    const detail = JSON.parse(await fs.readFile(path.join(DETAIL_DIR, fileName), "utf8"));
    const number = normalizeSurveyAddressText(detail.number || "");
    if (!number || SURVEY_EXCLUDED_ADDRESSES.has(number)) continue;
    const snapshot = Array.isArray(detail.snapshots)
      ? detail.snapshots.find((entry) => Number(entry && entry.year) === targetYear)
      : null;
    if (!snapshot || snapshot.kind !== "active") continue;
    active.push([number, snapshot.label || ""]);
    if (!assetKeys.has(`${number}|${targetYear}`.toLowerCase())) {
      missing.push([number, snapshot.label || ""]);
    }
  }

  const sorter = (left, right) => {
    const a = parseSortKey(left[0]);
    const b = parseSortKey(right[0]);
    if (a.num !== b.num) return a.num - b.num;
    return a.suffix.localeCompare(b.suffix);
  };

  active.sort(sorter);
  missing.sort(sorter);
  const excludedAddresses = [...SURVEY_EXCLUDED_ADDRESSES].sort((left, right) => {
    const a = parseSortKey(left);
    const b = parseSortKey(right);
    if (a.num !== b.num) return a.num - b.num;
    return a.suffix.localeCompare(b.suffix);
  });

  console.log(
    JSON.stringify(
      {
        targetYear,
        excludedAddresses,
        activePhotoSurveyAddresses: active.length,
        importedAssetsForYear: [...assetKeys].filter((entry) => entry.endsWith(`|${targetYear}`)).length,
        missingPhotoSurveyAssets: missing.length,
        missing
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
