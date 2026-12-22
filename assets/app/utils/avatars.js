import { t } from '../i18n.js';
// Generisani avatari vozača: kaciga (pogled sa strane) koju vozač sam slaže:
// vrsta kacige + boja kacige + boja detalja + boja naočara/vizira + pozadina, uz šaru i blato.
// Čist SVG bez slika i bez mreže, pa radi i offline. Kroz sobu i oblak ide samo kratak kod,
// npr. "x03a51": x, vrsta (0-3), pa po jedan heks znak za svaku boju (indeks u paleti).
// Sedmi znak je opcion: šara (1-5) + 8 ako ima blata; bez njega je kaciga bez šare i blata.
// Stari kodovi h01..h12 i x + 5 znakova i dalje važe.

export const HELMET_STYLES = [
  { key: 0, label: t("MOTOKROS") },
  { key: 1, label: t("ZATVORENA") },
  { key: 2, label: t("OTVORENA") },
  { key: 3, label: t("ENDURO") },
];

export const PATTERNS = [
  { key: 0, label: t("BEZ ŠARE") },
  { key: 1, label: t("TRKAČKE PRUGE") },
  { key: 2, label: t("KOSA TRAKA") },
  { key: 3, label: t("DVOBOJNA") },
  { key: 4, label: t("ŠAHOVNICA") },
  { key: 5, label: t("MASKIRNA") },
];

export const SHELL_COLORS = [
  '#f59e0b', '#dc2626', '#22c55e', '#2563eb', '#fafafa', '#27272a', '#a855f7', '#f97316',
  '#84cc16', '#06b6d4', '#ec4899', '#78716c', '#fde047', '#1e3a8a', '#991b1b', '#065f46',
];
export const GOGGLE_COLORS = [
  '#38bdf8', '#fbbf24', '#a78bfa', '#f97316', '#18181b', '#e4e4e7', '#22d3ee', '#ef4444',
  '#22c55e', '#f472b6',
  // 10-15: premium iridijum (stari telefoni ih ne znaju, pa tamo vozač dobija podrazumevani avatar)
  '#e2b65a', '#a8b3c2', '#8b5cf6', '#2dd4bf', '#c2793a', '#e11d48',
];
export const BG_COLORS = [
  '#3b2a0a', '#3a1010', '#0c2e1a', '#0f1d3d', '#2a2a2e', '#121214', '#26123a', '#082a30',
  '#3a0f24', '#1c1917',
  // 10-15: premium tonovi (konjak, mahovina, ponoć, grafit, bronza, šljiva)
  '#3a2416', '#1d2a1c', '#121a2e', '#22201d', '#33290f', '#2a1524',
];

const hx = (n) => n.toString(16);
const PRESETS = {
  h01: [0, 0, 5, 0, 0], h02: [0, 1, 4, 1, 1], h03: [0, 2, 5, 2, 2], h04: [0, 3, 4, 3, 3],
  h05: [0, 4, 1, 4, 4], h06: [0, 5, 0, 1, 5], h07: [1, 6, 12, 6, 6], h08: [1, 7, 13, 5, 0],
  h09: [1, 8, 5, 7, 2], h10: [2, 9, 13, 1, 7], h11: [2, 10, 4, 4, 8], h12: [2, 11, 2, 8, 9],
};
export const PRESET_IDS = Object.keys(PRESETS);

// Sedmi znak nikad nije "0": isti avatar uvek ima tačno jedan kod.
const CODE_RE = /^x([0-3])([0-9a-f])([0-9a-f])([0-9a-f])([0-9a-f])([1-589a-d])?$/;

export function encodeAvatar({ style, shell, accent, goggle, bg, pattern = 0, mud = false }) {
  const extra = pattern || mud ? hx(pattern + (mud ? 8 : 0)) : '';
  return `x${style}${hx(shell)}${hx(accent)}${hx(goggle)}${hx(bg)}${extra}`;
}

