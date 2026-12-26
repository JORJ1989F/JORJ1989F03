/* Rooi's road book: the winds so far, where to go next, goals, a daily task and who is on the road. Reads the save only. */
import { fieldbook } from '../shared/fieldbook.js';

const fill = s => ({ done: {}, open: [], seeds: 0, stones: 0, time: 0, ...s });
const R = [['Flower Veld', 'the Dawnwind'], ['Goldgrass Reach', 'the Rainwind'], ['The Underkloof', 'the Stonewind'], ['Twin Spans', 'the Saltwind'], ['Lostwood', 'the Leafwind'], ['Redrock Shelves', 'the Emberwind'], ['The Hollow Vale', 'the Nightwind']];
const freed = s => R.filter((_, i) => s.done[(i + 1) + '-K']?.m).length;
const exits = s => Object.values(s.done).reduce((n, d) => n + (d.m ? 1 : 0) + (d.s ? 1 : 0), 0);
const hidden = s => Object.values(s.done).filter(d => d.s).length;
const feathers = s => Object.values(s.done).reduce((n, d) => n + [1, 2, 4].filter(b => (d.f || 0) & b).length, 0);
const shown = id => { const e = document.getElementById(id); return !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; };

fieldbook({
  id: 'windhusk', title: 'Road book',
  load: read => { const all = [0, 1, 2].map(i => read('windhusk.slot' + i)).filter(Boolean).sort((a, b) => (b.when || 0) - (a.when || 0)); return all.length ? { ...fill(all[0]), live: true } : fill({}); },
  onMenu: () => shown('title') || shown('mapui'),
  notes: [
    [s => s.live, 'The still morning', 'Rooi woke because it was too quiet. King Hush had bottled the seven winds and locked them in seven keeps. One breeze was left, in the tufts of Rooi’s ears.'],
    ...R.map((r, i) => [s => !!s.done[(i + 1) + '-K']?.m, r[0], r[1][0].toUpperCase() + r[1].slice(1) + ' is out of its bottle and blowing again.']),
    [s => freed(s) >= 7, 'Seven winds', 'Everything that was still is moving.'],
    [s => hidden(s) >= 5, 'Back ways', 'You have learned that a stage can have a second gate.']
  ],
  next: s => {
    const i = R.findIndex((_, n) => !s.done[(n + 1) + '-K']?.m);
    return [i < 0 ? 'All seven winds are free. The Sky Steps and the Proving are for those who want more.' : 'Next: ' + R[i][0] + ', and the keep that holds ' + R[i][1] + '.',
      'Some stages hide a second gate. Where the map forks, or looks as if it should, look again.'];
  },
  goals: s => [
    { t: 'Free the seven winds', need: 7, have: freed(s) },
    { t: 'Find 10 hidden gates', need: 10, have: hidden(s) },
    { t: 'Gather 60 feathers', need: 60, have: feathers(s) }
  ],
  daily: [['Open a gate you have not opened', exits, 1], ['Find 2 new feathers', feathers, 2], ['Gather 30 seeds', s => s.seeds, 30]],
  cast: [['Rooi.', 'Big ears, one breeze, a long way to walk.'], ['King Hush.', 'Prefers the world quiet, and keeps the winds in bottles.'], ['The seven winds.', 'Dawn, Rain, Stone, Salt, Leaf, Ember and Night.']]
});
