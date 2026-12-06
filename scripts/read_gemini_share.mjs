#!/usr/bin/env node
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/opt/homebrew/lib/node_modules/playwright');

const url = process.argv[2];
if (!url || !/^https?:\/\//i.test(url)) {
  console.error('Usage: read_gemini_share.mjs <https://...>');
  process.exit(1);
}

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    locale: 'ko-KR',
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(2000);

  let result = await page.evaluate(() => {
    const title = document.title || '';
    const main =
      document.querySelector('main') ||
      document.querySelector('[role="main"]') ||
      document.body;
    const text = (main?.innerText || '').trim();
    return { title, url: location.href, text };
  });

  // Gemini Share links sometimes render only "Sign in" on first hit and populate on reload
  if (/gemini\.google\.com\/share\//i.test(result.url) && result.text.length < 80) {
    await page.reload({ waitUntil: 'load', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(2500);
    result = await page.evaluate(() => {
      const title = document.title || '';
      const main =
        document.querySelector('main') ||
        document.querySelector('[role="main"]') ||
        document.body;
      const text = (main?.innerText || '').trim();
      return { title, url: location.href, text };
    });
  }

  if (result.title) {
    console.log(`# ${result.title}\n`);
  }
  console.log(`URL: ${result.url}\n`);
  console.log(result.text);
} finally {
  await browser.close();
}
