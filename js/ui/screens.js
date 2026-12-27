import { GRADE, LAST_DAY, MONEY } from '../config.js';
import { ENDINGS } from '../endings.js';
import { newRules, RULES } from '../data/rules.js';
import { OFFERS, offerById, offersForDay } from '../data/offers.js';
import { allLines, isRentDay, nextRentDay, todaysLog } from '../engine.js';
import { isMuted } from '../audio.js';
import { esc, fill, money, plural, signed } from './dom.js';
import { busPoster } from './poster.js';

const DISCLAIMER = 'This is a game, not legal advice. For a real contract, ask someone qualified.';

const go = (label, act = 'advance') => `<button type="button" class="go" data-act="${act}" data-autofocus>${label}</button>`;

const nights = (n) => (n === 0 ? 'tonight' : `in ${plural(n, 'night')}`);

export function barView(s) {
  const today = s.phase === 'night' ? 0 : todaysLog(s).reduce((n, d) => n + d.pay, 0);
  const rentIn = nextRentDay(s.day) - s.day;
  return `
    <button type="button" class="wordmark" data-act="title" aria-label="Net 90, back to title">Net 90</button>
    <p class="day">Day ${s.day}<span> of ${LAST_DAY}</span></p>
    <p class="cash"><span class="small">Cash</span> <b>${money(s.cash)}</b>${today ? ` <em>${signed(today)}<span> tonight</span></em>` : ''}</p>
    <p class="rent ${rentIn === 0 && s.phase !== 'night' ? 'due' : ''}"><span class="small">Rent</span> <b>${money(MONEY.rent)}</b> ${s.phase === 'night' && rentIn === 0 ? 'paid' : nights(rentIn)}</p>
    <p class="trust"><label class="small" for="trust">Audience trust</label> <meter id="trust" min="0" max="100" low="35" high="60" optimum="100" value="${s.trust}">${s.trust}%</meter></p>
    ${muteButton()}`;
}

export const muteButton = () =>
  `<button type="button" class="mute" data-act="mute" aria-pressed="${isMuted()}">Sound ${isMuted() ? 'off' : 'on'}</button>`;

export const titleView = (canContinue) => `
  <section class="title-screen">
    <div class="sheet title-sheet">
      <p class="agreement">Creator Agreement</p>
      <h1>Net 90</h1>
      <ol>
        <li>Creator makes one (1) short video about soup.</li>
        <li>Brand may use Creator's face <mark>in perpetuity, throughout the universe</mark>.</li>
        <li>Payment is <mark>Net 90</mark>. Rent is not.</li>
      </ol>
      <div class="mark decline" aria-hidden="true">Declined</div>
    </div>
    <div class="pitch">
      <p class="lead">Brands send you deals. Read the contract, catch the bad clause, and stamp it before rent is due.</p>
      <div class="actions">
        ${canContinue ? go('Continue your week', 'continue') : ''}
        <button type="button" class="go ${canContinue ? 'quiet' : ''}" data-act="new" ${canContinue ? '' : 'data-autofocus'}>${canContinue ? 'Start over' : 'Start day 1'}</button>
        ${muteButton()}
      </div>
      <p class="fine">Seven days, about eight minutes. ${DISCLAIMER} Every brand is made up.</p>
    </div>
  </section>`;

const signedClause = (offer, issue) => {
  const lines = allLines(offer).filter((l) => l.issue === issue);
  return (lines.find((l) => l.heading) ?? lines.at(-1)).text;
};

function letter(m) {
  const { later } = RULES[m.issue];
  const offer = offerById(m.offerId);
  const effects = [later.cash && `Cash ${signed(later.cash)}`, later.trust && `Trust ${later.trust}`].filter(Boolean);
  return `
  <article class="sheet letter">
    ${later.poster ? busPoster(offer.brand.name) : ''}
    <h3>${esc(fill(later.title, offer))}</h3>
    <p>${esc(fill(later.text, offer))}</p>
    <p class="signed">You signed on day ${offer.day}: <q>${esc(signedClause(offer, m.issue))}</q></p>
    ${effects.length ? `<p class="effects">${effects.join(', ')}</p>` : ''}
  </article>`;
}

const DAY_LINES = [
  'Your first brand emails are here. Pay in this game lands the same night, if the terms are fair.',
  'Word is out that you answer emails.',
  'Rent is due tonight. So are some very friendly strangers.',
  'Four offers today. Somebody discovered paid ads.',
  'Rent again. Also, the machines have noticed you.',
  'The wellness brands have found your address.',
  'Last day, last rent. No new rules. Everyone promises to be normal.',
];

