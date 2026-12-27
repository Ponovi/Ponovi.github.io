import { t } from '../i18n.js';
// GPX izvoz/uvoz. Popravke u odnosu na App.jsx:
//  - XML escape (naziv sa & ili < pravio je nevalidan fajl)
//  - upisuje <ele> i <time> (ranije su gubljeni — Strava/Garmin/Komoot ih očekuju)
//  - ime fajla zadržava slova (č, ž, š, đ → c, z, s, dj umesto "_")
//  - uvoz čita visine i vreme, hvata parser grešku, ograničava ogromne fajlove
import { distanceM, simplifyIdx } from '../utils/geo.js';
import { createElevationTracker } from '../utils/elevation.js';
import { newId } from '../utils/id.js';

const ESC = { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' };
const esc = (s) => String(s ?? '').replace(/[<>&"']/g, (c) => ESC[c]);

export function slugify(name) {
  return (
    String(name || 'ruta')
      .replace(/đ/g, 'dj').replace(/Đ/g, 'Dj')
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '')
      .slice(0, 60) || 'ruta'
  );
}

export function buildGpx(route, { author = '', creator = 'Offroad Tracker' } = {}) {
  const pts = route.track
    .map((p, i) => {
      const ele = route.ele?.[i];
      const tm = route.time?.[i];
      return (
        `      <trkpt lat="${p[0].toFixed(6)}" lon="${p[1].toFixed(6)}">` +
        (Number.isFinite(ele) ? `<ele>${ele}</ele>` : '') +
        (Number.isFinite(tm) ? `<time>${new Date(tm).toISOString()}</time>` : '') +
        `</trkpt>`
      );
    })
    .join('\n');

  const wpts = (route.pins || [])
    .map(
      (p) =>
        `  <wpt lat="${p.coords[0].toFixed(6)}" lon="${p.coords[1].toFixed(6)}">` +
        `<name>${esc(p.note)}</name><type>${esc(p.type)}</type></wpt>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="${esc(creator)}" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>${esc(route.name)}</name>
    <desc>${esc(route.vehicle || '')}</desc>
    <author><name>${esc(route.author || author)}</name></author>
  </metadata>
${wpts}
  <trk><name>${esc(route.name)}</name><trkseg>
${pts}
  </trkseg></trk>
</gpx>`;
}

const MAX_POINTS = 50000;

// Prima tekst GPX-a, vraća { name, track, ele, time, pins }. Baca Error sa porukom za korisnika.
export function parseGpx(xmlText, fallbackName = 'GPX ruta', validPinTypes = null) {
  const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
  if (doc.getElementsByTagName('parsererror').length) throw new Error(t("Fajl nije ispravan GPX (XML greška)."));

  // Segmenti (trkseg) se čuvaju kao indeksi početka: između dva segmenta je obično pauza ili
  // rupa u signalu, pa se taj skok NE računa u pređeni put ni u vreme vožnje.
  let segments = Array.from(doc.getElementsByTagName('trkseg'));
  if (segments.length === 0) {
    const rte = Array.from(doc.getElementsByTagName('rte'));
    segments = rte.length ? rte : [doc.documentElement];
  }

  let track = [], ele = [], time = [], segStarts = [];
  for (const seg of segments) {
    let nodes = Array.from(seg.getElementsByTagName('trkpt'));
    if (nodes.length === 0) nodes = Array.from(seg.getElementsByTagName('rtept'));
    let first = true;
    for (const n of nodes) {
      const lat = parseFloat(n.getAttribute('lat'));
      const lon = parseFloat(n.getAttribute('lon'));
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) continue;
      if (first) { if (track.length) segStarts.push(track.length); first = false; }
      const e = parseFloat(n.getElementsByTagName('ele')[0]?.textContent);
      const tm = Date.parse(n.getElementsByTagName('time')[0]?.textContent || '');
      track.push([lat, lon]);
      ele.push(Number.isFinite(e) && Math.abs(e) < 9000 ? e : null);
      time.push(Number.isFinite(tm) ? tm : null);
    }
  }
  if (track.length < 2) throw new Error(t("GPX ne sadrži putanju (potrebne bar 2 tačke)."));

  if (track.length > MAX_POINTS) {
    // Početci segmenata moraju da ostanu u putanji posle pojednostavljivanja.
    let idx = [...new Set([...simplifyIdx(track, 2), ...segStarts])].sort((a, b) => a - b);
    if (idx.length > MAX_POINTS) {
      const keep = new Set(segStarts);
      const stepN = idx.length / MAX_POINTS;
      idx = idx.filter((v, k) => keep.has(v) || k === idx.length - 1 || Math.floor(k / stepN) !== Math.floor((k - 1) / stepN));
    }
    const remap = new Map(idx.map((orig, k) => [orig, k]));
    segStarts = segStarts.map((s) => remap.get(s)).filter((s) => s !== undefined);
    track = idx.map((i) => track[i]); ele = idx.map((i) => ele[i]); time = idx.map((i) => time[i]);
  }

  const pins = Array.from(doc.getElementsByTagName('wpt'))
    .map((w, i) => {
      const lat = parseFloat(w.getAttribute('lat'));
      const lon = parseFloat(w.getAttribute('lon'));
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      const type = w.getElementsByTagName('type')[0]?.textContent;
      return {
        id: newId(),
        type: validPinTypes && !validPinTypes.includes(type) ? 'vidikovac' : type || 'vidikovac',
        coords: [lat, lon],
        note: (w.getElementsByTagName('name')[0]?.textContent || `Tačka ${i + 1}`).slice(0, 120),
        time: 'GPX',
      };
    })
    .filter(Boolean);

  const name =
    doc.getElementsByTagName('trk')[0]?.getElementsByTagName('name')[0]?.textContent ||
    doc.getElementsByTagName('metadata')[0]?.getElementsByTagName('name')[0]?.textContent ||
    fallbackName;

  return { name: name.trim().slice(0, 120), track, ele, time, pins, segStarts };
}

// Distanca i brzine iz tačaka, bez skokova između segmenata.
function gpxStats(track, time, segStarts = []) {
  const breaks = new Set(segStarts);
  let dist = 0, movingMs = 0, movingDist = 0, maxKmh = 0;
  for (let i = 1; i < track.length; i++) {
    if (breaks.has(i)) continue;
    const d = distanceM(track[i - 1], track[i]);
    dist += d;
    const dt = Number.isFinite(time[i]) && Number.isFinite(time[i - 1]) ? time[i] - time[i - 1] : NaN;
    if (!(dt > 0) || dt > 10 * 60 * 1000) continue; // nema vremena ili duga pauza
    const kmh = (d / (dt / 1000)) * 3.6;
    if (kmh > 200) continue; // GPS skok, nije stvarna brzina
    if (kmh >= 2) { movingMs += dt; movingDist += d; }
  }
  // Maks. brzina preko prozora od bar 5 s (unutar segmenta), da jedan trzaj signala ne da 150 km/h.
  let segFrom = 0;
  for (let i = 1; i < track.length; i++) {
    if (breaks.has(i)) { segFrom = i; continue; }
    if (!Number.isFinite(time[i])) continue;
    let k = i - 1, d = distanceM(track[k], track[i]);
    while (k > segFrom && Number.isFinite(time[k]) && time[i] - time[k] < 5000) {
      d += distanceM(track[k - 1], track[k]);
      k--;
    }
    const dt = time[i] - time[k];
    if (!(dt >= 5000) || dt > 60000) continue;
    const kmh = (d / (dt / 1000)) * 3.6;
    if (kmh <= 200) maxKmh = Math.max(maxKmh, kmh);
  }
  const movingSec = Math.round(movingMs / 1000);
  const avgKmh = movingSec > 0 ? (movingDist / movingSec) * 3.6 : 0;
  return { dist, movingSec, avgKmh: Math.round(avgKmh * 10) / 10, maxKmh: Math.round(maxKmh * 10) / 10 };
}

export function routeFromParsedGpx(parsed) {
  const st = gpxStats(parsed.track, parsed.time, parsed.segStarts);
  const dist = st.dist;
  const tr = createElevationTracker();
  parsed.ele.forEach((e) => tr.push(e));
  const e = tr.get();
  const times = parsed.time.filter(Number.isFinite);
  return {
    id: newId(),
    schemaVersion: 2,
    // Ponovni uvoz sopstvenog izvoza ranije je gomilao "[GPX] [GPX] ..." u nazivu.
    name: `[GPX] ${String(parsed.name || '').replace(/^(\s*\[GPX\]\s*)+/i, '') || 'Ruta'}`,
    difficulty: 'medium',
    author: '',
    vehicle: '',
    createdAt: new Date(times.length ? times[0] : Date.now()).toISOString(), // kad je ruta vožena
    distanceKm: Math.round(dist / 10) / 100,
    durationSec: times.length > 1 ? Math.round((times[times.length - 1] - times[0]) / 1000) : 0,
    movingSec: st.movingSec, avgSpeedKmh: st.avgKmh, maxSpeedKmh: st.maxKmh,
    elevationGain: e.gain, elevationLoss: e.loss,
    elevationProfile: parsed.ele.filter(Number.isFinite).filter((_, i, a) => i % Math.max(1, Math.floor(a.length / 120)) === 0),
    track: parsed.track, ele: parsed.ele, time: parsed.time, pins: parsed.pins,
    imported: true, source: 'gpx', visibility: 'private', cloudId: null,
  };
}