// Kod -> delovi, ili null ako kod nije ispravan (tuđ ulaz iz sobe/oblaka se uvek proverava).
export function decodeAvatar(id) {
  if (typeof id !== 'string') return null;
  const p = PRESETS[id];
  if (p) return { style: p[0], shell: p[1], accent: p[2], goggle: p[3], bg: p[4], pattern: 0, mud: false };
  const m = CODE_RE.exec(id);
  if (!m) return null;
  const [style, shell, accent, goggle, bg] = m.slice(1, 6).map((c) => parseInt(c, 16));
  if (goggle >= GOGGLE_COLORS.length || bg >= BG_COLORS.length) return null;
  const extra = m[6] ? parseInt(m[6], 16) : 0;
  return { style, shell, accent, goggle, bg, pattern: extra & 7, mud: extra >= 8 };
}

export const isAvatarId = (id) => decodeAvatar(id) !== null;

// Galerija: 100 gotovih dizajna u 10 kolekcija (obični kodovi, pa ne treba ništa na serveru).
export const GALLERY = [
  { name: t("Ćilibar"), ids: ['x005a01', 'x105453', 'x30dae2', 'x2041a', 'x050ad2', 'x150a51', 'x005bd4', 'x3c0ee3', 'x00eaad', 'x140ad2'] },
  { name: t("Noćna vožnja"), ids: ['x154b5', 'x051f52', 'x1596c1', 'x35bbd3', 'x058851', 'x2544d', 'x1d9bc2', 'x05a9f4', 'x15bb5', 'x35ca52'] },
  { name: t("Šuma i blato"), ids: ['x0f81bd', 'x3fbeb5', 'x08542a', 'x1fcab1', 'x0bfe9d', 'x2f412', 'x3bfaab', 'x0258b9', 'x1b5e95', 'x0f0abc'] },
  { name: t("Trkačke"), ids: ['x041731', 'x134bc1', 'x014511', 'x14d0c2', 'x0c5401', 'x11ca13', 'x03c132', 'x143b31', 'x075bd1', 'x1d4fc4'] },
  { name: t("Pustinja"), ids: ['x3b7eab', 'x0c73a9', 'x340aea', 'x07bea5', 'x1b0ae', 'x30bea9', 'x2be1a3', 'x04baea', 'x3753d3', 'x0ceee9'] },
  { name: t("Led i čelik"), ids: ['x14bbc', 'x0496c2', 'x1b4bd3', 'x34d0c1', 'x094b71', 'x1dbbc2', 'x249d3', 'x0b96d4', 'x143033', 'x39db72'] },
  { name: t("Vatra"), ids: ['x01c112', 'x115f53', 'x0713a1', 'x1e7a12', 'x310fa1', 'x0c1713', 'x157351', 'x0ecaf4', 'x21471', 'x07efa5'] },
  { name: t("Neon"), ids: ['x08a951', 'x1a9682', 'x098d73', 'x168c61', 'x058854', 'x1a59f3', 'x39a6c2', 'x069c65', 'x186d71', 'x0ac982'] },
  { name: t("Retro"), ids: ['x241444', 'x2c5493', 'x1ecaa1', 'x2d453', 'x0454d4', 'x214511', 'x1fcab3', 'x2be49', 'x0c54e4', 'x26ca62'] },
  { name: t("Ekspedicija"), ids: ['x3b5b93', 'x3fbeba', 'x34dbc1', 'x350ad2', 'x3d4dc3', 'x3ebea9', 'x3c54e2', 'x32582b', 'x37d3a1', 'x345bd4'] },
];

