/* The hollow's almanac: the story of the oak so far, which lantern is closest, goals, a daily task and neighbours. Reads the save only. */
import { fieldbook } from '../shared/fieldbook.js';
import { LANTERNS } from './js/data.js';

const fill = s => ({ friends: {}, lit: [], shipped: {}, animals: [], caught: {}, cooked: {}, stats: {}, tools: {}, gold: 0, day: 1, season: 0, year: 1, ...s });
const lit = s => s.lit.filter(Boolean).length;
const played = s => (s.year - 1) * 112 + s.season * 28 + s.day;
const hearts = s => Object.values(s.friends).reduce((a, f) => a + (f.p || 0), 0);
const prog = (s, l) => { try { return l[2](s) ? 1 : l[4] ? Math.min(.99, l[4](s) / l[3]) : 0; } catch (e) { return 0; } };
const SEASON = ['spring', 'summer', 'autumn', 'winter'];

fieldbook({
  id: 'tansy', title: 'Almanac',
  load: read => { const n = read('tansy-hollow:last') || 1; const s = read('tansy-hollow:save' + n); return s ? { ...fill(s), live: true } : fill({}); },
  onMenu: () => { const t = document.getElementById('title'); return !!t && !t.hidden; },
  notes: [
    [s => s.live, 'The notice', 'You answered it, so the old Tansy place is yours. No rent. The one condition: help light the oak.'],
    [s => lit(s) >= 1, 'The first lantern', 'One light on the hill again. Odessa remembers when all twelve burned every night.'],
    [s => lit(s) >= 4, 'A third of the oak', 'People have started looking up at it on the way home.'],
    [s => s.live && played(s) > 112, 'A whole year', 'You have seen all four seasons from your own door.'],
    [s => lit(s) >= 8, 'Two thirds', 'The hill is bright enough to find the path by.'],
    [s => lit(s) >= 12, 'Lantern Night', 'All twelve are burning.']
  ],
  next: s => {
    if (!s.live) return ['Take the farm. There are radish seeds in your pack to start with.'];
    const open = LANTERNS.map((l, i) => [l, i]).filter(([, i]) => !s.lit[i]).sort((a, b) => prog(s, b[0]) - prog(s, a[0]))[0];
    return [open ? 'Nearest lantern, “' + open[0][0] + '”: ' + open[0][1].toLowerCase() + '.' : 'The oak is full. The farm and your neighbours go on.',
      'It is ' + SEASON[s.season] + ', day ' + s.day + '. ' + (s.day >= 22 ? 'The season is ending, so check what will ripen in time before you plant.' : 'There is time yet to plant.')];
  },
  goals: s => [
    { t: 'Light the twelve lanterns', need: 12, have: lit(s) },
    ...LANTERNS.map((l, i) => ({ l, i })).filter(({ l, i }) => !s.lit[i] && l[4]).map(({ l }) => ({ t: l[1], need: l[3], have: Math.min(l[3], (() => { try { return l[4](s); } catch (e) { return 0; } })()) }))
  ],
  daily: [['Sleep through 3 more days', played, 3], ['Grow closer to your neighbours by 30 points', hearts, 30], ['Put 300 coins by', s => s.gold, 300]],
  cast: [['Odessa Quill.', 'Runs the seed shop and wrote to welcome you.'], ['Bram Tolliver.', 'Smith and carpenter.'], ['Juniper Vale.', 'Keeps the ranch.'], ['Wren Abara.', 'Beekeeper and plant collector.'], ['Pip Tolliver.', 'Nine and three quarters.'], ['Elias Marrow.', 'Fishes the lake and lent you a rod.'], ['Marigold Finch.', 'Bakes, and minds the board.'], ['Cass Renn.', 'Travelling musician.'], ['Ines Calloway.', 'Watches the stars from the old orchard.']]
});
