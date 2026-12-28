(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = '/assets/img/', MIN = 6, MAX = 12, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang = 'pt';
try { lang = localStorage.getItem('hr-lang') === 'en' ? 'en' : 'pt'; } catch (e) {}

// id, kind, image prefix, [pt, en] name, [pt, en] text
const R = [
  ['original', 'doce', 'r', ['Original', 'Original'], ['O mais vendido, com cobertura de cream cheese.', 'The best seller, with cream cheese frosting.']],
  ['nutella', 'doce', 'r', ['Nutella', 'Nutella'], ['Cobertura de Nutella com avelãs inteiras.', 'Nutella topping with whole hazelnuts.']],
  ['pistacio', 'doce', 'r', ['Pistácio', 'Pistachio'], ['Cobertura de pistácio com pistácio picado.', 'Pistachio topping with chopped pistachios.']],
  ['biscoff', 'doce', 'r', ['Biscoff', 'Biscoff'], ['Cobertura cremosa, fio de creme Biscoff e bolacha Biscoff por cima.', 'Creamy topping, a drizzle of Biscoff spread and a Biscoff biscuit.']],
  ['morango', 'doce', 'r', ['Cheesecake de Morango', 'Strawberry Cheesecake'], ['Creme por cima, com morango.', 'Cream on top, with strawberry.']],
  ['frosting', 'doce', 'r', ['Classic Frosting', 'Classic Frosting'], ['Cobertura branca com um fio dourado por cima.', 'White frosting with a golden drizzle.']],
  ['bueno', 'doce', 'r', ['Kinder Bueno', 'Kinder Bueno'], ['Creme e chocolate, com pedaços de Kinder Bueno e um toque crocante.', 'Cream and chocolate, with pieces of Kinder Bueno and a little crunch.']],
  ['raffaello', 'doce', 'r', ['Raffaello', 'Raffaello'], ['Com um Raffaello no topo.', 'With a Raffaello on top.']],
  ['limao', 'doce', 'r', ['Lemon Cheesecake', 'Lemon Cheesecake'], ['Roll de canela coberto com glacé de limão.', 'Cinnamon roll covered in lemon icing.']],
  ['vegan', 'vegan', 'r', ['Classic Vegan', 'Classic Vegan'], ['Massa macia com canela e uma cobertura leve de açúcar.', 'Soft dough with cinnamon and a light sugar topping.']],
  ['maca', 'vegan', 'r', ['Maçã e Canela', 'Apple Cinnamon'], ['Massa macia com canela, coberta com pedaços de maçã. Vegan.', 'Soft dough with cinnamon, topped with apple pieces. Vegan.']],
  ['bacon', 'salgado', 'r', ['Bacon e Cheddar', 'Bacon and Cheddar'], ['Queijo creme, bacon e queijo cheddar.', 'Cream cheese, bacon and cheddar.']],
  ['queijo', 'salgado', 'r', ['Queijo e Alho', 'Cheese and Garlic'], ['Queijo creme, mozarela, alho e ervas aromáticas.', 'Cream cheese, mozzarella, garlic and herbs.']],
  ['frango', 'salgado', 'r', ['Frango e Brie', 'Chicken and Brie'], ['Frango assado e queijo brie.', 'Roast chicken and brie.']],
].map(([id, kind, t, name, text]) => ({ id, kind, name, text, src: IMG + t + '-' + id + '.webp', small: IMG + t + '-' + id + '-s.webp' }));
const byId = Object.fromEntries(R.map(r => [r.id, r]));
const KINGS = [['Original', 'Original'], ['Nutella', 'Nutella'], ['Pistácio', 'Pistachio'], ['Red Velvet', 'Red Velvet']];
const T = {
  pt: { open: 'Aberto agora, até às 18h30', closed: 'Fechado agora. Abre ', today: 'hoje', tomorrow: 'amanhã', at: ' às 10h30', days: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'], long: ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
    empty: 'A caixa ainda está vazia.', per: 'Na loja, cada roll custa entre 3,50 € e 4,50 €.', est: (a, b) => `Rolls: entre ${a} € e ${b} €, a confirmar na loja.`, king: 'King Roll: preço a combinar.', full: 'A encomenda leva até 12 rolls. Tira um para trocar.', choose: 'Escolhe um roll aqui em baixo.', put: 'Pôr na caixa', inbox: 'Na caixa: ', need: 'Escolhe primeiro pelo menos um roll.', added: n => `King Roll ${n} na tua encomenda.`,
    msg: (l, d, h) => `Olá, Havana Rolls! Queria encomendar:\n${l}\nPara levantar: ${d}, às ${h}.\nNome: `, subj: 'Encomenda de rolls', add: 'Pôr na caixa: ', rem: 'Tirar da caixa: ', slot: 'Lugar vazio', less: 'Menos um: ', more: 'Mais um: ', title: 'Havana Rolls: cinnamon rolls feitos à mão em Faro' },
  en: { open: 'Open now, until 18:30', closed: 'Closed now. Opens ', today: 'today', tomorrow: 'tomorrow', at: ' at 10:30', days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], long: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    empty: 'Your box is still empty.', per: 'In the shop, each roll costs between €3.50 and €4.50.', est: (a, b) => `Rolls: between €${a} and €${b}, to be confirmed in the shop.`, king: 'King Roll: price on request.', full: 'An order holds up to 12 rolls. Take one out to swap it.', choose: 'Pick a roll from below.', put: 'Add to box', inbox: 'In the box: ', need: 'Choose at least one roll first.', added: n => `King Roll ${n} is in your order.`,
    msg: (l, d, h) => `Hello Havana Rolls! I would like to order:\n${l}\nPick-up: ${d}, at ${h}.\nName: `, subj: 'Roll order', add: 'Add to the box: ', rem: 'Take out of the box: ', slot: 'Empty space', less: 'One less: ', more: 'One more: ', title: 'Havana Rolls: handmade cinnamon rolls in Faro' }
};
const t = () => T[lang], L = a => a[lang === 'en' ? 1 : 0];
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

