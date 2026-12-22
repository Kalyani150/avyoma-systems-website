/* =====================================================================
   Avyoma motion engine — one small, dependency-free module shared by the
   React site (via useReveal) and the static HTML version (site.js).

   Handles: scroll reveals (+ automatic sibling stagger), split-text
   headings, sequential child reveals, image reveals, count-up numbers
   and gentle parallax. Everything is skipped when the visitor prefers
   reduced motion, and initial "hidden" states only apply once the
   `motion-ok` class is on <html>, so content is never lost without JS.
   ===================================================================== */

const SEQ_SELECTORS = [
  '.prose.reveal', '.checklist.reveal', '.info-list', '.brand-panel__stats',
  '.brand-panel__sectors', '.facts__grid', '.product-card__highlights',
].join(',');

const IMG_SELECTORS = ['.founder__photo img', '.product-card__visual > *', '.module-card__visual'].join(',');

export function motionEnabled() {
  return typeof window !== 'undefined' && 'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function countUp(el) {
  const target = parseFloat(el.getAttribute('data-count')) || 0;
  const suffix = el.getAttribute('data-suffix') || '';
  const node = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild : el.appendChild(document.createTextNode(''));
  const dur = 1400;
  const t0 = performance.now();
  el.classList.add('is-counted');
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    node.nodeValue = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initMotion(root = document) {
  const html = document.documentElement;
  const on = motionEnabled();
  html.classList.toggle('motion-ok', on);

  // Auto-tag sequential containers and images so every page gets the same treatment.
  root.querySelectorAll(SEQ_SELECTORS).forEach((el) => {
    el.classList.add('reveal-seq');
    Array.from(el.children).forEach((c, i) => c.style.setProperty('--i', Math.min(i, 8)));
  });
  root.querySelectorAll(IMG_SELECTORS).forEach((el) => el.classList.add('img-reveal'));

  // Stagger sibling reveals that do not already carry their own delay.
  root.querySelectorAll('.reveal').forEach((el) => {
    if (el.style.getPropertyValue('--d') || !el.parentElement) return;
    const sibs = Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'));
    if (sibs.length > 1) el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
  });

  const targets = root.querySelectorAll(
    '.reveal:not(.is-visible), .ts:not(.is-visible), .img-reveal:not(.is-visible), .reveal-seq:not(.is-visible), [data-count]:not(.is-counted)'
  );

  if (!on) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return () => {};
  }

  const timers = [];
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        if (el.hasAttribute('data-count')) { countUp(el); return; }
        el.classList.add('is-visible');
        if (el.classList.contains('reveal')) {
          // After the entrance, drop the stagger delay so hover effects respond instantly.
          const d = parseFloat(el.style.getPropertyValue('--d')) || 0;
          timers.push(setTimeout(() => el.classList.add('reveal-done'), d + 950));
        }
      }),
    { threshold: 0, rootMargin: '0px 0px -8% 0px' }
  );
  targets.forEach((el) => io.observe(el));

  // Gentle parallax for selected hero media (desktop/tablet only).
  const px = Array.from(root.querySelectorAll('[data-parallax]'));
  let onScroll = null;
  if (px.length && window.innerWidth >= 768) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      px.forEach((el) => {
        const r = (el.parentElement || el).getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const f = parseFloat(el.getAttribute('data-parallax')) || 0.1;
        const off = Math.max(-60, Math.min(60, (r.top + r.height / 2 - vh / 2) * -f));
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      });
    };
    onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
  }

  return () => {
    io.disconnect();
    timers.forEach(clearTimeout);
    if (onScroll) window.removeEventListener('scroll', onScroll);
  };
}

/* ---------------------------------------------------------------------
   Scroll progress bar — fills as the visitor scrolls down the page.
   --------------------------------------------------------------------- */
export function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return () => {};
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
  return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
}

/* ---------------------------------------------------------------------
   Page-to-page curtain. The curtain is html::after (see global.css):
   .pt-leaving sweeps it up over the old page, .pt-incoming lifts it off
   the new one. COVER_MS must match the ptCover animation length.
   --------------------------------------------------------------------- */
export const PT_COVER_MS = 450;
export const PT_REVEAL_MS = 800;

export function ptCover() { document.documentElement.classList.remove('pt-incoming'); document.documentElement.classList.add('pt-leaving'); }
export function ptReveal() {
  const html = document.documentElement;
  html.classList.remove('pt-leaving');
  html.classList.add('pt-incoming');
  clearTimeout(ptReveal.t);
  ptReveal.t = setTimeout(() => html.classList.remove('pt-incoming'), PT_REVEAL_MS);
}

/** Returns the in-site link a click should animate to, or null to let the browser handle it. */
export function ptLinkFor(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return null;
  const raw = a.getAttribute('href');
  if (!raw || raw.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(raw)) return null;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  return url;
}
