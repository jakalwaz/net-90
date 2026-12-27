// Pure game rules. No DOM, no randomness: every function returns new state.
import { GRADE, LAST_DAY, MAX_FALSE_FLAGS, MONEY, RENT_DAYS, SAVE_VERSION, TRUST } from './config.js';
import { RULES } from './data/rules.js';
import { offerById, offersForDay } from './data/offers.js';
import { chooseEnding } from './endings.js';

export const VERDICTS = Object.freeze(['accept', 'negotiate', 'decline']);

const clampTrust = (n) => Math.max(0, Math.min(TRUST.max, n));

export const allLines = (offer) => [offer.from, ...offer.email, ...offer.contract, ...offer.brief];
export const issuesIn = (offer) => [...new Set(allLines(offer).map((l) => l.issue).filter(Boolean))];

export function correctVerdict(offer) {
  const issues = issuesIn(offer);
  if (issues.some((id) => RULES[id].kind === 'decline')) return 'decline';
  return issues.length ? 'negotiate' : 'accept';
}

// Flags that solve the offer: one line per trap.
export const solvingFlags = (offer) =>
  issuesIn(offer).map((id) => allLines(offer).find((l) => l.issue === id).id);

const nothing = { pay: 0, owed: 0, fixed: [], missed: [], falseFlags: 0 };

function sign(offer, { fixed, missed, falseFlags, grade, outcome }) {
  const fee = fixed.length ? offer.fixedFee : offer.fee;
  const total = Math.max(0, fee - falseFlags * MONEY.haggleCost);
  const terms = missed.map((id) => RULES[id].pays);
  const pay = terms.every((t) => t === 'now') ? total : 0;
  const owed = !pay && !terms.includes('never') ? total : 0;
  return { grade, outcome, pay, owed, fixed, missed, falseFlags };
}

function resolveNegotiation(offer, flags, right) {
  const issues = issuesIn(offer);
  const flagged = allLines(offer).filter((l) => flags.includes(l.id));
  const caught = issues.filter((id) => flagged.some((l) => l.issue === id));
  const missed = issues.filter((id) => !caught.includes(id));
  const falseFlags = flagged.filter((l) => !l.issue).length;

  if (falseFlags > MAX_FALSE_FLAGS) return { ...nothing, grade: GRADE.wrong, outcome: 'walked', falseFlags };
  if (right === 'decline' && caught.length) return { ...nothing, grade: GRADE.partial, outcome: 'ghosted', falseFlags };
  if (right === 'accept') return sign(offer, { fixed: [], missed: [], falseFlags, grade: GRADE.partial, outcome: 'haggled' });

  if (!caught.length) return sign(offer, { fixed: [], missed, falseFlags, grade: GRADE.wrong, outcome: 'nitpicked' });
  const grade = missed.length || falseFlags ? GRADE.partial : GRADE.right;
  return sign(offer, { fixed: caught, missed, falseFlags, grade, outcome: missed.length ? 'halfFixed' : 'fixed' });
}

export function resolve(offer, verdict, flags = []) {
  const right = correctVerdict(offer);
  if (verdict === 'decline') {
    const outcome = { accept: 'lostGood', negotiate: 'lostFixable', decline: 'dodged' }[right];
    const grade = { accept: GRADE.wrong, negotiate: GRADE.partial, decline: GRADE.right }[right];
    return { ...nothing, grade, outcome };
  }
  if (verdict === 'negotiate') return resolveNegotiation(offer, flags, right);
  const missed = issuesIn(offer);
  const clean = right === 'accept';
  return sign(offer, { fixed: [], missed, falseFlags: 0, grade: clean ? GRADE.right : GRADE.wrong, outcome: clean ? 'clean' : 'trapped' });
}

export const newGame = () => ({
  version: SAVE_VERSION, phase: 'morning', day: 1, index: 0,
  cash: MONEY.start, trust: TRUST.start, owed: 0,
  flags: [], log: [], pending: [], mail: [], night: null, ending: null,
});

