// Renders figures.html into the arcade-week story's covers and pictures with headless Edge (or Chrome):
//   node articles/arcade-week/cover/render.mjs
// Run `node build.mjs` once first so docs/assets/fonts holds DM Sans.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const browser = [
  process.env.BROWSER,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((p) => p && fs.existsSync(p));
if (!browser) throw new Error('No Edge or Chrome found; set BROWSER to one');

const SHOTS = [
  ['figures.html', 'medium', 'cover-medium-1500x750.png', 1500, 750],
  ['figures.html', 'linkedin', 'cover-linkedin-1920x1080.png', 1920, 1080],
  // diagrams: 1000 wide with large type, heights as charts.html measures its sections
  ['charts.html', 'games', 'games-1400.png', 1960, 649],
  ['charts.html', 'stages', 'stages-1400.png', 1000, 1061],
  ['charts.html', 'tests', 'tests-1400.png', 1000, 900],
  ['charts.html', 'pergame', 'pergame-1400.png', 1000, 1327],
  ['charts.html', 'agents', 'agents-1400.png', 1000, 1395],
];
for (const [page, hash, file, w, h] of SHOTS) {
  const out = path.join(here, '..', file);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'fig-'));
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files', `--user-data-dir=${profile}`,
    `--window-size=${w},${h}`, '--virtual-time-budget=3000', `--screenshot=${out}`, `${pathToFileURL(path.join(here, page)).href}#${hash}`], { stdio: 'ignore' });
  const b = fs.readFileSync(out);
  console.log(`${file}: ${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`);
}
