// Strana /r/?id=<ruta>: bez prijave nudi aplikaciju i prijavu, sa prijavom prikazuje rutu na mapi.
import { t } from '../app/i18n.js';
import { distanceM, nearestOnTrack } from '../app/utils/geo.js';
import { sanitizeRoute } from '../app/utils/sanitize.js';
import { currentUser, myRoute, publicRoute } from './api.js';
import { ago, avatar, DIFF, downloadGpx, el, failBox, loginForm, num } from './ui.js';
import { dot, drawLine, makeMap } from './mapa.js';
import { placePhoto } from './slike.js';

// Boje i nazivi kao PIN_TYPES u atv-mapa/src/constants.js.
const PINS = {
  blato: ['Blato / Voda', '#a16207'], kvar: ['Kvar / Pomoć', '#d9402c'], vidikovac: ['Vidikovac / Kamp', '#16a34a'], opasnost: ['Prepreka / Opasno', '#ea580c'],
  gorivo: ['Gorivo / Pumpa', '#ca8a04'], prodavnica: ['Prodavnica / Piće', '#db2777'], servis: ['Vulkanizer / Servis', '#4f46e5'], izvor: ['Izvor / Pijaća voda', '#0284c7'],
  rampa: ['Rampa / Privatno', '#9333ea'], vitlo: ['Vitlo / Hard uspon', '#e11d48'], hram: ['Hram / Crkva', '#0d9488'], parking: ['Parking / Istovar', '#64748b'],
};
const box = document.getElementById('ruta'), intro = document.getElementById('uvod');
const id = new URLSearchParams(location.search).get('id') || '';

const hours = (sec) => { const m = Math.max(1, Math.round(sec / 60)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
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

const nameOf = (p) => p.note || p.kind || t((PINS[p.type] || PINS.vidikovac)[0]);

function points(id, track, pins) {
  if (!pins.length) return null;
  const at = [0]; for (let i = 1; i < track.length; i++) at.push(at[i - 1] + distanceM(track[i - 1], track[i]));
  const list = pins.map((p) => { const n = nearestOnTrack(p.coords, track), k = Math.max(0, n.index);
    return { p, km: (at[k] + (n.t || 0) * ((at[k + 1] ?? at[k]) - at[k])) / 1000 }; }).sort((a, b) => a.km - b.km);
  const photos = list.filter(({ p }) => p.photo);
  return el('div', {}, photos.length > 0 && el('section', {}, el('h2', {}, t('Slike mesta')), el('ul', { class: 'n-photos' }, ...photos.map(({ p, km }) =>
    el('li', {}, placePhoto(id, p, nameOf(p)), el('strong', {}, nameOf(p)), el('span', { class: 'n-mute' }, `km ${num(km)}`))))),
  el('section', {}, el('h2', {}, t('Tačke na putu')), el('ul', { class: 'n-pins' }, ...list.map(({ p, km }) => {
    const [, color] = PINS[p.type] || PINS.vidikovac, d = el('i'); d.style.background = color;
    return el('li', {}, d, el('span', {}, nameOf(p)), el('span', { class: 'n-mute' }, `km ${num(km)}`));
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
    el('div', { class: 'n-side' }, recommended && el('p', { class: 'n-rec' }, t('Preporučena')), el('h1', {}, r.name),
      el('p', { class: 'n-who' }, avatar(r.authorAvatar, nick), [nick, r.vehicle].filter(Boolean).join(', ')),
      el('div', { class: 'n-stats' }, stat(`${num(r.distanceKm)} km`, t('dužina')), r.elevationGain > 0 && stat(`${num(r.elevationGain, 0)} m`, t('uspon')),
        sec > 60 && stat(hours(sec), t('vreme vožnje')), stat(t(diff), t('težina'), color)),
      check?.at && el('p', { class: check.ok ? 'n-ok' : 'n-bad' }, t(check.ok ? 'Prohodno. Ocenio vozač {ago}.' : 'Nije prohodno. Ocenio vozač {ago}.', { ago: ago(check.at) })),
      open, el('button', { type: 'button', class: 'n-btn', onclick: () => downloadGpx(r) }, t('Preuzmi GPX')),
      el('p', { class: 'n-note' }, t('Ruta pokazuje kuda je neko prošao. Ne znači da je prolaz svuda dozvoljen.'))),
    el('div', { class: 'n-main' }, mapBox, elevation(r.track, r.ele), points(id, r.track, r.pins))));
  intro.hidden = true;
  const map = makeMap(mapBox), line = drawLine(map, r.track);
  map.fitBounds(line.bounds(), { padding: [30, 30], maxZoom: 16 });
  dot(map, r.track[0], '#5bc08a'); dot(map, r.track.at(-1), '#f4f4f5');
  for (const p of r.pins) {
    const m = dot(map, p.coords, (PINS[p.type] || PINS.vidikovac)[1], nameOf(p), p.photo ? 11 : 8);
    if (p.photo) m.setStyle({ color: '#fff' }).bindPopup(() => el('div', { class: 'n-pop' }, placePhoto(id, p, nameOf(p)), el('strong', {}, nameOf(p))), { minWidth: 240, maxWidth: 240 });
  }
}
function gone() {
  box.replaceChildren(el('div', { class: 'n-empty' }, el('h2', {}, t('Ove rute više nema u Zajednici')), el('p', {}, t('Vlasnik ju je sklonio, ili link nije ceo.'))));
}
function login() {
  box.replaceChildren(loginForm(t('Prijavi se da vidiš rutu na mapi'), t('Rute vide samo prijavljeni vozači. Isti mejl i šifra kao u aplikaciji.'), load));
}
async function load() {
  if (!/^[\w-]{1,64}$/.test(id)) return gone();
  if (!currentUser()) return login();
  box.replaceChildren(el('p', { class: 'n-empty', role: 'status' }, t('Učitavam...')));
  try {
    // Svoju rutu vlasnik vidi celu, i kad je privatna; tuđu samo iz Zajednice (skraćen javni zapis).
    const own = await myRoute(id), pub = own?.visibility === 'private' ? null : await publicRoute(id);
    const raw = own?.payload ? { ...own.payload, author: pub?.author || own.payload.author, authorAvatar: pub?.authorAvatar || own.payload.authorAvatar } : pub;
    if (raw) show(raw, pub || {}); else gone();
  } catch (e) { if (e.expired) login(); else box.replaceChildren(failBox(e, load)); }
}
load();
