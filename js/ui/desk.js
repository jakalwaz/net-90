import { rulesForDay } from '../data/rules.js';
import { offersForDay } from '../data/offers.js';
import { currentOffer, todaysLog, VERDICTS } from '../engine.js';
import { esc, plural } from './dom.js';

export const STAMPS = Object.freeze({
  accept: { label: 'Accept', mark: 'Accepted', key: 'A' },
  negotiate: { label: 'Negotiate', mark: 'Negotiated', key: 'N' },
  decline: { label: 'Decline', mark: 'Declined', key: 'D' },
});

const lineButton = (l, flags, inner = esc(l.text)) =>
  `<button type="button" class="line" data-act="flag" data-line="${l.id}" aria-pressed="${flags.includes(l.id)}"><span>${inner}</span></button>`;

const paper = (id, cls, label, body) =>
  `<article class="paper ${cls}" data-doc="${id}" aria-label="${label}">${body}</article>`;

const ruleGroup = (day, kind, heading) => {
  const rules = rulesForDay(day).filter((r) => r.kind === kind);
  return rules.length ? `
  <h3 class="${kind}">${heading}</h3>
  <ul>${rules.map((r) => `
    <li class="${r.day === day ? 'new' : ''}"><b>${esc(r.title)}.</b> ${esc(r.rule)}</li>`).join('')}
  </ul>` : '';
};

const rulesPaper = (day) => paper('rules', 'legalpad', 'Your rules', `
  <h2>My rules</h2>
  ${ruleGroup(day, 'negotiate', 'If broken, flag and negotiate')}
  ${ruleGroup(day, 'decline', 'If broken, decline')}`);

const emailPaper = (o, flags) => paper('email', o.dm ? 'dm' : 'email', o.dm ? 'Direct message' : 'Email', `
  <h2 tabindex="-1" data-autofocus>${esc(o.subject)}</h2>
  <div class="from"><span class="small">From</span>${lineButton(o.from, flags)}</div>
  <div class="lines">${o.email.map((l) => lineButton(l, flags)).join('')}</div>`);

const contractPaper = (o, flags, verdict) => paper('contract', 'contract', 'Contract', `
  <h2>Creator Agreement</h2>
  <p class="party">between ${esc(o.brand.name)} ("Brand") and you ("Creator")</p>
  <ol>${o.contract.map((c) => `<li>${lineButton(c, flags, `<b>${esc(c.heading)}.</b> ${esc(c.text)}`)}</li>`).join('')}</ol>
  <div class="sign"><span>Creator signs here</span></div>
  ${verdict ? stampMark(verdict) : ''}`);

const profilePaper = (o) => paper('profile', 'profile', 'Brand profile', `
  <h2>${esc(o.brand.name)}</h2>
  <p>${esc(o.brand.about)}</p>
  <p class="site"><span class="small">${o.dm ? 'Real handle' : 'Real website'}</span><b>${esc(o.brand.site)}</b></p>`);

const briefPaper = (o, flags) => (o.brief.length ? paper('brief', 'brief', 'Video brief', `
  <h2>Video brief</h2>
  <div class="lines">${o.brief.map((l) => lineButton(l, flags)).join('')}</div>`) : '');

export const stampMark = (verdict) => `<div class="mark ${verdict}" aria-hidden="true">${STAMPS[verdict].mark}</div>`;

export const flagHint = (count) => (count
  ? `${plural(count, 'line')} flagged. Stamp Negotiate to push back, or Decline to walk away.`
  : 'Pick any line that breaks a rule to flag it, then stamp the contract.');

const tab = (doc, label, active) =>
  `<button type="button" data-act="tab" data-tab="${doc}" aria-pressed="${doc === active}">${label}</button>`;

export function deskView(s) {
  const o = currentOffer(s);
  const decided = s.phase === 'slip' ? s.log.at(-1).verdict : null;
  const total = offersForDay(s.day).length;
  return `
  <section class="desk" data-show="email" aria-label="Your desk">
    <h1 class="sr">Offer ${todaysLog(s).length + (decided ? 0 : 1)} of ${total} from ${esc(o.brand.name)}</h1>
    <nav class="tabs" aria-label="Documents">
      ${tab('email', o.dm ? 'DM' : 'Email', 'email')}${tab('contract', 'Contract', 'email')}${o.brief.length ? tab('brief', 'Brief', 'email') : ''}${tab('profile', 'Profile', 'email')}${tab('rules', 'Rules', 'email')}
    </nav>
    <div class="papers">
      ${rulesPaper(s.day)}${emailPaper(o, s.flags)}${contractPaper(o, s.flags, decided)}
      <div class="stack">${profilePaper(o)}${briefPaper(o, s.flags)}</div>
    </div>
    <div class="rack">
      <p class="hint" id="hint"><b>Offer ${s.index + 1} of ${total} today.</b> <span>${flagHint(s.flags.length)}</span></p>
      <div class="stamps">${VERDICTS.map((v) => `
        <button type="button" class="stamp ${v}" data-act="stamp" data-verdict="${v}" ${v === 'negotiate' && !s.flags.length ? 'aria-disabled="true"' : ''} aria-keyshortcuts="${STAMPS[v].key}">
          <i aria-hidden="true"></i><span>${STAMPS[v].label}</span><kbd aria-hidden="true">${STAMPS[v].key}</kbd>
        </button>`).join('')}
      </div>
    </div>
  </section>`;
}