/* ---- time in Faro ---- */
const OPEN = 630, CLOSE = 1110, isOpenDay = d => d === 0 || d > 2;
function faro() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const date = new Date(Date.UTC(+p.year, p.month - 1, +p.day));
  return { date, day: date.getUTCDay(), min: p.hour * 60 + +p.minute };
}
function status() {
  const n = faro(); let s;
  if (isOpenDay(n.day) && n.min >= OPEN && n.min < CLOSE) s = t().open;
  else {
    let k = isOpenDay(n.day) && n.min < OPEN ? 0 : 1;
    while (!isOpenDay((n.day + k) % 7)) k++;
    s = t().closed + (k === 0 ? t().today : k === 1 ? t().tomorrow : t().long[(n.day + k) % 7]) + t().at;
  }
  $$('[data-status]').forEach(e => e.textContent = s);
}
function week() {
  const n = faro().day;
  $('#week').replaceChildren(...[1, 2, 3, 4, 5, 6, 0].map(d => {
    const li = el('li', { textContent: t().days[d], className: (isOpenDay(d) ? '' : 'off') + (d === n ? ' now' : '') });
    if (d === n) li.setAttribute('aria-current', 'date');
    if (!isOpenDay(d)) li.title = lang === 'en' ? 'Closed' : 'Fechado';
    return li;
  }));
}

