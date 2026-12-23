/* Wording fixes applied to the text read from the labs, for mistakes that may still be in a lab's files.
   Each entry is [old text, new text]. Once the lab itself says the right thing the entry does nothing and can be deleted. */
'use strict';
const FIX = {
  pakistan: [],
  physics: [],
  maths: [['They go on forever.', 'They never end.']],
  /* right in the story, but unclear on a page where nobody has seen the potato strips */
  biology: [['At first it can seem that 46 is the change. The strip went from 50 to 46, so it changed by 4.', 'A potato strip was 50 mm long. In salty water it is now 46 mm. It is easy to say the change is 46, but it changed by 4 mm.']]
};
module.exports = function fixText(key, data) {
  const list = FIX[key] || [];
  const walk = v => typeof v === 'string' ? list.reduce((s, [a, b]) => s.split(a).join(b), v)
    : Array.isArray(v) ? v.map(walk)
      : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : v;
  return walk(data);
};
