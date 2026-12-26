/* The bell-ringer's book: story so far, what to do next, closest goals, a daily task and who's who. Reads the save only. */
import { fieldbook } from '../shared/fieldbook.js';

const fill = s => ({ ...s, f: s.f || {}, has: s.has || {}, beat: s.beat || {}, seen: s.seen || {}, coins: s.coins || 0, notes: s.notes || 0, time: s.time || 0 });
const RINGERS = ['note_pend', 'note_eel', 'note_quilt', 'note_under', 'note_king', 'note_gutter', 'note_kiln'];
const freed = s => RINGERS.filter(k => s.f[k]).length;
const BOSSES = ['gorse', 'choir', 'plough', 'cock', 'vane', 'pend', 'eel', 'quilt', 'under', 'king', 'gutter', 'kiln', 'vane2', 'quiet'];
const fallen = s => BOSSES.filter(k => s.beat[k]).length;
const explored = s => Object.keys(s.seen).length;

fieldbook({
  id: 'unrung', title: 'Ringer’s book',
  load: read => { const s = read('unrung-bell-1'); return s ? { ...fill(s), live: true } : fill({}); },
  onMenu: () => { try { return ['title', 'menu', 'end'].includes(G.mode); } catch (e) { return false; } },   // G is the game's own global
  notes: [
    [s => s.has.lantern, 'The storm', 'Tam took the lantern and followed Bram out to the Keep, though Bram said to stay.'],
    [s => s.f.ada, 'The cells', 'Ada is out of the cells.'],
    [s => s.f.dawn, 'First dawn', 'Up the bell-rope shaft and through the cistern, into the morning.'],
    [s => s.has.oak, 'Oak Key', 'The Ochre Stair gave up its key.'],
    [s => s.has.brass, 'Brass Key', 'The Buried Granary gave up its key.'],
    [s => s.has.glass, 'Glass Key', 'Glasswind Tower gave up its key.'],
    [s => s.f.L5, 'The Belfry', 'The barrier is cut and the Chancellor’s Belfry has been climbed.'],
    [s => freed(s) >= 1, 'A Ringer free', 'The first of the Ringers is out. Others are still held.'],
    [s => s.f.odilehome, 'The kettle comes home', 'Bram has his partner back. She talks more than the bellows. He has missed it.'],
    [s => freed(s) >= 7, 'Seven Ringers', 'Every Ringer you came for is free, Ada among them.'],
    [s => s.f.L13, 'The Muffled Tower', 'You sang it open and found Vane.'],
    [s => s.f.ended, 'The bells are ringing', 'Go wherever you like.']
  ],
  next: s => {
    const out = [s.f.ended ? 'The bells are ringing. Practise any boss from the pause menu, or finish the side errands in your journal.'
      : !s.has.lantern ? 'Take the lantern. Bram is already on his way into the storm.'
      : !s.f.dawn ? 'The first night: find Bram, free Ada, and climb out by the bell-rope shaft.'
      : !s.has.oak ? 'The Ochre Stair holds the Oak Key. The journal lists the road there.'
      : !s.has.brass ? 'The Buried Granary holds the Brass Key.'
      : !s.has.glass ? 'Glasswind Tower holds the Glass Key.'
      : !s.f.L5 ? 'The Chancellor’s Belfry is next. You will need something that cuts the barrier.'
      : freed(s) < 7 ? 'Ringers freed: ' + freed(s) + ' of 7. The journal names the next one.'
      : !s.f.L13 ? 'The Muffled Tower opens to a song.'
      : 'One way is left: through the top of the Upturned Bell.'];
    out.push('Optional lines in the journal can wait; the main road goes on without them.');
    return out;
  },
  goals: s => [
    { t: 'Win the three keys', need: 3, have: ['oak', 'brass', 'glass'].filter(k => s.has[k]).length },
    { t: 'Free the seven Ringers', need: 7, have: freed(s) },
    { t: 'Beat all 14 bosses', need: 14, have: fallen(s) },
    { t: 'Ring the bells', need: 1, have: s.f.ended ? 1 : 0 }
  ],
  daily: [['Walk into 3 rooms you have not seen', explored, 3], ['Beat a boss you have not beaten', fallen, 1], ['Gather 40 coins', s => s.coins, 40]],
  cast: [['Tam.', 'You. Walked into the Keep with a stick and a borrowed light.'], ['Bram.', 'Took the good lantern into the storm. Works a forge and a fork.'], ['Ada.', 'Knows what Vane can be hurt with.'], ['Vane.', 'The Chancellor. Wants quiet.'], ['Mira.', 'Sometimes walks with you, and has views on her first act.']]
});
