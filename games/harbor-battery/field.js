/* Harbor Battery's watch log: story so far, next place, closest goals, a daily task and who is who. */
import { fieldbook } from '../shared/fieldbook.js';

const PLACES = ['Fish Quay', 'Breakwater', 'Lighthouse Rock', 'Shipyard', 'Open Storm'];
const KEEPS = ['Cork float', 'Brass whistle', 'Wool cap', 'Tide watch', 'Photograph'];
const slot = read => (read('hb_settings') || {}).slot || 0;
const fill = s => ({ places: 0, keeps: [], wins: 0, ...s, total: { sunk: 0, time: 0, runs: 0, ...(s.total || {}) } });

fieldbook({
  id: 'harbor', title: 'Watch log', slot,
  load: read => fill(read('hb_slot' + slot(read)) || {}),
  onMenu: () => (document.getElementById('ui') || {}).textContent?.trim().length > 0,
  notes: [
    [s => s.total.runs > 0 || s.places > 0, 'A dark town', 'Lights draw the machines, says Moss. Nils is still out there, so Ada will hold the harbor until he is home.'],
    [s => s.places > 0, 'One harbor light', 'The quay holds. One light is all Nils needs to steer by.'],
    [s => s.places > 1, 'The east wall', 'The breakwater wall is gone, and everyone got out.'],
    [s => s.places > 2, 'It was never the lights', 'At the lighthouse Ada learns that the town’s own siren calls the machines. Now she can choose where they come.'],
    [s => s.places > 3, 'The siren', 'Vane wanted it for himself. In the shipyard something far bigger answers it, and the power goes out.'],
    [s => s.wins > 0, 'Welcome home', 'The Undertow is down, the power is back, and Nils can see the lights.']
  ],
  next: s => {
    const out = [];
    if (s.wins > 0) out.push('The night watch is won. Try Long Watch, Boss Rush, Score Attack or the drills.');
    else out.push('Next: hold ' + PLACES[Math.min(s.places, 4)] + '.');
    const lost = KEEPS.findIndex((k, i) => !s.keeps.includes(i) && i < s.places);
    if (lost >= 0) out.push('There was a ' + KEEPS[lost].toLowerCase() + ' to be found at ' + PLACES[lost] + '. Go back and look.');
    return out;
  },
  goals: s => [
    { t: 'Hold all five places', need: 5, have: Math.min(5, s.places) }, { t: 'Find all five keepsakes', need: 5, have: s.keeps.length },
    { t: 'Sink 500 machines', need: 500, have: Math.min(500, s.total.sunk) }, { t: 'Sink 5,000 machines', need: 5000, have: Math.min(5000, s.total.sunk) },
    { t: 'Stand 25 watches', need: 25, have: Math.min(25, s.total.runs) }
  ],
  daily: [['Sink 60 machines', s => s.total.sunk, 60], ['Stand 2 watches', s => s.total.runs, 2], ['Sink 100 machines', s => s.total.sunk, 100]],
  cast: [['Ada Holm.', 'Holds the harbor.'], ['Moss.', 'Calls the shots from beside her.'], ['Nils.', 'Still out at sea.'], ['Corin Vane.', 'Wants the scrap, and the siren.'], ['The crab crew.', 'Loud, and after the whole quay.']]
});
