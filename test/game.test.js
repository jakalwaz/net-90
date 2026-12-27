import test from 'node:test';
import assert from 'node:assert/strict';
import { GRADE, LAST_DAY, MONEY } from '../js/config.js';
import { ENDINGS } from '../js/endings.js';
import { RULES } from '../js/data/rules.js';
import { OFFERS, offersForDay } from '../js/data/offers.js';
import * as E from '../js/engine.js';

// Plays a whole run. `strategy(offer)` returns [verdict, flags].
function play(strategy) {
  let s = E.newGame();
  while (s.phase !== 'end') {
    if (s.phase === 'desk') {
      const [verdict, flags = []] = strategy(E.currentOffer(s));
      s = E.decide(flags.reduce(E.toggleFlag, s), verdict);
      assert.equal(s.phase, 'slip');
    } else {
      s = E.advance(s);
    }
    assert.ok(E.isValidSave(s) || s.phase === 'end', `save should be valid in ${s.phase}`);
  }
  return s;
}
const solve = (o) => [E.correctVerdict(o), E.correctVerdict(o) === 'negotiate' ? E.solvingFlags(o) : []];
const won = (s) => ENDINGS[s.ending].won;

test('every offer is solvable with rules already introduced', () => {
  assert.equal(new Set(OFFERS.map((o) => o.id)).size, OFFERS.length);
  for (const o of OFFERS) {
    for (const id of E.issuesIn(o)) {
      assert.ok(RULES[id], `${o.id}: unknown rule ${id}`);
      assert.ok(RULES[id].day <= o.day, `${o.id}: ${id} is used before it is taught`);
    }
    const best = E.resolve(o, ...solve(o));
    assert.equal(best.grade, GRADE.right, o.id);
    assert.deepEqual(best.missed, []);
    const others = E.VERDICTS.filter((v) => v !== E.correctVerdict(o));
    for (const v of others) assert.notEqual(E.resolve(o, v, ['f0']).grade, GRADE.right, `${o.id}: ${v} should not also be right`);
  }
});

test('either side of a contradiction counts as catching it', () => {
  for (const o of OFFERS.filter((x) => E.correctVerdict(x) === 'negotiate' && E.issuesIn(x).length === 1)) {
    for (const l of E.allLines(o).filter((x) => x.issue)) {
      assert.equal(E.resolve(o, 'negotiate', [l.id]).grade, GRADE.right, `${o.id} ${l.id}`);
    }
  }
});

test('untagged lines contain no accidental traps', () => {
  const smells = /perpetu|irrevocable|unlimited|no extra fee|at no |Net (3[1-9]|[4-9]\d|\d{3})|performance goal|12 months|any food/i;
  for (const o of OFFERS) {
    for (const l of E.allLines(o).filter((x) => !x.issue)) assert.doesNotMatch(l.text, smells, `${o.id} ${l.id}`);
    const sender = o.from.text.split(/[@]/).pop();
    assert.equal(o.brand.site.replace('@', '') === sender, o.from.issue !== 'impostor', `${o.id}: sender vs profile`);
    const text = (ls) => ls.map((l) => l.text).join(' ');
    const fee = `$${o.fee.toLocaleString('en-US')}`;
    if (o.fee) assert.ok(text(o.contract).includes(fee), `${o.id}: contract shows ${fee}`);
    if (o.fee && o.id !== 'moss') assert.ok(text(o.email).includes(fee), `${o.id}: email shows ${fee}`);
  }
});

test('every day has work, and every rule is used', () => {
  for (let d = 1; d <= LAST_DAY; d += 1) assert.ok(offersForDay(d).length >= 3);
  const used = new Set(OFFERS.flatMap(E.issuesIn));
  assert.deepEqual(Object.keys(RULES).filter((id) => !used.has(id)), []);
});

test('a perfect run wins', () => {
  const s = play(solve);
  assert.equal(s.ending, 'perfect');
  assert.ok(s.cash >= MONEY.comfortable);
});

test('lazy strategies all lose', () => {
  assert.equal(won(play(() => ['accept'])), false, 'accept all');
  assert.equal(won(play(() => ['decline'])), false, 'decline all');
  assert.equal(won(play((o) => ['negotiate', E.allLines(o).map((l) => l.id)])), false, 'flag everything');
});

test('playing it safe (only signing clean deals) scrapes by', () => {
  const s = play((o) => [E.correctVerdict(o) === 'accept' ? 'accept' : 'decline']);
  assert.equal(s.ending, 'scraped');
});

test('money: rent, late invoices and consequences land when they should', () => {
  const only = (id, verdict) => play((o) => (o.id === id ? [verdict] : solve(o)));
  const perfect = play(solve);
  const net90 = only('yogurt', 'accept');
  assert.equal(net90.owed, 600);
  assert.equal(perfect.cash - net90.cash, 600);
  const forever = only('blorbo', 'accept');
  assert.equal(perfect.cash - forever.cash, -RULES.perpetual.later.cash);
  assert.equal(RULES.perpetual.later.delay + 2, 5, 'day 2 clause returns on day 5');
});

test('state is never mutated and bad saves are rejected', () => {
  const deepFreeze = (o) => { if (o && typeof o === 'object') { Object.values(o).forEach(deepFreeze); Object.freeze(o); } return o; };
  const s = deepFreeze(E.advance(E.newGame()));
  assert.doesNotThrow(() => E.advance(E.decide(E.toggleFlag(s, 'c0'), 'accept')));
  for (const bad of [null, {}, { ...s, day: 99 }, { ...s, cash: 'x' }, { ...s, mail: [{ offerId: 'nope' }] }, { ...s, log: [{ offerId: 'soggy' }] }]) assert.equal(E.isValidSave(bad), false);
});
