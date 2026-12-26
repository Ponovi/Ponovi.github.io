// Slika ture: pravi reljef terena (senke i izohipse) iz javnih visinskih podataka, iscrtan u pregledaču.
// Izvor: Terrain Tiles na AWS-u, bez ključa. Visina = R*256 + G + B/256 - 32768.
const TILE = 256, MAX_Z = 13, EARTH = 40075016.7;
const tiles = new Map();

// Položaj u svetu od 0 do 1 (Web Mercator), kao na svakoj veb mapi.
export function world([lat, lon]) {
  const s = Math.sin(lat * Math.PI / 180);
  return [(lon + 180) / 360, 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)];
}

function heights(z, x, y) {
  const key = `${z}/${x}/${y}`;
  if (!tiles.has(key)) tiles.set(key, new Promise((ok, no) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onerror = () => { tiles.delete(key); no(new Error('reljef ' + key)); };
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = c.height = TILE;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, TILE, TILE).data, h = new Float32Array(TILE * TILE);
      for (let i = 0; i < h.length; i++) h[i] = d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768;
      ok(h);
    };
    img.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${key}.png`;
  }));
  return tiles.get(key);
}

// Crta reljef isečka sveta (gornji levi ugao x0, y0 i širina w) preko celog platna.
export async function paintRelief(canvas, x0, y0, w) {
  const W = canvas.width, H = canvas.height, z = Math.max(0, Math.min(MAX_Z, Math.ceil(Math.log2(W / w / TILE)))), n = 2 ** z * TILE;
  const px = x0 * n - 0.5, py = y0 * n - 0.5, step = w * n / W, last = n - 1;
  const at = (v) => Math.max(0, Math.min(last, v));
  const tx0 = Math.floor(at(px) / TILE), ty0 = Math.floor(at(py) / TILE);
  const cols = Math.floor(at(px + W * step + 1) / TILE) - tx0 + 1, rows = Math.floor(at(py + H * step + 1) / TILE) - ty0 + 1;
  const grid = await Promise.all(Array.from({ length: cols * rows }, (_, i) => heights(z, tx0 + i % cols, ty0 + Math.floor(i / cols))));
  const get = (x, y) => { const X = at(x) - tx0 * TILE, Y = at(y) - ty0 * TILE; return grid[(Y >> 8) * cols + (X >> 8)][(Y & 255) * TILE + (X & 255)]; };
  const h = new Float32Array(W * H);
  let lo = Infinity, hi = -Infinity;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = px + i * step, y = py + j * step, xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const v = (get(xi, yi) * (1 - fx) + get(xi + 1, yi) * fx) * (1 - fy) + (get(xi, yi + 1) * (1 - fx) + get(xi + 1, yi + 1) * fx) * fy;
    h[j * W + i] = v; if (v < lo) lo = v; if (v > hi) hi = v;
  }
  const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * (y0 + w * H / W / 2)))), metres = EARTH * Math.cos(lat) * w / W;
  const gap = metres > 60 ? 100 : metres > 25 ? 50 : 20; // razmak izohipsi u metrima
  const g = canvas.getContext('2d'), out = g.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const k = j * W + i, r = i < W - 1 ? k + 1 : k, d = j < H - 1 ? k + W : k;
    const light = Math.max(-1, Math.min(1, ((h[r] - h[k]) + (h[d] - h[k])) / metres * 1.6)); // svetlo sa severozapada
    const line = Math.floor(h[k] / gap), edge = line !== Math.floor(h[r] / gap) || line !== Math.floor(h[d] / gap);
    const base = 38 + light * 42 + Math.min(1, Math.max(0, h[k]) / 1500) * 40 + (edge ? (line % 5 === 0 ? 44 : 22) : 0);
    out.data[k * 4] = base * 1.06; out.data[k * 4 + 1] = base; out.data[k * 4 + 2] = base * 0.84; out.data[k * 4 + 3] = 255;
  }
  g.putImageData(out, 0, 0);
  return { lo, hi };
}

// Slika se crta tek kad priđe ekranu, da se visine ne preuzimaju za sve odjednom.
const seen = new IntersectionObserver((list) => {
  for (const e of list) if (e.isIntersecting) { seen.unobserve(e.target); e.target.draw(); }
}, { rootMargin: '300px' });
export function lazyPicture(canvas, track, color) {
  canvas.draw = () => routePicture(canvas, track, color);
  seen.observe(canvas);
}

// Slika jedne ture: reljef, staza u boji težine, zelen početak i beo kraj.
export async function routePicture(canvas, track, color) {
  const pts = track.map(world), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const min = (a) => a.reduce((m, v) => Math.min(m, v)), max = (a) => a.reduce((m, v) => Math.max(m, v));
  const x0 = min(xs), x1 = max(xs), y0 = min(ys), y1 = max(ys), W = canvas.width, H = canvas.height;
  const w = Math.max((x1 - x0) * 1.3, (y1 - y0) * 1.3 * W / H, 2e-5); // najmanje oko 550 m, da kratka staza ne bude mrlja
  const left = (x0 + x1 - w) / 2, top = (y0 + y1 - w * H / W) / 2, k = W / w, g = canvas.getContext('2d');
  await paintRelief(canvas, left, top, w).catch(() => { g.fillStyle = '#1d1c18'; g.fillRect(0, 0, W, H); }); // bez reljefa ostaje sama staza
  g.lineJoin = g.lineCap = 'round';
  for (const [width, style] of [[W / 55, 'rgba(9,9,11,.8)'], [W / 115, color]]) {
    g.lineWidth = width; g.strokeStyle = style; g.beginPath();
    for (const [x, y] of pts) g.lineTo((x - left) * k, (y - top) * k);
    g.stroke();
  }
  // Početak je bela tačka sa tamnim jezgrom, a kraj žuta, kao na mapi.
  for (const [p, out, core] of [[pts.at(-1), '#09090b', '#f5a524'], [pts[0], '#fff', '#09090b']]) {
    for (const [fill, r] of [[out, W / 60], [core, W / 105]]) { g.beginPath(); g.arc((p[0] - left) * k, (p[1] - top) * k, r, 0, 7); g.fillStyle = fill; g.fill(); }
  }
}
