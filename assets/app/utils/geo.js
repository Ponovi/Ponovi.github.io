// Sve tačke su [lat, lon]. Sve distance u METRIMA (u App.jsx su bile mešano km/m).
const R = 6371008.8;
const RAD = Math.PI / 180;

export function distanceM(a, b) {
  const dLat = (b[0] - a[0]) * RAD;
  const dLon = (b[1] - a[1]) * RAD;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
}

export function bearingDeg(a, b) {
  const dLon = (b[1] - a[1]) * RAD;
  const y = Math.sin(dLon) * Math.cos(b[0] * RAD);
  const x =
    Math.cos(a[0] * RAD) * Math.sin(b[0] * RAD) -
    Math.sin(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.cos(dLon);
  return ((Math.atan2(y, x) / RAD) + 360) % 360;
}

// Rastojanje tačke p od ODSEČKA a-b (ne od temena!). Lokalna ravanska projekcija je
// dovoljno tačna za odsečke do par km.
export function pointToSegment(p, a, b) {
  const ky = R * RAD;
  const kx = Math.cos(p[0] * RAD) * ky;
  const ax = (a[1] - p[1]) * kx, ay = (a[0] - p[0]) * ky;
  const bx = (b[1] - p[1]) * kx, by = (b[0] - p[0]) * ky;
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : -(ax * dx + ay * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return { d: Math.hypot(ax + t * dx, ay + t * dy), t };
}

// Najbliža tačka na putanji. index = početak najbližeg odsečka.
export function nearestOnTrack(p, track) {
  if (!track || track.length === 0) return { distM: Infinity, index: -1, t: 0 };
  if (track.length === 1) return { distM: distanceM(p, track[0]), index: 0, t: 0 };
  let best = { distM: Infinity, index: 0, t: 0 };
  for (let i = 0; i < track.length - 1; i++) {
    const { d, t } = pointToSegment(p, track[i], track[i + 1]);
    if (d < best.distM) best = { distM: d, index: i, t };
  }
  return best;
}

export function trackLengthM(track) {
  let sum = 0;
  for (let i = 1; i < track.length; i++) sum += distanceM(track[i - 1], track[i]);
  return sum;
}

// Povratak istom stazom: od tvoje pozicije do najbliže tačke na stazi, pa unazad do starta.
export function pathBack(track, pos) {
  const n = nearestOnTrack(pos, track);
  if (n.index < 0) return { path: [], lengthM: 0, offTrackM: Infinity };
  const a = track[n.index];
  const b = track[Math.min(n.index + 1, track.length - 1)];
  const snapped = [a[0] + (b[0] - a[0]) * n.t, a[1] + (b[1] - a[1]) * n.t];
  const path = [snapped, ...track.slice(0, n.index + 1).reverse()];
  return { path: [pos, ...path], lengthM: trackLengthM(path) + n.distM, offTrackM: n.distM };
}

// Douglas-Peucker (iterativan, bez rekurzije). Vraća INDEKSE koje treba zadržati,
// da bi paralelni nizovi (ele, time) ostali usklađeni.
export function simplifyIdx(track, toleranceM = 3) {
  const n = track.length;
  if (n < 3) return track.map((_, i) => i);
  const keep = new Uint8Array(n);
  keep[0] = keep[n - 1] = 1;
  const stack = [[0, n - 1]];
  while (stack.length) {
    const [s, e] = stack.pop();
    let maxD = 0, idx = -1;
    for (let i = s + 1; i < e; i++) {
      const { d } = pointToSegment(track[i], track[s], track[e]);
      if (d > maxD) { maxD = d; idx = i; }
    }
    if (idx !== -1 && maxD > toleranceM) {
      keep[idx] = 1;
      stack.push([s, idx], [idx, e]);
    }
  }
  const out = [];
  for (let i = 0; i < n; i++) if (keep[i]) out.push(i);
  return out;
}
export const simplify = (track, tol) => simplifyIdx(track, tol).map((i) => track[i]);

export function downsample(arr, maxN) {
  if (arr.length <= maxN) return arr.slice();
  const out = [];
  for (let i = 0; i < maxN; i++) out.push(arr[Math.round((i * (arr.length - 1)) / (maxN - 1))]);
  return out;
}

// Strelice smera duž rute; broj ograničen da mapa ne postane spora na dugim rutama.
export function directionArrows(track, stepM = 350, maxArrows = 150) {
  if (!track || track.length < 2) return [];
  // Korak raste u skokovima (350 m, 700 m, 1.4 km...), a ne glatko sa dužinom rute. Ranije se
  // posle ~52 km korak menjao na svaku novu tačku, pa su se svih 150 strelica brisale i pravile iznova.
  const wanted = trackLengthM(track) / maxArrows;
  let step = stepM;
  while (step < wanted) step *= 2;
  const out = [];
  let acc = 0;
  for (let i = 1; i < track.length; i++) {
    acc += distanceM(track[i - 1], track[i]);
    if (acc >= step) {
      out.push({ id: i, pos: track[i], angle: bearingDeg(track[i - 1], track[i]) });
      acc = 0;
    }
  }
  return out;
}

// Zona privatnosti: pre deljenja rute odseci prvih/poslednjih `meters` metara
// (da se ne otkrije gde ko živi/parkira). Paralelni nizovi ostaju usklađeni.
export function trimPrivacyZone({ track, ele = [], time = [] }, meters = 200) {
  if (track.length < 4) return { track: track.slice(), ele: ele.slice(), time: time.slice() };
  let from = 0, to = track.length - 1, acc = 0;
  while (from < to - 1 && acc < meters) { acc += distanceM(track[from], track[from + 1]); from++; }
  acc = 0;
  while (to > from + 1 && acc < meters) { acc += distanceM(track[to], track[to - 1]); to--; }
  if (to - from < 1) return { track: track.slice(), ele: ele.slice(), time: time.slice() };
  const cut = (a) => a.slice(from, to + 1);
  return { track: cut(track), ele: cut(ele), time: cut(time) };
}

export function latLonToTile(lat, lon, zoom) {
  const n = 2 ** zoom;
  const x = Math.floor(((lon + 180) / 360) * n);
  const y = Math.floor(((1 - Math.log(Math.tan(lat * RAD) + 1 / Math.cos(lat * RAD)) / Math.PI) / 2) * n);
  return { x, y };
}
