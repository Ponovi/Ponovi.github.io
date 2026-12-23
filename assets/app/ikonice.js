// Pravi _izvor/gen.py iz atv-mapa/src/map/icons.js: ne menjaj ovde.
const L = globalThis.L;
import { pinIcon } from './pinovi.js';
import { avatarUri, isAvatarId } from './utils/avatars.js';

// Tamna kapljica: ikonica i obod u boji vrste, vrh pokazuje tačno mesto (čita se i na dnevnoj i na noćnoj mapi).
// official = zvanična tačka: deblji obod i mala zvezdica, da se razlikuje od ličnih. photo = mali aparat: uz tačku ima slika.
export const buildPinBadgeIcon = (typeKey, official = false, note = '', photo = false) => {
  const cfg = pinIcon(typeKey, note);
  const star = official
    ? '<div style="position:absolute; top:-6px; right:-6px; width:16px; height:16px; border-radius:50%; background:#f5a524; color:#09090b; font-size:11px; font-weight:800; display:flex; align-items:center; justify-content:center; border:1.5px solid #09090b;">★</div>'
    : '';
  const camera = photo
    ? `<div style="position:absolute; top:-6px; ${official ? 'left' : 'right'}:-6px; width:18px; height:18px; border-radius:50%; background:#f2efe9; display:flex; align-items:center; justify-content:center; border:1.5px solid #09090b;"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#09090b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></div>`
    : '';
  return new L.DivIcon({
    className: 'custom-pin-badge',
    html: `<div style="position:relative; width:34px; height:44px; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.55));">
      <svg width="34" height="44" viewBox="0 0 34 44" style="position:absolute; inset:0;"><path d="M17 42C17 42 3 27 3 17A14 14 0 1 1 31 17C31 27 17 42 17 42Z" fill="#151412" stroke="${cfg.color}" stroke-width="${official ? 3 : 2.2}"/></svg>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${cfg.color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" style="position:absolute; left:8px; top:8px;">${cfg.svg}</svg>${star}${camera}
    </div>`,
    iconSize: [34, 44],
    iconAnchor: [17, 42],
    popupAnchor: [0, -38],
    tooltipAnchor: [14, -26]
  });
};

export const createGreenStartPointIcon = () => new L.DivIcon({
  className: 'green-start-point',
  // Kao na slici vožnje: start je bela tačka sa tamnim jezgrom, kraj je ćilibar.
  html: `<div style="width:18px; height:18px; border-radius:50%; background:#09090b; border:4px solid #ffffff; box-sizing:border-box; box-shadow:0 0 0 3px rgba(255,255,255,0.22), 0 2px 6px rgba(0,0,0,0.8);"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9]
});

export const createRedEndPointIcon = () => new L.DivIcon({
  className: 'red-end-point',
  html: `<div style="width:18px; height:18px; border-radius:50%; background:#f5a524; border:3px solid #09090b; box-sizing:border-box; box-shadow:0 0 0 3px rgba(245, 165, 36,0.45), 0 2px 6px rgba(0,0,0,0.8);"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9]
});

export const buildRulerDotIcon = (idx) => new L.DivIcon({
  className: 'ruler-dot-pin',
  html: `<div style="background:#6aa8ff; color:#09090b; font-weight:900; font-size:10px; width:20px; height:20px; border-radius:50%; border:2px solid white; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(0,0,0,0.7);">${idx + 1}</div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// Vozač sa avatarom: kaciga u krugu, a mali trougao na obodu pokazuje pravac kretanja.
export const buildAvatarRiderIcon = (heading, avatarId, ring, className) => new L.DivIcon({
  className,
  html: `<div style="position:relative; width:46px; height:46px;">
    <div style="position:absolute; inset:0; transform:rotate(${heading || 0}deg);">
      <svg width="46" height="46" viewBox="0 0 46 46" style="position:absolute; inset:0;"><path d="M23 0 L29.5 9 L16.5 9 Z" fill="${ring}" stroke="#09090b" stroke-width="1.5" stroke-linejoin="round"/></svg>
    </div>
    <img src="${avatarUri(avatarId)}" alt="" style="position:absolute; left:7px; top:7px; width:32px; height:32px; border-radius:50%; border:2.5px solid ${ring}; box-sizing:border-box; box-shadow:0 2px 8px rgba(0,0,0,0.75); background:#09090b;"/>
  </div>`,
  iconSize: [46, 46],
  iconAnchor: [23, 23]
});

export const buildRiderArrowIcon = (heading) => new L.DivIcon({
  className: 'rider-arrow-icon',
  html: `<div style="width:36px; height:36px; border-radius:50%; background:rgba(59,130,246,0.25); display:flex; align-items:center; justify-content:center;">
    <div style="width:26px; height:26px; border-radius:50%; background:#2563eb; border:2.5px solid white; box-shadow:0 2px 8px rgba(0,0,0,0.7); display:flex; align-items:center; justify-content:center; transform:rotate(${heading || 0}deg);">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M12 2L19 20L12 16L5 20L12 2Z"/></svg>
    </div>
  </div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18]
});

