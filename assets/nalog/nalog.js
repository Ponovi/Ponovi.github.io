// Strana „Moj nalog”: moje rute iz oblaka, objava, GPX i crtanje rute.
import { t, LANG, LOCALE } from '../app/i18n.js';
import { parseGpx, routeFromParsedGpx } from '../app/services/gpx.js';
import { buildFullPayload, buildPublicPayload } from '../app/services/cloudPayload.js';
import { distanceM, trackLengthM } from '../app/utils/geo.js';
import { newId } from '../app/utils/id.js';
import { currentUser, deleteRoute, insertRoute, myProfile, myRole, myRoute, myRoutes, signOut, updateRoute } from './api.js';
import { avatar, busy, confirmBox, downloadGpx, el, failBox, loginForm, num, toast } from './ui.js';
import { dot, drawLine, makeMap } from './mapa.js';

const box = document.getElementById('nalog');
const { up, rules } = box.dataset;
let dirty = false; // nacrtane tačke koje nisu sačuvane
addEventListener('beforeunload', (e) => { if (dirty) e.preventDefault(); });

// Uvezena i nacrtana ruta je uvek privatna: u Zajednicu idu samo rute koje je vozač stvarno vozio.
async function saveNew(route) {
  const full = { ...buildFullPayload({ ...route, updatedAt: new Date().toISOString() }), imported: true, visibility: 'private' };
  await insertRoute({ id: String(route.id), name: String(route.name).slice(0, 120), difficulty: route.difficulty, distance_km: full.distanceKm || 0,
    duration_sec: Math.round(full.durationSec || 0), elevation_gain: Math.round(full.elevationGain || 0), visibility: 'private', payload: full, public_payload: null });
}

async function setPublic(r, on) {
  if (on && !(await confirmBox({ title: t('Objaviti rutu?'), ok: t('Objavi'), body: [
    t('Rutu „{name}” će videti svi prijavljeni vozači. Sa početka i kraja se skida po 200 m, da se ne vidi gde živiš. Objavom prihvataš', { name: r.name }) + ' ',
    el('a', { href: rules, target: '_blank', rel: 'noopener' }, t('pravila zajednice')), '.'] }))) return;
  const payload = (await myRoute(r.id))?.payload;
  if (!payload) throw new Error(t('Nešto nije uspelo. Probaj ponovo.'));
  const pub = on ? buildPublicPayload({ ...payload, id: r.id }) : null;
  if (on && !pub) throw new Error(t('Ruta je prekratka za objavu, jer se sa oba kraja skida po 200 m.'));
  const visibility = on ? 'public' : 'private';
  // updatedAt: telefon pri sledećoj sinhronizaciji preuzima noviju verziju.
  const saved = await updateRoute(r.id, { visibility, public_payload: pub, payload: { ...payload, visibility, updatedAt: new Date().toISOString() } });
  if (!saved) throw new Error(t('Nešto nije uspelo. Probaj ponovo.'));
  if (on && saved.visibility !== 'public') throw new Error(t('Objava nije prošla: ruta je prijavljena ili ti je objavljivanje zabranjeno.'));
  toast(t(on ? 'Ruta je objavljena u Zajednici.' : 'Rutu sada vidiš samo ti.'));
  await load();
}

function row(r) {
  const date = new Date(r.createdAt || r.created_at), pub = r.visibility === 'public';
  const vis = r.imported === true ? el('span', { class: 'n-only' }, t('Uvezena, samo za tebe'))
    : el('button', { type: 'button', class: 'n-btn vis' + (pub ? ' on' : ''), 'aria-pressed': String(pub), onclick: (e) => busy(e.currentTarget, () => setPublic(r, !pub)) }, t(pub ? 'Vidi zajednica' : 'Vidim samo ja'));
  return el('li', {}, el('div', { class: 'n-name' }, el('a', { href: `${up}r/?id=${encodeURIComponent(r.id)}` }, r.name),
    el('span', { class: 'n-mute' }, `${num(r.distance_km)} km, ${date.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' })}`)), vis,
  el('button', { type: 'button', class: 'n-link', 'aria-label': t('Preuzmi GPX: {name}', { name: r.name }), onclick: (e) => busy(e.currentTarget, async () => {
    const full = await myRoute(r.id); if (!full?.payload?.track) throw new Error(t('Nešto nije uspelo. Probaj ponovo.')); downloadGpx(full.payload); }) }, 'GPX'),
  el('button', { type: 'button', class: 'n-link red', 'aria-label': t('Obriši {name}', { name: r.name }), onclick: (e) => busy(e.currentTarget, async () => {
    if (!(await confirmBox({ title: t('Obrisati rutu?'), ok: t('Obriši'), danger: true, body: [t('Ruta „{name}” se briše iz oblaka i iz telefona. Ovo se ne može poništiti.', { name: r.name })] }))) return;
    await deleteRoute(r.id); toast(t('Ruta je obrisana.')); await load(); }) }, t('Obriši')));
}

async function importGpx(input) {
  const file = input.files[0]; input.value = '';
  if (!file) return;
  if (file.size > 15e6) throw new Error(t('Fajl je prevelik (najviše 15 MB).'));
  const route = routeFromParsedGpx(parseGpx(await file.text(), file.name.replace(/\.gpx$/i, '')));
  await saveNew(route);
  toast(t('Ruta „{name}” je sačuvana.', { name: route.name })); await load();
}

