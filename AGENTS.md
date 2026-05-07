# Project Rules for Codex

## Purpose
This is a data-heavy static web app. Optimize for low hosting cost, low fragility, and portability across static hosts.

## Core Principles
- Minimize HTTP requests.
- Minimize total bytes transferred.
- Prefer in-memory interaction after initial load.
- Prefer build-time preprocessing over runtime work.
- Keep the app static where feasible.
- Preserve current UI and behavior unless change is necessary.

## Live Data Rules
- If the project uses a live remote source, keep it as the source of truth unless explicitly told otherwise.
- Prefer loading only the minimum live data needed for the current view.
- Use generated local data as a fallback, preload seed, or resilience layer.
- Never allow fallback data to overwrite already-loaded live state.
- Treat loading, fallback, and unavailable states as distinct states.
- Defer secondary live tabs, sheets, or sections until that view is actually opened.

## Data Loading Rules
- Do not load the full dataset on first paint unless strictly necessary.
- Split data into:
  - a lightweight summary or index for initial render
  - detail data loaded only when needed
  - an optional lightweight search structure
- Filters, sorting, search, routing, and local navigation should use already-loaded data where possible.
- Common interactions should not trigger network requests unless strictly required.

## Fetch Rules
- Deduplicate requests within a session.
- Cache fetched resources in memory for the session.
- Avoid repeated fetches caused by rerenders, effects, route changes, hash changes, or race conditions.
- Do not use cache-busting query params by default.
- Deep links should load only what is required for the target view.
- Distinguish clearly between loading, error, and empty-data states.

## Build Strategy
- Precompute derived values at build time.
- Generate small, inspectable, deterministic outputs.
- Remove unused fields from shipped JSON.
- Minify generated data files.
- Keep generated structures simple and maintainable.

## Asset Rules
- Lazy-load non-essential assets and media.
- Optimize thumbnails aggressively.
- Optimize full-size media conservatively.
- Load full-size media only on explicit user action.
- Do not eagerly embed heavy PDFs, images, or hidden media.
- Avoid predictable raw asset URL structures for large public media libraries when practical.

## Routing and App Behavior
- Do not reinitialize the app unnecessarily on route or hash changes.
- Ensure deep links load only the required data.
- Avoid full reload patterns.
- Keep filters, view switches, and back-forward navigation in memory where possible.

## Crawler and Traffic Considerations
- Reduce exposure of raw machine-oriented data files.
- Keep public endpoints minimal.
- Keep internal manifests, generated indexes, and raw assets less discoverable where practical.
- Add generic crawl guidance such as `robots.txt`.
- Assume polite crawlers will obey guidance and bad bots will not.
- Do not rely on host-specific protections unless explicitly requested.

## Implementation Preferences
- Prefer simple, maintainable code.
- Avoid heavy dependencies.
- Keep host-specific configuration optional and isolated.
- Preserve established UI patterns unless a change is required to reduce cost or fragility.

## Styling Rules
- Use `/Users/amir/Documents/Stoke-Newington-Church-Street-Timeline/STYLE_GUIDE.md` as the source of truth for app-specific styling decisions.
- When making visual changes, align with the documented typography, heading hierarchy, color tokens, surface rules, spacing, and navigation guidance before introducing new patterns.
- Prefer updating the shared system layer in `styles.css` over adding one-off section styling unless the guide clearly justifies an exception.
- Before deployment, review new or changed sections for duplicated styling layers and reconcile them into the final canonical system block where possible instead of leaving competing visual systems in place.
- Keep the shared mobile system in the canonical `@media (max-width: 560px)` layer in `styles.css`; avoid introducing later competing mobile overrides for shared nav, touch targets, labels, or button styling unless a section-specific exception is clearly necessary.
- On mobile, use shared tokens for control text color, sizing, and touch targets before adding section-specific values; if a section needs an exception, document it in code by keeping the override tightly scoped.
- Prefer fixed desktop/mobile typography steps for heading hierarchy in the canonical system layer over narrow `clamp()` ranges; keep H2 clearly above H3, and H3 clearly above body copy and control labels.

## Verification
Always check:
1. Request count on first load.
2. Total bytes on first load.
3. Whether common interactions trigger network requests.
4. Whether duplicate fetches occur.
5. Whether live data still updates correctly.
6. Whether fallback appears only when live data fails or is unavailable.
