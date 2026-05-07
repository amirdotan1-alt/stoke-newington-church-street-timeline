# Stoke Newington Church Street Timeline

Static web app that visualizes business occupancy per shop over time from the live Google Sheet, with optional local refinement patches for cases where later research or the book adds finer-grained detail.

## Run

Serve the project over HTTP so the live sheet data and local runtime assets can be fetched by the browser:

```bash
cd "/Users/amir/Documents/Stoke-Newington-Church-Street-Timeline"
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

To build a deployable static artifact that excludes source files and scripts:

```bash
cd "/Users/amir/Documents/Stoke-Newington-Church-Street-Timeline"
node scripts/build-dist.js
node scripts/audit-runtime.js dist
```

Deploy the contents of `dist/` rather than the repo root.

## Build data

Regenerate the survey manifest after changing survey image metadata:

```bash
cd "/Users/amir/Documents/Stoke-Newington-Church-Street-Timeline"
node scripts/build-optimized-data.js
```

If you need to re-map survey images to opaque public filenames again:

```bash
cd "/Users/amir/Documents/Stoke-Newington-Church-Street-Timeline"
node scripts/migrate-survey-assets.js
node scripts/build-optimized-data.js
```

Optimize the survey images in place after migration:

```bash
cd "/Users/amir/Documents/Stoke-Newington-Church-Street-Timeline"
node scripts/optimize-survey-assets.js thumbs
node scripts/optimize-survey-assets.js full
```

## Files

- `index.html`: UI layout
- `styles.css`: visual design and responsive styling
- `app.js`: app logic, live sheet loading, refinement patch application, filters, tooltips
- `dist/`: generated deployable site output containing runtime files only
- `data/survey-manifest.min.json`: generated survey image manifest used by the Photo Survey
- `data/timeline-refinements.json`: curated optional timeline overrides layered on top of the live sheet
- `scripts/build-optimized-data.js`: build-time data preprocessing
- `scripts/build-dist.js`: copies only deployable runtime assets into `dist/`
- `scripts/audit-runtime.js`: reports deploy size and flags source files that should not ship
- `scripts/migrate-survey-assets.js`: remaps survey images to opaque filenames and generates the asset map
- `scripts/optimize-survey-assets.js`: re-encodes thumbnails and full survey images in place

## Timeline refinements

The Google Sheet remains the baseline dataset for the study.

`data/timeline-refinements.json` exists for vetted refinements that the sheet cannot express cleanly, for example:

- a business opening and closing between two snapshot years
- splitting one broad interval into smaller researched intervals
- replacing a sheet-derived segment with a more accurate sequence from the book or later research

Each refinement patch is applied after the live sheet has loaded, and only for the address and time span explicitly listed in the file.

The intended policy on this branch is:

- use the book to add exact years or exact year spans when they are known
- use the book to insert businesses missing between snapshot years
- do not automatically convert broad labels such as `1890s` or `1920s-1930s` into app timeline overrides

## Book extraction workflow

Extract address pages from the PDF:

```bash
cd "/Users/amir/Documents/Stoke-Newington-Church-Street-Timeline"
python3 scripts/extract-book-address-timelines.py 181 136 150 --out tmp/book-address-timelines-sample.json
```

Build exact-timing refinement drafts from the extracted pages:

```bash
cd "/Users/amir/Documents/Stoke-Newington-Church-Street-Timeline"
python3 scripts/build-book-refinement-drafts.py tmp/book-address-timelines-sample.json --out tmp/book-refinement-drafts-sample.json
```

The draft step only includes:

- exact single years, for example `2013`
- exact year ranges, for example `2013-2014`
- exact open-ended years, for example `2025-`

It excludes broad period labels by design and lists them separately for editorial review.
