/* A picture of a page, taken with Microsoft Edge in the background.
   node tools/shot.js <address or file> <out.png> [width] [height] */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process'), { pathToFileURL } = require('url');
module.exports = function shot(from, out, w = 1200, h = 630) {
  const edge = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
  if (!edge) throw new Error('Microsoft Edge not found');
  let url = /^(https?|file):/.test(from) ? from : pathToFileURL(path.resolve(from)).href;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'edgeshot-'));
  if (w < 520) { /* Edge will not make a window this narrow, so show the page in a frame of the right width */
    const f = path.join(prof, 'frame.html');
    fs.writeFileSync(f, `<body style="margin:0"><iframe src="${url}" style="border:0;display:block;width:${w}px;height:${h}px"></iframe>`);
    url = pathToFileURL(f).href;
  }
  if (fs.existsSync(out)) fs.unlinkSync(out);
  spawnSync(edge, ['--headless', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${prof}`, `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${path.resolve(out)}`, url], { stdio: 'ignore', timeout: 60000 });
  /* Edge can hand over to a second process and return early: wait for the file */
  for (let i = 0; i < 100 && !(fs.existsSync(out) && fs.statSync(out).size > 0); i++) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
  try { fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (e) { /* Edge may still hold a file */ }
  if (!fs.existsSync(out)) throw new Error('no picture was written: ' + out);
  return `saved ${out} (${fs.statSync(out).size} bytes)`;
};
if (require.main === module) { const [, , a, b, w, h] = process.argv; console.log(module.exports(a, b, w, h)); }
