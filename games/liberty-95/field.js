/* Liberty ’95's logbook: the job so far, who is next, closest goals, a daily task and the regulars. */
import { fieldbook } from '../shared/fieldbook.js';

const JOBS = [['A Tuna in Trouble', 'Vinny Tuna'], ['Package? What Package?', 'Misty Malone'], ['The Debt Collector', 'Big Sal'], ['Pizza, Pizza, Panic', 'Joey Slices'], ['The Wrong Suitcase', 'Misty Malone'],
  ['A Little Tow Job', 'Big Sal'], ['Radio Silence', 'DJ Gravy'], ['The Great Escape', 'Vinny Tuna'], ['Shark Week', 'Captain Cuff'], ['A Very Small Heist', 'Big Sal'],
  ['The Mayor’s Lunch', 'Joey Slices'], ['Rival Delivery Service', 'Misty Malone'], ['The Art of the Deal', 'Vinny Tuna'], ['Night Shift', 'DJ Gravy'], ['No Questions Asked', 'Big Sal'],
  ['Road Trip-ish', 'Joey Slices'], ['The Long Way Round', 'Misty Malone'], ['Fishy Business', 'Captain Cuff'], ['The Big Mix-Up', 'Vinny Tuna'], ['Five-Star Service', 'Joey Slices'],
  ['The Setup', 'Big Sal'], ['City Hall Shuffle', 'Misty Malone'], ['All the King’s Men', 'Vinny Tuna'], ['The Big Score', 'Big Sal']];
const fill = s => ({ mission: 0, cash: 125, ...s });
const m = s => Math.min(24, Math.max(0, s.mission || 0));

fieldbook({
  id: 'liberty', title: 'Cab 12 logbook',
  load: read => { const s = read('liberty95-save'); return s ? { ...fill(s), live: true } : fill({}); },
  onMenu: () => !!document.getElementById('title-screen')?.getClientRects().length,
  notes: [
    [s => s.live, 'Cab 12, 1995', 'Charleston, a tired taxi and Vinny Tuna’s lucky briefcase. It seemed like one job.'],
    [s => m(s) >= 5, 'On first names', 'Vinny, Misty, Big Sal and Joey now ask for Cab 12. That is not entirely good news.'],
    [s => m(s) >= 10, 'City Hall orders lunch', 'The work has moved up the hill. The mayor is “not in” and hungry.'],
    [s => m(s) >= 15, 'The long way round', 'Misty knows the routes with fewer police. Captain Cuff is learning them too.'],
    [s => m(s) >= 20, 'The setup', 'A witness with a houseplant, an envelope for the steps and Vinny calling everyone together.'],
    [s => m(s) >= 24, 'The meter stops', 'All 24 jobs done. Charleston can find another cab, if it likes.']
  ],
  next: s => m(s) >= 24 ? ['Every job is done. Take taxi shifts for cash.'] : ['Job ' + (m(s) + 1) + ' of 24: ' + JOBS[m(s)][0] + ', for ' + JOBS[m(s)][1] + '.', 'Police interest climbs every fifth job. Keep the car in one piece and know your exits.'],
  goals: s => [{ t: 'Finish all 24 jobs', need: 24, have: m(s) }, { t: 'Finish this run of five', need: 5, have: m(s) >= 24 ? 5 : m(s) % 5 },
    { t: 'Have $1,000 in the glovebox', need: 1000, have: Math.min(1000, s.cash) }, { t: 'Have $5,000 in the glovebox', need: 5000, have: Math.min(5000, s.cash) }],
  daily: [['Earn $300', s => s.cash, 300], ['Finish 2 jobs', s => m(s), 2], ['Earn $500', s => s.cash, 500]],
  cast: [['Vinny Tuna.', 'Loses things that matter to him.'], ['Misty Malone.', 'Sends ordinary parcels that are not.'], ['Big Sal.', 'Borrows cars.'], ['Joey Slices.', 'Pizza, and special deliveries.'], ['DJ Gravy.', 'Works nights.'], ['Captain Cuff.', 'Watches the docks.']]
});