function list(profile, routes, role) {
  const own = routes.filter((r) => r.imported !== true), nick = profile.nickname || t('Vozač');
  const file = el('input', { type: 'file', accept: '.gpx,application/gpx+xml', hidden: true, onchange: () => busy(gpx, () => importGpx(file)) });
  const gpx = el('button', { type: 'button', class: 'n-btn', onclick: () => file.click() }, t('Ubaci GPX'));
  box.replaceChildren(
    el('div', { class: 'n-me' }, avatar(profile.avatar, nick), el('div', {}, el('h1', {}, nick),
      el('p', { class: 'n-mute' }, t('Voženih tura: {n}, ukupno {km} km', { n: own.length, km: num(own.reduce((a, r) => a + Number(r.distance_km || 0), 0), 0) }))),
    role === 'admin' && el('a', { class: 'n-btn adm', href: `${up}admin/` }, 'Admin panel'),
    el('button', { type: 'button', class: 'n-btn', onclick: async () => { await signOut(); load(); } }, t('Odjavi se'))),
    el('div', { class: 'n-head' }, el('h2', {}, t('Moje rute')), el('div', { class: 'n-row' }, el('a', { class: 'n-btn', href: `${up}${LANG === 'en' ? 'en/routes/' : 'rute/'}` }, t('Rute zajednice')), file, gpx, el('button', { type: 'button', class: 'n-btn main', onclick: draw }, t('Nacrtaj rutu')))),
    routes.length ? el('ul', { class: 'n-list' }, ...routes.map(row)) : el('p', { class: 'n-empty' }, t('Još nemaš ruta u oblaku. Snimi vožnju u aplikaciji, ubaci GPX ili nacrtaj rutu.')),
    el('p', { class: 'n-note' }, t('Ruta koju ovde nacrtaš ili ubaciš stiže u telefon kad sledeći put otvoriš aplikaciju.')));
}

function draw() {
  document.getElementById('javi').className = 'n-toast'; // stara poruka ne sme da prekrije mapu
  const pts = [], dots = [];
  const mapBox = el('div', { class: 'n-map tall', role: 'region', 'aria-label': t('Mapa za crtanje rute') });
  const len = el('b', { class: 'n-len', 'aria-live': 'polite' }, `${num(0)} km`);
  const name = el('input', { name: 'naziv', maxlength: 120, autocomplete: 'off' });
  const undo = el('button', { type: 'button', class: 'n-btn', disabled: true, onclick: () => { pts.pop(); dots.pop().remove(); sync(); } }, t('Vrati korak'));
  const clear = el('button', { type: 'button', class: 'n-btn', disabled: true, onclick: () => { pts.length = 0; dots.splice(0).forEach((d) => d.remove()); sync(); } }, t('Obriši sve'));
  const save = el('button', { type: 'submit', class: 'n-btn main' }, t('Sačuvaj rutu'));
  const form = el('form', { class: 'n-save' }, el('label', {}, t('Naziv rute'), name), save, el('button', { type: 'button', class: 'n-btn', onclick: () => { dirty = false; load(); } }, t('Odustani')));
  form.addEventListener('submit', (e) => { e.preventDefault(); busy(save, async () => {
    if (pts.length < 2) throw new Error(t('Dodaj bar dve tačke.'));
    if (!name.value.trim()) { name.focus(); throw new Error(t('Upiši naziv rute.')); }
    const now = new Date().toISOString();
    await saveNew({ id: newId(), schemaVersion: 2, name: name.value.trim(), difficulty: 'medium', author: '', vehicle: '', createdAt: now,
      distanceKm: Math.round(trackLengthM(pts) / 10) / 100, durationSec: 0, movingSec: 0, avgSpeedKmh: 0, maxSpeedKmh: 0, elevationGain: 0, elevationLoss: 0, elevationProfile: [],
      track: pts.slice(), ele: pts.map(() => null), time: pts.map(() => null), pins: [], cloudId: null });
    dirty = false; toast(t('Ruta „{name}” je sačuvana.', { name: name.value.trim() })); await load();
  }); });
  box.replaceChildren(el('h1', {}, t('Nacrtaj rutu')), el('p', { class: 'n-lead' }, t('Klikni na mapu da dodaš tačke. Između njih ide prava linija, pa na krivinama dodaj više tačaka.')),
    el('div', { class: 'n-row' }, len, undo, clear, el('button', { type: 'button', class: 'n-btn', onclick: () => map.locate({ setView: true, maxZoom: 14 }) }, t('Moja lokacija'))), mapBox, form);
  const map = makeMap(mapBox, { scrollWheelZoom: true, doubleClickZoom: false }).setView([44.306, 20.556], 9), line = drawLine(map, []);
  map.on('locationerror', () => toast(t('Lokacija nije dostupna.'), true));
  function sync() {
    dirty = pts.length > 0; line.set(pts); len.textContent = `${num(trackLengthM(pts) / 1000)} km`;
    undo.disabled = clear.disabled = !pts.length;
  }
  map.on('click', (e) => {
    const ll = e.latlng.wrap(), p = [+ll.lat.toFixed(6), +ll.lng.toFixed(6)];
    if (pts.length && distanceM(pts.at(-1), p) < 1) return; // dupli klik na isto mesto
    pts.push(p); dots.push(dot(map, p, '#f5a524', '', 5)); sync();
  });
  scrollTo(0, 0);
}

function login() {
  box.replaceChildren(loginForm(t('Prijavi se'), t('Isti e-mail i šifra kao u aplikaciji.'), load));
}
async function load() {
  if (!currentUser()) return login();
  if (!box.querySelector('.n-list')) box.replaceChildren(el('p', { class: 'n-empty', role: 'status' }, t('Učitavam...')));
  try { const [p, r, role] = await Promise.all([myProfile(), myRoutes(), myRole().catch(() => null)]); list(p, r, role); }
  catch (e) { if (e.expired) login(); else box.replaceChildren(failBox(e, load)); }
}
load();
