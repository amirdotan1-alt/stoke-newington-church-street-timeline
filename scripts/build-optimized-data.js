#!/usr/bin/env node

const fs = require("fs/promises");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const INPUT_CSV = path.join(ROOT, "survey.csv");
const INPUT_PALETTES = path.join(ROOT, "visual-survey", "palettes.json");
const INPUT_ASSET_KEYS = path.join(ROOT, "visual-survey", "asset-keys.json");
const INPUT_ASSET_MAP = path.join(ROOT, "visual-survey", "asset-map.json");
const OUTPUT_DIR = path.join(ROOT, "data");
const OUTPUT_SUMMARY = path.join(OUTPUT_DIR, "app-summary.min.json");
const OUTPUT_SURVEY_MANIFEST = path.join(OUTPUT_DIR, "survey-manifest.min.json");
const OUTPUT_SHOP_DETAIL_DIR = path.join(OUTPUT_DIR, "shop-details");

const MERGED_COPY_RULES = [{ sources: ["139", "137"], target: "141" }];
const SURVEY_YEARS = Array.from({ length: 12 }, (_, index) => 2015 + index);
const AGE_BUCKETS = [
  { label: "0-5 years", min: 0, max: 5 },
  { label: "6-10 years", min: 6, max: 10 },
  { label: "11-20 years", min: 11, max: 20 },
  { label: "21-40 years", min: 21, max: 40 },
  { label: "41+ years", min: 41, max: Number.POSITIVE_INFINITY }
];

function compactSpace(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function normalizeSurveyAddressText(value) {
  return compactSpace(String(value || ""))
    .replace(/^(\d+)\s*([A-Za-z]+)$/, "$1$2")
    .replace(/^(\d+)([A-Za-z]+)$/, (_, num, suffix) => `${num}${String(suffix).toLowerCase()}`);
}

function normalizeForMatch(value) {
  return compactSpace(String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " "));
}

function normalizeSearchTerm(value) {
  return compactSpace(String(value || "").toLowerCase());
}

function extractSearchTokens(value) {
  const normalized = normalizeSearchTerm(value);
  if (!normalized) return [];
  return normalized.match(/[a-z0-9]+(?:'[a-z0-9]+)*/g) || [];
}

function isAddressLikeSearchTerm(term) {
  return /^\d+[a-z]?$/i.test(normalizeSearchTerm(term));
}

function stripTagAnnotations(value) {
  return String(value || "").replace(/\s*\[Tag:[^\]]*\]\s*/gi, " ");
}

function isVacant(value) {
  return /^-\s*-\s*-$/.test(value);
}

function normalizeEntry(value) {
  const text = compactSpace(stripTagAnnotations(value));
  if (!text) return { key: "", label: "", kind: "nodata" };
  if (isVacant(text)) return { key: "VACANT", label: "Vacant / not listed", kind: "vacant" };
  return { key: text, label: text, kind: "active" };
}

function parseCsvRows(csvText) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let index = 0; index < csvText.length; index += 1) {
    const char = csvText[index];
    const next = csvText[index + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
      continue;
    }
    if (char === ",") {
      row.push(cell);
      cell = "";
      continue;
    }
    if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }
    if (char !== "\r") {
      cell += char;
    }
  }

  row.push(cell);
  rows.push(row);
  return rows.filter((entry) => entry.length > 1 || compactSpace(String(entry[0] || "")));
}

function buildSimplifiedIndex() {
  return new Map();
}

function canAssignBySimplified(targetNumber, businessName, simplifiedIndex) {
  if (!simplifiedIndex || simplifiedIndex.size === 0) return false;
  const targetText = simplifiedIndex.get(targetNumber);
  if (!targetText) return false;

  const businessText = normalizeForMatch(businessName);
  if (!businessText || businessText.length < 3) return false;

  const aliases = new Set([businessText]);
  const raw = String(businessName || "");
  aliases.add(normalizeForMatch(raw.split(",")[0]));
  aliases.add(normalizeForMatch(raw.split("(")[0]));

  for (const alias of aliases) {
    if (!alias) continue;
    if (targetText.includes(alias)) return true;
  }

  const targetTokens = new Set(targetText.split(" ").filter((token) => token.length >= 4));
  for (const alias of aliases) {
    const tokens = alias.split(" ").filter((token) => token.length >= 4);
    if (tokens.length < 2) continue;
    let overlap = 0;
    tokens.forEach((token) => {
      if (targetTokens.has(token)) overlap += 1;
    });
    if (overlap >= 2) return true;
  }

  return false;
}