export const currentOffer = (s) => offersForDay(s.day)[s.index];
export const isRentDay = (day) => RENT_DAYS.includes(day);
export const nextRentDay = (day) => RENT_DAYS.find((d) => d >= day);

export const toggleFlag = (s, id) => ({
  ...s,
  flags: s.flags.includes(id) ? s.flags.filter((f) => f !== id) : [...s.flags, id],
});

export function decide(s, verdict) {
  const offer = currentOffer(s);
  if (s.phase !== 'desk' || !VERDICTS.includes(verdict)) return s;
  if (verdict === 'negotiate' && !s.flags.length) return s;
  const result = resolve(offer, verdict, s.flags);
  const posted = ['clean', 'fixed', 'haggled'].includes(result.outcome);
  return {
    ...s,
    phase: 'slip',
    trust: clampTrust(s.trust + (posted ? TRUST.goodPost : 0)),
    owed: s.owed + result.owed,
    log: [...s.log, { offerId: offer.id, day: s.day, verdict, ...result }],
    pending: [...s.pending, ...result.missed.map((issue) => ({ issue, offerId: offer.id, day: s.day + RULES[issue].later.delay }))],
  };
}

export const todaysLog = (s) => s.log.filter((d) => d.day === s.day);

export function next(s) {
  const more = s.index + 1 < offersForDay(s.day).length;
  return more ? { ...s, phase: 'desk', index: s.index + 1, flags: [] } : closeDay(s);
}

function closeDay(s) {
  const earned = todaysLog(s).reduce((sum, d) => sum + d.pay, 0);
  const rent = isRentDay(s.day) ? MONEY.rent : 0;
  const cash = s.cash + earned - MONEY.nightlyBills - rent;
  return { ...s, phase: 'night', flags: [], cash, night: { opening: s.cash, earned, bills: MONEY.nightlyBills, rent } };
}

// Deliver consequences that are due. After the last day everything left lands at once.
function deliver(s, isDue) {
  const mail = s.pending.filter(isDue);
  const sum = (key) => mail.reduce((n, m) => n + RULES[m.issue].later[key], 0);
  return {
    ...s, mail,
    cash: s.cash + sum('cash'),
    trust: clampTrust(s.trust + sum('trust')),
    pending: s.pending.filter((m) => !isDue(m)),
  };
}

const finish = (s) => ({ ...s, phase: 'end', ending: chooseEnding(s) });

export function advance(s) {
  if (s.phase === 'morning') return s.trust <= 0 ? finish(s) : { ...s, phase: 'desk', index: 0, flags: [] };
  if (s.phase === 'slip') return next(s);
  if (s.phase !== 'night') return s;
  if (s.cash < 0) return finish({ ...s, mail: [] });
  if (s.day === LAST_DAY) return finish(deliver(s, () => true));
  const day = s.day + 1;
  return { ...deliver({ ...s, day, index: 0 }, (m) => m.day <= day), phase: 'morning', night: null };
}

// Saved games come from localStorage, so check the shape before trusting it.
export function isValidSave(s) {
  const phases = ['morning', 'desk', 'slip', 'night'];
  return Boolean(s) && s.version === SAVE_VERSION && phases.includes(s.phase)
    && Number.isInteger(s.day) && s.day >= 1 && s.day <= LAST_DAY
    && Number.isInteger(s.index) && Boolean(currentOffer(s))
    && [s.cash, s.trust, s.owed].every(Number.isFinite)
    && [s.flags, s.log, s.pending, s.mail].every(Array.isArray)
    && [...s.log, ...s.pending, ...s.mail].every((x) => offerById(x?.offerId))
    && s.log.every((d) => VERDICTS.includes(d.verdict) && [d.pay, d.owed].every(Number.isFinite) && [...d.fixed ?? [null], ...d.missed ?? [null]].every((id) => RULES[id]))
    && [...s.pending, ...s.mail].every((m) => RULES[m.issue])
    && (s.phase !== 'slip' || s.log.length > 0)
    && (s.phase !== 'night' || [s.night?.opening, s.night?.earned, s.night?.bills, s.night?.rent].every(Number.isFinite));
}
