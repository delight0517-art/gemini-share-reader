---
name: gemini-share-reader
description: Read JS-rendered web pages and Gemini share links (https://share.gemini.google/... or https://gemini.google.com/share/...) headlessly as pure text without opening a visible browser or taking screenshots. Use whenever a user provides a Gemini share link or JS-rendered URL to read.
---

# Gemini Share Reader (Headless Text Extractor)

`share.gemini.google`, `gemini.google.com/share`, and other SPA URLs are client-side rendered, so `curl` only returns an empty shell HTML.

## Primary Method (Headless Playwright Text Extraction — Zero GUI / Zero Screenshots)

Run the bundled Playwright script to extract pure rendered text:

```bash
node ~/.gemini/config/plugins/gemini-share-reader/scripts/read_gemini_share.mjs "<url>"
```

- Uses headless Chromium via `/opt/homebrew/lib/node_modules/playwright`.
- Automatically reloads `gemini.google.com/share/...` if the initial render only shows `Sign in`.
- Outputs only `title`, `URL`, and `main.innerText` (no PNG screenshots).

## Fallback Method

If Playwright Chromium is unavailable, delegate to the `browser` subagent (`Model: "flash"`) with `page.reload({ waitUntil: 'load' })` and extract `main.innerText` in 2,500-char chunks.