// Ako vozač nije podesio avatar, dobija stalan avatar izveden iz nadimka.
export function resolveAvatarId(id, nickname = '') {
  if (isAvatarId(id)) return id;
  let h = 0;
  const s = String(nickname || '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return PRESET_IDS[h % PRESET_IDS.length];
}

export function randomAvatarId() {
  const r = (n) => Math.floor(Math.random() * n);
  const shell = r(SHELL_COLORS.length);
  let accent = r(SHELL_COLORS.length);
  if (accent === shell) accent = (accent + 5) % SHELL_COLORS.length;
  return encodeAvatar({
    style: r(HELMET_STYLES.length), shell, accent, goggle: r(GOGGLE_COLORS.length), bg: r(BG_COLORS.length),
    pattern: r(PATTERNS.length),
  });
}

// ── Crtanje ("sjaj"): senka, odsjaj, staklo naočara. Svaki avatar je svoj SVG, pa id-jevi ne mogu da se sudare. ──
const O = '#09090b';
const DARK = '#18181b';
const n = (v) => +v.toFixed(2);

function mix(a, b, f) {
  const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * f).toString(16).padStart(2, '0')).join('')}`;
}

const grad = (id, stops, x2 = 0.25, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">`
  + stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('') + '</linearGradient>';

const SHELL_MX = 'M12 37 C12 21 22 12.5 35 12.5 C46.5 12.5 54 20 54 31 L54 39 L47 40 L44.5 47.5 L21 47.5 C15.5 47.5 12 43.5 12 37 Z';
const SHELLS = [
  SHELL_MX,
  'M11 35 C11 20 22 11 35 11 C48 11 56 21 56 33 L56 41 C56 45.5 53 48 49 48 L19 48 C14 48 11 43 11 35 Z',
  'M13 37 C13 21 23 12.5 35 12.5 C46 12.5 53 19.5 53 30 L53 31 L41 31 C39 36 38.5 41 40 47 L21 47 C16 47 13 43 13 37 Z',
  SHELL_MX,
];

const shellPath = (d) => `<path d="${d}" fill="url(#a-sh)" stroke="${O}" stroke-width="1.7" stroke-linejoin="round"/>`;
const SPEC = '<path d="M16.5 28 C18 21 23.5 16.3 30 15.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.55"/>'
  + '<circle cx="32.6" cy="15.1" r="1" fill="#fff" opacity="0.6"/>'
  + '<path d="M13.6 40 C12.8 35 13.2 30.5 14.6 27" stroke="#fff" stroke-width="1" fill="none" opacity="0.25" stroke-linecap="round"/>';
const VENTS = `<path d="M17.5 36.5 L21 35.5 M18.5 39.5 L22 38.5" stroke="${O}" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>`;
const FACE = `<path d="M40 35 L54 35.5 L54 39 L47 40 L45.4 44.5 L40.5 43.5 Z" fill="${DARK}"/>`;
const neck = (d) => `<path d="${d}" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`;
const strapLine = (d) => `<path d="${d}" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity="0.45"/>`;

function lens(x, y, w, h, r) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${DARK}" stroke="${O}" stroke-width="1.6"/>`
    + `<rect x="${n(x + 1.6)}" y="${n(y + 1.6)}" width="${n(w - 3.2)}" height="${n(h - 3.2)}" rx="${n(r - 1.4)}" fill="url(#a-ln)"/>`
    + `<path d="M${n(x + 3)} ${n(y + h - 2.6)} L${n(x + 7.5)} ${n(y + 2.2)} L${n(x + 10.5)} ${n(y + 2.2)} L${n(x + 6)} ${n(y + h - 2.6)} Z" fill="#fff" opacity="0.4"/>`
    + `<circle cx="${n(x + w - 4)}" cy="${n(y + 3.6)}" r="0.9" fill="#fff" opacity="0.85"/>`;
}

