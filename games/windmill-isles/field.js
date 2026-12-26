/* Windmill Isles' beast keeper's journal: story so far, next step, closest goals, a daily task and who is who. */
import { fieldbook } from '../shared/fieldbook.js';

/* [chapter, step, tip], in the game's own order */
const STEPS = [[0,"Pick up what the sea left you","Walk close and press {interact}."],[0,"Make a Flint Axe","Open the bag with {bag}. Tap the axe."],[0,"Something is crying up the path","Hold {interact} to cut the wire."],[0,"Put up a Job Board on the flat ground","Build with {build}. The goat will help you gather."],[0,"Give the goat a place to work","Place a Forage Basket. Then watch."],[0,"Clouds are coming. Build a room with a roof","Floor, walls, roof. Fire and bed inside."],[0,"Get inside and last out the storm","Stay under a roof, near the fire."],[0,"Win over a second beast","Bring its food. Walk, do not run. Then give a tag."],[0,"Let the beasts stock the town","Beasts pick jobs from the board by themselves."],[0,"Play the stones at the Gull Cairn","Touch the tall one. Then ring them in its order."],[0,"At low tide, walk out to the wreck","The road shows when the tide is out."],[0,"Raise the windmill","It turns when the wind blows."],[1,"Find the teahouse the voice spoke of","Follow the west road."],[1,"Dig clay and build a kiln","Clay banks sit between the terraces."],[1,"Fire bricks and make a better pick","A stoking beast keeps the kiln hot."],[1,"Earn the trust of a hill beast","Hill beasts like tea leaf and mushroom."],[1,"Weave a Ridge Kite","Build a loom. Wool or fibre makes cloth."],[1,"Glide from the Kite Post to the far post","Jump on the post. The wind lifts you. Hold {jump}."],[1,"Break the cages at Wirecutter Camp","Go in at night, or go in with friends."],[1,"Play the stones at the Fern Cairn","Listen first. Then ring them in order."],[1,"They are coming for the town. Hold it","Guard beasts fight beside you."],[2,"Make a Shade Hat before the salt","Noon there can kill. Travel early or late."],[2,"Smelt copper","Break green stones with the Fired Pick."],[2,"Empty Bleach Camp","Salt gales hide you. They hide them too."],[2,"Be at Noon House when the shadows vanish","The door only opens near noon."],[2,"Play the stones at the Glass Cairn","Five notes this time."],[2,"Calm Old Brine at the Mirror","Bring six melons. Dodge the charge. Then offer one."],[3,"Sew a Fur Coat","Comb a woolly beast each day. Hide makes leather."],[3,"Follow the wind bells to the lodge","In whiteout, walk toward the ringing."],[3,"Build a forge and smelt iron","Red stones. You need the Copper Pick."],[3,"Free the beasts at Pelt Camp","They hear running on snow."],[3,"Play the stones at the Snow Cairn","Six notes. The wind will talk over them."],[3,"Keep the lodge fire lit until dawn","Feed the fire. Keep your beasts close."],[4,"Make an Ash Mask","When birds go quiet, get behind stone."],[4,"Set the four marks in the Ranch Gate","Gull, Fern, Glass and Snow."],[4,"Walk into the ranch","The road goes through the wall of the cone."],[4,"Find what the first settlers wrote","Look in the long house."],[4,"Face Marrick at the stockade","He whistles before he charges."],[4,"Go to the Asking Stones","Open your hands. Let them choose."]];
const slots = read => [0, 1, 2, 3].map(i => read('wi_slot' + i)).filter(Boolean).sort((a, b) => (b.when || 0) - (a.when || 0));
const fill = s => ({ goal: 0, day: 1, flags: {}, beasts: [], ...s });
const g = s => Math.min(s.goal || 0, STEPS.length);
const past = n => s => g(s) > n;
const first = ch => STEPS.findIndex(x => x[0] === ch);
const inCh = ch => STEPS.filter(x => x[0] === ch).length;

fieldbook({
  id: 'windmill', title: 'Keeper’s journal',
  load: read => { const s = slots(read)[0]; return s ? { ...fill(s), live: true } : fill({}); },
  onMenu: () => !!document.getElementById('hud')?.classList.contains('off') || !document.getElementById('hud'),
  notes: [
    [s => s.live, 'Washed up', 'The boat broke up in the dark. Your boots came with you, and all you want is a warm place to stay.'],
    [past(2), 'Wire on the path', 'Somebody is setting traps here. The goat you freed has decided to stay close.'],
    [past(first(1) - 1), 'A voice from the hill', 'When the sail turns, Odile answers. She has watched that hill for nine years.'],
    [past(first(1)), 'The blue cup', 'The teahouse still has what her family left. Wire traps mean Marrick, and he sells what he catches.'],
    [past(first(2) - 1), 'You held', 'Lights came up the west road and everyone rang home. Odile says her people never held.'],
    [past(first(3) - 1), 'What they sold', 'Old Brine lowers his head to your hand. Odile knew him as a calf. Her family sold beasts to pay for winter.'],
    [past(first(4) - 1), 'Marrick', 'The longest night ends with everyone breathing. Marrick was Odile’s brother, and he never came back in.'],
    [past(STEPS.length - 1), 'No fences', 'The ranch is inside the mountain. There were never fences there.']
  ],
  next: s => {
    const step = STEPS[g(s)];
    return step ? ['Next: ' + step[1] + '.', step[2]] : ['The story is told. Build, tame and wander as you like.'];
  },
  goals: s => [
    ...[0, 1, 2, 3, 4].map(ch => ({ t: 'Finish chapter ' + (ch + 1), need: inCh(ch), have: Math.max(0, Math.min(inCh(ch), g(s) - first(ch))) })).filter(x => x.have < x.need).slice(0, 2),
    { t: 'Look after four beasts', need: 4, have: Math.min(4, (s.beasts || []).length) }, { t: 'See day 30', need: 30, have: Math.min(30, s.day) }
  ],
  daily: [['Move the story on two steps, or live two island days', s => g(s) + s.day, 2], ['Live three island days', s => s.day, 3]],
  cast: [['You.', 'Came off a broken boat with your boots.'], ['The goat.', 'First friend on the island.'], ['Odile.', 'Speaks from the mill. Left long ago.'], ['Marrick.', 'Sets wire.'], ['Old Brine.', 'The bull at the Mirror.']]
});
