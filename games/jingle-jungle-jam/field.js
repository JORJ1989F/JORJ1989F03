/* The sleigh log: the chase so far, the next run, goals, a daily task and the team. Reads the save only. */
import { fieldbook } from '../shared/fieldbook.js';

const fill = s => ({ results: s.results || {}, unlocked: s.unlocked || 0 });
const W = [['Candy Cane Forest', 'Big Gumdrop'], ['Frozen Lake Ferry', 'Sir Icicle'], ['Gingerbread Village', 'Baron Gingerbrute'], ['Mall of Madness', 'Manager Mannequin'], ['North Pole Workshop', 'the Grumble King']];
const done = s => Object.keys(s.results).length;
const sum = (s, k) => Object.values(s.results).reduce((a, r) => a + (+r[k] || 0), 0);
const boss = (s, w) => !!s.results['w' + (w + 1) + 'l4'];
const bosses = s => W.filter((_, i) => boss(s, i)).length;

fieldbook({
  id: 'jingle', title: 'Sleigh log',
  load: read => { const s = read('jingle-jungle-jam-save-v1'); return s ? { ...fill(s), live: done(fill(s)) > 0 } : fill({}); },
  onMenu: () => !!document.querySelector('#ui .screen'),
  notes: [
    [s => true, 'The bell is gone', 'A snowman, an elf, a reindeer and three very different Santas set off after the Golden Sleigh Bell.'],
    ...W.map((w, i) => [s => boss(s, i), w[0], (i < 4 ? w[1] + ' is out of the way.' : 'The Grumble King is beaten. The bell is home and the North Pole rings again.')])
  ],
  next: s => {
    const i = Math.min(s.unlocked, 19), w = Math.floor(i / 4), n = (i % 4) + 1;
    return [done(s) >= 20 ? 'Every run is finished. Go back for the ornaments, the M-E-R-R-Y letters and the secret rooms.' : 'Next: ' + W[w][0] + ', ' + (n === 4 ? 'the boss: ' + W[w][1] + '.' : 'run ' + n + ' of 4.'),
      'Try another hero on a stage you have cleared. The reindeer glides and the Big Jolly breaks floors, so each finds different things.'];
  },
  goals: s => [
    { t: 'Finish all 20 runs', need: 20, have: done(s) },
    { t: 'Beat the 5 bosses', need: 5, have: bosses(s) },
    { t: 'Find all 45 golden ornaments', need: 45, have: sum(s, 'ornaments') },
    { t: 'Collect 25 M-E-R-R-Y letters', need: 25, have: sum(s, 'letters') }
  ],
  daily: [['Finish a run you have not finished', done, 1], ['Find 2 more golden ornaments', s => sum(s, 'ornaments'), 2], ['Collect 2 more letters', s => sum(s, 'letters'), 2]],
  cast: [['Frosty.', 'Rolls, and turns into a giant snowball.'], ['Pip the Elf.', 'Double jump and a candy-cane hook.'], ['Rudy.', 'Fastest on the team, with a glide.'], ['The Santas.', 'Mall Santa, Santa Claus and Big Jolly. They do not agree on much.'], ['The Grumble King.', 'Has the bell.']]
});
