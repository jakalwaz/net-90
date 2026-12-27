// Offer data, in the order it reaches your desk.
//
// A line is plain text, or [text, ruleId] when it carries a trap. Contract clauses are
// [heading, text, ruleId?]. If two lines contradict each other, tag both: flagging either counts.
// `fee` is what the contract pays as written, `fixedFee` what it pays once negotiated.
import { EARLY_OFFERS } from './offers-early.js';
import { LATE_OFFERS } from './offers-late.js';

const line = (prefix) => (raw, i) => {
  const [text, issue = null] = Array.isArray(raw) ? raw : [raw];
  return { id: `${prefix}${i}`, text, issue };
};

const clause = ([heading, text, issue = null], i) => ({ id: `c${i}`, heading, text, issue });

const build = (raw) => {
  const docs = {
    from: line('f')(raw.from, 0),
    email: raw.email.map(line('e')),
    contract: raw.contract.map(clause),
    brief: (raw.brief ?? []).map(line('b')),
  };
  return Object.freeze({ ...raw, ...docs, fixedFee: raw.fixedFee ?? raw.fee });
};

export const OFFERS = Object.freeze([...EARLY_OFFERS, ...LATE_OFFERS].map(build));

export const offersForDay = (day) => OFFERS.filter((o) => o.day === day);
export const offerById = (id) => OFFERS.find((o) => o.id === id);
