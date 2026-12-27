// Šta se šalje na server. Bez Supabase importa, pa se može testirati.
//
// PRIVATNOST: isti zapis ne sme biti i "moj pun" i "javni". Vlasnik čuva PUN zapis (payload),
// a zajednica dobija ZASEBAN skraćeni (public_payload): bez kruga od 200 m oko početka i kraja (tu je tvoja
// kuća/garaža), bez vremenskih oznaka (otkrivaju kad si bio gde) i bez tačaka u toj zoni.
import { trimPrivacyZone, trackLengthM, simplifyIdx, distanceM } from '../utils/geo.js';

export const PRIVACY_ZONE_M = 200;
export const CLOUD_MAX_POINTS = 20000; // iznad ovoga se putanja pojednostavljuje (2 m) pre slanja
export const MIN_PUBLIC_LENGTH_M = 100; // ruta kraća od ovoga posle skraćivanja nema smisla

function fit(route) {
  const { track = [], ele = [], time = [] } = route;
  if (track.length <= CLOUD_MAX_POINTS) return { track, ele, time };
  const idx = simplifyIdx(track, 2);
  return { track: idx.map((i) => track[i]), ele: idx.map((i) => ele[i] ?? null), time: idx.map((i) => time[i] ?? null) };
}

// Svoj GPX sme u Zajednicu; nacrtana ruta i kopija tuđe ne smeju.
// Stariji uvozi nemaju `source`, pa se prepoznaju po nazivu koji im je uvoz dao.
export const isOwnGpx = (r) => r?.imported === true && (r.source ? r.source === 'gpx' : !r.author && /^\[GPX\] /.test(r.name || ''));

const km = (m) => Math.round(m / 10) / 100;

// Pun zapis za vlasnika (njegov backup).
export function buildFullPayload(route) {
  return { ...route, ...fit(route), cloudId: String(route.id) };
}

// Javni zapis, ili null ako ruta ne može bezbedno da se objavi (prekratka).
export function buildPublicPayload(route) {
  if (!route?.track || route.track.length < 10) return null;
  const first = route.track[0];
  const last = route.track[route.track.length - 1];
  const trimmed = trimPrivacyZone(fit(route), PRIVACY_ZONE_M);
  if (trimmed.track.length < 2 || trackLengthM(trimmed.track) < MIN_PUBLIC_LENGTH_M) return null;

  const pins = (route.pins || []).filter(
    (p) => p?.coords && distanceM(p.coords, first) > PRIVACY_ZONE_M && distanceM(p.coords, last) > PRIVACY_ZONE_M
  ).map((p) => ({ ...p, time: '' }));

  // Eksplicitna lista polja (whitelist): ništa "usputno" ne završi u javnom zapisu.
  return {
    id: String(route.id),
    schemaVersion: 2,
    name: route.name,
    difficulty: route.difficulty,
    author: route.author || '',
    authorAvatar: route.authorAvatar || null,
    vehicle: route.vehicle || route.atvModel || '',
    createdAt: route.createdAt,
    distanceKm: km(trackLengthM(trimmed.track)),
    durationSec: route.durationSec || 0,
    movingSec: route.movingSec || 0,
    avgSpeedKmh: route.avgSpeedKmh || 0,
    maxSpeedKmh: route.maxSpeedKmh || 0,
    elevationGain: route.elevationGain || 0,
    elevationLoss: route.elevationLoss || 0,
    elevationProfile: route.elevationProfile || [],
    track: trimmed.track,
    ele: trimmed.ele,
    time: [],
    pins,
    ...(isOwnGpx(route) ? { source: 'gpx' } : {}), // oznaka „Uvezena”
  };
}
