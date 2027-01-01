// Strana /r/?id=<ruta>: javnu rutu vidi svako. Ko nije prijavljen, a ruta nije otvorena za sve, dobija prijavu.
import { t } from '../app/i18n.js';
import { distanceM, nearestOnTrack } from '../app/utils/geo.js';
import { sanitizeRoute } from '../app/utils/sanitize.js';
import { isOwnGpx } from '../app/services/cloudPayload.js';
import { currentUser, myRoute, publicRoute } from './api.js';
import { ago, avatar, DIFF, downloadGpx, el, failBox, hours, kostur, loginForm, nameOf, num, pinMark } from './ui.js';
import { drawLine, ends, makeMap, place } from './mapa.js';
import { photoPopup, placePhoto } from './slike.js';

const box = document.getElementById('ruta'), intro = document.getElementById('uvod');
const id = new URLSearchParams(location.search).get('id') || '';

const stat = (value, label, color) => { const b = el('b', {}, value); if (color) b.style.color = color; return el('div', {}, b, el('span', {}, label)); };

function elevation(track, ele) {
  let d = 0; const pts = [];
  track.forEach((p, i) => { if (i) d += distanceM(track[i - 1], p); if (Number.isFinite(ele[i])) pts.push([d, ele[i]]); });
  if (pts.length < 2 || !d) return null;
  const hs = pts.map((p) => p[1]), lo = Math.round(hs.reduce((a, b) => Math.min(a, b))), hi = Math.round(hs.reduce((a, b) => Math.max(a, b)));
  const step = Math.ceil(pts.length / 400), span = Math.max(20, hi - lo);
  const line = pts.filter((_, i) => i % step === 0 || i === pts.length - 1).map(([x, y]) => `${(x / d * 1000).toFixed(1)} ${(150 - (y - lo) / span * 135).toFixed(1)}`).join('L');
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 1000 160', preserveAspectRatio: 'none', role: 'img', class: 'n-ele', 'aria-label': t('Visina od {a} do {b} metara', { a: lo, b: hi }) })) svg.setAttribute(k, v);
  const from = (pts[0][0] / d * 1000).toFixed(1), to = (pts.at(-1)[0] / d * 1000).toFixed(1);
  for (const [path, cls] of [[`M${from} 160L${line}L${to} 160Z`, 'area'], [`M${line}`, 'line']]) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', path); p.setAttribute('class', cls); svg.append(p); }
  return el('section', {}, el('h2', {}, t('Profil visine')), svg, el('div', { class: 'n-ends' }, el('span', {}, t('najniže {n} m', { n: lo })), el('span', {}, t('najviše {n} m', { n: hi }))));
}

function points(id, track, pins) {
  if (!pins.length) return null;
  const at = [0]; for (let i = 1; i < track.length; i++) at.push(at[i - 1] + distanceM(track[i - 1], track[i]));
  const list = pins.map((p) => { const n = nearestOnTrack(p.coords, track), k = Math.max(0, n.index);
    return { p, km: (at[k] + (n.t || 0) * ((at[k + 1] ?? at[k]) - at[k])) / 1000 }; }).sort((a, b) => a.km - b.km);
  const photos = list.filter(({ p }) => p.photo);
  return el('div', {}, photos.length > 0 && el('section', {}, el('h2', {}, t('Slike mesta')), el('ul', { class: 'n-photos' }, ...photos.map(({ p, km }) =>
    el('li', {}, placePhoto(id, p, nameOf(p)), el('strong', {}, nameOf(p)), el('span', { class: 'n-mute' }, `km ${num(km)}`))))),
  el('section', {}, el('h2', {}, t('Tačke na putu')), el('ul', { class: 'n-pins' }, ...list.map(({ p, km }) => {
    return el('li', {}, pinMark(p), el('span', {}, nameOf(p)), el('span', { class: 'n-mute' }, `km ${num(km)}`));
  }))));
}

function show(raw, { check, recommended } = {}) {
  const r = sanitizeRoute(raw, { imported: false });
  if (!r) return gone();
  document.title = `${r.name} – ATV Offroad`;
  const nick = r.author || t('Vozač'), [diff, color] = DIFF[r.difficulty], sec = r.movingSec || r.durationSec;
  const mapBox = el('div', { class: 'n-map', role: 'region', 'aria-label': t('Mapa rute {name}', { name: r.name }) });
  const open = document.getElementById('otvori');
  box.replaceChildren(el('div', { class: 'n-route' },
    el('div', { class: 'n-side' }, recommended && el('p', { class: 'n-rec' }, t('Preporučena')), el('h1', {}, r.name), (isOwnGpx(raw) || r.source === 'gpx') && el('span', { class: 'n-gpx' }, t('Uvezena')),
      el('p', { class: 'n-who' }, avatar(r.authorAvatar, nick), [nick, r.vehicle].filter(Boolean).join(', ')),
      el('div', { class: 'n-stats' }, stat(`${num(r.distanceKm)} km`, t('dužina')), r.elevationGain > 0 && stat(`${num(r.elevationGain, 0)} m`, t('uspon')),
        sec > 60 && stat(hours(sec), t('vreme vožnje')), stat(t(diff), t('težina'), color)),
      check?.at && el('p', { class: check.ok ? 'n-ok' : 'n-bad' }, t(check.ok ? 'Prohodno. Ocenio vozač {ago}.' : 'Nije prohodno. Ocenio vozač {ago}.', { ago: ago(check.at) })),
      open, el('button', { type: 'button', class: 'n-btn', onclick: () => downloadGpx(r) }, t('Preuzmi GPX')),
      el('p', { class: 'n-note' }, t('Ruta pokazuje kuda je neko prošao. Ne znači da je prolaz svuda dozvoljen.'))),
    el('div', { class: 'n-main' }, mapBox, elevation(r.track, r.ele), points(id, r.track, r.pins))));
  intro.hidden = true;
  const map = makeMap(mapBox, { base: 'Noć' }), line = drawLine(map, r.track);
  map.fitBounds(line.bounds(), { padding: [30, 30], maxZoom: 16 });
  ends(map, r.track);
  for (const p of r.pins) {
    const m = place(map, p.coords, p, nameOf(p));
    if (p.photo) photoPopup(m, id, p, nameOf(p));
  }
}
function gone() {
  box.replaceChildren(el('div', { class: 'n-empty' }, el('h2', {}, t('Ove rute više nema u Zajednici')), el('p', {}, t('Vlasnik ju je sklonio, ili link nije ceo.'))));
}
function login() {
  box.replaceChildren(loginForm(t('Prijavi se da vidiš rutu na mapi'), t('Ova ruta nije otvorena za sve, ili je više nema. Isti e-mail i šifra kao u aplikaciji.'), load));
}
async function load() {
  if (!/^[\w-]{1,64}$/.test(id)) return gone();
  box.replaceChildren(kostur('ruta'));
  try {
    // Svoju rutu vlasnik vidi celu, i kad je privatna; tuđu samo iz Zajednice (skraćen javni zapis).
    const [own, open] = await Promise.all([currentUser() && myRoute(id), publicRoute(id)]), pub = own?.visibility === 'private' ? null : open;
    const raw = own?.payload ? { ...own.payload, author: pub?.author || own.payload.author, authorAvatar: pub?.authorAvatar || own.payload.authorAvatar } : pub;
    if (raw) show(raw, pub || {}); else if (currentUser()) gone(); else login();
  } catch (e) { if (e.expired) load(); // istekla prijava je već obrisana, pa drugi pokušaj ide kao gost
    else box.replaceChildren(failBox(e, load)); }
}
load();
