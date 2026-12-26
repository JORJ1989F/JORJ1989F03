/* Ironbeam Rescue's site book: story so far, next floor, closest goals, a daily task and the crew. */
import { fieldbook } from '../shared/fieldbook.js';
import { LEVELS } from './source/src/data/levels.js';

const PLACES = ['Street Hoarding', 'Tenth Floor', 'Crane Deck', 'Spire', 'Storm Top', 'After Hours'];
/* the game does not record which of its three save slots is open, so use the one with the most play time */
const pick = read => [0, 1, 2].map(i => ({ i, s: read('ibr_slot' + i) })).filter(x => x.s).sort((a, b) => (b.s.t || 0) - (a.s.t || 0))[0];
const fill = s => ({ lv: {}, seen: {}, rivets: 0, t: 0, ...s });
const done = (s, l) => !!s.lv[l.id];
const secrets = s => Object.values(s.lv).reduce((a, r) => a + (r.sec ? r.sec.reduce((x, y) => x + y, 0) : 0), 0);
const main = LEVELS.filter(l => !l.id.startsWith('6-'));

fieldbook({
  id: 'ironbeam', title: 'Site book', slot: read => (pick(read) || {}).i || 0,
  load: read => fill((pick(read) || {}).s || {}),
  onMenu: () => (document.getElementById('ui') || {}).textContent?.trim().length > 0,
  notes: [
    [s => !!s.seen.p1, 'Hobnail broke loose', 'He has the crew. Nell goes up after them, and Otis lights the lamps for her.'],
    [s => !!s.seen.p2, 'One down', 'Barnaby Stroud is safe and would like it written that he did the rescuing. Four to find.'],
    [s => !!s.seen.p3, 'A snapped brake', 'Mags says Hobnail is not mean. He cannot stop, and somebody has to stop him.'],
    [s => !!s.seen.p4, 'One floor, then one more', 'It is a long way up. Ivo keeps Nell climbing. Barnaby stays with his hat.'],
    [s => !!s.seen.p5, 'Above the weather', 'Dov is up there with Hobnail. Bea asks Nell to bring them both home.'],
    [s => !!s.seen.end, 'The beam holds', 'Everybody walks home together, and the tea is getting cold.']
  ],
  next: s => {
    const out = [];
    const open = LEVELS.find(l => !done(s, l));
    if (open) out.push('Next floor: ' + open.name + ' (' + PLACES[+open.id[0] - 1] + ').');
    else out.push('Every floor is climbed. Go back for secrets and no-hit stars.');
    const missed = LEVELS.find(l => done(s, l) && (s.lv[l.id].sec || []).reduce((a, v) => a + v, 0) < 3);
    if (missed) out.push('A secret is still hiding in ' + missed.name + '.');
    return out;
  },
  goals: s => [
    ...PLACES.map((p, i) => { const list = LEVELS.filter(l => l.id.startsWith((i + 1) + '-')); return { t: 'Climb all of ' + p, need: list.length, have: list.filter(l => done(s, l)).length }; }),
    { t: 'Find 40 secrets', need: 40, have: Math.min(40, secrets(s)) },
    { t: 'Climb every main floor without a hit', need: main.length, have: main.filter(l => s.lv[l.id] && s.lv[l.id].nohit).length }
  ],
  daily: [['Collect 40 rivets', s => s.rivets, 40], ['Collect 80 rivets', s => s.rivets, 80], ['Collect 60 rivets', s => s.rivets, 60]],
  cast: [['Nell.', 'Riveter. Goes up.'], ['Otis.', 'Lights the lamps along the way.'], ['Hobnail.', 'Broke loose with a snapped brake and cannot stop.'], ['Barnaby Stroud.', 'Claims the credit.'], ['Mags, Ivo and Bea.', 'Know what is really going on, floor by floor.'], ['Dov.', 'At the top, holding the beam.']]
});