function rebuildShopSegmentsFromSnapshots(shop) {
  const segments = [];
  let open = null;

  shop.snapshots.forEach((snapshot) => {
    const entry = normalizeEntry(snapshot.raw);
    snapshot.kind = entry.kind;
    snapshot.label = entry.label;

    if (!open) {
      open = { ...entry, from: snapshot.year, to: snapshot.year };
      return;
    }

    if (entry.key === open.key && entry.kind === open.kind) {
      open.to = snapshot.year;
    } else {
      segments.push(open);
      open = { ...entry, from: snapshot.year, to: snapshot.year };
    }
  });

  if (open) segments.push(open);
  shop.segments = segments;
}

function applyMergedCopyRules(shops, simplifiedIndex) {
  const byNumber = new Map(shops.map((shop) => [shop.number, shop]));
  const fills = new Map();

  const markFill = (number) => {
    fills.set(number, (fills.get(number) || 0) + 1);
  };

  const copyFromSources = (targetShop, sourceShops, validateWithSimplified) => {
    const count = Math.min(targetShop.snapshots.length, ...sourceShops.map((shop) => shop.snapshots.length));
    for (let i = 0; i < count; i += 1) {
      const targetPoint = targetShop.snapshots[i];
      if (normalizeEntry(targetPoint.raw).kind !== "nodata") continue;

      for (const sourceShop of sourceShops) {
        const sourcePoint = sourceShop.snapshots[i];
        if (normalizeEntry(sourcePoint.raw).kind !== "active") continue;
        if (validateWithSimplified && !canAssignBySimplified(targetShop.number, sourcePoint.raw, simplifiedIndex)) {
          continue;
        }
        targetPoint.raw = sourcePoint.raw;
        markFill(targetShop.number);
        break;
      }
    }
  };

  MERGED_COPY_RULES.forEach(({ sources, target }) => {
    const sourceShops = (sources || []).map((number) => byNumber.get(number)).filter(Boolean);
    const targetShop = byNumber.get(target);
    if (!targetShop || !sourceShops.length) return;
    if (!sourceShops.every((shop) => shop.side === targetShop.side)) return;
    copyFromSources(targetShop, sourceShops, false);
    rebuildShopSegmentsFromSnapshots(targetShop);
  });

  return fills;
}

function parseDatasetFromRows(rows) {
  const header = (rows[0] || []).map((cell) => compactSpace(String(cell || "")));
  const years = [];
  header.forEach((cell, index) => {
    if (/^\d{4}$/.test(cell)) years.push({ year: Number(cell), idx: index });
  });

  let currentSide = "Unknown";
  const shops = [];

  rows.slice(1).forEach((row) => {
    const cells = Array.from({ length: header.length }, (_, index) => String((row && row[index]) || ""));
    const sideCell = compactSpace(cells[1] || "");
    if (/^(SOUTH SIDE|NORTH SIDE)$/i.test(sideCell)) {
      currentSide = sideCell.toUpperCase();
      return;
    }

    const presentNumber = normalizeSurveyAddressText(cells[0] || "");
    if (!presentNumber || !/^\d+[A-Za-z]*$/.test(presentNumber)) return;

    const snapshots = years.map(({ year, idx }) => {
      const raw = compactSpace(cells[idx] || "");
      const entry = normalizeEntry(raw);
      return { year, raw, label: entry.label, key: entry.key, kind: entry.kind };
    });

    const shop = {
      number: presentNumber,
      side: currentSide,
      snapshots,
      segments: [],
      isCurrentShop: false,
      currentBusiness: "Vacant",
      currentVacancyYears: 0,
      currentVacancySinceYear: null,
      hasSurveyCoverage: false,
      surveyPhotoCount: 0
    };
    rebuildShopSegmentsFromSnapshots(shop);
    shops.push(shop);
  });

  applyMergedCopyRules(shops, buildSimplifiedIndex());
  return { shops, years: years.map((entry) => entry.year) };
}