// pb = šara/blato (već isečeni na oblik kacige); plain = bez šare, pa ide ukrasna linija.
function motocross(c, pb, plain) {
  return shellPath(SHELL_MX) + pb + FACE
    + (plain ? '<path d="M15 30 C17 21 25 15.5 34 15 L33 19.5 C26 20.5 20.5 25 19 31 Z" fill="url(#a-ac)"/>' : '')
    + VENTS
    + `<rect x="13.6" y="27.5" width="26" height="6" rx="2" fill="url(#a-ac)" stroke="${O}" stroke-width="1"/>`
    + strapLine('M19 30.5 L27 30.5')
    + lens(36.5, 24.6, 18.5, 11.2, 4.6)
    + `<path d="M46.5 39.5 L57 41.5 L52.5 49 L43.5 47.5 Z" fill="url(#a-ac)" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/>`
    + neck('M21 47.5 L44 47.5') + SPEC
    + '<path d="M35 20.5 L56.5 22.5 L55.2 24.4 L36.2 22.6 Z" fill="#000" opacity="0.3"/>'
    + `<path d="M31 13.5 L58 17 L56.5 22.5 L35 20.5 Z" fill="url(#a-pk)" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M33.2 15.3 L57.4 18.4 L57.1 19.8 L34.4 17.2 Z" fill="${c.accent}"/>`;
}

function fullFace(c, pb, plain) {
  return shellPath(SHELLS[1]) + pb
    + (plain ? '<path d="M14 26 C18 17 26 13.5 35 13.5 C42 13.5 48 16 52 21 L48 23 C44 19 39 17.5 34 17.5 C26 17.5 20 21 17 28 Z" fill="url(#a-ac)"/>' : '')
    + `<path d="M30 23 C39 21.3 49.5 22 56.6 26.4 L56.6 35.6 C48 38.4 39 38.4 30 35.8 C28.2 31.8 28.2 27 30 23 Z" fill="${DARK}" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>`
    + '<path d="M31.6 24.6 C39.5 23.2 49 23.8 55.2 27.4 L55.2 34.4 C47.5 36.6 39.5 36.6 31.6 34.4 C30.4 31.2 30.4 27.8 31.6 24.6 Z" fill="url(#a-ln)"/>'
    + '<path d="M34 34 L38.5 25 L42 24.6 L37.5 34.6 Z" fill="#fff" opacity="0.38"/><circle cx="52" cy="27.6" r="0.9" fill="#fff" opacity="0.85"/>'
    + `<circle cx="31" cy="29.6" r="2" fill="#d4d4d8" stroke="${O}" stroke-width="1"/>`
    + (plain ? `<path d="M12.4 40.5 L56.4 40.5" stroke="${c.accent}" stroke-width="3"/>`
      + `<path d="${SHELLS[1]}" fill="none" stroke="${O}" stroke-width="1.7" stroke-linejoin="round"/>` : '')
    + `<path d="M45.5 44 L47.5 44 M49.5 44 L51.5 44 M53 43.6 L54.4 43.4" stroke="${O}" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>`
    + neck('M19 48 L49 48') + SPEC;
}

function openFace(c, pb, plain) {
  return shellPath(SHELLS[2]) + pb
    + `<path d="M41 31 L53 31 L52 46 C50 48 46 48.5 40 47 C38.5 41 39 36 41 31 Z" fill="${DARK}" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/>`
    + '<path d="M44 37 C46.5 38.5 49 38.5 51 37.5" stroke="#3f3f46" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
    + (plain ? '<path d="M16 33 C17 24 24 17 33 15.5 L33.5 20 C26.5 21.5 21.5 26 20.5 33 Z" fill="url(#a-ac)"/>' : '')
    + `<rect x="14.6" y="24" width="25" height="5.5" rx="2" fill="url(#a-ac)" stroke="${O}" stroke-width="1"/>`
    + strapLine('M20 26.75 L28 26.75')
    + lens(35.6, 20.4, 17, 10.4, 4.4)
    + neck('M21 47 L39.5 47') + SPEC;
}

