# gemini-share-reader

Headless text-only reader plugin & skill for JS-rendered web pages and Gemini share links (`share.gemini.google` / `gemini.google.com/share`).

Extracts pure rendered text without opening a visible browser window or taking screenshots.

## Install

```bash
git clone https://github.com/delight0517-art/gemini-share-reader \
  ~/.gemini/config/plugins/gemini-share-reader
```

Make sure Playwright Chromium is installed:

```bash
playwright install chromium
```

## Usage

```bash
node ~/.gemini/config/plugins/gemini-share-reader/scripts/read_gemini_share.mjs "https://share.gemini.google/..."
```

## License

MIT — Copyright (c) 2026 rogan (delight0517-art).