function getSnapshotForYear(shop, year) {
  return (shop.snapshots || []).find((snapshot) => Number(snapshot.year) === Number(year)) || null;
}

function getCurrentBusiness(shop, maxYear) {
  const point = getSnapshotForYear(shop, maxYear);
  if (!point || point.kind !== "active") return "Vacant";
  return point.label;
}

function getCurrentVacancyYears(shop, maxYear) {
  const tailSegment = shop.segments[shop.segments.length - 1];
  if (!tailSegment || tailSegment.kind !== "vacant" || Number(tailSegment.to) !== Number(maxYear)) return 0;
  return Math.max(1, Number(maxYear) - Number(tailSegment.from) + 1);
}

function getCurrentVacancySinceYear(shop, maxYear) {
  const tailSegment = shop.segments[shop.segments.length - 1];
  if (!tailSegment || tailSegment.kind !== "vacant" || Number(tailSegment.to) !== Number(maxYear)) return null;
  return Number.isFinite(Number(tailSegment.from)) ? Number(tailSegment.from) : null;
}

function getShopChangeCount(shop) {
  const meaningful = shop.segments.filter((segment) => segment.kind !== "nodata");
  return Math.max(0, meaningful.length - 1);
}

function getCurrentBusinessAgeYears(shop, maxYear) {
  const tail = shop.segments[shop.segments.length - 1];
  if (!tail || tail.kind !== "active" || Number(tail.to) !== Number(maxYear)) return 0;
  return Math.max(0, Number(tail.to) - Number(tail.from) + 1);
}

function buildSearchSuggestionIndex(shops) {
  const terms = new Set();
  const addToken = (token) => {
    const normalized = normalizeSearchTerm(token);
    if (!normalized) return;
    if (normalized.length < 2 && !isAddressLikeSearchTerm(normalized)) return;
    terms.add(normalized);
  };

  shops.forEach((shop) => {
    addToken(shop.currentBusiness);
    shop.segments.forEach((segment) => {
      if (segment.kind !== "active") return;
      addToken(segment.label);
      segment.label.split(/[^A-Za-z0-9]+/).forEach(addToken);
    });
  });

  return [...terms].sort((a, b) => a.localeCompare(b));
}

function getAddressSortParts(value) {
  const text = normalizeSurveyAddressText(value);
  const match = text.match(/^(\d+)([A-Za-z]*)$/);
  if (!match) return { num: Number.POSITIVE_INFINITY, suffix: text };
  return { num: Number(match[1]), suffix: match[2] || "" };
}

function buildAddressSuggestionIndex(shops) {
  const seen = new Set();
  const entries = [];
  shops.forEach((shop) => {
    const term = normalizeSearchTerm(shop.number);
    if (!term || !isAddressLikeSearchTerm(term) || seen.has(term)) return;
    seen.add(term);
    entries.push(term);
  });
  return entries.sort((a, b) => {
    const pa = getAddressSortParts(a);
    const pb = getAddressSortParts(b);
    if (pa.num !== pb.num) return pa.num - pb.num;
    return pa.suffix.localeCompare(pb.suffix);
  });
}

function getActiveSnapshotMap(shop) {
  const map = new Map();
  (shop.snapshots || []).forEach((snapshot) => {
    map.set(Number(snapshot.year), snapshot);
  });
  return map;
}

function getCurrentShopNumbers(shops, years) {
  const surveyYears = SURVEY_YEARS.filter((year) => years.includes(year));
  return new Set(
    shops
      .filter((shop) => {
        const snapshots = getActiveSnapshotMap(shop);
        return surveyYears.some((year) => {
          const snapshot = snapshots.get(year);
          return snapshot && snapshot.kind !== "nodata";
        });
      })
      .map((shop) => normalizeSurveyAddressText(shop.number))
  );
}

