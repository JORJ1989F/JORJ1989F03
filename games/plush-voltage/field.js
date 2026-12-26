/* Biscuit's notebook: the workshop story, which game to try next, goals and a daily task. Reads the save only. */
import { fieldbook } from '../shared/fieldbook.js';

// the same rule table as the game: [points per extra teddy (0 = never), vacuum 0 none / 1 bounces / 2 unstoppable, plushies shoot]
const G = [[1000, 0, true], [1000, 1, true], [1000, 2, true], [2000, 0, true], [2000, 1, true], [2000, 2, true], [0, 0, true], [0, 1, true], [0, 2, true], [1000, 2, false], [1000, 1, false], [1000, 0, false]];
const tell = ([bonus, chaser, shoot]) => [shoot ? 'the plushies shoot' : 'the plushies do not shoot', ['no Gobbler', 'a Gobbler you can bounce back', 'a Gobbler nothing stops'][chaser], bonus ? 'an extra teddy every ' + bonus : 'no extra teddies'].join(', ');
const played = s => Object.values(s.best).filter(v => v > 0).length;
const top = s => Math.max(0, ...Object.values(s.best).map(Number));
const total = s => Object.values(s.best).reduce((a, v) => a + (+v || 0), 0);
const EASY = [12, 1, 4, 7, 11, 2, 5, 8, 10, 3, 6, 9];
const shown = id => { const e = document.getElementById(id); if (!e || !e.getClientRects().length) return false; const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.opacity !== '0'; };

fieldbook({
  id: 'voltage', title: 'Biscuit’s notebook',
  load: read => { const best = read('plushvoltage.best') || {}; const s = { best }; s.live = played(s) > 0; return s; },
  onMenu: () => shown('s-title') || shown('s-select') || shown('s-over'),
  notes: [
    [s => true, 'The surge', 'A power surge has sent the workshop’s stuffed animals haywire. Biscuit the bear is going through the electric maze.'],
    [s => top(s) >= 500, 'First wing', 'The ducks are calmer. There are foxes further on.'],
    [s => top(s) >= 2000, 'Deep in the workshop', 'Biscuit has learned that a wire does his work for him if a plushie walks into it.'],
    [s => top(s) >= 5000, 'Seasoned bear', 'The toys change colour and species. Biscuit does not stop.'],
    [s => played(s) >= 12, 'Every rule', 'All twelve ways of playing have a score on them.']
  ],
  next: s => {
    const n = EASY.find(i => !(s.best['g' + i] > 0));
    return [n ? 'Try Game ' + n + ': ' + tell(G[n - 1]) + '.' : 'All twelve have a score. Beat your weakest.',
      'Fire one shot, then move. Luring two plushies into a wall is worth more than chasing one.'];
  },
  goals: s => [
    { t: 'Score in all twelve games', need: 12, have: played(s) },
    { t: 'Score 5,000 in one run', need: 5000, have: Math.min(5000, top(s)) },
    { t: 'Score 10,000 in one run', need: 10000, have: Math.min(10000, top(s)) }
  ],
  daily: [['Score in a game you have not scored in', played, 1], ['Add 500 points to your best scores', total, 500]],
  cast: [['Biscuit.', 'A teddy bear with one shot at a time.'], ['The plushies.', 'Ducks, foxes, bunnies, frogs, piglets, turtles, kittens and elephants, all overcharged.'], ['The Gobbler.', 'A runaway vacuum that comes for anyone who lingers.']]
});
