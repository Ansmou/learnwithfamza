/* Reads BASE_URL from the settings block of build.js, so the address of the site lives in one place only. */
'use strict';
const src = require('fs').readFileSync(require('path').join(__dirname, 'build.js'), 'utf8');
const BASE_URL = (src.match(/^const BASE_URL = '([^']+)'/m) || [])[1];
if (!BASE_URL) throw new Error('BASE_URL not found in tools/build.js');
const u = new URL(BASE_URL);
module.exports = { SITE: u.origin, BASE: u.pathname.replace(/\/*$/, '/') };
