// Leaflet mapa sa istim slojevima kao u aplikaciji (MAP_LAYERS u atv-mapa/src/constants.js).
import { t } from '../app/i18n.js';
import { createDirectionArrowIcon, createPinBadgeIcon, GREEN_START_ICON, RED_END_ICON } from '../app/ikonice.js';
import { directionArrows } from '../app/utils/geo.js';
import { paintRelief } from './reljef.js';
const L = globalThis.L;
const OSM = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const cyclo = 'https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png';

export const RELIEF_URL = 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md';
const RELIEF = `<a href="${RELIEF_URL}">Mapzen, SRTM, EU-DEM</a>`;
const Relief = L.GridLayer.extend({ createTile({ x, y, z }, done) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  paintRelief(c, x / 2 ** z, y / 2 ** z, 1 / 2 ** z).then(() => done(null, c), (e) => done(e, c));
  return c;
} });

// base je naziv sloja koji je uključen na početku.
export function makeMap(box, { base = 'Cyclo', ...opt } = {}) {
  const map = L.map(box, { scrollWheelZoom: false, ...opt });
  map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services/', end = '/MapServer/tile/{z}/{y}/{x}';
  // Isti redosled i nazivi kao u aplikaciji; prva je uključena ako base ne kaže drugačije. Reljef postoji samo na sajtu, pa je poslednji.
  const layers = {
    [t('Cyclo')]: L.tileLayer(cyclo, { maxZoom: 17, attribution: OSM + ' · CyclOSM' }),
    [t('Noć')]: L.tileLayer(cyclo, { maxZoom: 17, className: 'n-dark', attribution: OSM + ' · CyclOSM' }),
    [t('Topo')]: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: OSM + ' · SRTM · © OpenTopoMap (CC-BY-SA)' }),
    [t('Hibrid')]: L.layerGroup([
      L.tileLayer(`${esri}World_Imagery${end}`, { maxZoom: 17, attribution: 'Esri, Maxar, Earthstar Geographics' }),
      L.tileLayer(`${esri}Reference/World_Transportation${end}`, { maxZoom: 17 })]),
    [t('Reljef')]: new Relief({ maxZoom: 17, attribution: RELIEF }),
  };
  layers[t(base)].addTo(map); L.control.layers(layers).addTo(map);
  map.once('click focus', () => map.scrollWheelZoom.enable()); // točkić miša pomera stranu dok mapa nije izabrana
  return map;
}
export function drawLine(map, track, color = '#f5a524', onClick, label) {
  const base = L.polyline(track, { color: '#09090b', weight: 9, opacity: 0.75, interactive: !!onClick }).addTo(map);
  const line = L.polyline(track, { color, weight: 4.5, interactive: !!onClick }).addTo(map);
  if (onClick) for (const l of [base, line]) l.on('click', onClick).bindTooltip(Object.assign(document.createElement('span'), { textContent: label }), { sticky: true });
  return { set: (p) => { base.setLatLngs(p); line.setLatLngs(p); }, bounds: () => line.getBounds(),
    label: (text, at) => line.unbindTooltip().bindTooltip(Object.assign(document.createElement('span'), { textContent: text }), { permanent: true, direction: 'top', className: 'rname' }).openTooltip(at), remove: () => { base.remove(); line.remove(); },
    fade: (on) => { base.setStyle({ opacity: on ? 0.2 : 0.75 }); line.setStyle({ opacity: on ? 0.3 : 1 }); } };
}
// Tačka sa istom ikonicom kao u aplikaciji; official = zvanična (zvezdica).
export function place(map, pos, p, name, official = false) {
  const m = L.marker(pos, { icon: createPinBadgeIcon(p.type, official, p.note, p.kind, p.photo) }).addTo(map);
  const s = document.createElement('span'); s.textContent = name;
  m.bindTooltip(s); m.getElement().setAttribute('aria-label', name);
  return m;
}
// Početak, kraj i strelice smera kao u aplikaciji.
export function ends(map, track, color = '#f5a524') {
  const add = (pos, icon, z) => L.marker(pos, { icon, interactive: false, keyboard: false, zIndexOffset: z }).addTo(map);
  for (const a of directionArrows(track)) add(a.pos, createDirectionArrowIcon(a.angle, color), -500);
  add(track[0], GREEN_START_ICON, 850); add(track.at(-1), RED_END_ICON, 850);
}
export function dot(map, pos, color, text, radius = 7) {
  const m = L.circleMarker(pos, { radius, color: '#09090b', weight: 2.5, fillColor: color, fillOpacity: 1, interactive: !!text }).addTo(map);
  if (text) { const s = document.createElement('span'); s.textContent = text; m.bindTooltip(s); }
  return m;
}
