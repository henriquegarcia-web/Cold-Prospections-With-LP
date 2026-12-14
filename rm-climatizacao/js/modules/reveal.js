const STAGGER_STEP = 0.08;
const MAX_STAGGER_INDEX = 5;

export function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  applyStagger(elements);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function applyStagger(elements) {
  const siblingCount = new Map();

  elements.forEach((el) => {
    const parent = el.parentElement;
    const index = siblingCount.get(parent) ?? 0;
    siblingCount.set(parent, index + 1);
    el.style.setProperty('--reveal-delay', `${Math.min(index, MAX_STAGGER_INDEX) * STAGGER_STEP}s`);
  });
}
