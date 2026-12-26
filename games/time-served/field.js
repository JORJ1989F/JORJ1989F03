/* Case notes: the story of your sentence so far, what matters next, goals, a daily task and who is waiting. Reads the quick-save only. */
import { fieldbook } from '../shared/fieldbook.js';

const fill = s => ({ family: [], npcRel: {}, meters: {}, char: {}, money: 0, creditDays: 0, writeups: 0, sentenceDays: 0, t: 0, ...s });
const days = s => Math.floor(s.t / 1440);
const friends = s => Object.values(s.npcRel).filter(v => v >= 70).length;
const close = s => s.family.filter(f => f.bond >= 60).length;
const inmate = s => s.live && s.role !== 'guard';

fieldbook({
  id: 'timeserved', title: 'Case notes',
  load: read => { const d = read('ts_save'); return d && d.S ? { ...fill(d.S), live: true } : fill({}); },
  onMenu: () => { const t = document.getElementById('title'); return !!t && t.getClientRects().length > 0 && getComputedStyle(t).visibility !== 'hidden'; },
  notes: [
    [s => inmate(s), 'The case', 'The charge, the court and what you choose there set how long this will take.'],
    [s => inmate(s) && s.sentenceDays > 0, 'Sentenced', 'The judge has spoken. From here the days are counted.'],
    [s => inmate(s) && days(s) >= 7, 'First week', 'You know when the lights go out and who to leave alone.'],
    [s => inmate(s) && !!s.job, 'A job', 'Work gives the week a shape, and pay on Friday.'],
    [s => inmate(s) && days(s) >= 30, 'One month', 'People outside have had a month of getting used to you being gone.'],
    [s => inmate(s) && days(s) >= 180, 'Half a year', 'You have stopped counting in hours.'],
    [s => inmate(s) && s.released, 'Out', 'The gate is behind you.']
  ],
  next: s => {
    if (!s.live) return ['Start a sentence, or work a shift as an officer. Quick-save once inside and this book keeps your place.', 'Ask for a lawyer early. In a felony case you are entitled to one even if you cannot pay.'];
    if (s.role === 'guard') return ['You are on the officer’s side of the door. Do the counts on time and write honestly.'];
    if (s.released) return ['You are out. Start another sentence and choose differently in court.'];
    const low = s.family.slice().sort((a, b) => a.bond - b.bond)[0];
    return [!s.job ? 'Ask for a job. It pays, and it fills the day.' : 'Keep the job and keep your write-ups at zero.',
      low ? low.name + ' is drifting furthest. A call or a letter costs less than you think.' : 'Stay in touch with home.'];
  },
  goals: s => inmate(s) ? [
    { t: 'Serve your time', need: Math.max(1, s.sentenceDays), have: s.released ? Math.max(1, s.sentenceDays) : days(s) },
    { t: 'Keep three people at home close', need: 3, have: close(s) },
    { t: 'Earn 30 days of credit', need: 30, have: Math.round(s.creditDays) },
    { t: 'Make two real friends inside', need: 2, have: friends(s) }
  ] : [],
  daily: [['Serve 7 more days', days, 7], ['Add 20 points of family closeness', s => Math.round(s.family.reduce((a, f) => a + f.bond, 0)), 20], ['Put $10 on your account', s => Math.round(s.money), 10]],
  cast: [['Carol.', 'Your mother. Forty-five minutes away.'], ['Marcus.', 'Your brother. A three hour drive.'], ['Jordan.', 'Your partner. Close by, but without a car.'], ['Riley.', 'Your daughter, away at college.'], ['Ray.', 'Your uncle. Has money and has been refused a visit.']]
});
