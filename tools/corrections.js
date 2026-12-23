/* Wording fixes applied to the text read from the labs, for mistakes that may still be in a lab's files.
   Each entry is [old text, new text]. Once the lab itself says the right thing the entry does nothing and can be deleted. */
'use strict';
const FIX = {
  pakistan: [],
  physics: [],
  maths: [['They go on forever.', 'They never end.']]
};
module.exports = function fixText(key, data) {
  const list = FIX[key] || [];
  const walk = v => typeof v === 'string' ? list.reduce((s, [a, b]) => s.split(a).join(b), v)
    : Array.isArray(v) ? v.map(walk)
      : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : v;
  return walk(data);
};