export function morningView(s) {
  const fresh = newRules(s.day);
  return `
  <section class="morning ${s.mail.length ? 'has-mail' : ''}">
    <header><h1>Day ${s.day}</h1><p>${DAY_LINES[s.day - 1]}</p></header>
    <div class="spread">
      ${s.mail.length ? `<div class="mail"><h2>This morning's post</h2>${s.mail.map(letter).join('')}</div>` : ''}
      <div class="sheet legalpad">
        <h2>${fresh.length ? 'New rules for me' : 'Same rules'}</h2>
        ${fresh.length
    ? `<ul>${fresh.map((r) => `<li><b>${esc(r.title)}</b> ${esc(r.rule)} <span class="do ${r.kind}">${r.kind === 'decline' ? 'If broken, decline.' : 'If broken, flag it and negotiate.'}</span></li>`).join('')}</ul>`
    : '<p>All of them. At once.</p>'}
        ${s.trust <= 0 ? go('Read the comments') : go(`Open the inbox (${offersForDay(s.day).length})`)}
      </div>
    </div>
  </section>`;
}

const row = (label, amount, cls = '') => `<tr class="${cls}"><th scope="row">${label}</th><td>${amount}</td></tr>`;

export function nightView(s) {
  const { opening, earned, bills, rent } = s.night;
  const evicted = s.cash < 0;
  const untilRent = isRentDay(s.day) ? null : nextRentDay(s.day) - s.day;
  let label = `Sleep until day ${s.day + 1}`;
  if (s.day === LAST_DAY) label = 'See how the week went';
  if (evicted) label = 'Answer the door';
  return `
  <section class="night">
    <div class="sheet receipt">
      <h1>End of day ${s.day}</h1>
      <table>
        ${row('Cash this morning', money(opening))}
        ${todaysLog(s).filter((d) => d.pay || d.owed).map((d) => row(esc(offerById(d.offerId).brand.name), d.pay ? signed(d.pay) : '<s>later</s>')).join('')}
        ${earned ? '' : row('Brand deals', '$0')}
        ${row('Food and ring light power', signed(-bills))}
        ${rent ? row('Rent', signed(-rent), 'rent-row') : ''}
        ${row('Cash tonight', money(s.cash), 'total')}
      </table>
      ${s.owed ? `<p>${money(s.owed)} is still in the post. It arrives in 90 days.</p>` : ''}
      ${untilRent ? `<p>Rent of ${money(MONEY.rent)} is due in ${plural(untilRent, 'night')}.</p>` : ''}
      ${rent ? `<p class="landlord">${evicted ? 'You are short. I am outside.' : 'Received. See you soon.'}<br>Mr Grubb</p>` : ''}
      ${go(label)}
    </div>
  </section>`;
}

const DID = { accept: 'You accepted it.', negotiate: 'You negotiated.', decline: 'You declined it.' };

function missedItem(d) {
  const offer = offerById(d.offerId);
  const issues = [...new Set(allLines(offer).map((l) => l.issue).filter(Boolean))];
  const shown = d.missed.length ? d.missed : issues;
  const verdictNote = {
    lostGood: `This deal was clean. It would have paid ${money(offer.fee)}.`,
    haggled: 'This deal was clean, so there was nothing to push back on.',
    walked: 'You flagged too many clean lines, so they left.',
    lostFixable: `Safe, but asking for a change would have earned ${money(offer.fixedFee)}.`,
    ghosted: 'You spotted the problem, but this kind needs a decline.',
    fixed: 'You fixed it, but flagging clean lines cost you some of the fee.',
  }[d.outcome] ?? '';
  return `
  <li>
    <h3>${esc(offer.brand.name)} <span>day ${offer.day}</span></h3>
    <p>${DID[d.verdict]} ${verdictNote}</p>
    ${shown.map((id) => `<p class="clause"><q>${esc(signedClause(offer, id))}</q></p><p class="why">${esc(RULES[id].why)}</p>`).join('')}
  </li>`;
}

export function endView(s) {
  const end = ENDINGS[s.ending];
  const right = s.log.filter((d) => d.grade === GRADE.right).length;
  const missed = s.log.filter((d) => d.grade !== GRADE.right);
  return `
  <section class="ending">
    <div class="sheet verdict">
      <div class="mark ${end.won ? 'accept' : 'decline'}" aria-hidden="true">${end.stamp}</div>
      <h1>${esc(end.title)}</h1>
      <p>${esc(end.text)}</p>
      <dl>
        <div><dt>Right calls</dt><dd>${right} of ${s.log.length}</dd></div>
        <div><dt>Final cash</dt><dd>${money(s.cash)}</dd></div>
        <div><dt>Lasted</dt><dd>${s.day} of ${LAST_DAY} days</dd></div>
      </dl>
      ${s.owed ? `<p>P.S. ${money(s.owed)} arrives in 90 days.</p>` : ''}
      ${go('Play again', 'new')}
      <p class="fine">${DISCLAIMER}</p>
    </div>
    <div class="debrief">
      ${s.mail.length ? `<div class="mail"><h2>Still to come</h2><p>These landed after the week ended, and are counted in your final cash.</p>${s.mail.map(letter).join('')}</div>` : ''}
      <div class="sheet missed">
        <h2>${missed.length ? 'What you missed' : 'You missed nothing'}</h2>
        ${missed.length ? `<ul>${missed.map(missedItem).join('')}</ul>` : `<p>All ${OFFERS.length} offers, all handled correctly. Here is what you were protecting yourself from.</p>`}
        <details ${missed.length ? '' : 'open'}><summary>Every rule, and why it matters</summary>
          <ul>${Object.values(RULES).map((r) => `<li><h3>${esc(r.title)}</h3><p>${esc(r.why)}</p></li>`).join('')}</ul>
        </details>
      </div>
    </div>
  </section>`;
}
