import { CURSED_DEALS, GRADE, MONEY } from './config.js';
import { RULES } from './data/rules.js';

export const ENDINGS = Object.freeze({
  evicted: { won: false, stamp: 'Evicted', title: 'You could not make rent.', text: 'Mr Grubb changes the locks. He keeps the ring light "for the hallway".' },
  cancelled: { won: false, stamp: 'Cancelled', title: 'Nobody believes you any more.', text: 'Your audience left. The last comment is an advert for someone else.' },
  cursed: { won: true, stamp: 'Everywhere', title: 'You made rent. So did your face.', text: 'You kept the flat, but brands now own versions of you. You see one at the dentist. It waves.' },
  scraped: { won: true, stamp: 'Just about', title: 'You made rent, just about.', text: 'The flat is yours for another month. Dinner is pre-soaked cereal.' },
  booked: { won: true, stamp: 'Booked', title: 'You are booked and paid.', text: 'Rent is covered and brands have started sending cleaner contracts. They are a little afraid of you.' },
  perfect: { won: true, stamp: 'Untouchable', title: 'You read every single word.', text: 'Not one bad clause got past you. Somewhere, a brand lawyer lights a mildly haunted candle in your honour.' },
});

export function chooseEnding({ cash, trust, log }) {
  if (cash < 0) return 'evicted';
  if (trust <= 0) return 'cancelled';
  if (log.every((d) => d.grade === GRADE.right)) return 'perfect';
  const haunted = log.filter((d) => d.missed.some((id) => RULES[id].haunts)).length;
  if (haunted >= CURSED_DEALS) return 'cursed';
  return cash >= MONEY.comfortable ? 'booked' : 'scraped';
}
