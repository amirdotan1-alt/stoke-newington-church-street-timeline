---
title: App Style Guide
---

# Stoke Newington Church Street Timeline Style Guide

This file documents the visual system for this app. It is project-specific reference, not a reusable Codex Skill.

## Design Intent

- The site should feel like a modern research application with editorial character, not a generic dashboard.
- The interface should prioritise clarity, scanability, and consistency across views.
- Visual hierarchy should come from layout, headings, spacing, and surfaces more than from loud color or oversized labels.

## Typography

### Font system

- Main UI font: `"Helvetica Neue", Helvetica, Arial, sans-serif`
- Display/title font: `"Libre Baskerville", "Baskerville", "Palatino Linotype", serif`

### Usage

- `h1` only: serif display font
- H2/H3 and all interface text: sans font
- Avoid introducing additional font families unless there is a clear, system-wide reason

### Heading hierarchy

- `h1`: page identity only
- H2: top-level section titles across views
- H3: supporting subheadings within sections, overlays, and detail panels
- Do not create ad hoc heading sizes for individual sections unless there is a strong structural reason

### Paragraph styling

- Top-level intro paragraphs across views should share the same paragraph treatment
- Supporting copy should use muted body color and generous line-height
- Control labels should remain smaller than body copy and much smaller than section headings

## Color System

Canonical tokens are defined in `styles.css` under the final system layer.

### Key semantic tokens

- `--sys-text`: main heading/interface text
- `--sys-text-muted`: secondary body and helper text
- `--sys-text-soft`: tertiary/supporting text
- `--sys-accent`: primary action and active state
- `--sys-accent-strong`: hover/strong accent
- `--sys-accent-soft`: selected/hover background tint
- `--sys-page`: page background
- `--sys-surface`: default card/panel surface
- `--sys-surface-strong`: high-clarity surface
- `--sys-surface-muted`: soft control/group background
- `--sys-border`: default border
- `--sys-border-strong`: stronger control border

### Principles

- Use semantic tokens instead of hard-coded colors
- Keep blue as the functional accent, not as a decorative theme color everywhere
- Use muted text colors to reduce visual heaviness before reducing contrast too far
- Avoid introducing bespoke palettes for single sections unless required by a special feature

## Surfaces

- Cards, panels, dialogs, and lookup results should use the shared surface/border/radius/shadow language
- Dashboard sections should not receive an extra enclosing card if the cards inside already define the surface
- Explorer KPI cards should be visible without an extra wrapper container
- The Book and About views can use document-style content containers because they are prose/document contexts

## Spacing

- Prefer the shared spacing scale from the final system layer
- Keep top-level views aligned by shared width and intro rhythm
- Do not solve hierarchy problems by adding arbitrary padding to individual components
- On mobile, spacing should preserve touch comfort without making controls feel oversized

## Navigation

### Desktop

- Show full top nav
- Keep primary views in direct sight

### Mobile

- Prioritise the main interactive views in the visible nav row
- Secondary/meta destinations can live behind `More`
- Use large tap targets and avoid wrapping many tabs into weak multi-line nav patterns

## Labels And Controls

- Treat most control labels as one shared label tier
- Do not enlarge control labels unless they truly function as section headings
- Mobile may use a larger control-label size for touch readability
- Desktop filter labels, toolbar labels, and survey control labels should stay visually consistent

## View-Specific Notes

### Quick Lookup

- Should follow the same font, heading, surface, and control styling as the rest of the app
- It is a fast-entry utility view, not a separate branded microsite

### Research Explorer

- The side panel is functional UI, not editorial content
- Filter labels should not compete visually with section headings
- Timeline-area controls should align with side-panel control styling

### Street Insights

- Treat as a dashboard context
- Use card surfaces for content, not a card around the whole dashboard

### Photo Survey

- Toolbar controls should align with the app-wide control system
- Desktop may be flush to the nav; mobile should preserve shared section spacing

### The Book / About This Project

- These can use content containers because they are longer-form reading contexts
- Intro paragraph styling should still align with the other top-level views

## Implementation Rules

- Prefer updating the final canonical system layer in `styles.css` rather than patching older style blocks
- Use existing semantic tokens before adding new ones
- If a component needs special styling, check whether the requirement is truly structural or just legacy drift
- When in doubt, unify with the shared H2/H3, paragraph, control, and surface rules

## Avoid

- One-off colors for individual sections
- New font families for isolated components
- Oversized mobile nav labels with weak tap structure
- Nested-card layouts when the inner cards already define the content surface
- Section-specific typography that breaks the app-wide hierarchy without good reason