/* ---- flavours: a row of arches, one tap adds the roll ---- */
let filter = 'all';
function arches() {
  $('#arches').replaceChildren(...R.filter(r => filter === 'all' || r.kind === filter).map(r => {
    const im = el('img', { src: r.src, srcset: `${r.small} 240w, ${r.src} 480w`, sizes: '(max-width:600px) 38vw, 170px', alt: '', loading: 'lazy', width: 480, height: 480, draggable: false });
    const b = el('button', { type: 'button', className: 'arch ' + r.kind, onclick: () => add(r.id, im) }, el('span', { className: 'win' }, im), el('strong', { textContent: L(r.name) }), el('span', { className: 'txt', textContent: L(r.text) }), el('span', { className: 'pill' }));
    b.dataset.id = r.id; return el('li', {}, b);
  }));
  counts();
}
function counts() {
  $$('#arches .arch').forEach(b => {
    const n = box.filter(i => i === b.dataset.id).length;
    b.classList.toggle('has', n > 0); $('.pill', b).textContent = n ? t().inbox + n : t().put;
  });
}
function setFilter(f) {
  filter = f;
  $$('.filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
  arches();
}
$$('.filters button').forEach(b => b.onclick = () => setFilter(b.dataset.f));

/* ---- the box ---- */
let box = [], kings = [];
try { const s = JSON.parse(localStorage.getItem('hr-box') || '{}'); box = (s.box || []).filter(i => byId[i]).slice(0, MAX); kings = (s.kings || []).filter(i => KINGS[i]); } catch (e) {}
const hint = s => { $('#hint').textContent = s || ''; }, note = s => { $('#boxmsg').textContent = s || ''; };
function fly(from, src) {
  if (calm || !from || !from.animate) return;
  const a = from.getBoundingClientRect(), b = $('#cart').getBoundingClientRect(), s = Math.min(a.width, a.height);
  const im = el('img', { src, className: 'fly', alt: '' }); im.style.width = im.style.height = s + 'px'; document.body.append(im);
  const x = a.left + (a.width - s) / 2, y = a.top + (a.height - s) / 2, X = b.right - 24 - s / 2, Y = b.top + b.height / 2 - s / 2;
  im.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: `translate(${X}px,${Y}px) rotate(540deg) scale(.12)` }], { duration: 750, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = () => im.remove();
}
function add(id, from) {
  if (box.length >= MAX) { note(t().full); return false; }
  box.push(id); hint(''); note(''); fly(from, byId[id].small);
  const c = $('#cart'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  render(); return true;
}
function drop(i) { box.splice(i, 1); hint(''); note(''); render(); }
const euro = v => lang === 'en' ? v.toFixed(2) : v.toFixed(2).replace('.', ',');
let shown = [];
const room = () => Math.min(MAX, Math.max(MIN, (Math.floor(box.length / 3) + 1) * 3));
function render() {
  try { localStorage.setItem('hr-box', JSON.stringify({ box, kings })); } catch (e) {}
  $('#count').textContent = box.length + kings.length;
  const B = $('#box');
  const size = room();
  while (B.children.length > size) B.lastChild.remove();
  for (let i = 0; i < size; i++) {
    let s = B.children[i];
    if (!s) { s = el('button', { type: 'button' }); s.onclick = () => box[i] ? drop(i) : point(); B.append(s); }
    const r = byId[box[i]];
    s.className = 'slot' + (r ? ' full' : '');
    s.setAttribute('aria-label', r ? t().rem + L(r.name) : t().slot);
    if (shown[i] !== box[i] || (r && !s.firstChild)) s.replaceChildren(...(r ? [el('img', { src: r.small, alt: '' })] : []));
  }
  shown = [...box]; $('#clear').hidden = !box.length; counts();
  const count = {}; box.forEach(i => count[i] = (count[i] || 0) + 1);
  const row = (name, n, minus, plus) => {
    const m = el('button', { type: 'button', textContent: '−', onclick: minus }), li = el('li', {}, el('span', { className: 'n', textContent: name }), m, el('output', { textContent: n }));
    m.setAttribute('aria-label', t().less + name);
    if (plus) { const p = el('button', { type: 'button', textContent: '+', onclick: plus, disabled: box.length >= MAX }); p.setAttribute('aria-label', t().more + name); li.append(p); }
    return li;
  };
  const rows = Object.keys(count).map(id => row(L(byId[id].name), count[id], () => drop(box.lastIndexOf(id)), () => add(id)));
  kings.forEach(k => rows.push(row('King Roll ' + L(KINGS[k]), 1, () => { kings = kings.filter(x => x !== k); render(); })));
  $('#lines').replaceChildren(...(rows.length ? rows : [el('li', { className: 'empty', textContent: t().empty })]));
  $('#est').textContent = (box.length ? t().est(euro(box.length * 3.5), euro(box.length * 4.5)) : t().per) + (kings.length ? ' ' + t().king : '');
  $$('#kings button').forEach((b, i) => { b.setAttribute('aria-pressed', kings.includes(i)); b.className = 'btn' + (kings.includes(i) ? '' : ' line'); });
  links();
}
function tray() {
  $('#tray').replaceChildren(...R.map(r => {
    const im = el('img', { src: r.small, alt: '', loading: 'lazy', width: 84, height: 84, draggable: false }), b = el('button', { type: 'button', onclick: () => { if (!dragged) add(r.id, im); } }, im, L(r.name));
    b.setAttribute('aria-label', t().add + L(r.name)); drag(b, r); return b;
  }));
  $('#kings').replaceChildren(...KINGS.map((k, i) => el('button', { type: 'button', textContent: L(k), onclick: () => {
    const on = !kings.includes(i); kings = on ? [...kings, i] : kings.filter(x => x !== i);
    $('#king-hint').textContent = on ? t().added(L(k)) : ''; render();
  } })));
  $('#king-hint').textContent = '';
}
// an empty place shows where the rolls are
function point() {
  note(t().choose);
  const T = $('#tray'); T.classList.remove('nudge'); void T.offsetWidth; T.classList.add('nudge');
  const b = T.getBoundingClientRect(); if (b.top > innerHeight - 90) T.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
}
// mouse and pen: drag a roll from the tray into the box
let dragged = false;
function drag(b, r) {
  b.addEventListener('pointerdown', e => {
    dragged = false; if (e.pointerType === 'touch' || e.button) return;
    const x0 = e.clientX, y0 = e.clientY, B = $('#box'); let g;
    const over = v => { const q = B.getBoundingClientRect(); return v.clientX > q.left && v.clientX < q.right && v.clientY > q.top && v.clientY < q.bottom; };
    const move = v => {
      if (!g) { if (Math.hypot(v.clientX - x0, v.clientY - y0) < 7) return; dragged = true; g = el('img', { src: r.small, className: 'fly', alt: '' }); g.style.width = g.style.height = '110px'; document.body.append(g); document.body.classList.add('dragging'); }
      g.style.transform = `translate(${v.clientX - 55}px,${v.clientY - 55}px) rotate(${(v.clientX - x0) / 2}deg)`; B.classList.toggle('over', over(v));
    };
    const end = v => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end);
      if (!g) return; g.remove(); B.classList.remove('over'); document.body.classList.remove('dragging');
      if (v.type === 'pointerup' && over(v)) add(r.id); setTimeout(() => dragged = false, 0);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  });
}
$('#surprise').onclick = () => {
  if (box.length >= MAX) return note(t().full);
  const goal = box.length < MIN ? MIN : Math.min(MAX, (Math.floor(box.length / 3) + 1) * 3);
  const mix = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const pool = [...mix(R.filter(r => !box.includes(r.id))), ...mix(R)];
  while (box.length < goal) box.push(pool.shift().id);
  hint(''); note(''); render();
};
$('#clear').onclick = () => { box = []; hint(''); note(''); render(); $('#surprise').focus({ preventScroll: true }); };

