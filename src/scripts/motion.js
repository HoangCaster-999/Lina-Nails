import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createRibbon } from './ribbon.js';

gsap.registerPlugin(ScrollTrigger);
const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Nagelform als Pixelpfad (für das aufziehende Detailbild) ---------- */
function nailPath(cx, cy, w, h, deg) {
  const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  const P = (x, y) => { const X = (x - 0.5) * w, Y = (y - 0.5) * h; return `${(cx + X * c - Y * s).toFixed(1)} ${(cy + X * s + Y * c).toFixed(1)}`; };
  return `path("M${P(.5, 0)}C${P(.655, 0)} ${P(.9, .2)} ${P(.968, .47)}C${P(1.01, .64)} ${P(1.01, .72)} ${P(.985, .81)}C${P(.945, .94)} ${P(.77, 1)} ${P(.5, 1)}C${P(.23, 1)} ${P(.055, .94)} ${P(.015, .81)}C${P(-.01, .72)} ${P(-.01, .64)} ${P(.032, .47)}C${P(.1, .2)} ${P(.345, 0)} ${P(.5, 0)}Z")`;
}

function ribbons() {
  $$('canvas[data-ribbon]').forEach((canvas) => {
    const state = createRibbon(canvas, reduced);
    if (!state || reduced) return;
    const isHero = canvas.dataset.ribbon === 'hero', host = canvas.parentElement;
    if (isHero) gsap.to(state, { progress: 1.02, duration: 2.6, delay: 0.55, ease: 'power2.inOut' });
    else gsap.to(state, { progress: 1.02, ease: 'none', scrollTrigger: { trigger: host, start: 'top 70%', end: 'top 20%', scrub: 0.8 } });
    gsap.to(state, { scroll: 1, ease: 'none', scrollTrigger: { trigger: host, start: isHero ? 'top top' : 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
}

function hero() {
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .fromTo('.hero__satin', { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
    .fromTo('.hero__word span', { yPercent: 105 }, { yPercent: 0, duration: 1.5, stagger: 0.09 }, 0.1)
    .fromTo('.hero__nail', { clipPath: 'inset(110% -20% -10% -20%)' }, { clipPath: 'inset(-10% -20% -10% -20%)', duration: 1.6, ease: 'expo.inOut' }, 0.15)
    .fromTo('.hero__nail img', { scale: 1.35 }, { scale: 1.02, duration: 2.2 }, 0.5)
    .fromTo('.hero__script', { clipPath: 'inset(-30% 110% -30% -10%)' }, { clipPath: 'inset(-30% -20% -30% -10%)', duration: 1.5, ease: 'power2.inOut' }, 1.2)
    .fromTo('.hero__claim .line > span', { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.1 }, 0.45)
    .fromTo('.hero__copy > *, .hero__side', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power2.out' }, 0.6);
  gsap.to('.hero__nail-shift', { yPercent: -9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__word', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

function studio() {
  // Jede Zeile kommt aus ihrer eigenen Richtung und rückt beim Scrollen auf ihren Platz
  $$('.studio__line').forEach((line, i) => gsap.fromTo(line, { xPercent: [-14, 16, -10][i] }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: line, start: 'top 100%', end: 'top 45%', scrub: 0.7 } }));
  gsap.fromTo('.studio__swatch', { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.studio__title', start: 'top 60%' } });
  gsap.fromTo('.studio__photo', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: '.studio__body', start: 'top 78%' } });
  gsap.fromTo('.studio__photo img', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.studio__photo', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.studio__detail', { yPercent: 24 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.studio__body', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
}

function details() {
  const stage = $('.details__stage'), media = $('.details__media'), img = $('img', media);
  const FX = 0.33, FY = 0.53; // Position des Nagels mit goldenem Seestern im Foto (0–1); bei neuem Foto anpassen
  const st = { p: 0 };
  const paint = () => {
    media.style.setProperty('--shade', Math.max(0, (st.p - 0.55) / 0.45)); // Abdunklung erst, wenn der Text kommt
    const W = stage.clientWidth, H = stage.clientHeight;
    const iw = +img.getAttribute('width'), ih = +img.getAttribute('height'), k = Math.max(W / iw, H / ih);
    const py = parseFloat(getComputedStyle(img).objectPosition.split(' ')[1]) / 100;
    const x = (W - iw * k) * 0.5 + iw * k * FX, y = (H - ih * k) * py + ih * k * FY;
    if (st.p > 0.995) { media.style.clipPath = 'none'; return; }
    const e = st.p * st.p * (3 - 2 * st.p), base = Math.min(W, H) * 0.15, size = base * Math.pow((Math.hypot(W, H) * 2.3) / base, e);
    media.style.clipPath = nailPath(x + (W / 2 - x) * e, y + (H / 2 - y) * e, size, size * 1.75, -14 * (1 - e));
  };
  gsap.set('.details__big span', { yPercent: 130, autoAlpha: 0 });
  gsap.timeline({ scrollTrigger: { trigger: '.details', start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true, onRefresh: paint } })
    .to(st, { p: 1, duration: 0.62, ease: 'none', onUpdate: paint }, 0.04)
    .fromTo('.details__small', { color: '#1B1613' }, { color: '#FFFAF6', duration: 0.12 }, 0.36)
    .fromTo('.details__big span', { yPercent: 130, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.3, stagger: 0.07, ease: 'power3.out', immediateRender: false }, 0.54)
    .fromTo('.details__text', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 0.82)
    .to({}, { duration: 0.06 });
  paint();
}

function rest() {
  ScrollTrigger.batch('.piece', {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.fromTo(els.map((e) => $('.piece__frame', e)), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut', stagger: 0.12, clearProps: 'clipPath' }),
  });
  gsap.fromTo('.insta__word', { yPercent: 60, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: '.insta__title', start: 'top 82%' } });
  gsap.fromTo('.insta__silk img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.insta', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.booking__photo img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.booking', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.place__photo img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.place', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.hours__bar i', { scaleX: 0 }, { scaleX: 1, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.hours', start: 'top 85%' } });
  gsap.fromTo('.footer__logo', { autoAlpha: 0, scale: 0.86, rotate: -8 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 75%' } });
}

if ($('.hero')) {
  ribbons();
  if (!reduced) { hero(); studio(); details(); rest(); document.fonts?.ready.then(() => ScrollTrigger.refresh()); }
}
root.classList.add('ready');
