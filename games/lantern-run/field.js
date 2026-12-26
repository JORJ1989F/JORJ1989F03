/* Lantern Run's journal: story so far, next lamp, closest goals, a daily task and who is who. */
import { fieldbook } from '../shared/fieldbook.js';

const fill = s => ({ started: false, seen: {}, shards: {}, ...s, cleared: s.cleared || [] });
const main = s => s.cleared.slice(0, 20);
const done = (s, i) => !!s.cleared[i];
const embers = s => main(s).reduce((a, c) => a + (c ? (c.embers || []).filter(Boolean).length : 0), 0);
const lit = s => [0, 1, 2, 3, 4].filter(w => done(s, w * 4 + 3)).length;
const KEEPERS = ['Thornback', 'Queen Rime', 'Old Basalt', 'Heron Gale', 'the keeper of the tower'];
const TIPS = ['Stomp from above and chain the stomps.', 'Ice is slippery. Start stopping early.', 'Keep your lantern high in the dark. Flare when it crowds in.', 'The wind pushes. Jump with care.', 'Belts push you along, and saws patrol. Time the jump.'];

fieldbook({
  id: 'lantern', title: 'Lamplighter’s journal',
  load: read => fill(read('lantern-run-v1') || {}),
  onMenu: () => { try { return ['Title', 'RealmMap', 'WorldMap', 'Records'].includes(Game.scene.constructor.name); } catch { return true; } },
  notes: [
    [s => s.started, 'The colours go out', 'The Hush has swallowed the Great Lantern. Wick only ever lit the bakery lamp, but a small light, kept, is never small.'],
    [s => done(s, 3), 'Thornback', 'The old beetle was charging because the Hush was so loud inside his shell. The green flame is safe, and the Hush, he says, is lonely.'],
    [s => done(s, 7), 'Queen Rime', 'She used to sing the blizzards to sleep. She heard Wick’s lantern humming through the storm.'],
    [s => done(s, 11), 'Old Basalt', 'He can feel the beat again. The Hush was someone once, who stayed too long alone in the dark.'],
    [s => done(s, 15), 'Heron Gale', 'There is a message he never delivered. He gives Wick the white flame to take it.'],
    [s => done(s, 19), 'The lamplighter', 'The Hush was a lamplighter too. Somebody went back for them.']
  ],
  next: s => {
    const i = main(s).length ? [...Array(20).keys()].find(k => !done(s, k)) : 0;
    const out = [];
    if (i == null) out.push('Every Beacon is lit. Try hard mode, or go back for embers.');
    else { const w = i >> 2; out.push('Next: realm ' + (w + 1) + ', level ' + (i % 4 + 1) + (i % 4 === 3 ? '. ' + KEEPERS[w] + ' is waiting.' : '.')); out.push(TIPS[w]); }
    const miss = [...Array(20).keys()].find(k => done(s, k) && (s.cleared[k].embers || []).filter(Boolean).length < 3);
    if (miss != null) out.push('An ember is still waiting in realm ' + ((miss >> 2) + 1) + ', level ' + (miss % 4 + 1) + '.');
    return out;
  },
  goals: s => [
    { t: 'Relight the five Beacons', need: 5, have: lit(s) }, { t: 'Find all 60 embers', need: 60, have: embers(s) },
    { t: 'Clear all 20 levels', need: 20, have: main(s).filter(Boolean).length }, { t: 'Find the five hidden shards', need: 5, have: Object.keys(s.shards).length }
  ],
  daily: [['Find 3 new embers or clear new levels', s => embers(s) + main(s).filter(Boolean).length, 3],
    ['Add 3,000 points to your best scores', s => s.cleared.reduce((a, c) => a + ((c && c.score) || 0), 0), 3000]],
  cast: [['Wick.', 'Lamplighter. Lit the bakery lamp until now.'], ['Mote.', 'The last spark of the old flame.'], ['The Elder.', 'Sends Wick out.'], ['The Keepers.', 'Thornback, Rime, Basalt and Gale, each gone silent.'], ['The Hush.', 'Not a monster. Lonely.']]
});
