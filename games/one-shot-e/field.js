/* The Christmas Eve log: the night so far, what to do next, goals and a daily task. Reads the save only. */
import { fieldbook } from '../shared/fieldbook.js';

const fill = s => ({ gifts: s.gifts || [], met: s.met || [], disc: s.disc || [], ab: s.ab || {}, done: !!s.done });
const gifts = s => s.gifts.length, met = s => s.met.length, places = s => s.disc.length;
const tricks = s => ['dash', 'scarf', 'compass'].filter(k => s.ab[k]).length;

fieldbook({
  id: 'oneshote', title: 'Christmas Eve log',
  load: read => { const s = read('oneshote:save'); return s && (s.gifts || s.met) ? { ...fill(s), live: true } : fill({}); },
  onMenu: () => !!document.querySelector('.overlay.open'),
  notes: [
    [s => true, 'Sleigh down', 'Santa’s sleigh is grounded and twelve glowing gifts are scattered across the land.'],
    [s => gifts(s) >= 1, 'First gift', 'One back in the sack. The golden arrow points to the next.'],
    [s => gifts(s) >= 6, 'Halfway', 'Six found. The night is still young enough.'],
    [s => met(s) >= 10, 'Good company', 'Ten friends in your journal, and some of them know where to look.'],
    [s => gifts(s) >= 12, 'All twelve', 'Every gift is back and the sleigh can fly.'],
    [s => s.done, 'Christmas is saved', 'The land is still yours to explore.']
  ],
  next: s => [gifts(s) >= 12 ? 'The gifts are home. Finish your quests, find the places you missed and meet everyone.' : 'Gifts found: ' + gifts(s) + ' of 12. Follow the golden arrow, or ask someone.',
    'Talk to every new face. The journal keeps quests, the map and your friends together.'],
  goals: s => [
    { t: 'Find the twelve gifts', need: 12, have: gifts(s) },
    { t: 'Make 25 friends', need: 25, have: met(s) },
    { t: 'Discover 10 places', need: 10, have: places(s) },
    { t: 'Learn all three tricks', need: 3, have: tricks(s) }
  ],
  daily: [['Meet 3 new friends', met, 3], ['Find a gift', gifts, 1], ['Discover a new place', places, 1]],
  cast: [['You.', 'Whoever you choose to play tonight.'], ['Santa.', 'Grounded, and counting on you.'], ['Your journal.', 'Remembers every friend and every quest.']]
});
