// Kartica javne ture sa slikom reljefa: na strani „Rute zajednice” i na početnoj.
import { t } from '../app/i18n.js';
import { sanitizeRoute } from '../app/utils/sanitize.js';
import { ago, avatar, DIFF, el, num } from './ui.js';
import { lazyPicture } from './reljef.js';

export function card(r, up, onFocus = () => {}) {
  const [diff, color] = DIFF[r.difficulty], nick = r.author || t('Vozač'), photos = r.pins.filter((p) => p.photo).length;
  const pic = el('canvas', { width: 720, height: 450, 'aria-hidden': 'true' });
  lazyPicture(pic, r.track, color);
  const d = el('span', {}, t(diff)); d.style.color = color;
  return el('li', { onmouseenter: () => onFocus(r.id), onmouseleave: () => onFocus(null), onfocusin: () => onFocus(r.id), onfocusout: () => onFocus(null) },
    el('a', { class: 'n-card', href: `${up}r/?id=${encodeURIComponent(r.id)}` }, pic,
      r.recommended && el('span', { class: 'n-rec' }, t('Preporučena')), el('strong', {}, r.name),
      el('span', { class: 'n-facts' }, el('span', {}, `${num(r.distanceKm)} km`), r.elevationGain > 0 && el('span', {}, `${t('uspon')} ${num(r.elevationGain, 0)} m`), d, r.source === 'gpx' && el('span', { class: 'n-gpx' }, t('Uvezena')), photos > 0 && el('span', {}, t('slika mesta: {n}', { n: photos }))),
      el('span', { class: 'n-who' }, avatar(r.authorAvatar, nick), [nick, r.vehicle].filter(Boolean).join(', ')),
      r.check?.at && el('span', { class: r.check.ok ? 'n-ok' : 'n-bad' }, t(r.check.ok ? 'Prohodno. Ocenio vozač {ago}.' : 'Nije prohodno. Ocenio vozač {ago}.', { ago: ago(r.check.at) }))));
}

export function clean({ id, public_payload: p }) {
  const r = p && sanitizeRoute({ ...p, id }, { imported: false });
  return r && { ...r, check: p.check, recommended: p.recommended === true };
}