// Adventure: oblik motokrosa, vizir umesto naočara i štitnik u boji detalja.
function adventure(c, pb, plain) {
  return shellPath(SHELL_MX) + pb + FACE
    + (plain ? '<path d="M15 31 C16 22 24 16 34 15.2 L33.5 19.2 C26 20.5 21 25 19.5 31.5 Z" fill="url(#a-ac)"/>' : '')
    + VENTS
    + `<path d="M34.6 21.6 C41.5 21 49 22.2 55.4 25 L55.4 35.6 C48.5 37.8 41.5 37.8 34.6 36.2 C33.4 31.6 33.4 26.2 34.6 21.6 Z" fill="${DARK}" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>`
    + '<path d="M36 23.2 C42 22.7 48.5 23.6 54 26 L54 34.4 C48 36.2 42 36.2 36 35 C35.1 31.2 35.1 27 36 23.2 Z" fill="url(#a-ln)"/>'
    + '<path d="M38.5 34.6 L42.5 23.2 L45.5 23.2 L41.5 34.9 Z" fill="#fff" opacity="0.38"/><circle cx="51" cy="26.4" r="0.9" fill="#fff" opacity="0.85"/>'
    + `<circle cx="35.2" cy="28.8" r="1.8" fill="#d4d4d8" stroke="${O}" stroke-width="1"/>`
    + `<path d="M46.5 39.5 L56.5 41 L52.5 48.5 L43.5 47.5 Z" fill="url(#a-ac)" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/>`
    + neck('M21 47.5 L44 47.5') + SPEC
    + '<path d="M33 19.4 L54.6 21.8 L53.6 23.6 L34.2 21.4 Z" fill="#000" opacity="0.3"/>'
    + `<path d="M29 13.6 L55.5 18.6 L54.6 21.8 L33 19.4 Z" fill="url(#a-ac)" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/>`;
}

const DRAW = [motocross, fullFace, openFace, adventure];

const CAMO = [[17, 22, 6, 3.5, 30, 0], [28, 17, 5, 3, -20, 1], [22, 35, 7, 3.6, 15, 2], [33, 42, 6, 3.2, -10, 0],
  [14, 42, 4.5, 3, 40, 1], [38, 30, 4.5, 2.6, 25, 1], [45, 14, 5, 2.6, 10, 2], [27, 27, 3.5, 2.2, 0, 1]];

