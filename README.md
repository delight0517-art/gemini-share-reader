# gemini-share-reader

Read rendered text from Gemini share links and other pages in an existing Aside browser session on macOS.

## Install

```bash
git clone https://github.com/delight0517-art/gemini-share-reader   ~/.gemini/config/plugins/gemini-share-reader
```

Use an existing Aside session with its local DevTools connection enabled. Install [Aside CDP Bridge](https://github.com/delight0517/aside-cdp-bridge), then set `ASIDE_CDP_BRIDGE` if its checkout lives outside `~/appDev/aside-cdp-bridge`. The default address is `http://127.0.0.1:9222`. Set `ASIDE_CDP_URL` if Aside uses a different local port.

## Usage

```bash
node ~/.gemini/config/plugins/gemini-share-reader/scripts/read_gemini_share.mjs "https://share.gemini.google/..."
```

## License

MIT — Copyright (c) 2026 rogan (delight0517-art).
