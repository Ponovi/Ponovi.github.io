// Leaflet mapa sa istim slojevima kao u aplikaciji (MAP_LAYERS u atv-mapa/src/constants.js).
import { t } from '../app/i18n.js';
const L = globalThis.L;
const OSM = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const cyclo = 'https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png';

export function makeMap(box, opt = {}) {
  const map = L.map(box, { scrollWheelZoom: false, ...opt });
  map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  const night = L.tileLayer(cyclo, { maxZoom: 17, className: 'n-dark', attribution: OSM + ' · CyclOSM' }).addTo(map);
  L.control.layers({
    [t('Noćna')]: night,
    [t('Staze')]: L.tileLayer(cyclo, { maxZoom: 17, attribution: OSM + ' · CyclOSM' }),
    [t('Topo')]: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: OSM + ' · SRTM · © OpenTopoMap (CC-BY-SA)' }),
    [t('Satelit')]: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 17, attribution: 'Esri, Maxar, Earthstar Geographics' }),
  }).addTo(map);
  map.once('click focus', () => map.scrollWheelZoom.enable()); // točkić miša pomera stranu dok mapa nije izabrana
  return map;
}
export function drawLine(map, track) {
  const base = L.polyline(track, { color: '#09090b', weight: 9, opacity: 0.75, interactive: false }).addTo(map);
  const line = L.polyline(track, { color: '#f5a524', weight: 4.5, interactive: false }).addTo(map);
  return { set: (p) => { base.setLatLngs(p); line.setLatLngs(p); }, bounds: () => line.getBounds() };
}
export function dot(map, pos, color, text, radius = 7) {
  const m = L.circleMarker(pos, { radius, color: '#09090b', weight: 2.5, fillColor: color, fillOpacity: 1, interactive: !!text }).addTo(map);
  if (text) { const s = document.createElement('span'); s.textContent = text; m.bindTooltip(s); }
  return m;
}