// Šare su uvek u boji detalja; preko njih ide ista senka kao na kacigi.
const PATTERN_DRAW = [
  () => '',
  (a) => `<path d="M12.5 33 C13 21 23 14.8 35 14.8 C44 14.8 50.5 19 53.6 26" stroke="${a}" stroke-width="3.2" fill="none"/>`
    + `<path d="M14.5 39 C15 26 24.5 19.8 35 19.8 C42 19.8 47.5 22.5 50.5 27" stroke="${a}" stroke-width="3.2" fill="none"/>`,
  (a) => `<path d="M17 52 L27 52 L46 6 L36 6 Z" fill="${a}"/><path d="M29.5 52 L48.5 6" stroke="#fff" stroke-width="1.2" opacity="0.8"/>`,
  (a) => `<path d="M6 37 C20 33 36 35 62 27 L62 54 L6 54 Z" fill="${a}"/>`
    + '<path d="M6 35.4 C20 31.4 36 33.4 62 25.4" stroke="#fff" stroke-width="1.2" fill="none" opacity="0.8"/>',
  (a) => {
    let s = '';
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 14; col++) {
        s += `<rect x="${n(10 + col * 3.6)}" y="${n(37 + row * 3.6)}" width="3.6" height="3.6" fill="${(row + col) % 2 ? O : a}"/>`;
      }
    }
    return s;
  },
  (a) => {
    const tones = [a, mix(a, O, 0.35), mix(a, '#ffffff', 0.25)];
    return CAMO.map(([x, y, rx, ry, r, k]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="${tones[k]}"/>`).join('');
  },
];

const MUD = [[16, 44, 5], [24, 46.5, 3.6], [31, 45, 2.6], [13, 37, 3], [41, 44, 3], [47.5, 33, 2.6], [51.5, 28.5, 2], [36, 40, 1.8],
  [20, 39, 2], [44, 26, 1.6], [27, 41, 1.4]]
  .map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? '#6b4423' : '#4a2f17'}" opacity="0.95"/>`).join('')
  + '<path d="M18 40 C18.5 44 17.5 47 18.5 49 L21 49 C21.5 46 20.5 43 21 40 Z" fill="#4a2f17"/>'
  + '<path d="M33 43 C33.5 45.5 33 47 33.5 49 L35.5 49 C35.5 47 35 45 35.5 43 Z" fill="#4a2f17"/>';

// Izohipse u pozadini, isti motiv kao u aplikaciji ("Topografija"), tanko da ne smetaju kacigi.
const topo = (c) => `<g fill="none" stroke="${c}" stroke-width="0.8" opacity="0.32" clip-path="url(#a-cc)">`
  + '<path d="M2 22 C14 14 26 20 38 15 S58 8 64 12"/><path d="M0 30 C12 22 28 29 40 23 S58 17 64 21"/>'
  + '<path d="M4 47 C16 41 30 48 44 43 S58 39 62 42"/><path d="M8 55 C20 50 32 56 46 52 S56 49 58 51"/></g>';

export function avatarSvg(id) {
  const d = decodeAvatar(id) || decodeAvatar('h01');
  const c = { shell: SHELL_COLORS[d.shell], accent: SHELL_COLORS[d.accent], goggle: GOGGLE_COLORS[d.goggle], bg: BG_COLORS[d.bg] };
  const shell = SHELLS[d.style];
  const art = PATTERN_DRAW[d.pattern](c.accent) + (d.mud ? MUD : '');
  const pb = art
    ? `<g clip-path="url(#a-sc)">${art}<rect width="64" height="64" fill="url(#a-sd)"/></g>`
      + `<path d="${shell}" fill="none" stroke="${O}" stroke-width="1.7" stroke-linejoin="round"/>`
    : '';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>'
    + `<radialGradient id="a-bg" cx="0.4" cy="0.32" r="0.8"><stop offset="0" stop-color="${mix(c.bg, '#ffffff', 0.2)}"/><stop offset="0.6" stop-color="${c.bg}"/><stop offset="1" stop-color="${mix(c.bg, O, 0.45)}"/></radialGradient>`
    + grad('a-sh', [[0, mix(c.shell, '#ffffff', 0.3)], [0.5, c.shell], [1, mix(c.shell, O, 0.4)]])
    + grad('a-ac', [[0, mix(c.accent, '#ffffff', 0.25)], [1, mix(c.accent, O, 0.3)]])
    + grad('a-ln', [[0, mix(c.goggle, '#ffffff', 0.5)], [0.45, c.goggle], [1, mix(c.goggle, O, 0.5)]], 0.3)
    + grad('a-pk', [[0, mix(c.shell, '#ffffff', 0.2)], [1, mix(c.shell, O, 0.25)]], 0, 1)
    + '<linearGradient id="a-sd" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.25"/>'
    + '<stop offset="0.45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.38"/></linearGradient>'
    + `<clipPath id="a-sc"><path d="${shell}"/></clipPath><clipPath id="a-cc"><circle cx="32" cy="32" r="31"/></clipPath></defs>`
    + '<circle cx="32" cy="32" r="32" fill="url(#a-bg)"/>' + topo(mix(c.bg, '#ffffff', 0.3))
    + '<circle cx="32" cy="32" r="31.3" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.1"/>'
    + '<ellipse cx="32" cy="54" rx="21" ry="3.4" fill="#000" opacity="0.4"/>'
    + `<g transform="translate(-1.5 3)">${DRAW[d.style](c, pb, d.pattern === 0)}</g></svg>`;
}

const _uriCache = {};
export function avatarUri(id) {
  if (!_uriCache[id]) _uriCache[id] = `data:image/svg+xml;utf8,${encodeURIComponent(avatarSvg(id))}`;
  return _uriCache[id];
}
