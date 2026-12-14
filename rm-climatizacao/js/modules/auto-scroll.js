const SCROLL_SPEED_PX_PER_SEC = 85;

export function initAutoScroll() {
  let rafId = null;
  let lastTime = 0;

  const stop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
  };

  const step = (now) => {
    if (!lastTime) lastTime = now;
    const deltaSec = (now - lastTime) / 1000;
    lastTime = now;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 1) {
      stop();
      return;
    }

    const nextY = Math.min(window.scrollY + SCROLL_SPEED_PX_PER_SEC * deltaSec, maxScroll);
    window.scrollTo({ top: nextY, behavior: 'instant' });
    rafId = requestAnimationFrame(step);
  };

  const start = () => {
    if (rafId !== null) return;
    if (window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 1) return;
    rafId = requestAnimationFrame(step);
  };

  document.addEventListener('keydown', (event) => {
    if (event.code !== 'Space') return;
    if (event.repeat) {
      event.preventDefault();
      return;
    }

    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(target.tagName))) {
      return;
    }

    event.preventDefault();
    if (rafId !== null) {
      stop();
    } else {
      start();
    }
  });

  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
}
