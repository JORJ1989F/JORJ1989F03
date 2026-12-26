/* Icebreaker Drift's ship's log: story so far, next ring, closest goals, a daily task and the crew. */
import { fieldbook } from '../shared/fieldbook.js';
import { GOALS, PAINT_NAMES, CUTTERS } from './source/src/data/goals.js';
import { CAST } from './source/src/data/story.js';
import { ZONES } from './source/src/data/zones.js';

const slot = read => Math.min(2, Math.max(0, (read('icebreaker-drift.settings') || {}).slot || 0));
const fill = m => ({ name: 'OREN', open: 1, logs: [], done: [], seen: {}, ...m, tot: m.tot || {} });
const t = (s, k) => s.tot[k] || 0;
const reward = w => { if (!w) return ''; const [kind, id] = w.split(':'); return kind === 'paint' ? (PAINT_NAMES[id] || id) + ' paint' : ((CUTTERS[id] || [id])[0]) + ' cutter'; };

fieldbook({
  id: 'icebreaker', title: 'Ship’s log', slot,
  load: read => fill(read('icebreaker-drift.slot' + slot(read)) || {}),
  onMenu: () => !!document.getElementById('hud')?.hidden,
  notes: [
    [s => !!s.seen.opening, 'The call', 'Wren is out on the ice with heaters running down. Oren takes the cutter and Tull takes the radio.'],
    [s => s.open > 1, 'Past the toll gate', 'Brisk’s gate is broken. Somebody is charging money to cross a ring nobody else dares to.'],
    [s => s.open > 2, 'The crystals', 'Cut a shard and it rings. Sister Vesper wanted them left singing.'],
    [s => s.open > 3, 'Through the wreck', 'Broken hulls and live cables: a lot of crews came this way and asked for a tow.'],
    [s => s.open > 4, 'The lamp', 'Past the gas veil, a keeper who has not slept since the drilling started.'],
    [s => t(s, 'wins') > 0, 'The lane is open', 'The route through the ring is clear, and the heart of the moon is left to itself.'],
    [s => t(s, 'tows') > 0, 'A tow for Krell', 'She said the ring was hers. Oren brought her home anyway.']
  ],
  next: s => {
    const out = [];
    if (t(s, 'wins') > 0) out.push('The lane is open. Try a harder setting, Boss Rush or Endless.');
    else { const z = ZONES[Math.min(s.open, ZONES.length) - 1]; out.push('Next: ' + z.name + '. ' + (z.tag || '') + ' It ends at ' + (z.bossName || 'its boss') + '.'); }
    out.push(s.logs.length < 5 ? 'Company logs found: ' + s.logs.length + ' of 5. Drifting shiny things are worth a shot.' : 'All five company logs are found. Read them in order.');
    return out;
  },
  goals: s => GOALS.filter((g, i) => !s.done.includes(i) && g.scope !== 'run').map(g => ({ t: g.t, need: g.n, have: Math.min(g.n, t(s, g.stat)), win: reward(g.win) })),
  daily: [
    ['Cut 120 rocks', s => t(s, 'rocks'), 120], ['Land 30 clean cuts', s => t(s, 'clean'), 30], ['Scoop up 6 plush crew', s => t(s, 'crew'), 6],
    ['Drift for 2 minutes', s => t(s, 'drift'), 120], ['Break 20 rival ships', s => t(s, 'foes'), 20], ['Shave past 15 things', s => t(s, 'shaves'), 15]
  ],
  cast: Object.values(CAST).map(c => [c.name + ', ' + c.kind + '.', c.want])
});
