// Screenshot a live page with Remotion's own headless shell (no system browser, throwaway profile).
import puppeteer from 'puppeteer-core';
import {globSync} from 'node:fs';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const [url, out, w = '1440', h = '900', scroll = '0'] = process.argv.slice(2);
const exe = globSync('node_modules/.remotion/chrome-headless-shell/*/*/*/chrome-headless-shell')[0];
const profile = mkdtempSync(join(tmpdir(), 'shot-'));
const b = await puppeteer.launch({executablePath: exe, headless: true, userDataDir: profile, args: ['--hide-scrollbars']});
const p = await b.newPage();
await p.setViewport({width: +w, height: +h, deviceScaleFactor: 1});
await p.goto(url, {waitUntil: 'networkidle2', timeout: 30000});
if (+scroll) await p.evaluate((y) => window.scrollTo(0, y), +scroll);
await new Promise((r) => setTimeout(r, 500));
await p.screenshot({path: out});
await b.close();
console.log('wrote', out);
