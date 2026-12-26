/* The star chart: what has happened, which level is next, goals, a daily task and who is in it. Reads the save only. */
import { fieldbook } from '../shared/fieldbook.js';

const fill = s => ({ clr: s.clr || {}, med: s.med || {} });
const cleared = s => Object.values(s.clr).filter(Boolean).length;
const gold = s => Object.values(s.med).filter(m => m >= 3).length;
const medals = s => Object.values(s.med).reduce((a, m) => a + (+m || 0), 0);
const bosses = s => [4, 9, 14, 19, 24, 29].filter(i => s.clr[i]).length;

fieldbook({
  id: 'bang', title: 'Star chart',
  load: read => { const s = read('bang-prog-v1'); return s && s.clr ? { ...fill(s), live: cleared(fill(s)) > 0 } : fill({}); },
  onMenu: () => { const h = document.getElementById('home'); return !!h && !h.classList.contains('off'); },
  notes: [
    [s => true, 'The stars fell', 'One exclamation mark looked up, saw the sky empty, and said it would bring them back.'],
    [s => bosses(s) >= 1, 'First boss', 'It said the stars were its own. They are not.'],
    [s => cleared(s) >= 15, 'Halfway', 'Fifteen levels behind you.'],
    [s => bosses(s) >= 3, 'Three bosses down', 'Half of the hoarders have let go.'],
    [s => bosses(s) >= 6, 'Every star is home', 'The sky is full again. One more?']
  ],
  next: s => {
    let i = 0; while (i < 30 && s.clr[i]) i++;
    return [i >= 30 ? 'All 30 levels are clear. Go back for the gold medals.' : 'Next: level ' + (i + 1) + ([4, 9, 14, 19, 24, 29].includes(i) ? ', a boss.' : '.'),
      'A gold medal asks for no deaths and a quick run. Learn the level first, then hurry.'];
  },
  goals: s => [
    { t: 'Clear all 30 levels', need: 30, have: cleared(s) },
    { t: 'Beat the 6 bosses', need: 6, have: bosses(s) },
    { t: 'Gold on 10 levels', need: 10, have: gold(s) },
    { t: 'Gold on every level', need: 30, have: gold(s) }
  ],
  daily: [['Clear a new level', cleared, 1], ['Earn 2 more medal points (bronze 1, silver 2, gold 3)', medals, 2]],
  cast: [['Bang.', 'One exclamation mark, and whichever hero you dress it as.'], ['The bosses.', 'Six of them, sitting on stars that are not theirs.'], ['The stars.', 'Fallen, and waiting.']]
});
