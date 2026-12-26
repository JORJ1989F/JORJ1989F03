/* Millrace's notebook: story so far, next job, closest goals, a daily task and who is who. */
import { fieldbook } from '../shared/fieldbook.js';
import { PLACES, MACHINES } from './source/src/data.js';

const fill = s => ({ story: null, wins: {}, solved: 0, done: 0, ...s });
const at = s => (s.story ? Math.min(4, s.story.i) : 0);
const won = s => (s.done ? [1, 1, 1, 1, 1] : (s.story && s.story.won) || [0, 0, 0, 0, 0]);
const parts = (s, i) => (s.story?.places?.[i]?.got || []).filter(Boolean).length;
const WORDS = [
  ['The kart', 'Fenn has put the kart away a little too carefully, all over the Machine Hall. Every lock is a small experiment.'],
  ['Magpies', 'The river lights the valley from the Winding House, and Pike has let his tin magpies in. A thrown bottle top distracts them.'],
  ['The sail loft', 'Autumn, and a dry lake bed to cross. Juno builds with the wind this time.'],
  ['The boiler house', 'Winter. The next machine runs on steam and has to hold its line on ice.'],
  ['The hangar', 'First thaw. The last machine has to get over the peaks.']
];

fieldbook({
  id: 'millrace', title: 'Juno’s notebook',
  load: read => fill(read('millrace1') || {}),
  onMenu: () => (document.getElementById('ui') || {}).textContent?.trim().length > 0,
  notes: [
    [s => !!s.story || s.done > 0, 'The Year Race', 'Old Fenn will retire. Five machines, five seasons, and the winner gets the keys to Millrace. Juno mends everything here and thinks she can build a kart.'],
    ...WORDS.map((w, i) => [s => s.done > 0 || (s.story && s.story.i >= i), w[0], w[1]]),
    [s => s.done > 0, 'The keys', 'The big one sticks. Mr Pike is shown the broom, because the first job here is always sweeping.']
  ],
  next: s => {
    if (s.done) return ['The year is won. Race two players, chase your own ghost, or take a puzzle to the bench.'];
    const i = at(s), p = PLACES[i], n = parts(s, i), out = [];
    if (n < 12) out.push(p.name + ': ' + n + ' of 12 parts found. Every part you find is one more choice for ' + MACHINES[i].name + '.');
    else out.push(p.name + ' is stripped of parts. Build well and take on ' + p.race + '.');
    if (MACHINES[i].tip) out.push('For ' + p.race + ': ' + MACHINES[i].tip);
    return out;
  },
  goals: s => [
    { t: 'Win all five seasons', need: 5, have: won(s).filter(Boolean).length },
    ...(s.story ? [{ t: 'Find every part in ' + PLACES[at(s)].name, need: 12, have: parts(s, at(s)) }] : []),
    { t: 'Solve 50 puzzles', need: 50, have: Math.min(50, s.solved) }, { t: 'Solve 200 puzzles', need: 200, have: Math.min(200, s.solved) }
  ],
  daily: [['Solve 4 puzzles', s => s.solved, 4], ['Solve 8 puzzles', s => s.solved, 8], ['Solve 6 puzzles', s => s.solved, 6]],
  cast: [['Juno, beaver.', 'Mends everything. Builds the machines.'], ['Fenn.', 'Old keeper of the works, ready to hand on the keys.'], ['Barnaby Pike, stoat.', 'Has never built anything and always has a reason.']]
});
