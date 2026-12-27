import { TIMING } from '../config.js';

let topLayer = 1;

// Drag with mouse, pen or touch. A press that barely moves still counts as a click.
// `onDrop(x, y)` is optional; when given, the element snaps back after release.
export function makeDraggable(el, { enabled, onLift, onDrop }) {
  let offset = { x: 0, y: 0 };

  const place = ({ x, y }) => { el.style.setProperty('--dx', `${x}px`); el.style.setProperty('--dy', `${y}px`); };

  // The browser fires a click after the drag. Swallow that one only.
  const swallowClick = () => {
    const swallow = (e) => { e.stopPropagation(); e.preventDefault(); };
    addEventListener('click', swallow, { capture: true, once: true });
    setTimeout(() => removeEventListener('click', swallow, { capture: true }), 0);
  };

  el.addEventListener('pointerdown', (down) => {
    if (down.button !== 0 || !enabled()) return;
    // Listen on the window, so a fast flick that outruns the element still drags it.
    const listening = new AbortController();
    const on = (type, fn) => addEventListener(type, (e) => e.pointerId === down.pointerId && fn(e), { signal: listening.signal });
    const travel = (e) => ({ x: e.clientX - down.clientX, y: e.clientY - down.clientY });
    let moved = false;

    const lift = () => {
      moved = true;
      topLayer += 1;
      el.style.zIndex = topLayer;
      el.classList.add('lifted');
      onLift?.();
    };

    on('pointermove', (e) => {
      const { x, y } = travel(e);
      if (!moved && Math.hypot(x, y) < TIMING.dragThresholdPx) return;
      if (!moved) lift();
      place({ x: offset.x + x, y: offset.y + y });
    });

    const release = (e) => {
      listening.abort();
      if (!moved) return;
      el.classList.remove('lifted');
      swallowClick();
      if (!onDrop) {
        offset = { x: offset.x + travel(e).x, y: offset.y + travel(e).y };
        return;
      }
      place({ x: 0, y: 0 });
      if (e.type === 'pointerup') onDrop(e.clientX, e.clientY);
    };
    on('pointerup', release);
    on('pointercancel', release);
  });
}