function computeAgeBreakdown(shops, maxYear) {
  const ages = shops
    .filter((shop) => shop.isCurrentShop && shop.currentBusiness !== "Vacant")
    .map((shop) => getCurrentBusinessAgeYears(shop, maxYear))
    .filter((value) => Number.isFinite(value) && value > 0);

  const total = ages.length || 1;
  return AGE_BUCKETS.map((bucket) => {
    const count = ages.filter((age) => age >= bucket.min && age <= bucket.max).length;
    const percent = ages.length ? Math.round((count / total) * 100) : 0;
    return { label: bucket.label, value: count, count, percent };
  }).filter((entry) => entry.count > 0);
}

function computeOccupancyRateSeries(shops, years) {
  return years.map((year) => {
    let active = 0;
    let vacant = 0;
    shops.forEach((shop) => {
      if (!shop.isCurrentShop) return;
      const snapshot = getSnapshotForYear(shop, year);
      if (!snapshot || snapshot.kind === "nodata") return;
      if (snapshot.kind === "active") active += 1;
      if (snapshot.kind === "vacant") vacant += 1;
    });
    const total = active + vacant;
    return total
      ? { year, value: Number(((active / total) * 100).toFixed(1)) }
      : null;
  }).filter(Boolean);
}

function computeObservedChurnRanges(shops, years) {
  const ranges = [];
  for (let index = 0; index < years.length - 1; index += 1) {
    const fromYear = years[index];
    const toYear = years[index + 1];
    const gap = toYear - fromYear;
    if (gap < 8 || gap > 11) continue;

    let comparable = 0;
    let changed = 0;
    shops.forEach((shop) => {
      if (!shop.isCurrentShop) return;
      const fromSnapshot = getSnapshotForYear(shop, fromYear);
      const toSnapshot = getSnapshotForYear(shop, toYear);
      if (!fromSnapshot || !toSnapshot) return;
      if (fromSnapshot.kind === "nodata" || toSnapshot.kind === "nodata") return;
      comparable += 1;
      const fromKey = `${fromSnapshot.kind}:${fromSnapshot.label}`;
      const toKey = `${toSnapshot.kind}:${toSnapshot.label}`;
      if (fromKey !== toKey) changed += 1;
    });
    if (!comparable) continue;
    ranges.push({
      fromYear,
      toYear,
      value: Number(((changed / comparable) * 100).toFixed(1))
    });
  }
  return ranges;
}

