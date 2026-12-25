/* Wording fixes applied to the text read from the labs, for mistakes that may still be in a lab's files.
   Each entry is [old text, new text]. Once the lab itself says the right thing the entry does nothing and can be deleted. */
'use strict';
const FIX = {
  pakistan: [],
  physics: [],
  maths: [['They go on forever.', 'They never end.']],
  /* right in the story, but unclear on a page where nobody has seen the potato strips */
  biology: [['At first it can seem that 46 is the change. The strip went from 50 to 46, so it changed by 4.', 'A potato strip was 50 mm long. In salty water it is now 46 mm. It is easy to say the change is 46, but it changed by 4 mm.']],
  /* the first two keep the mystery of the vanished bird (the answer comes in chapter 5); the others make sense without the toy */
  chemistry: [["Put the bird’s trip in order.","Put the water’s trip in order."],
    ["The ice bird sits in a warm room","An ice cube sits in a warm room"],
    ["Look at the cold window. Water from the tray is sitting there, so it never stopped existing.","Water that dries up does not stop existing. It is in the air as a gas, and some of it can turn back into drops on a cold window."],
    ["Tilt the tumbler and see: the same walls are still there, yet water gets in. It was the air that kept it out.","Push an upside-down tumbler straight into water and the inside stays dry. Tilt it and water gets in, though the walls are the same. It was the air that kept the water out."],
    ["Watch the bowls as the box warms. Ice goes runny first, while chocolate and candle wax are still solid.","Warm some ice, chocolate and candle wax slowly together. Ice goes runny first, while the chocolate and the wax are still solid."],
    ["Look at the balance. The number went up with the spoon, and stirring did not bring it down.","Weigh it and see. 100 g of water and 5 g of sugar weigh 105 g, before and after stirring."],
    ["Race a lump against crushed sugar. In the pretend race, big grains took 60 s and crushed took 40 s.","Race a lump against crushed sugar. The crushed sugar dissolves first, because more of it touches the water at once."],
    ["Both sugar cups ended with 5 g dissolved. The quick one just finished first.","Put 5 g of sugar in each of two cups and stir one. Both end with 5 g dissolved. The stirred one just finishes first."],
    ["How many dyes did the label ink show on its paper strip?","Water climbs a paper strip through a dot of black ink. It leaves a blue, a pink and a yellow band. How many dyes does the ink show?"],
    ["Stir the same powder into plain water. Hardly a bubble.","Stir baking soda into plain cool water. Hardly a bubble."],
    ["When a fizz is shut in a bag, the number does not drop at all. So no stuff has stopped existing.","When nothing can get in or out, the number on the balance stays the same. So no stuff has stopped existing."],
    ["The open cup lost 2 g, and that was gas floating off.","Yet an open tumbler of fizzy water gets a little lighter, because its gas floats off."],
    ["Pretend: 30 g of lemon juice and 5 g of soda fizz in a roomy, sealed bag. What does it all weigh afterwards?","Pretend: in a closed box, 30 g of one stuff and 5 g of another turn into something new. What does it all weigh afterwards?"],
    ["30 and 5 make 35. The bag is shut, so everything is still inside.","30 and 5 make 35. The box is closed, so everything is still inside."],
    ["A candle under a jar has plenty of wax left, and still it goes out.","A flame that gets no fresh air goes out, even with plenty of wax left."],
    ["The nail in boiled water under oil stayed clean.","An iron nail stays clean in water that has no air in it."],
    ["Ask: what does a wet nail have that a nail under oil does not?","Ask: what does a wet nail get from the air?"]]
};
module.exports = function fixText(key, data) {
  const list = FIX[key] || [];
  const walk = v => typeof v === 'string' ? list.reduce((s, [a, b]) => s.split(a).join(b), v)
    : Array.isArray(v) ? v.map(walk)
      : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : v;
  return walk(data);
};
