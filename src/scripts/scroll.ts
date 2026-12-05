const motion = matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)');
const scroller = document.scrollingElement;

if (scroller) {
  let frame = 0;
  let applied = window.scrollY;
  let position = applied;
  let target = applied;
  let lastTime = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function animate(now: number) {
    if (window.scrollY !== applied) return stop();

    const elapsed = lastTime ? now - lastTime : 1000 / 60;
    const remaining = target - position;
    lastTime = now;

    // Ease toward the destination at the same rate across refresh rates.
    position = Math.abs(remaining) < 0.5
      ? target
      : position + remaining * (1 - Math.exp(-elapsed / 72));

    window.scrollTo({ top: position, behavior: 'instant' });
    applied = window.scrollY;
    frame = position === target ? 0 : requestAnimationFrame(animate);
  }

  window.addEventListener('wheel', (event) => {
    if (!motion.matches || !event.cancelable || event.defaultPrevented || event.ctrlKey ||
        event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        (event.target instanceof Element && event.target.closest('dialog, input, textarea, select, [contenteditable]'))) {
      stop();
      return;
    }

    if (applied !== window.scrollY) stop();
    if (!frame) {
      applied = position = target = window.scrollY;
      lastTime = 0;
    }

    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroller.clientHeight : 1;
    const limit = scroller.scrollHeight - scroller.clientHeight;
    const destination = Math.max(0, Math.min(limit, target + event.deltaY * unit * 0.86));
    if (!frame && Math.abs(destination - target) < 0.5) return;

    event.preventDefault();
    target = destination;
    if (!frame) frame = requestAnimationFrame(animate);
  }, { passive: false });

  window.addEventListener('keydown', stop, { capture: true });
  window.addEventListener('pointerdown', stop, { capture: true, passive: true });
  window.addEventListener('click', stop, { capture: true });
  window.addEventListener('resize', stop);
  motion.addEventListener('change', stop);
}
