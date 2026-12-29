#!/usr/bin/env node
// Builds the banner and GitHub images. Usage: node assets/build.js
// The name is drawn stroke by stroke: no font, same round line as the drawing.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

// Baseline at y=200. w = right edge of the letter; TILT gives a slight hand-drawn lean.
const GLYPHS = {
  T: { w: 104, d: 'M8 55L104 50M55 53V200' },
  u: { w: 80, d: 'M10 108V166C10 188 23 200 43 200C61 200 75 187 80 170M80 108V200' },
  l: { w: 30, d: 'M10 50V178C10 193 18 201 30 199' },
  e: { w: 90, d: 'M13 153H90C90 126 74 107 51 107C27 107 10 127 10 154C10 182 28 201 53 201C68 201 80 195 88 185' },
  // The M has the same spikes as the hair.
  M: { w: 132, d: 'M8 200L20 50L69 138L118 48L132 200' },
  a: { w: 84, d: 'M84 132C76 116 63 107 49 107C26 107 10 127 10 154C10 181 27 201 49 201C64 201 77 191 84 177M84 108V200' },
  n: { w: 80, d: 'M10 108V200M10 141C15 119 30 107 47 107C69 107 80 121 80 143V200' },
};
const TILT = [-1.6, 1.2, -0.8, 1.4, -1, 0.6, -1.2, 1.5, -0.9];
const BOX = { y: 36, h: 230 };

function wordmark(color) {
  let x = 0;
  const parts = [...'TunnelMan'].map((c, i) => {
    const g = GLYPHS[c];
    const shape = `<path d="${g.d}"/>` +
      (g.dot ? `<circle cx="${g.dot[0]}" cy="${g.dot[1]}" r="${g.dot[2]}" fill="${color}" stroke="none"/>` : '');
    const out = `<g transform="translate(${x} 0) rotate(${TILT[i]} ${(g.w + 10) / 2} 154)">${shape}</g>`;
    x += g.w + 32;
    return out;
  });
  const width = x - 22 + 8;
  const body = `<g fill="none" stroke="${color}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round">${parts.join('')}</g>`;
  return { width, place: (left, top, w) => `<svg x="${left}" y="${top}" width="${w}" height="${w * BOX.h / width}" viewBox="-6 ${BOX.y} ${width} ${BOX.h}">${body}</svg>` };
}

// The character lives in character.svg: change its color there.
const drawing = fs.readFileSync(path.join(__dirname, 'character.svg'), 'utf8').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');
const face = (left, top, size) =>
  `<svg x="${left}" y="${top}" width="${size}" height="${size}" viewBox="75 135 820 820">${drawing}</svg>`;

const svg = (w, h, bg, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${content}</svg>\n`;

const black = wordmark('#111111');
const IMAGES = {
  banner: [1280, 360, svg(1280, 360, '#000000', face(70, 25, 310) + wordmark('#ffffff').place(430, 180 - 780 * BOX.h / black.width / 2, 780))],
  'banner-light': [1280, 360, svg(1280, 360, '#ffffff', face(70, 25, 310) + black.place(430, 180 - 780 * BOX.h / black.width / 2, 780))],
  'social-preview': [1280, 640, svg(1280, 640, '#000000', face(135, 100, 440) + wordmark('#ffffff').place(610, 320 - 520 * BOX.h / black.width / 2, 520))],
  logo: [1000, 1000, svg(1000, 1000, '#ffffff', face(190, 90, 620) + black.place(160, 740, 680))],
};

const browser = [process.env.BROWSER_BIN,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tunnelman-render-'));
for (const [name, [w, h, content]] of Object.entries(IMAGES)) {
  const source = path.join(__dirname, `${name}.svg`);
  fs.writeFileSync(source, content);
  if (!browser) continue;
  execFileSync(browser, ['--headless', '--disable-gpu', '--default-background-color=00000000', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--user-data-dir=${profile}`, `--window-size=${w},${h}`,
    `--screenshot=${path.join(__dirname, `${name}.png`)}`, pathToFileURL(source).href], { stdio: 'pipe', timeout: 60000 });
}
try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* browser not closed yet */ }
console.log(browser ? 'SVG and PNG ready' : 'SVG ready, no browser found for the PNG files');
