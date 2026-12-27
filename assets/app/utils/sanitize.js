// Sve što stiže sa servera (javne rute, ruta iz sobe, pozicije vozača) je TUĐ ulaz:
// može biti pokvareno, ogromno ili zlonamerno. Ništa od toga ne sme direktno u IndexedDB / Leaflet.
// Jedna loša tačka (NaN, string, null) u Leaflet-u baca "Invalid LatLng" i obara ceo prikaz mape.
import { trackLengthM } from './geo.js';
import { isAvatarId } from './avatars.js';

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const validLat = (v) => isNum(v) && v >= -90 && v <= 90;
const validLon = (v) => isNum(v) && v >= -180 && v <= 180;
const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const numOr = (v, d = 0, max = 1e9) => (isNum(v) && v >= 0 && v <= max ? v : d);
const DIFFS = ['easy', 'medium', 'hard'];

export const MAX_ROUTE_POINTS = 100000;
export const MAX_ROUTE_PINS = 500;

// Pozicija vozača u sobi.
export function isValidPeer(p) {
  return !!p && validLat(p.lat) && validLon(p.lon);
}

// Pozicija vozača posle provere: samo poznata polja, ograničene dužine.
export function sanitizePeer(p) {
  if (!isValidPeer(p)) return null;
  return {
    lat: p.lat,
    lon: p.lon,
    heading: isNum(p.heading) ? ((p.heading % 360) + 360) % 360 : 0,
    speed: numOr(p.speed, 0, 300),
    nickname: str(p.nickname, 30),
    atvModel: str(p.atvModel, 60),
    avatar: isAvatarId(p.avatar) ? p.avatar : null,
    help: p.help === true,
  };
}

// Vraća čistu rutu (novi objekat, samo poznata polja) ili null ako ruta nije upotrebljiva.
// Distancu računa SAMA iz putanje — ne veruje "distanceKm" sa servera.
export function sanitizeRoute(raw, { imported = true, pinTypes = null } = {}) {
  if (!raw || typeof raw !== 'object') return null;
  const src = Array.isArray(raw.track) ? raw.track : null;
  if (!src || src.length < 2 || src.length > MAX_ROUTE_POINTS) return null;

  const track = [], ele = [], time = [];
  for (let i = 0; i < src.length; i++) {
    const p = src[i];
    if (!Array.isArray(p) || !validLat(p[0]) || !validLon(p[1])) continue; // loša tačka se preskače
    track.push([p[0], p[1]]);
    const e = raw.ele?.[i];
    const t = raw.time?.[i];
    ele.push(isNum(e) ? e : null);
    time.push(isNum(t) ? t : null);
  }
  if (track.length < 2) return null;

  const pins = (Array.isArray(raw.pins) ? raw.pins : [])
    .slice(0, MAX_ROUTE_PINS)
    .filter((p) => p && Array.isArray(p.coords) && validLat(p.coords[0]) && validLon(p.coords[1]))
    .map((p, i) => ({
      id: str(String(p.id ?? `p${i}`), 64),
      type: pinTypes && !pinTypes.includes(p.type) ? 'vidikovac' : str(p.type, 32) || 'vidikovac',
      coords: [p.coords[0], p.coords[1]],
      note: str(p.note, 200),
      kind: str(p.kind, 60),
      time: str(p.time, 32),
      ...(p.photo === true ? { photo: true } : {}),
    }));

  const created = typeof raw.createdAt === 'string' && Number.isFinite(Date.parse(raw.createdAt)) ? raw.createdAt : undefined;
  const distanceKm = Math.round(trackLengthM(track) / 10) / 100;

  return {
    id: str(String(raw.id ?? ''), 64),
    schemaVersion: 2,
    name: str(raw.name, 120).trim() || 'Ruta',
    difficulty: DIFFS.includes(raw.difficulty) ? raw.difficulty : 'medium',
    author: str(raw.author, 60),
    authorAvatar: isAvatarId(raw.authorAvatar) ? raw.authorAvatar : null,
    vehicle: str(raw.vehicle || raw.atvModel, 80),
    createdAt: created,
    distanceKm,
    durationSec: numOr(raw.durationSec ?? raw.duration, 0, 1e7),
    movingSec: numOr(raw.movingSec, 0, 1e7),
    avgSpeedKmh: numOr(raw.avgSpeedKmh ?? raw.avgSpeed, 0, 300),
    maxSpeedKmh: numOr(raw.maxSpeedKmh ?? raw.maxSpeed, 0, 300),
    elevationGain: numOr(raw.elevationGain, 0, 100000),
    elevationLoss: numOr(raw.elevationLoss, 0, 100000),
    elevationProfile: (Array.isArray(raw.elevationProfile) ? raw.elevationProfile : []).filter(isNum).slice(0, 300),
    track, ele, time, pins,
    imported,
    ...(['gpx', 'copy'].includes(raw.source) ? { source: raw.source } : {}), // 'copy' = sačuvana tuđa ruta
    visibility: 'private',
    cloudId: raw.cloudId != null ? str(String(raw.cloudId), 64) : null,
  };
}
