// Headless runner for the self-check that already lives inside index.html.
//
// The game asserts its own invariants in the browser and logs the verdict; this
// just drives a real Chromium at it and turns that verdict into an exit code.
// Nothing is re-implemented here, so the tests cannot drift from the game.

import { chromium } from 'playwright';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
import { readFileSync } from 'node:fs';

// fileURLToPath, not URL.pathname — the latter leaves %20 undecoded, which breaks
// on any checkout path containing a space.
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'index.html');
const TIMEOUT_MS = 90_000;

// Guard the single-file contract before spending a browser on it: the only thing
// index.html may reach for is the p5 CDN and the Google Fonts stylesheet.
function checkSelfContained() {
  const html = readFileSync(FILE, 'utf8');
  const bad = [];
  const srcs = [...html.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/g)].map(m => m[1]);
  for (const s of srcs) {
    if (/^https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/p5\.js\//.test(s)) continue;
    if (/^https:\/\/fonts\.(googleapis|gstatic)\.com(\/|$)/.test(s)) continue;   // incl. bare preconnect hints
    if (/^(#|data:)/.test(s)) continue;
    if (/^screenshot\.png$/.test(s)) continue;
    bad.push(s);
  }
  if (/\bfetch\s*\(|XMLHttpRequest/.test(html)) bad.push('runtime network call');
  if (bad.length) {
    console.error('FAIL: index.html is not self-contained:', bad);
    process.exit(1);
  }
  console.log('OK: single file, no local assets, no runtime network calls');
}

checkSelfContained();

const browser = await chromium.launch({
  args: [
    // Headless Chromium needs a software GL stack for p5's WEBGL mode.
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--disable-gpu-sandbox',
  ],
});

const page = await browser.newPage();
const logs = [];
const errors = [];
page.on('console', m => logs.push(m.text()));
page.on('pageerror', e => errors.push(String(e)));

const url = pathToFileURL(FILE).href + '#selfcheck';
await page.goto(url, { waitUntil: 'load', timeout: 30_000 });

// The renderer must genuinely be up — if WEBGL silently failed, the assertions
// below would never run and we would exit green on a blank page.
const canvasOk = await page.waitForFunction(
  () => { const c = document.querySelector('#canvas-container canvas'); return !!c && c.width > 0; },
  null, { timeout: 30_000 },
).then(() => true).catch(() => false);

if (!canvasOk) {
  console.error('FAIL: WebGL canvas never initialised');
  console.error(logs.join('\n'));
  await browser.close();
  process.exit(1);
}

const verdict = await page.waitForFunction(
  () => window.__selfCheckVerdict,
  null, { timeout: TIMEOUT_MS },
).then(h => h.jsonValue()).catch(() => null);

await browser.close();

for (const e of errors) console.error('PAGE ERROR:', e);

if (!verdict) {
  console.error('FAIL: self-check did not report within', TIMEOUT_MS, 'ms');
  console.error(logs.join('\n'));
  process.exit(1);
}

if (verdict.failed.length || errors.length) {
  console.error('FAIL:', verdict.failed.length, 'assertion(s) failed:', verdict.failed);
  process.exit(1);
}

console.log(`PASS: ${verdict.passed} assertions`);
