const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= Navigation ================= */
const header = $('.header'), menu = $('#menu'), burger = $('.header__burger');
if (header) {
  let last = scrollY;
  const sections = $$('[data-theme]');
  const links = $$('.header__nav a[data-section]');
  const update = () => {
    const y = scrollY;
    if (Math.abs(y - last) > 6) { header.classList.toggle('is-hidden', y > last && y > 200); last = y; }
    header.classList.toggle('is-solid', y > 60);
    const at = sections.filter((s) => s.getBoundingClientRect().top <= 40).pop();
    if (at) header.dataset.on = at.dataset.theme;
    let current = '';
    links.forEach((a) => { const s = document.getElementById(a.dataset.section); if (s && s.getBoundingClientRect().top < innerHeight * 0.45) current = a.dataset.section; });
    $$('[data-section]').forEach((a) => { const on = a.dataset.section === current; a.classList.toggle('is-current', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  };
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; update(); }); } }, { passive: true }); update();
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
}
if (menu) {
  burger.addEventListener('click', () => { menu.showModal(); document.documentElement.classList.add('is-locked'); });
  $('.menu__close', menu).addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => document.documentElement.classList.remove('is-locked'));
  $$('a[href*="#"]', menu).forEach((a) => a.addEventListener('click', () => menu.close()));
}

/* ================= Preisliste: Kategorien ================= */
const tabs = $$('.menu-tab'), panels = $$('.menu-panel'), nails = $$('.menu-nail');
function showCategory(i, focus) {
  tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; });
  panels.forEach((p, n) => { p.classList.toggle('is-active', n === i); p.inert = n !== i; });
  nails.forEach((p, n) => p.classList.toggle('is-active', n === i));
  if (focus) tabs[i].focus();
}
if (tabs.length) {
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showCategory(i));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); showCategory((i + d + tabs.length) % tabs.length, true); }
      if (e.key === 'Home') { e.preventDefault(); showCategory(0, true); }
      if (e.key === 'End') { e.preventDefault(); showCategory(tabs.length - 1, true); }
    });
  });
  nails.forEach((n, i) => n.addEventListener('click', () => showCategory(i)));
  showCategory(0);
}

/* ================= Leistungen vormerken → WhatsApp-Nachricht ================= */
const cfg = $('#wa-config');
if (cfg) {
  const { whatsapp, intro, servicesLabel, outro } = JSON.parse(cfg.textContent);
  const picked = new Map(), rows = $$('.service');
  const bar = $('.pickbar'), barCount = $('.pickbar__count'), note = $('#message-text'), chips = $('.composer__chips'), hint = $('.composer__hint');
  const sync = () => {
    const list = [...picked.values()];
    const text = list.length
      ? `${intro}\n\n${servicesLabel}\n${list.map((s) => `– ${s.cat}: ${s.name} (${s.price})`).join('\n')}\n\n${outro}`
      : `${intro} ${outro}`;
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
    $$('[data-wa]').forEach((a) => (a.href = url));
    note.textContent = text;
    hint.hidden = list.length > 0;
    bar.classList.toggle('is-on', list.length > 0); bar.inert = !list.length;
    if (list.length) barCount.textContent = list.length === 1 ? '1 Leistung vorgemerkt' : `${list.length} Leistungen vorgemerkt`;
    chips.replaceChildren(...list.map((s) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = `${s.name.length > 34 ? s.name.slice(0, 32).trimEnd() + ' …' : s.name}`;
      b.setAttribute('aria-label', `${s.cat}: ${s.name} entfernen`);
      b.onclick = () => toggle(s.row);
      return b;
    }));
  };
  const toggle = (row) => {
    const on = !picked.has(row);
    on ? picked.set(row, { row, ...row.dataset }) : picked.delete(row);
    row.setAttribute('aria-pressed', on);
    sync();
  };
  rows.forEach((r) => r.addEventListener('click', () => toggle(r)));
  $('.pickbar__clear').addEventListener('click', () => { [...picked.keys()].forEach((r) => r.setAttribute('aria-pressed', false)); picked.clear(); sync(); });
  sync();
}

/* ================= Galerie: Filter + Vollbild ================= */
const pieces = $$('.piece'), filters = $$('.filter');
if (pieces.length) {
  const visible = () => pieces.filter((p) => !p.hidden);
  const layout = () => visible().forEach((p, i) => (p.dataset.slot = i % 5));
  const more = $('.wall-more');
  let all = !more, current = '';
  const apply = (cat) => {
    current = cat;
    pieces.forEach((p) => (p.hidden = (cat !== '' && p.dataset.category !== cat) || (cat === '' && !all && 'more' in p.dataset)));
    if (more) more.hidden = all || cat !== '';
    filters.forEach((f) => f.setAttribute('aria-pressed', f.dataset.filter === cat));
    $('.wall').classList.toggle('is-filtered', cat !== '');
    layout();
    $('.filter-status').textContent = `${visible().length} Bilder`;
  };
  if (more) {
    apply('');
    more.addEventListener('click', () => { const first = pieces.find((p) => p.hidden); all = true; apply(current); $('button', first)?.focus({ preventScroll: true }); });
  }
  filters.forEach((f) => f.addEventListener('click', () => {
    const run = () => apply(f.dataset.filter);
    if (document.startViewTransition && !reduced) {
      pieces.forEach((p, i) => (p.style.viewTransitionName = `piece-${i}`));
      document.startViewTransition(run).finished.finally(() => pieces.forEach((p) => (p.style.viewTransitionName = '')));
    } else run();
  }));

  const box = $('#lightbox'), bImg = $('.lightbox__img'), bTitle = $('.lightbox__title'), bCount = $('.lightbox__count');
  let idx = 0;
  const show = (i, dir = 0) => {
    const list = visible(); idx = (i + list.length) % list.length;
    const src = $('img', list[idx]);
    bImg.src = src.currentSrc.replace(/-(800|1200)\.webp$/, '.webp'); bImg.alt = src.alt; bImg.width = src.width; bImg.height = src.height;
    bTitle.textContent = list[idx].dataset.title; bCount.textContent = `${idx + 1} / ${list.length}`;
    if (!reduced) bImg.animate([{ opacity: 0, transform: `translateX(${dir * 40}px)` }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)' });
  };
  pieces.forEach((p) => $('button', p).addEventListener('click', () => { show(visible().indexOf(p)); box.showModal(); document.documentElement.classList.add('is-locked'); }));
  box.addEventListener('close', () => document.documentElement.classList.remove('is-locked'));
  $('.lightbox__close').onclick = () => box.close();
  $('.lightbox__prev').onclick = () => show(idx - 1, -1);
  $('.lightbox__next').onclick = () => show(idx + 1, 1);
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(idx - 1, -1); if (e.key === 'ArrowRight') show(idx + 1, 1); });
  box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('lightbox__stage')) box.close(); });
  let x0 = null;
  box.addEventListener('pointerdown', (e) => (x0 = e.clientX));
  box.addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); });
}

/* ================= Heutiger Tag (Ortszeit Eschweiler) ================= */
const today = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Europe/Berlin' }).format(new Date()));
$$('.hours__row').forEach((r) => r.classList.toggle('is-today', r.dataset.days.split(',').includes(String(today))));

/* ================= Buchungs-Schaltfläche (mobil) ================= */
const sticky = $('.sticky-book');
if (sticky) {
  const hide = new Set();
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? hide.add(e.target) : hide.delete(e.target))); sticky.classList.toggle('is-on', hide.size === 0); });
  ['.hero', '#preise', '#kontakt', '.footer'].forEach((s) => $(s) && io.observe($(s)));
}
