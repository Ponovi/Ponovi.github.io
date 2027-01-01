// Strana „Rute zajednice”: sve javne ture na jednoj mapi i kao kartice sa slikom. Vidi ih svako, i bez prijave.
import { t } from '../app/i18n.js';
import { officialPins, publicRoutes } from './api.js';
import { DIFF, el, failBox, kostur, nameOf } from './ui.js';
import { card, clean } from './kartica.js';
import { drawLine, makeMap, place, RELIEF_URL } from './mapa.js';
import { photoPopup } from './slike.js';

const box = document.getElementById('rute'), { up } = box.dataset;
let filter = 'all';

function show(routes) {
  if (!routes.length) return box.replaceChildren(el('p', { class: 'n-empty' }, t('Još nema objavljenih ruta.')));
  const mapBox = el('div', { class: 'n-map', role: 'region', 'aria-label': t('Mapa javnih ruta') });
  const list = el('ul', { class: 'n-cards' });
  const btns = Object.entries({ all: [t('Sve')], ...DIFF }).map(([k, [label]]) => el('button', { type: 'button', class: 'n-btn', onclick: () => { filter = k; draw(); } }, t(label)));
  box.replaceChildren(mapBox, el('div', { class: 'n-row n-filter', role: 'group', 'aria-label': t('težina') }, ...btns), list,
    el('p', { class: 'n-note' }, t('Privatne ture se ovde ne vide. Sa početka i kraja svake javne ture skinuto je po 200 m.'), ' ', t('Reljef'), ': ', el('a', { href: RELIEF_URL }, 'Mapzen, SRTM, EU-DEM'), '.'));
  const map = makeMap(mapBox, { base: 'Noć' });
  officialPins().then((pins) => { for (const p of pins) {
    photoPopup(place(map, [p.lat, p.lon], p, `★ ${nameOf(p)}`, true), null, p, nameOf(p), t('★ Zvanična tačka'));
  } }).catch(() => {}); // bez tačaka mapa i dalje radi
  let lines = [];
  const focus = (id) => lines.forEach((l) => l.fade(id !== null && l.id !== id));
  function draw() {
    const shown = routes.filter((r) => filter === 'all' || r.difficulty === filter);
    btns.forEach((b, i) => b.setAttribute('aria-pressed', String(['all', ...Object.keys(DIFF)][i] === filter)));
    lines.forEach((l) => l.remove());
    lines = shown.map((r) => ({ id: r.id, ...drawLine(map, r.track, DIFF[r.difficulty][1], () => { location.href = `${up}r/?id=${encodeURIComponent(r.id)}`; }, r.name) }));
    list.replaceChildren(...(shown.length ? shown.map((r) => card(r, up, focus)) : [el('li', { class: 'n-empty' }, t('Nema tura ove težine.'))]));
    if (lines.length) map.fitBounds(lines.reduce((b, l) => b.extend(l.bounds()), lines[0].bounds()), { padding: [30, 30], maxZoom: 14 });
  }
  draw();
}

async function load() {
  box.replaceChildren(kostur('rute'));
  try { show((await publicRoutes()).map(clean).filter(Boolean)); }
  // Istekla prijava je već obrisana, pa drugi pokušaj ide kao gost.
  catch (e) { if (e.expired) load(); else box.replaceChildren(failBox(e, load)); }
}
load();
