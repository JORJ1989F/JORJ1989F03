/* Ember Sky's war diary: story so far, next sortie, closest goals, a daily task and who is on the net. */
import { fieldbook } from '../shared/fieldbook.js';

const T = [['kilo', 'Kilo Ridge', 'Dry hills at dusk'], ['frost', 'Frostline', 'Polar night under the aurora'], ['tide', 'Tidewall', 'Storm coast at first light']];
const fill = s => ({ ...s, at: s.at || {}, best: s.best || {}, al: s.al || [0], wl: s.wl || 0 });
const at = (s, id) => Math.min(10, s.at[id] || 0);
const flown = s => T.reduce((a, t) => a + at(s, t[0]), 0) + (s.al[0] || 0) + s.wl;
const scores = s => Object.values(s.best).reduce((a, v) => a + (+v || 0), 0);

fieldbook({
  id: 'ember', title: 'War diary',
  load: read => { const s = read('ember-sky-1'); return s ? { ...fill(s), live: true } : fill({}); },
  onMenu: () => !!document.getElementById('ui')?.children.length,
  notes: [
    [s => s.live, 'First call-up', 'Dry hills at dusk, one helicopter and a town under the guns. Command wants the line at Kilo Ridge held.'],
    [s => at(s, 'kilo') >= 5, 'Half the ridge', 'Five sorties in. The radio has stopped asking whether you can fly.'],
    [s => at(s, 'kilo') >= 10, 'The ridge holds', 'Command is moving you north to Frostline, where the night does not end. They are tougher there.'],
    [s => at(s, 'frost') >= 10, 'Under the aurora', 'The polar line held in the dark. One coast is left.'],
    [s => at(s, 'tide') >= 10, 'All three secure', 'The storm coast is yours. All three theatres held.'],
    [s => (s.al[0] || 0) >= 1, 'The other side', 'From their cockpit the walls and the guns look different.'],
    [s => (s.al[0] || 0) >= 12, 'Both sides flown', 'Twelve missions for the visitors. You know what they saw.']
  ],
  next: s => {
    const i = T.findIndex(t => at(s, t[0]) < 10);
    const out = [i < 0 ? 'All three theatres are secure. Try the other side, or a harder setting.' : 'Next: ' + T[i][1] + ', phase ' + (at(s, T[i][0]) + 1) + ' of 10. ' + T[i][2] + '.'];
    out.push('Protect the buildings: what is left standing counts toward your bonus, and so does finishing quickly.');
    return out;
  },
  goals: s => [...T.map(t => ({ t: 'Secure ' + t[1], need: 10, have: at(s, t[0]) })), { t: 'Fly all 12 missions for the other side', need: 12, have: s.al[0] || 0 }],
  daily: [['Fly one new mission or set a better score', s => flown(s) * 1000 + Math.min(999, scores(s)), 1], ['Add 2,000 points to your best scores', scores, 2000]],
  cast: [['You.', 'Gunship pilot.'], ['Command.', 'Moves you where the line is thinnest.'], ['The visitors.', 'Not from here. You can fly for them too.']]
});
