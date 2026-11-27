// Renders entry.png: one 1024x1024 poster summing up Friday 27 November 2026.
// Run with Node 22 from anywhere: node build.mjs
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire('/home/hatch/workspace/makefun/shot-tools/package.json');
const { chromium } = require('playwright');

const here = dirname(fileURLToPath(import.meta.url));

// 32 stories first reported on Friday 27 November 2026 (any time zone).
// Each: [label, headline]. Headlines stay short so they read at thumbnail size.
const stories = [
  ['UKRAINE · ODESA', 'Russia hits 2 grain ships'],
  ['UKRAINE · KYIV', 'Ballistic missiles wound 7'],
  ['UKRAINE', 'Laser downs Russian drone, a first'],
  ['GAZA · DEIR AL-BALAH', 'Deputy education minister killed'],
  ['GAZA', 'Katz threatens 1M displacement'],
  ['KUWAIT', '2 Italians killed in drone strike'],
  ['SAUDI ARABIA · JIZAN', 'Houthis hit oil refinery'],
  ['EU · BRUSSELS', 'Budget summit ends, no deal'],
  ['EU · ECB', 'Hernández de Cos backed to lead'],
  ['USA · TRADE', 'New tariffs on 14 partners'],
  ['USA', 'Black Friday shoppers stay cautious'],
  ['JAPAN · TOKYO', 'Core inflation hits 2.9%'],
  ['SOUTH KOREA', 'Central bank raises rate to 3.25%'],
  ['UK', 'Car output rises 4.8%'],
  ['BRAZIL', 'Inflation eases to 0.22%'],
  ['INDIA', 'Rupee bulls return after 18 months'],
  ['NORTH KOREA', 'Kim vows more nuclear warheads'],
  ['PHILIPPINES', 'Duterte ICC trial starts Monday'],
  ['INDONESIA · WEST JAVA', '13 dead in illegal gold mine'],
  ['TECH · SE ASIA', 'Nvidia halts server shipments'],
  ['NEW ZEALAND', 'Final election count due Friday'],
  ['PAKISTAN · ISLAMABAD', 'Saudi–Turkey defence talks open'],
  ['GUINEA-BISSAU', 'Elections delayed to 2028'],
  ['EGYPT · CAIRO', 'Tanker fire kills 31 on Ring Road'],
  ['DR CONGO · HEALTH', 'Ebola cases pass 12,000'],
  ['USA · HEALTH', 'Measles: 9 deaths, 6,039 cases'],
  ['USA · WEATHER', "Nor'easter cuts power to 1M+"],
  ['USA · NEW JERSEY', 'Major coastal flooding at Cape May'],
  ['SPORT · CHRISTCHURCH', 'NZ 77-1 at lunch v India'],
  ['SPORT · DOHA', 'Sri Lanka A beat India A'],
  ['SPORT · BOLOGNA', 'Spain reach Davis Cup semis'],
  ['SPACE', 'SpaceX cleared for 1M AI satellites'],
];

const tiles = stories
  .map(
    ([label, headline]) =>
      `<div class="tile"><div class="label">${label}</div><div class="head">${headline}</div></div>`,
  )
  .join('');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Friday 27 November 2026 — the world in one day</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1024px; height: 1024px; overflow: hidden;
    background: #0b1220; color: #f4f6fb;
    font-family: "DejaVu Sans", "Liberation Sans", Arial, sans-serif;
    padding: 28px 30px 22px;
  }
  header { text-align: center; margin-bottom: 16px; }
  .kicker { font-size: 17px; letter-spacing: 6px; color: #ffd23f; font-weight: 700; }
  h1 { font-size: 58px; line-height: 1.05; font-weight: 800; letter-spacing: 1px; margin: 6px 0 4px; }
  .sub { font-size: 19px; color: #b9c4da; font-weight: 600; letter-spacing: 2px; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .tile {
    background: #16213a; border: 1px solid #2b3c63; border-radius: 10px;
    padding: 10px 11px; height: 92px; overflow: hidden;
  }
  .label { font-size: 11px; font-weight: 700; letter-spacing: 1.2px; color: #ffd23f; margin-bottom: 5px; }
  .head { font-size: 17px; line-height: 1.22; font-weight: 700; color: #ffffff; }
  footer { text-align: center; margin-top: 14px; font-size: 15px; color: #8fa1c4; letter-spacing: 1px; }
</style>
</head>
<body>
  <header>
    <div class="kicker">THE WORLD IN ONE DAY</div>
    <h1>FRIDAY 27 NOVEMBER 2026</h1>
    <div class="sub">32 STORIES · ONE DAY'S NEWS</div>
  </header>
  <div class="grid">${tiles}</div>
  <footer>Events first reported on Friday 27 November 2026</footer>
</body>
</html>`;

writeFileSync(join(here, 'render.html'), html);

const browser = await chromium.launch({
  executablePath: '/home/hatch/workspace/makefun/shot-tools/chrome-linux64/chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({
  viewport: { width: 1024, height: 1024 },
  deviceScaleFactor: 1,
});
await page.goto(`file://${join(here, 'render.html')}`);
await page.waitForTimeout(300);
await page.screenshot({ path: join(here, 'entry.png'), type: 'png' });
await browser.close();
console.log('wrote entry.png');