function computeDashboardKpis(shops, years) {
  const maxYear = Math.max(...years);
  const currentShops = shops.filter((shop) => shop.isCurrentShop);
  const occupiedUnits = currentShops.filter((shop) => shop.currentBusiness !== "Vacant").length;
  const vacantUnits = currentShops.filter((shop) => shop.currentBusiness === "Vacant").length;
  const totalCommercialUnits = currentShops.length;
  const occupancyRate = totalCommercialUnits ? (occupiedUnits / totalCommercialUnits) * 100 : 0;
  const ages = currentShops
    .filter((shop) => shop.currentBusiness !== "Vacant")
    .map((shop) => getCurrentBusinessAgeYears(shop, maxYear))
    .filter((value) => Number.isFinite(value) && value > 0);
  const avgAgeYears = ages.length ? ages.reduce((sum, value) => sum + value, 0) / ages.length : 0;
  const changes = currentShops.map((shop) => getShopChangeCount(shop));
  const avgChangePerUnit = changes.length ? changes.reduce((sum, value) => sum + value, 0) / changes.length : 0;
  const occupancyRateSeries = computeOccupancyRateSeries(shops, years);
  const observedChurnRanges = computeObservedChurnRanges(shops, years);
  const avgOccupancyRate = occupancyRateSeries.length
    ? occupancyRateSeries.reduce((sum, point) => sum + point.value, 0) / occupancyRateSeries.length
    : occupancyRate;
  const historicalRateBusinessChange = observedChurnRanges.length
    ? observedChurnRanges.reduce((sum, point) => sum + point.value, 0) / observedChurnRanges.length
    : 0;

  let since2018Comparable = 0;
  let since2018Changed = 0;
  currentShops.forEach((shop) => {
    const fromSnapshot = getSnapshotForYear(shop, 2018);
    const toSnapshot = getSnapshotForYear(shop, maxYear);
    if (!fromSnapshot || !toSnapshot) return;
    if (fromSnapshot.kind === "nodata" || toSnapshot.kind === "nodata") return;
    since2018Comparable += 1;
    const fromKey = `${fromSnapshot.kind}:${fromSnapshot.label}`;
    const toKey = `${toSnapshot.kind}:${toSnapshot.label}`;
    if (fromKey !== toKey) since2018Changed += 1;
  });

  let chains = 0;
  let independentBusinesses = 0;
  currentShops.forEach((shop) => {
    const snapshot = getSnapshotForYear(shop, maxYear);
    if (!snapshot || snapshot.kind !== "active") return;
    if (/\[Tag:chain\]/i.test(snapshot.raw || "")) {
      chains += 1;
    } else {
      independentBusinesses += 1;
    }
  });
  const totalCurrentActive = independentBusinesses + chains;
  const avgChains = totalCurrentActive ? (chains / totalCurrentActive) * 100 : 0;

  return {
    kpis: {
      businessesCurrentlyTrading: String(occupiedUnits),
      rateChangeSince2018: `${Math.round(since2018Comparable ? (since2018Changed / since2018Comparable) * 100 : 0)}%`,
      independentBusinesses: totalCurrentActive
        ? `${Math.round((independentBusinesses / totalCurrentActive) * 100)}%`
        : "0%",
      chains: totalCurrentActive ? `${Math.round((chains / totalCurrentActive) * 100)}%` : "0%",
      avgAgeYears: String(Math.round(avgAgeYears)),
      totalCommercialUnits: String(totalCommercialUnits),
      occupiedUnits: String(occupiedUnits),
      vacantUnits: String(vacantUnits),
      occupancyRate: `${Math.round(occupancyRate)}%`,
      twoUnitMergers: "—",
      largePurposeBuiltUnits: "—",
      totalBusinessesOperated: String(shops.reduce((sum, shop) => sum + shop.segments.filter((segment) => segment.kind === "active").length, 0)),
      avgOccupancyRate: `${Math.round(avgOccupancyRate)}%`,
      avgChains: `${Math.round(avgChains)}%`,
      avgChangePerUnit: avgChangePerUnit.toFixed(1),
      historicalRateBusinessChange: `${Math.round(historicalRateBusinessChange)}%`
    },
    ageBreakdown: computeAgeBreakdown(shops, maxYear),
    occupancyRateSeries,
    observedChurnRanges
  };
}

function createLabelTable() {
  const labels = [];
  const byLabel = new Map();
  return {
    labels,
    idFor(value) {
      const label = String(value || "");
      if (byLabel.has(label)) return byLabel.get(label);
      const nextId = labels.length;
      labels.push(label);
      byLabel.set(label, nextId);
      return nextId;
    }
  };
}

function compactShopSummary(shop, labelTable) {
  return {
    n: shop.number,
    d: shop.side === "NORTH SIDE" ? 1 : 0,
    c: shop.isCurrentShop ? 1 : 0,
    b: labelTable.idFor(shop.currentBusiness),
    v: shop.currentVacancyYears || 0,
    w: shop.currentVacancySinceYear || 0,
    h: shop.hasSurveyCoverage ? 1 : 0,
    p: shop.surveyPhotoCount || 0,
    g: getShopChangeCount(shop),
    t: shop.segments.map((segment) => [
      Number(segment.from),
      Number(segment.to),
      segment.kind === "active" ? 1 : segment.kind === "vacant" ? 2 : 0,
      labelTable.idFor(segment.label)
    ])
  };
}

function compactShopDetail(shop) {
  return {
    number: shop.number,
    snapshots: shop.snapshots
      .filter((snapshot) => snapshot.kind !== "nodata")
      .map((snapshot) => ({
        year: Number(snapshot.year),
        raw: snapshot.raw,
        label: snapshot.label,
        kind: snapshot.kind
      }))
  };
}

async function writeJson(filePath, value) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(value));
}

