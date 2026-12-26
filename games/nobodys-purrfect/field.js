/* The arcade passport: stamps for games tried, where to go next, goals and a daily task. Also squares off the arcade's buttons and panels. Reads saves only. */
import { fieldbook } from '../shared/fieldbook.js';

// square edges on the arcade's own buttons, menus and panels (playing cards and pieces keep their shapes)
const css = document.createElement('style');
css.textContent = 'html:root body :is(button,select,textarea,input:not([type=radio]),a.alt,.alt,.chip,.launch-card,.launch-img,#box,#box#box *){border-radius:0!important}html:root body #box *::before,html:root body #box *::after{border-radius:0!important}';
document.head.appendChild(css);

const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const SHELVES = [['arcade_solo_levels', 'solo puzzles'], ['arcade_classic_levels', 'classic games'], ['arcade_board_levels', 'board games'], ['arcade_world_levels', 'world puzzles']];
function read() {
  const played = new Set(), shelves = []; let levels = 0, best = 0;
  for (const [key, name] of SHELVES) { const m = get(key) || {}, n = Object.keys(m).length; shelves.push([name, n]); for (const [t, v] of Object.entries(m)) { played.add(t); levels += +v || 1; } }
  for (const [key, t] of [['arcade_gin_level', 'gin'], ['arcade_jewel_level', 'jewels']]) { const v = +get(key) || 0; if (v) { played.add(t); levels += v; } }
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('cabinet_best_')) { best++; played.add(k.slice(13)); } else if (k.startsWith('cabinet_')) played.add(k.slice(8)); else if (k === 'ss_save') played.add('solitaire'); } } catch (e) {}
  return { live: played.size > 0, played: played.size, levels, best, shelves };
}

fieldbook({
  id: 'purrfect', title: 'Arcade passport',
  load: () => read(),
  onMenu: () => !!document.querySelector('#box.arcade-box')?.getClientRects().length,   // the shelf of games, not a game in progress
  notes: [
    [s => true, 'Passport issued', 'One arcade, a great many tables. Every game you try leaves a stamp.'],
    [s => s.played >= 1, 'First stamp', 'A paw on the table.'],
    [s => s.played >= 5, 'Five stamps', 'You have a favourite already, whether you admit it or not.'],
    [s => s.played >= 15, 'Fifteen stamps', 'The regulars nod when you come in.'],
    [s => s.played >= 30, 'Thirty stamps', 'You know which chair is the warm one.']
  ],
  next: s => {
    const fresh = s.shelves.find(x => !x[1]);
    return [!s.live ? 'Pick any game. A short solitaire is a good first stamp.' : fresh ? 'No stamp yet from the ' + fresh[0] + '. Try one.' : 'You have been round every shelf. Go up a level in the game you like least.',
      'The search box and the shelves find a game faster than scrolling.'];
  },
  goals: s => [
    { t: 'Try 10 different games', need: 10, have: s.played },
    { t: 'Try 30 different games', need: 30, have: s.played },
    { t: 'Climb 100 levels in all', need: 100, have: s.levels },
    { t: 'Set a best time in 10 games', need: 10, have: s.best }
  ],
  daily: [['Try a game you have never played', s => s.played, 1], ['Go up 2 levels, in any games', s => s.levels, 2], ['Set a first best time somewhere new', s => s.best, 1]],
  cast: [['The house cat.', 'Runs the room. Nobody is purrfect, including the dealer.'], ['You.', 'Holding the cards.']]
});
