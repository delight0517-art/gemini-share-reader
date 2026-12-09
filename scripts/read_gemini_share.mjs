#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);

function verifyAsideEndpoint(address) {
  const endpoint = new URL(address);
  if (endpoint.protocol !== 'http:' || endpoint.hostname !== '127.0.0.1' ||
      !endpoint.port || endpoint.username || endpoint.password) {
    throw new Error('Set ASIDE_CDP_URL to the local Aside debugging address.');
  }
  const options = { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] };
  try {
    const listeners = execFileSync('/usr/sbin/lsof', [
      '-nP', '-a', `-iTCP:${endpoint.port}`, '-sTCP:LISTEN', '-Fp',
    ], options);
    const pids = [...listeners.matchAll(/^p([0-9]+)$/gm)].map((match) => match[1]);
    if (pids.length !== 1) throw new Error('Uncertain listener');
    const executable = execFileSync('/bin/ps', ['-p', pids[0], '-o', 'comm='], options);
    if (!executable.trim().endsWith('/Aside.app/Contents/MacOS/Aside')) {
      throw new Error('Listener belongs to another app');
    }
  } catch {
    throw new Error('Aside is not listening at the configured address. Open Aside with its existing debugging setup.');
  }
}

export async function readShare(browser, url) {
  const page = await browser.newPage();
  try {
    await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => {
      const content = document.querySelector('main, [role="main"]');
      return (content?.innerText || document.body?.innerText || '').trim().length >= 80;
    }, { timeout: 12000 }).catch(() => {});
    const text = await page.evaluate(() => {
      const content = document.querySelector('main, [role="main"]');
      return (content?.innerText || document.body?.innerText || '').trim();
    });
    if (!text || /^(sign in|로그인)(\s|$)/i.test(text) && text.length < 80) {
      throw new Error('No shared conversation text was visible. Check access in Aside.');
    }
    return text;
  } finally {
    await page.close();
  }
}

async function main() {
  const url = new URL(process.argv[2] ?? '');
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    throw new Error('Usage: read_gemini_share.mjs <https://...>');
  }
  const endpoint = process.env.ASIDE_CDP_URL || 'http://127.0.0.1:9222';
  verifyAsideEndpoint(endpoint);
  const bridge = process.env.ASIDE_CDP_BRIDGE || resolve(homedir(), 'appDev/aside-cdp-bridge');
  const { connect } = require(resolve(bridge, 'lib/connect.js'));
  const browser = await connect();
  try {
    console.log(await readShare(browser, url));
  } finally {
    await browser.disconnect();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof TypeError && error.code === 'ERR_INVALID_URL'
      ? 'Usage: read_gemini_share.mjs <https://...>'
      : error.message);
    process.exitCode = 1;
  });
}