/* ---- pick-up ---- */
let days = [], pick = 0;
function calendar() {
  const n = faro(); days = [];
  for (let k = 0; days.length < 5; k++) {
    const d = new Date(n.date.getTime() + k * 864e5);
    if (isOpenDay(d.getUTCDay()) && (k || n.min < CLOSE - 30)) days.push({ d, today: !k });
  }
  pick = Math.min(pick, days.length - 1);
  $('#days').replaceChildren(...days.map((x, i) => {
    const inp = el('input', { type: 'radio', name: 'day', checked: i === pick, onchange: () => { pick = i; hours(); links(); } });
    return el('label', {}, inp, el('span', { textContent: t().days[x.d.getUTCDay()] + ' ' + x.d.getUTCDate() }));
  }));
  hours();
}
function hours() {
  const s = $('#hour'), old = s.value, from = days[pick].today ? faro().min + 1 : 0, o = [];
  for (let m = OPEN; m < CLOSE; m += 30) if (m >= from) o.push(String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'));
  s.replaceChildren(...o.map(v => el('option', { textContent: v, value: v })));
  if (o.includes(old)) s.value = old;
}
$('#hour').onchange = () => links();
function links() {
  if (!days.length) return;
  const count = {}; box.forEach(i => count[i] = (count[i] || 0) + 1);
  const l = [...Object.keys(count).map(i => `${count[i]} x ${L(byId[i].name)}`), ...kings.map(k => '1 x King Roll ' + L(KINGS[k]))].join('\n');
  const x = days[pick].d, d = `${t().long[x.getUTCDay()]} ${x.getUTCDate()}/${x.getUTCMonth() + 1}`;
  const m = encodeURIComponent(t().msg(l, d, $('#hour').value));
  $('#sms').href = 'sms:+351964587894?&body=' + m;
  $('#mail').href = `mailto:geral@havanarolls.pt?subject=${encodeURIComponent(t().subj)}&body=${m}`;
}
['#sms', '#mail'].forEach(s => $(s).addEventListener('click', e => { if (!box.length && !kings.length) { e.preventDefault(); hint(t().need); } }));
$('#order').onsubmit = e => e.preventDefault();

/* ---- language ---- */
function setLang(l) {
  lang = l; try { localStorage.setItem('hr-lang', l); } catch (e) {}
  document.documentElement.lang = l === 'en' ? 'en' : 'pt-PT'; document.title = t().title;
  $$('[data-en]').forEach(e => { e.dataset.pt ??= e.textContent; e.textContent = l === 'en' ? e.dataset.en : e.dataset.pt; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  hint(''); note(''); status(); week(); arches(); tray(); calendar(); render();
}
$$('.lang button').forEach(b => b.onclick = () => { if (b.dataset.lang !== lang) setLang(b.dataset.lang); });

/* ---- menu and clean paths ---- */
const nav = $('#nav'), mb = $('.menu-btn');
const menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
mb.onclick = () => menu(!nav.classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } });
matchMedia('(min-width:1061px)').onchange = () => menu(false);
const secs = $$('section[id],footer[id]');
function mark(id) { $$('#nav a').forEach(a => a.getAttribute('href') === '/' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }
function go(path, how = 'push') {
  const id = path.slice(1) || 'inicio', s = document.getElementById(id); if (!s) return;
  menu(false);
  if (how === 'push' && location.pathname !== path) history.pushState(null, '', path);
  mark(id);
  if (id === 'inicio') scrollTo({ top: 0, behavior: how === 'push' && !calm ? 'smooth' : 'auto' });
  else s.scrollIntoView({ behavior: how === 'push' && !calm ? 'smooth' : 'auto' });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="/"]'); if (!a || e.ctrlKey || e.metaKey) return;
  e.preventDefault(); if (a.dataset.go) setFilter(a.dataset.go); go(a.getAttribute('href'));
});
addEventListener('popstate', () => go(location.pathname, 'pop'));
// the address follows the section, once the scroll has settled
let settle = 0;
addEventListener("scroll", () => { clearTimeout(settle); settle = setTimeout(() => {
  const top = $("header").offsetHeight, line = top + (innerHeight - top) * .35;
  let s = secs[0]; secs.forEach(x => { if (x.getBoundingClientRect().top <= line) s = x; });
  const p = "/" + s.id; mark(s.id);
  if (location.pathname !== p && !(s === secs[0] && location.pathname === "/")) history.replaceState(null, "", p);
}, 150); }, { passive: true });

/* ---- motion ---- */
const reel = $('#reel'); $$('img', reel).forEach(i => reel.append(i.cloneNode()));
const far = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('away', !e.isIntersecting)), { rootMargin: '200px' });
[$('.ramp'), $('.film'), $('.road'), $('#stream')].forEach(e => far.observe(e));
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); rv.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
$$('.rv').forEach(e => rv.observe(e));

/* ---- reviews: one endless strip, right to left ---- */
const track = $('#track');
$$('figure', track).forEach(f => { const c = f.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.append(c); });
$('#hold').onclick = e => { const on = $('#stream').classList.toggle('held'); e.currentTarget.setAttribute('aria-pressed', on); };

setLang(lang);
setInterval(status, 60000);
if (location.pathname !== '/') { history.scrollRestoration = 'manual'; go(location.pathname, 'pop'); addEventListener('load', () => go(location.pathname, 'pop')); }
})();
