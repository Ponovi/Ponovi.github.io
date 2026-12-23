// Strana „Rute zajednice”: sve javne ture na jednoj mapi i kao kartice sa slikom. Samo za prijavljene.
import { t } from '../app/i18n.js';
import { sanitizeRoute } from '../app/utils/sanitize.js';
import { currentUser, officialPins, publicRoutes } from './api.js';
import { ago, avatar, DIFF, el, failBox, loginForm, nameOf, num, PINS } from './ui.js';
import { dot, drawLine, makeMap, RELIEF_URL } from './mapa.js';
import { routePicture } from './reljef.js';
import { photoPopup } from './slike.js';

const box = document.getElementById('rute'), { up } = box.dataset;
let filter = 'all';

// Slika se crta tek kad kartica priđe ekranu, da se visine ne preuzimaju za sve odjednom.
const seen = new IntersectionObserver((list) => {
  for (const e of list) if (e.isIntersecting) { seen.unobserve(e.target); e.target.draw(); }
}, { rootMargin: '300px' });

function card(r, onFocus) {
  const [diff, color] = DIFF[r.difficulty], nick = r.author || t('Vozač'), photos = r.pins.filter((p) => p.photo).length;
  const pic = el('canvas', { width: 720, height: 450, 'aria-hidden': 'true' });
  pic.draw = () => routePicture(pic, r.track, color);
  seen.observe(pic);
  const d = el('span', {}, t(diff)); d.style.color = color;
  return el('li', { onmouseenter: () => onFocus(r.id), onmouseleave: () => onFocus(null), onfocusin: () => onFocus(r.id), onfocusout: () => onFocus(null) },
    el('a', { class: 'n-card', href: `${up}r/?id=${encodeURIComponent(r.id)}` }, pic,
      r.recommended && el('span', { class: 'n-rec' }, t('Preporučena')), el('strong', {}, r.name),
      el('span', { class: 'n-facts' }, el('span', {}, `${num(r.distanceKm)} km`), r.elevationGain > 0 && el('span', {}, `${t('uspon')} ${num(r.elevationGain, 0)} m`), d, photos > 0 && el('span', {}, t('slika mesta: {n}', { n: photos }))),
      el('span', { class: 'n-who' }, avatar(r.authorAvatar, nick), [nick, r.vehicle].filter(Boolean).join(', ')),
      r.check?.at && el('span', { class: r.check.ok ? 'n-ok' : 'n-bad' }, t(r.check.ok ? 'Prohodno. Ocenio vozač {ago}.' : 'Nije prohodno. Ocenio vozač {ago}.', { ago: ago(r.check.at) }))));
}

function show(routes) {
  if (!routes.length) return box.replaceChildren(el('p', { class: 'n-empty' }, t('Još nema objavljenih ruta.')));
  const mapBox = el('div', { class: 'n-map', role: 'region', 'aria-label': t('Mapa javnih ruta') });
  const list = el('ul', { class: 'n-cards' });
  const btns = Object.entries({ all: [t('Sve')], ...DIFF }).map(([k, [label]]) => el('button', { type: 'button', class: 'n-btn', onclick: () => { filter = k; draw(); } }, t(label)));
  box.replaceChildren(mapBox, el('div', { class: 'n-row n-filter', role: 'group', 'aria-label': t('težina') }, ...btns), list,
    el('p', { class: 'n-note' }, t('Privatne ture se ovde ne vide. Sa početka i kraja svake javne ture skinuto je po 200 m.'), ' ', t('Reljef'), ': ', el('a', { href: RELIEF_URL }, 'Mapzen, SRTM, EU-DEM'), '.'));
  const map = makeMap(mapBox);
  officialPins().then((pins) => { for (const p of pins) {
    const m = dot(map, [p.lat, p.lon], (PINS[p.type] || PINS.vidikovac)[1], `★ ${nameOf(p)}`, p.photo ? 11 : 9);
    photoPopup(m.setStyle({ color: '#f5a524' }), null, p, nameOf(p), t('★ Zvanična tačka'));
  } }).catch(() => {}); // bez tačaka mapa i dalje radi
  let lines = [];
  const focus = (id) => lines.forEach((l) => l.fade(id !== null && l.id !== id));
  function draw() {
    const shown = routes.filter((r) => filter === 'all' || r.difficulty === filter);
    btns.forEach((b, i) => b.setAttribute('aria-pressed', String(['all', ...Object.keys(DIFF)][i] === filter)));
    lines.forEach((l) => l.remove());
    lines = shown.map((r) => ({ id: r.id, ...drawLine(map, r.track, DIFF[r.difficulty][1], () => { location.href = `${up}r/?id=${encodeURIComponent(r.id)}`; }, r.name) }));
    list.replaceChildren(...(shown.length ? shown.map((r) => card(r, focus)) : [el('li', { class: 'n-empty' }, t('Nema tura ove težine.'))]));
    if (lines.length) map.fitBounds(lines.reduce((b, l) => b.extend(l.bounds()), lines[0].bounds()), { padding: [30, 30], maxZoom: 14 });
  }
  draw();
}

function clean({ id, public_payload: p }) {
  const r = p && sanitizeRoute({ ...p, id }, { imported: false });
  return r && { ...r, check: p.check, recommended: p.recommended === true };
}
function login() {
  box.replaceChildren(loginForm(t('Prijavi se da vidiš rute'), t('Rute vide samo prijavljeni vozači. Isti mejl i šifra kao u aplikaciji.'), load));
}
async function load() {
  if (!currentUser()) return login();
  box.replaceChildren(el('p', { class: 'n-empty', role: 'status' }, t('Učitavam...')));
  try { show((await publicRoutes()).map(clean).filter(Boolean)); }
  catch (e) { if (e.expired) login(); else box.replaceChildren(failBox(e, load)); }
}
load();
