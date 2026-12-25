/* Urdu and Arabic script on the built pages. Every run of script in the page text goes into <bdi>, so it reads right to left and never
   mixes with the English round it, and the page gets assets/script.css with the two fonts. Titles, attributes and JSON-LD are left alone.
   The fonts come from urdu-lab and arabic-lab (SIL Open Font License, licence files beside them). Run by build.js after every page is written. */
'use strict';
const fs = require('fs'), path = require('path');
const RUN = /[\u0600-\u06FF\u200C\u200D]+(?: +[\u0600-\u06FF\u200C\u200D]+)*/g;
module.exports = function (ROOT) {
  for (const [key, cls] of [['urdu', 'ur'], ['arabic', 'ar']]) {
    const walk = dir => fs.existsSync(dir) && fs.readdirSync(dir, { withFileTypes: true }).forEach(f => {
      const p = path.join(dir, f.name);
      if (f.isDirectory()) return walk(p);
      if (f.name !== 'index.html') return;
      const html = fs.readFileSync(p, 'utf8'), at = html.indexOf('<body');
      const body = html.slice(at).split(/(<script[\s\S]*?<\/script>|<bdi[\s\S]*?<\/bdi>|<[^>]+>)/).map((s, i) => i % 2 ? s : s.replace(RUN, m => `<bdi class="${cls}" lang="${cls}" dir="rtl">${m}</bdi>`)).join('');
      const css = path.relative(dir, path.join(ROOT, 'assets', 'script.css')).split(path.sep).join('/');
      const head = html.slice(0, at);
      fs.writeFileSync(p, (head.includes('script.css') ? head : head.replace('</head>', `<link rel="stylesheet" href="${css}">\n</head>`)) + body);
    });
    walk(path.join(ROOT, key)); walk(path.join(ROOT, 'tests', key));
  }
};
