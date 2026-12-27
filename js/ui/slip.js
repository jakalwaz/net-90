import { MONEY } from '../config.js';
import { RULES } from '../data/rules.js';
import { offerById } from '../data/offers.js';
import { esc, money, plural } from './dom.js';

const firstIssue = (o) => RULES[[...o.email, ...o.contract, ...o.brief, o.from].map((l) => l.issue).find(Boolean)];
const smirks = (d) => RULES[d.missed[0]].smirk;

// One entry per engine outcome. `quote` is the brand talking, `note` is the game explaining.
const COPY = {
  clean: () => ({ title: 'Clean deal.', note: () => 'Nothing hiding in there. You signed it and made the video.' }),
  fixed: (d) => ({
    title: 'Good catch.',
    note: () => (d.falseFlags ? `You also flagged ${plural(d.falseFlags, 'clean line')}, so they took ${money(d.falseFlags * MONEY.haggleCost)} off.` : ''),
  }),
  halfFixed: (d) => ({ title: 'You caught part of it.', quote: () => smirks(d), note: () => 'They fixed what you flagged. They seem relieved you stopped there.' }),
  haggled: (d) => ({
    title: 'That part was fine.', quote: () => 'Sure? That was all standard, but sure.',
    note: () => `The deal was already clean. The back and forth cost you ${money(d.falseFlags * MONEY.haggleCost)}.`,
  }),
  nitpicked: (d) => ({ title: 'Signed, with a small change.', quote: () => smirks(d), note: () => 'They agreed to your change very quickly. Almost as if you flagged the wrong line.' }),
  walked: (d) => ({ title: 'They walked away.', quote: () => 'This is a lot of notes. We will pass.', note: () => `You flagged ${plural(d.falseFlags, 'line')} that had nothing wrong. Flag only what breaks a rule.` }),
  ghosted: (d, o) => ({ title: 'Right worry, wrong stamp.', quote: () => '(seen, no reply)', note: () => `You spotted it, but this kind of offer cannot be fixed. Decline it. ${firstIssue(o).why}` }),
  trapped: (d) => ({ title: 'Signed.', quote: () => smirks(d), note: () => 'You made the video and sent the file.' }),
  lostGood: (d, o) => ({ title: 'That one was fine.', quote: () => 'No problem, we found someone else.', note: () => `Nothing broke your rules. You turned down ${money(o.fee)}.` }),
  lostFixable: (d, o) => ({ title: 'Safe, but fixable.', quote: () => 'Oh. We would have changed it if you asked.', note: () => `Flag "${firstIssue(o).title.toLowerCase()}" and negotiate next time. You left ${money(o.fixedFee)} behind.` }),
  dodged: (d, o) => ({ title: 'Good instinct.', note: () => firstIssue(o).why }),
};

function payLine(d) {
  if (d.pay) return `<p class="pay">${money(d.pay)} <span>lands tonight</span></p>`;
  if (d.owed) return `<p class="pay owed">${money(d.owed)} <span>lands in 90 days</span></p>`;
  if (d.verdict !== 'decline' && d.missed.length) return '<p class="pay owed">$0 <span>so far</span></p>';
  return '';
}

export function slipView(d, isLast) {
  const o = offerById(d.offerId);
  const { title, quote = () => o.reply, note } = COPY[d.outcome](d, o);
  const fixes = d.fixed.map((id) => `<li><b>${esc(RULES[id].fixed)}</b> ${esc(RULES[id].why)}</li>`).join('');
  return `
  <aside class="slip" role="dialog" aria-label="What happened">
    <h2>${esc(title)}</h2>
    <blockquote>${esc(quote())}<cite>${esc(o.brand.name)}</cite></blockquote>
    ${fixes ? `<ul class="fixes">${fixes}</ul>` : ''}
    ${note() ? `<p>${esc(note())}</p>` : ''}
    <div class="slip-foot">${payLine(d)}
      <button type="button" class="go" data-act="advance" data-autofocus>${isLast ? 'End the day' : 'Next offer'}</button>
    </div>
  </aside>`;
}

export const slipSummary = (d) => COPY[d.outcome](d, offerById(d.offerId)).title;
