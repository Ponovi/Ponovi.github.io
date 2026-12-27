// Strana „Moj nalog”: moje rute iz oblaka, objava, GPX i crtanje rute.
import { t, LANG, LOCALE } from '../app/i18n.js';
import { parseGpx, routeFromParsedGpx } from '../app/services/gpx.js';
import { buildFullPayload, buildPublicPayload, isOwnGpx } from '../app/services/cloudPayload.js';
import { distanceM, trackLengthM } from '../app/utils/geo.js';
import { newId } from '../app/utils/id.js';
import { currentUser, deleteRoute, insertRoute, myProfile, myRole, myRoute, myRoutes, myTracks, signOut, updateRoute } from './api.js';
import { avatar, busy, confirmBox, DIFF, downloadGpx, el, failBox, hours, kostur, loginForm, num, toast } from './ui.js';
import { dot, drawLine, makeMap } from './mapa.js';
import { lazyPicture } from './reljef.js';

const box = document.getElementById('nalog');
const { up, rules } = box.dataset;
const tracks = new Map(); // putanje po id-u, da ih promena vidljivosti ne preuzima ponovo
let dirty = false; // nacrtane tačke koje nisu sačuvane
addEventListener('beforeunload', (e) => { if (dirty) e.preventDefault(); });

// Nova ruta je privatna. Uvezen GPX vozač posle može da objavi uz potvrdu, a nacrtana ruta ostaje privatna.
async function saveNew(route) {
  const full = { ...buildFullPayload({ ...route, updatedAt: new Date().toISOString() }), imported: true, visibility: 'private' };
  await insertRoute({ id: String(route.id), name: String(route.name).slice(0, 120), difficulty: route.difficulty, distance_km: full.distanceKm || 0,
    duration_sec: Math.round(full.durationSec || 0), elevation_gain: Math.round(full.elevationGain || 0), visibility: 'private', payload: full, public_payload: null });
}

async function setPublic(r, on) {
  const gpx = isOwnGpx(r);
  if (on && !(await confirmBox({ title: t('Objaviti rutu?'), ok: t(gpx ? 'Potvrđujem i objavljujem' : 'Objavi'), body: [
    gpx && el('strong', { class: 'n-own' }, t('Ovo je moja vožnja i staza je prohodna. U Zajednici će imati oznaku „Uvezena”.')),
    t('Rutu „{name}” će videti svako, i na sajtu bez prijave. Sa početka i kraja se skida po 200 m, da se ne vidi gde živiš. Objavom prihvataš', { name: r.name }) + ' ',
    el('a', { href: rules, target: '_blank', rel: 'noopener' }, t('pravila zajednice')), '.'] }))) return;
  const payload = (await myRoute(r.id))?.payload;
  if (!payload) throw new Error(t('Nešto nije uspelo. Probaj ponovo.'));
  const own = gpx ? { source: 'gpx' } : {}; // stariji uvozi nemaju oznaku
  const pub = on ? buildPublicPayload({ ...payload, ...own, id: r.id }) : null;
  if (on && !pub) throw new Error(t('Ruta je prekratka za objavu, jer se sa oba kraja skida po 200 m.'));
  const visibility = on ? 'public' : 'private';
  // updatedAt: telefon pri sledećoj sinhronizaciji preuzima noviju verziju.
  const saved = await updateRoute(r.id, { visibility, public_payload: pub, payload: { ...payload, ...own, visibility, updatedAt: new Date().toISOString() } });
  if (!saved) throw new Error(t('Nešto nije uspelo. Probaj ponovo.'));
  if (on && saved.visibility !== 'public') throw new Error(t('Objava nije prošla: ruta je prijavljena ili ti je objavljivanje zabranjeno.'));
  toast(t(on ? 'Ruta je objavljena u Zajednici.' : 'Rutu sada vidiš samo ti.'));
  await load();
}

const routeUrl = (r) => `${up}r/?id=${encodeURIComponent(r.id)}`;
const rideSec = (r) => Number(r.movingSec || r.duration_sec || 0);

