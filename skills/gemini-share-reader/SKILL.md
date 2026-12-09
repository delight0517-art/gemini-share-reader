---
name: gemini-share-reader
description: Read Gemini share links and rendered pages as text using an existing Aside browser session on macOS.
---

# Gemini Share Reader

Use the text reader with an already running Aside browser configured for local DevTools access. Set `ASIDE_CDP_BRIDGE` to the installed Aside CDP Bridge checkout if it lives outside `~/appDev/aside-cdp-bridge`.

```bash
node ~/.gemini/config/plugins/gemini-share-reader/scripts/read_gemini_share.mjs "https://share.gemini.google/..."
```

The reader verifies the local listener belongs to Aside, reads the rendered text from a temporary tab, and closes that tab. If Aside is unavailable or the page requires sign-in, report the observed blocker and use the documented Aside access workflow.