async function build() {
  const [csvText, palettesText, assetKeysText, assetMapText] = await Promise.all([
    fs.readFile(INPUT_CSV, "utf8"),
    fs.readFile(INPUT_PALETTES, "utf8"),
    fs.readFile(INPUT_ASSET_KEYS, "utf8"),
    fs.readFile(INPUT_ASSET_MAP, "utf8").catch(() => "")
  ]);

  const rows = parseCsvRows(csvText);
  const parsed = parseDatasetFromRows(rows);
  const years = parsed.years;
  const maxYear = Math.max(...years);
  const currentShopNumbers = getCurrentShopNumbers(parsed.shops, years);

  parsed.shops.forEach((shop) => {
    shop.isCurrentShop = currentShopNumbers.has(normalizeSurveyAddressText(shop.number));
    shop.currentBusiness = getCurrentBusiness(shop, maxYear);
    shop.currentVacancyYears = getCurrentVacancyYears(shop, maxYear);
    shop.currentVacancySinceYear = getCurrentVacancySinceYear(shop, maxYear);
    shop.hasSurveyCoverage = SURVEY_YEARS.some((year) => {
      const snapshot = getSnapshotForYear(shop, year);
      return snapshot && snapshot.kind !== "nodata";
    });
    shop.surveyPhotoCount = SURVEY_YEARS.reduce((count, year) => {
      const snapshot = getSnapshotForYear(shop, year);
      return count + (snapshot && snapshot.kind === "active" ? 1 : 0);
    }, 0);
  });

  const dashboard = computeDashboardKpis(parsed.shops, years);
  const palettes = JSON.parse(palettesText);
  const assetKeys = JSON.parse(assetKeysText);
  const assetMap = assetMapText ? JSON.parse(assetMapText) : {};
  const flattenedPalettes = {};
  Object.entries(palettes || {}).forEach(([year, addresses]) => {
    Object.entries(addresses || {}).forEach(([address, palette]) => {
      if (!Array.isArray(palette) || !palette.length) return;
      flattenedPalettes[`${normalizeSurveyAddressText(address)}|${year}`] = palette.slice(0, 3);
    });
  });

  const summary = {
    generatedAt: new Date().toISOString(),
    years,
    minYear: Math.min(...years),
    maxYear,
    currentShopNumbers: [...currentShopNumbers].sort((a, b) => {
      const pa = getAddressSortParts(a);
      const pb = getAddressSortParts(b);
      if (pa.num !== pb.num) return pa.num - pb.num;
      return pa.suffix.localeCompare(pb.suffix);
    }),
    searchIndexTerms: buildSearchSuggestionIndex(parsed.shops),
    addressIndexTerms: buildAddressSuggestionIndex(parsed.shops),
    labels: [],
    shops: [],
    dashboard
  };

  const labelTable = createLabelTable();
  summary.shops = parsed.shops.map((shop) => compactShopSummary(shop, labelTable));
  summary.labels = labelTable.labels;

  await fs.rm(OUTPUT_SHOP_DETAIL_DIR, { recursive: true, force: true });
  await Promise.all([
    writeJson(OUTPUT_SUMMARY, summary),
    writeJson(OUTPUT_SURVEY_MANIFEST, {
      assetKeys: Array.isArray(assetKeys) ? assetKeys.map((entry) => String(entry || "").toLowerCase()).sort() : [],
      palettes: flattenedPalettes,
      thumbs: assetMap && assetMap.thumbs ? assetMap.thumbs : {},
      full: assetMap && assetMap.full ? assetMap.full : {}
    }),
    ...parsed.shops.map((shop) =>
      writeJson(path.join(OUTPUT_SHOP_DETAIL_DIR, `${shop.number}.min.json`), compactShopDetail(shop))
    )
  ]);

  const summaryStat = await fs.stat(OUTPUT_SUMMARY);
  const manifestStat = await fs.stat(OUTPUT_SURVEY_MANIFEST);
  console.log(
    JSON.stringify(
      {
        shops: parsed.shops.length,
        years: years.length,
        summaryBytes: summaryStat.size,
        surveyManifestBytes: manifestStat.size
      },
      null,
      2
    )
  );
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