function row(r) {
  const date = new Date(r.createdAt || r.created_at), pub = r.visibility === 'public', [diff, color] = DIFF[r.difficulty] || DIFF.medium;
  const vis = r.imported === true && !isOwnGpx(r) ? el('span', { class: 'n-only' }, t('Nacrtana, samo za tebe'))
    : el('button', { type: 'button', class: 'n-vis', role: 'switch', 'aria-checked': String(pub), 'aria-label': t('Vidi zajednica: {name}', { name: r.name }), onclick: (e) => busy(e.currentTarget, () => setPublic(r, !pub)) }, el('i', { 'aria-hidden': 'true' }), t(pub ? 'Vidi zajednica' : 'Vidim samo ja'));
  const d = el('span', {}, t(diff)); d.style.color = color;
  return el('li', { 'data-id': r.id }, el('a', { class: 'n-pic', href: routeUrl(r), tabindex: '-1', 'aria-hidden': 'true' }, el('canvas', { width: 480, height: 300 })),
    el('div', { class: 'n-name' }, el('a', { href: routeUrl(r) }, r.name),
      el('span', { class: 'n-facts' }, el('span', {}, `${num(r.distance_km)} km`), r.elevation_gain > 0 && el('span', {}, `${t('uspon')} ${num(r.elevation_gain, 0)} m`), rideSec(r) > 60 && el('span', {}, hours(rideSec(r))), r.imported !== true && d),
      el('span', { class: 'n-mute' }, date.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' }))),
    el('div', { class: 'n-do' }, vis,
  el('button', { type: 'button', class: 'n-link', 'aria-label': t('Preuzmi GPX: {name}', { name: r.name }), onclick: (e) => busy(e.currentTarget, async () => {
    const full = await myRoute(r.id); if (!full?.payload?.track) throw new Error(t('Nešto nije uspelo. Probaj ponovo.')); downloadGpx(full.payload); }) }, 'GPX'),
  el('button', { type: 'button', class: 'n-link red', 'aria-label': t('Obriši {name}', { name: r.name }), onclick: (e) => busy(e.currentTarget, async () => {
    if (!(await confirmBox({ title: t('Obrisati rutu?'), ok: t('Obriši'), danger: true, body: [t('Ruta „{name}” se briše iz oblaka i iz telefona. Ovo se ne može poništiti.', { name: r.name })] }))) return;
    await deleteRoute(r.id); toast(t('Ruta je obrisana.')); await load(); }) }, t('Obriši'))));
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
  const sum = (f) => own.reduce((a, r) => a + Number(f(r) || 0), 0), sec = sum(rideSec), up_m = sum((r) => r.elevation_gain);
  const stat = (value, label) => el('div', {}, el('b', {}, value), el('span', {}, label));
  const mapBox = routes.length > 0 && el('div', { class: 'n-map', role: 'region', 'aria-label': t('Mapa mojih ruta') });
  box.replaceChildren(
    el('div', { class: 'n-me' + (mapBox ? '' : ' solo') },
      el('div', { class: 'n-id' }, el('div', { class: 'n-face' }, avatar(profile.avatar, nick), el('div', {}, el('h1', {}, nick), profile.atv_model && el('p', { class: 'n-mute' }, profile.atv_model))),
        own.length > 0 && el('div', { class: 'n-sum' }, el('p', { class: 'n-km' }, el('b', {}, num(sum((r) => r.distance_km), 0)), ' ', t('km voženo')),
          el('div', { class: 'n-stats' }, stat(num(own.length, 0), t('broj vožnji')), up_m > 0 && stat(`${num(up_m, 0)} m`, t('uspon')), sec > 60 && stat(hours(sec), t('vreme vožnje')))),
        el('div', { class: 'n-row' }, role === 'admin' && el('a', { class: 'n-btn adm', href: `${up}admin/` }, 'Admin panel'),
          el('button', { type: 'button', class: 'n-btn', onclick: async () => { await signOut(); tracks.clear(); load(); } }, t('Odjavi se')))),
      mapBox),
    el('div', { class: 'n-head' }, el('h2', {}, t('Moje rute')), el('div', { class: 'n-row' }, el('a', { class: 'n-btn', href: `${up}${LANG === 'en' ? 'en/routes/' : 'rute/'}` }, t('Rute zajednice')), file, gpx, el('button', { type: 'button', class: 'n-btn main', onclick: draw }, t('Nacrtaj rutu')))),
    routes.length ? el('ul', { class: 'n-list' }, ...routes.map(row)) : el('p', { class: 'n-empty' }, t('Još nemaš ruta u oblaku. Snimi vožnju u aplikaciji, ubaci GPX ili nacrtaj rutu.')),
    el('p', { class: 'n-note' }, t('Ruta koju ovde nacrtaš ili ubaciš stiže u telefon kad sledeći put otvoriš aplikaciju.')));
  if (mapBox) pictures(mapBox, routes, own);
}

// Mapa svih mojih ruta i sličice u spisku. Bez putanja spisak i dalje radi, samo se mapa skloni.
async function pictures(mapBox, routes, own) {
  try {
    if (routes.slice(0, 60).some((r) => !tracks.has(r.id))) for (const r of await myTracks()) tracks.set(r.id, Array.isArray(r.track) ? r.track : []);
  } catch (e) { console.error(e); }
  if (!mapBox.isConnected) return; // u međuvremenu je otvoreno crtanje ili nov spisak
  const shown = routes.filter((r) => tracks.get(r.id)?.length > 1), main = shown.filter((r) => own.includes(r));
  if (!shown.length) { mapBox.parentNode.classList.add('solo'); mapBox.remove(); return; }
  const map = makeMap(mapBox, { base: 'Reljef' }), color = (r) => (DIFF[r.difficulty] || DIFF.medium)[1];
  const bounds = (list) => list.flatMap((r) => tracks.get(r.id));
  map.fitBounds(bounds(main.length ? main : shown), { padding: [36, 36], maxZoom: 14 }); // uvezena ruta iz druge zemlje ne sme da umanji moje vožnje
  const lines = shown.map((r) => ({ id: r.id, ...drawLine(map, tracks.get(r.id), color(r), () => { location.href = routeUrl(r); }, r.name) }));
  for (const li of box.querySelectorAll('.n-list li')) {
    const r = shown.find((x) => x.id === li.dataset.id);
    if (!r) continue;
    lazyPicture(li.querySelector('canvas'), tracks.get(r.id), color(r));
    const focus = (on) => lines.forEach((l) => l.fade(on && l.id !== r.id));
    li.addEventListener('mouseenter', () => focus(true)); li.addEventListener('mouseleave', () => focus(false));
  }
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
  if (!box.querySelector('.n-me')) box.replaceChildren(kostur('nalog'));
  try { const [p, r, role] = await Promise.all([myProfile(), myRoutes(), myRole().catch(() => null)]); list(p, r, role); }
  catch (e) { if (e.expired) login(); else box.replaceChildren(failBox(e, load)); }
}
load();
