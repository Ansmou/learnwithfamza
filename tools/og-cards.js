/* Makes the share pictures in assets/og/ (1200 x 630), one for the site and one per subject. Needs Microsoft Edge (tools/shot.js).
   Run from the learnwithfamza folder when a name or colour changes:  node tools/og-cards.js   Then look at each picture.
   To make only some of them, name them:  node tools/og-cards.js site english   (a new subject needs its own card AND a new "site" card) */
'use strict';
const fs = require('fs'), path = require('path'), shot = require('./shot.js'), { pathToFileURL } = require('url');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'assets', 'og'), TMP = path.join(ROOT, '.preview');
const MAP = require('./topics.js');
const CARDS = [
  { id: 'site', big: 'Story lessons for ages 8 to 12', small: 'For learning at home', icons: Object.values(MAP).map(s => s.icon), bg: '#1f4e5f', fg: '#fff', chip: '#fff6e6' },
  { id: 'physics', big: 'Physics', small: 'Story lessons for ages 8 to 12', icons: [MAP.physics.icon], bg: '#dbe7ff', fg: '#1f3a5f', chip: '#fff' },
  { id: 'maths', big: 'Maths', small: 'Story lessons for ages 8 to 12', icons: [MAP.maths.icon], bg: '#e2f0d0', fg: '#27492b', chip: '#fff' },
  { id: 'pakistan', big: 'Pakistan Studies', small: 'Story lessons for ages 8 to 12', icons: [MAP.pakistan.icon], bg: '#fde4d0', fg: '#5a2d14', chip: '#fff' },
  { id: 'english', big: 'English', small: 'Story lessons for ages 8 to 12', icons: [MAP.english.icon], bg: '#f3e0f5', fg: '#4a2350', chip: '#fff' },
  { id: 'geography', big: 'Geography', small: 'Story lessons for ages 8 to 12', icons: [MAP.geography.icon], bg: '#d3efe9', fg: '#17463f', chip: '#fff' },
  { id: 'coding', big: 'Coding', small: 'Story lessons for ages 8 to 12', icons: [MAP.coding.icon], bg: '#fff0c2', fg: '#5a4208', chip: '#fff' },
  { id: 'biology', big: 'Biology', small: 'Story lessons for ages 8 to 12', icons: [MAP.biology.icon], bg: '#ddf0e0', fg: '#1d4a2c', chip: '#fff' },
  { id: 'chemistry', big: 'Chemistry', small: 'Story lessons for ages 8 to 12', icons: [MAP.chemistry.icon], bg: '#fbdfe9', fg: '#5e1f3a', chip: '#fff' },
  { id: 'money', big: 'Money', small: 'Story lessons for ages 8 to 12', icons: [MAP.money.icon], bg: '#ffe3c2', fg: '#5a2a08', chip: '#fff' },
  { id: 'history', big: 'World History', small: 'Story lessons for ages 8 to 12', icons: [MAP.history.icon], bg: '#f3d9cf', fg: '#5a2024', chip: '#fff' },
  { id: 'business', big: 'Business', small: 'Story lessons for ages 8 to 12', icons: [MAP.business.icon], bg: '#e3e1fa', fg: '#2f2e6b', chip: '#fff' },
  { id: 'urdu', big: 'Urdu', small: 'Story lessons for ages 8 to 12', icons: [MAP.urdu.icon], bg: '#cdebe8', fg: '#12444a', chip: '#fff' },
  { id: 'arabic', big: 'Arabic', small: 'Story lessons for ages 8 to 12', icons: [MAP.arabic.icon], bg: '#ffe6c4', fg: '#2b3a6b', chip: '#fff' }
].filter(c => process.argv.length < 3 || process.argv.slice(2).includes(c.id));
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(TMP, { recursive: true });
for (const c of CARDS) {
  const html = `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><link rel="stylesheet" href="${pathToFileURL(path.join(ROOT, 'assets/fonts/quicksand.css'))}">
<style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;background:${c.bg};color:${c.fg};font-family:Quicksand,sans-serif;position:relative}
.t{position:absolute;left:80px;top:${c.icons.length > 1 ? 112 : 150}px;width:${c.icons.length > 3 ? 600 : c.icons.length > 1 ? 640 : 700}px}
h1{margin:0;font-size:${c.icons.length > 1 ? 84 : 112}px;line-height:1.05;font-weight:700;letter-spacing:-2px}
p{margin:26px 0 0;font-size:42px;font-weight:600}
.n{position:absolute;left:80px;bottom:62px;font-size:34px;font-weight:700}
.i{position:absolute;right:80px;top:0;height:630px;display:${c.icons.length > 3 ? 'grid;grid-template-columns:repeat(2,auto);align-content:center' : 'flex;flex-direction:column;justify-content:center'};gap:22px}
.i span{display:flex;align-items:center;justify-content:center;background:${c.chip};border:8px solid #8a5530;border-radius:${c.icons.length > 6 ? 30 : c.icons.length > 1 ? 36 : 64}px;width:${c.icons.length > 6 ? 126 : c.icons.length > 1 ? 160 : 320}px;height:${c.icons.length > 6 ? 126 : c.icons.length > 1 ? 160 : 320}px;font-size:${c.icons.length > 1 ? 88 : 180}px}</style>
<div class="t"><h1>${c.big}</h1><p>${c.small}</p></div><div class="n">🦉 Learn with Famza</div><div class="i">${c.icons.map(i => `<span>${i}</span>`).join('')}</div></html>`;
  const src = path.join(TMP, `og-${c.id}.html`);
  fs.writeFileSync(src, html);
  console.log(shot(src, path.join(OUT, c.id + '.png'), 1200, 630));
}
