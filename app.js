(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* ---------- menu ---------- */
const mb = $('#menu'), nav = $('#nav');
if (mb) mb.addEventListener('click', () => {
  const o = nav.classList.toggle('open');
  mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Zavrieť' : 'Menu';
  document.body.classList.toggle('lock', o);
});

/* ---------- dátumy (čas v Bratislave) ---------- */
const lastSun = (y, m) => { const d = new Date(Date.UTC(y, m + 1, 0)); d.setUTCDate(d.getUTCDate() - d.getUTCDay()); d.setUTCHours(1); return d; };
const when = m => {
  const [y, mo, d] = m[0].split('-').map(Number), [h, mi] = (m[1] || '12:00').split(':').map(Number);
  const g = Date.UTC(y, mo - 1, d, h, mi), summer = g - 7200e3;
  return new Date(summer >= +lastSun(y, 2) && summer < +lastSun(y, 9) ? summer : g - 3600e3);
};
const DAYS = ['ne', 'po', 'ut', 'st', 'št', 'pi', 'so'];
const fmtDate = m => { const [y, mo, d] = m[0].split('-').map(Number); return `${DAYS[new Date(Date.UTC(y, mo - 1, d, 12)).getUTCDay()]} ${d}. ${mo}. ${y}`; };
const fmtLong = m => { const [y, mo, d] = m[0].split('-').map(Number); return `${d}. ${mo}. ${y}`; };
const upcoming = m => !m[4] && +when(m) + 3 * 36e5 > Date.now();
const venue = (m, t) => m[5] || (t.anyVenue || m[2] === t.us ? t.home : '');
const opp = (m, t) => m[2] === t.us ? m[3] : m[2];
function outcome(m, t) {
  const r = (m[4] || '').split(':').map(Number); if (r.length !== 2 || r.some(isNaN)) return 'd';
  const d = m[2] === t.us ? r[0] - r[1] : r[1] - r[0]; return d > 0 ? 'w' : d < 0 ? 'l' : 'd';
}

/* ---------- zoznamy zápasov ---------- */
function row(m, t) {
  const li = el('li', 'm'), us = t.us;
  const w = el('div', 'when'); w.append(el('b', '', fmtDate(m)), el('span', '', m[1] || (m[4] ? '' : 'čas doplníme')));
  const p = el('div', 'pair'); p.append(el('span', m[2] === us ? 'us' : '', m[2]), el('span', m[3] === us ? 'us' : '', m[3]));
  const v = venue(m, t); if (v) p.append(el('small', '', v));
  let r;
  if (m[4]) { const o = outcome(m, t); r = el('span', 'res ' + o, m[4]); r.title = o === 'w' ? 'Výhra' : o === 'l' ? 'Prehra' : 'Remíza'; }
  else r = el('span', 'res none', upcoming(m) ? (m[2] === us ? 'doma' : 'vonku') : 'bez výsledku');
  li.append(w, p, r); return li;
}
function renderTeam(box) {
  const t = TEAMS[box.dataset.team]; box.textContent = '';
  const all = [...t.matches].sort((a, b) => when(a) - when(b));
  const next = all.filter(upcoming), done = all.filter(m => !upcoming(m)).reverse();
  if (!all.length) {
    const n = el('p', 'note', 'Rozpis tejto kategórie zatiaľ nie je zverejnený. Pridáme ho hneď, ako sa objaví na stránke súťaže.');
    box.append(n); return;
  }
  const res = all.filter(m => m[4]);
  if (res.length) {
    const c = { w: 0, d: 0, l: 0 }; res.forEach(m => c[outcome(m, t)]++);
    const s = el('div', 'stats');
    [['Zápasy', res.length], ['Výhry', c.w], ...(t.noDraw ? [] : [['Remízy', c.d]]), ['Prehry', c.l]].forEach(([k, v]) => {
      const d = el('div', 'stat'); d.append(el('b', '', v), el('span', '', k)); s.append(d);
    });
    const f = el('div', 'stat form'); f.title = 'Posledných 5 zápasov';
    res.slice(-5).forEach(m => f.append(el('i', outcome(m, t)))); s.append(f); box.append(s);
  }
  [['Nadchádzajúce zápasy', next], ['Odohrané zápasy', done]].forEach(([title, list]) => {
    if (!list.length) return;
    box.append(el('h2', 'sub', title));
    const ul = el('ul', 'list'); list.forEach(m => ul.append(row(m, t))); box.append(ul);
  });
}

/* ---------- najbližší zápas na úvode ---------- */
let timer;
function renderNext() {
  const box = $('#next'); if (!box) return;
  const all = [];
  for (const [k, t] of Object.entries(TEAMS)) for (const m of t.matches) if (upcoming(m)) all.push({ k, t, m });
  all.sort((a, b) => when(a.m) - when(b.m));
  box.textContent = ''; clearInterval(timer);
  if (!all.length) { box.append(el('p', 'note', 'Nový rozpis zápasov pripravujeme. Pozrite si výsledky v jednotlivých oddieloch.')); return; }
  const { t, m } = all[0], home = m[2] === t.us;
  let i = 0; const add = n => { n.style.setProperty('--i', i++); box.append(n); return n; };
  const chip = el('div', 'chip'); chip.append(el('i'), document.createTextNode(`Najbližší zápas · ${t.short}`)); add(chip);
  const vs = el('div', 'vs'); vs.append(el('span', m[2] === t.us ? 'us' : '', m[2]), el('small', '', 'proti'), el('span', m[3] === t.us ? 'us' : '', m[3])); add(vs);
  const wb = el('div', 'when-big'); wb.append(document.createTextNode(fmtDate(m) + ' · '), el('b', '', m[1] || 'čas doplníme')); add(wb);
  const v = venue(m, t);
  add(el('p', 'where', (home ? 'Hráme doma' : 'Hráme vonku') + (v ? ' · ' + v : '')));
  const cd = add(el('div', 'cd'));
  const target = +when(m);
  const tick = () => {
    const s = Math.floor((target - Date.now()) / 1000);
    if (s <= 0) { cd.className = 'live'; cd.textContent = 'Zápas práve prebieha'; clearInterval(timer); return; }
    const parts = [['dní', Math.floor(s / 86400)], ['hodín', Math.floor(s % 86400 / 3600)], ['minút', Math.floor(s % 3600 / 60)], ['sekúnd', s % 60]];
    if (cd.children.length !== 4) { cd.textContent = ''; parts.forEach(([l]) => { const d = el('div', 'hud'); d.append(el('b'), el('span', '', l)); cd.append(d); }); }
    parts.forEach(([, v], j) => cd.children[j].firstChild.textContent = String(v).padStart(2, '0'));
  };
  tick(); timer = setInterval(tick, 1000);
  const a = el('div', 'acts'); const b1 = el('a', 'btn', 'Rozpis oddielu'); b1.href = t.page;
  const b2 = el('a', 'btn ghost', 'Prihlásiť dieťa'); b2.href = 'prihlaska.html'; a.append(b1, b2); add(a);

  const strip = $('#strip'); if (strip) {
    strip.textContent = '';
    all.slice(1, 8).forEach(({ t, m }) => {
      const a = el('a'); a.href = t.page;
      a.append(el('b', '', t.short), el('span', '', `${fmtDate(m)}${m[1] ? ', ' + m[1] : ''}`), el('em', '', `${m[2] === t.us ? 'doma' : 'vonku'} · ${opp(m, t)}`));
      strip.append(a);
    });
    strip.hidden = !strip.children.length;
  }
}

/* ---------- novinky ---------- */
function renderNews() {
  const box = $('#news'); if (!box) return;
  [...NEWS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).forEach(n => {
    const c = el('article', 'card rv');
    const tl = el('div', 'tagline'); tl.append(document.createTextNode(n.tag), el('time', '', fmtLong([n.date])));
    c.append(tl, el('h3', '', n.title), el('p', '', n.text)); box.append(c);
  });
}

/* ---------- kto sme ---------- */
function renderAbout() {
  const t = $('#about-text'); if (!t) return; t.textContent = KTO_SME.text;
  const n = $('#nums'); const years = new Date().getFullYear() - KTO_SME.founded;
  [[years, 'rokov histórie'], [KTO_SME.sections, 'oddielov'], [KTO_SME.members, 'členov']].forEach(([v, l]) => {
    if (!v) return; const d = el('div'); const b = el('b', '', v); b.dataset.count = v; d.append(b, el('span', '', l)); n.append(d);
  });
}
function countUps() {
  $$('[data-count]').forEach(b => {
    const end = +b.dataset.count; if (reduce || isNaN(end)) return;
    b.textContent = '0';
    const run = () => { const t0 = performance.now(); const f = now => { const k = Math.min(1, (now - t0) / 1400); b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: .4 }); io.observe(b);
    setTimeout(() => { if (b.textContent === '0') b.textContent = end; }, 4000);
  });
}

/* ---------- oddiely (ikony) ---------- */
const ICONS = {
  ball: '<circle cx="24" cy="24" r="19"/><path d="M24 15l8 6-3 9H19l-3-9z"/><path d="M24 15V5M32 21l10-3M29 30l6 8M19 30l-6 8M16 21L6 18"/>',
  volley: '<circle cx="24" cy="24" r="19"/><path d="M24 5c0 10-6 15-17 17M24 5c8 5 11 12 11 19M43 26c-10 0-17 3-21 17M7 22c6 4 13 5 20 3"/>',
  stick: '<circle cx="35" cy="37" r="5"/><path d="M8 6l22 28M6 9l3-4"/><path d="M29 33l-3 3"/>'
};
const SEC = [
  ['a-muzstvo.html', 'A mužstvo', 'VI. liga muži', 'ball'], ['futbal-mladez.html', 'Futbal mládež', 'U15, U10, U8, U7, predprípravka', 'ball'],
  ['volejbal-zeny.html', 'Volejbal ženy', 'Bratislavská volejbalová liga', 'volley'], ['volejbal-mladez.html', 'Volejbal mládež', 'Od prehadzovanej po kadetky', 'volley'],
  ['florbal.html', 'Florbal', 'ŠK Hammers, Legendárna florbalová liga', 'stick']
];
function renderSections() {
  const b = $('#sections'); if (!b) return;
  SEC.forEach(([h, n, s, i], k) => {
    const a = el('a', 'card rv'); a.href = h; a.style.setProperty('--d', k);
    a.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[i]}</svg>`;
    const d = el('div'); d.append(el('h3', '', n), el('small', '', s)); a.append(d); b.append(a);
  });
}

/* ---------- záložky ---------- */
$$('[data-tabs]').forEach(w => {
  const tabs = $$('[role=tab]', w), panels = $$('[role=tabpanel]', w);
  const show = id => { tabs.forEach(b => { const on = b.dataset.t === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); panels.forEach(p => p.hidden = p.id !== id); };
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => { show(b.dataset.t); try { history.replaceState(null, '', '#' + b.dataset.t); } catch (e) {} });
    b.addEventListener('keydown', e => { const j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null; if (j == null) return; const n = tabs[(j + tabs.length) % tabs.length]; n.focus(); n.click(); });
  });
  const h = location.hash.slice(1); show(tabs.some(b => b.dataset.t === h) ? h : tabs[0].dataset.t);
});

/* ---------- galéria ---------- */
const gal = $('#gallery');
if (gal) {
  if (!PHOTOS.length) { for (let i = 0; i < 6; i++) { const g = el('div', 'ghost-t'); g.style.setProperty('--i', i); gal.append(g); } }
  else {
    const lb = $('#lightbox'), cats = [...new Set(PHOTOS.map(p => p.cat))], f = $('#filters');
    const show = c => { gal.textContent = ''; PHOTOS.filter(p => !c || p.cat === c).forEach(p => { const b = el('button'), i = el('img'); i.src = p.src; i.alt = p.text || p.cat; i.loading = 'lazy'; b.append(i); b.onclick = () => { $('img', lb).src = p.src; $('img', lb).alt = i.alt; $('p', lb).textContent = p.text || ''; lb.showModal(); }; gal.append(b); }); };
    ['Všetko', ...cats].forEach((c, n) => { const b = el('button', '', c); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', !n); b.onclick = () => { $$('[role=tab]', f).forEach(x => x.setAttribute('aria-selected', x === b)); show(n ? c : ''); }; f.append(b); });
    show('');
  }
  const em = $('#gal-empty'); if (em) em.hidden = !!PHOTOS.length;
}

/* ---------- e-shop ---------- */
const prods = $('#products');
let cart = [];
const eur = n => n + ' €';
const MAIL_TO = (typeof MAIL === 'string' ? MAIL : '');
function saveCart() { try { localStorage.setItem('sk-cart', JSON.stringify(cart)); } catch (e) {} }
function cartText() {
  const lines = cart.map(c => { const p = PRODUCTS.find(x => x.id === c.id); return `${p.name}, veľkosť ${c.size}, ${c.qty} ks, ${eur(p.price * c.qty)}`; });
  return lines.join('\n') + (lines.length ? `\nSpolu: ${eur(cart.reduce((s, c) => s + PRODUCTS.find(x => x.id === c.id).price * c.qty, 0))}` : '');
}
function drawCart() {
  const ul = $('#cart'); if (!ul) return; ul.textContent = '';
  cart = cart.filter(c => PRODUCTS.some(p => p.id === c.id) && SIZES.includes(c.size));
  let sum = 0, n = 0;
  cart.forEach((c, i) => {
    const p = PRODUCTS.find(x => x.id === c.id); sum += p.price * c.qty; n += c.qty;
    const li = el('li'), d = el('div'); d.append(el('b', '', p.name), el('small', '', `veľkosť ${c.size} · ${eur(p.price)}`));
    const q = el('div', 'qty'), mi = el('button', '', '−'), pl = el('button', '', '+');
    mi.type = pl.type = 'button'; mi.setAttribute('aria-label', 'Menej'); pl.setAttribute('aria-label', 'Viac');
    mi.onclick = () => { c.qty = Math.max(1, c.qty - 1); drawCart(); }; pl.onclick = () => { c.qty = Math.min(20, c.qty + 1); drawCart(); };
    q.append(mi, el('span', '', c.qty), pl);
    const rm = el('button', 'rm', 'Odstrániť'); rm.type = 'button'; rm.onclick = () => { cart.splice(i, 1); drawCart(); };
    li.append(d, q, rm); ul.append(li);
  });
  $('#empty').hidden = cart.length > 0;
  $('#total').hidden = !cart.length; $('#total b').textContent = eur(sum);
  $('#items').value = cartText();
  const fab = $('#fab'); fab.classList.toggle('on', n > 0); $('#fab-n').textContent = n;
  saveCart();
}
if (prods) {
  try { cart = JSON.parse(localStorage.getItem('sk-cart')) || []; } catch (e) { cart = []; }
  PRODUCTS.forEach((p, k) => {
    const a = el('article', 'card prod rv'); a.style.setProperty('--d', k % 3);
    const ph = el('div', 'ph'), im = el('img'); im.src = `img/produkty/${p.id}.jpg`; im.alt = p.name; im.loading = 'lazy'; ph.append(im);
    const sel = el('select'); sel.id = 'size-' + p.id; sel.setAttribute('aria-label', 'Veľkosť, ' + p.name);
    SIZES.forEach(s => { const o = el('option', '', s); if (s === 'M') o.selected = true; sel.append(o); });
    const b = el('button', 'btn', 'Pridať'); b.type = 'button';
    b.onclick = () => {
      const f = cart.find(c => c.id === p.id && c.size === sel.value);
      if (f) f.qty = Math.min(20, f.qty + 1); else cart.push({ id: p.id, size: sel.value, qty: 1 });
      drawCart(); b.textContent = 'Pridané ✓'; setTimeout(() => b.textContent = 'Pridať', 1300);
    };
    const row = el('div', 'row'); row.append(sel, b);
    a.append(ph, el('h3', '', p.name), el('div', 'price', eur(p.price)), el('p', '', p.desc), row); prods.append(a);
  });
  drawCart();
}

/* ---------- formuláre ---------- */
function mailHref(f) {
  const d = Object.fromEntries(new FormData(f)); const order = f.id === 'order';
  const subj = order ? 'Objednávka z webu ŠK Hamuliakovo' : 'Prihláška dieťaťa, ŠK Hamuliakovo';
  const body = order
    ? `${d.polozky || ''}\n\nMeno: ${d.meno}\nTelefón: ${d.telefon}\nE-mail: ${d.email}\nPoznámka: ${d.poznamka || ''}`
    : `Dieťa: ${d.dieta}\nVek: ${d.vek}\nOddiel: ${d.oddiel}\nRodič: ${d.rodic}\nTelefón: ${d.telefon}\nE-mail: ${d.email}`;
  return `mailto:${MAIL_TO}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
}
$$('form[data-netlify]').forEach(f => f.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = $('.msg', f), btn = $('button[type=submit]', f); msg.textContent = '';
  if (f.id === 'order' && !cart.length) { msg.textContent = 'Najprv pridajte aspoň jeden kus tovaru.'; return; }
  if (!f.reportValidity()) return;
  btn.disabled = true;
  try {
    const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() });
    if (!r.ok) throw new Error(r.status);
    if (f.id === 'order') { cart = []; saveCart(); }
    location.href = f.getAttribute('action');
  } catch (err) {
    btn.disabled = false;
    msg.textContent = 'Odoslanie sa nepodarilo. Skúste to znova, alebo to pošlite e-mailom: ';
    const a = el('a', '', 'otvoriť e-mail'); a.href = mailHref(f); msg.append(a, document.createTextNode(` (${MAIL_TO})`));
  }
}));

/* ---------- efekty ---------- */
$$('.card').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));
function reveal() {
  const items = $$('.rv:not(.in)'); if (!items.length) return;
  if (reduce || !('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach(i => io.observe(i));
  setTimeout(() => items.forEach(i => i.classList.add('in')), 5000);
}

/* ---------- spustenie ---------- */
function renderAll() { $$('.matches').forEach(renderTeam); renderNext(); }
renderAll(); renderNews(); renderAbout(); renderSections(); countUps(); reveal();

/* Výsledky z ligových stránok doplní server (Netlify). Ak nie je dostupný, ostáva to, čo je v data.js. */
if ($('.matches') || $('#next')) {
  fetch('/api/vysledky').then(r => r.ok ? r.json() : null).then(res => {
    if (!res) return; let ch = false;
    for (const [k, t] of Object.entries(TEAMS)) for (const m of t.matches) { const v = res[k + '|' + m[0]]; if (!m[4] && v) { m[4] = v; ch = true; } }
    if (ch) renderAll();
  }).catch(() => {});
}
})();