export const buildPeerArrowIcon = (heading, color = '#f5a524') => new L.DivIcon({
  className: 'peer-arrow-icon',
  html: `<div style="width:36px; height:36px; border-radius:50%; background:${color}47; display:flex; align-items:center; justify-content:center;">
    <div style="width:26px; height:26px; border-radius:50%; background:${color}; border:2.5px solid white; box-shadow:0 2px 8px rgba(0,0,0,0.75); display:flex; align-items:center; justify-content:center; transform:rotate(${heading || 0}deg);">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#09090b"><path d="M12 2L19 20L12 16L5 20L12 2Z"/></svg>
    </div>
  </div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18]
});

export const buildDirectionArrowIcon = (angle, color) => new L.DivIcon({
  className: 'route-dir-arrow',
  html: `<div style="width:18px; height:18px; display:flex; align-items:center; justify-content:center; transform:rotate(${angle}deg);">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="${color}" stroke="#09090b" stroke-width="2"><path d="M12 2L20 20L12 15L4 20L12 2Z"/></svg>
  </div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9]
});

export const _iconCache = {};
export const memoIcon = (key, make) => _iconCache[key] || (_iconCache[key] = make());
// note/kind: opis i podvrsta pina; podvrsta iz brzog izbora ima sopstvenu ikonicu (vidi pinIcon).
export const createPinBadgeIcon = (t, official = false, note = '', kind = '', photo = false) => {
  const { key } = pinIcon(t, note, kind);
  return memoIcon(`pin-${t}${official ? '-official' : ''}${photo ? '-photo' : ''}-${key}`, () => buildPinBadgeIcon(t, official, key, photo));
};
// avatarId === 'off' znači klasičnu strelicu (podešavanje u profilu).
export const createRiderArrowIcon = (h, avatarId) => {
  const b = Math.round((h || 0) / 5) * 5;
  if (!isAvatarId(avatarId)) return memoIcon(`rider-${b}`, () => buildRiderArrowIcon(b));
  return memoIcon(`rider-${avatarId}-${b}`, () => buildAvatarRiderIcon(b, avatarId, '#3b82f6', 'rider-arrow-icon'));
};
// state: '' (normalno), 'help' (traži pomoć, crveno), 'stale' (bez signala, sivo)
const PEER_COLORS = { '': '#f5a524', help: '#f0503c', stale: '#8a857b' };
export const createPeerArrowIcon = (h, avatarId, state = '') => {
  const b = Math.round((h || 0) / 5) * 5;
  const color = PEER_COLORS[state] || PEER_COLORS[''];
  if (!isAvatarId(avatarId)) return memoIcon(`peer-${b}-${state}`, () => buildPeerArrowIcon(b, color));
  return memoIcon(`peer-${avatarId}-${b}-${state}`, () => buildAvatarRiderIcon(b, avatarId, color, `peer-arrow-icon${state ? ` peer-${state}` : ''}`));
};
export const createDirectionArrowIcon = (a, c) => {
  const b = Math.round(a / 10) * 10;
  return memoIcon(`dir-${b}-${c}`, () => buildDirectionArrowIcon(b, c));
};
export const createRulerDotIcon = (i) => memoIcon(`ruler-${i}`, () => buildRulerDotIcon(i));
export const GREEN_START_ICON = createGreenStartPointIcon();
export const RED_END_ICON = createRedEndPointIcon();
