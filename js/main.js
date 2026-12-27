import { SAVE_KEY, TIMING } from './config.js';
import * as engine from './engine.js';
import { offersForDay } from './data/offers.js';
import { play, toggleMute } from './audio.js';
import { deskView, flagHint, stampMark, STAMPS } from './ui/desk.js';
import { slipSummary, slipView } from './ui/slip.js';
import { barView, endView, morningView, muteButton, nightView, titleView } from './ui/screens.js';
import { makeDraggable } from './ui/drag.js';
import { isWide, reducedMotion } from './ui/dom.js';

const app = document.getElementById('app');
const bar = document.getElementById('bar');
const live = document.getElementById('live');

let state = null; // null means the title screen
let busy = false; // true while a stamp is landing

function loadSave() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    return engine.isValidSave(saved) ? saved : null;
  } catch { return null; }
}

function store() {
  try {
    if (state.phase === 'end') localStorage.removeItem(SAVE_KEY);
    else localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch { /* storage blocked: the run still works, it just cannot be resumed */ }
}

const focusFirst = () => [...app.querySelectorAll('[data-autofocus]')].at(-1)?.focus({ preventScroll: true });

function renderBar() {
  bar.hidden = !state || state.phase === 'end';
  if (state) bar.innerHTML = barView(state);
}

const slipHtml = () => slipView(state.log.at(-1), state.index + 1 === offersForDay(state.day).length);

function render() {
  const views = {
    morning: morningView, desk: deskView, night: nightView, end: endView,
    slip: (s) => deskView(s) + slipHtml(),
  };
  app.innerHTML = state ? views[state.phase](state) : titleView(Boolean(loadSave()));
  document.body.dataset.phase = state?.phase ?? 'title';
  renderBar();
  if (state?.phase === 'desk') wireDragging();
  scrollTo(0, 0);
  focusFirst();
}

function setState(next) {
  state = next;
  store();
}

function wireDragging() {
  app.querySelectorAll('.paper').forEach((el) =>
    makeDraggable(el, { enabled: isWide, onLift: () => play('paper') }));
  app.querySelectorAll('.stamp').forEach((el) =>
    makeDraggable(el, { enabled: () => !busy && isWide(), onDrop: (x, y) => {
      const target = document.elementsFromPoint(x, y).some((n) => n.closest('.contract'));
      if (target) stamp(el.dataset.verdict);
    } }));
}

function flag(id) {
  if (busy || state?.phase !== 'desk') return;
  setState(engine.toggleFlag(state, id));
  play('flag');
  app.querySelector(`[data-line="${id}"]`).setAttribute('aria-pressed', state.flags.includes(id));
  app.querySelector('#hint span').textContent = flagHint(state.flags.length);
  app.querySelector('.stamp.negotiate').toggleAttribute('aria-disabled', false);
  if (!state.flags.length) app.querySelector('.stamp.negotiate').setAttribute('aria-disabled', 'true');
}

function showTab(doc) {
  const desk = app.querySelector('.desk');
  if (desk.dataset.show !== doc) play('paper');
  desk.dataset.show = doc;
  desk.querySelectorAll('[data-tab]').forEach((t) => t.setAttribute('aria-pressed', t.dataset.tab === doc));
}

function nudge(message) {
  play('nope');
  const hint = app.querySelector('#hint');
  hint.querySelector('span').textContent = message;
  live.textContent = message;
  hint.classList.remove('nudge');
  void hint.offsetWidth; // restart the animation
  hint.classList.add('nudge');
}

function stamp(verdict) {
  if (busy || state?.phase !== 'desk' || !STAMPS[verdict]) return;
  if (verdict === 'negotiate' && !state.flags.length) return nudge('Flag the line you want changed first, then stamp Negotiate.');
  busy = true;
  showTab('contract');
  const contract = app.querySelector('.contract');
  contract.scrollTop = 0;
  contract.insertAdjacentHTML('beforeend', stampMark(verdict));
  if (!reducedMotion()) app.querySelector('.papers').classList.add('thud');
  play('stamp');
  setState(engine.decide(state, verdict));
  setTimeout(revealSlip, TIMING.stampMs);
}

function revealSlip() {
  busy = false;
  if (state?.phase !== 'slip') return; // the player left for the title screen
  const last = state.log.at(-1);
  app.insertAdjacentHTML('beforeend', slipHtml());
  document.body.dataset.phase = 'slip';
  app.querySelector('.desk').inert = true;
  renderBar();
  play(last.missed.length ? 'ominous' : last.pay ? 'cash' : 'paper');
  live.textContent = slipSummary(last);
  focusFirst();
}

function advance() {
  if (busy) return;
  setState(engine.advance(state));
  play(state.phase === 'morning' && state.mail.length ? 'ominous' : 'paper');
  render();
}

const ACTIONS = {
  new: () => { state = engine.newGame(); store(); play('paper'); render(); },
  continue: () => { state = loadSave() ?? engine.newGame(); play('paper'); render(); },
  title: () => { state = null; render(); },
  mute: (el) => { toggleMute(); el.outerHTML = muteButton(); document.querySelector('.mute').focus(); play('flag'); },
  tab: (el) => showTab(el.dataset.tab),
  flag: (el) => flag(el.dataset.line),
  stamp: (el) => stamp(el.dataset.verdict),
  advance,
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el) ACTIONS[el.dataset.act]?.(el);
});

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const key = e.key.toUpperCase();
  if (key === 'M') document.querySelector('.mute')?.click();
  const verdict = Object.keys(STAMPS).find((v) => STAMPS[v].key === key);
  if (verdict) stamp(verdict);
});

render();
