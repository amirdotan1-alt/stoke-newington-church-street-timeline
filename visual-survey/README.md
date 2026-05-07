Place annual survey photos here using this structure:

- `visual-survey/2015/64.jpg`
- `visual-survey/2016/64.jpg`
- `visual-survey/2024/64.jpg`

Rules:

- Use folder names by year, from `2015` to `2026`.
- Name each file with the present-day shop address, for example `64.jpg` or `52A.jpg`.
- Only include real photos for active shops. Vacant or not-listed years will fall back to the built-in vacant placeholder styling.
- Keep files as `.jpg` for the current prototype path convention.

Optional thumbnail generation:

- Originals can stay in `visual-survey/<year>/<address>.jpg`.
- Run `./scripts/generate-survey-thumbs.sh` to build `visual-survey/thumbs/<year>/<address>.jpg`.
- The survey canvas can use those thumbnails for faster loading, while the detail view can continue using the originals.
