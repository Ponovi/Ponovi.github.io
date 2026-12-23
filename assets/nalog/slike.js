// Slike mesta: vozač ih dodaje uz tačku u aplikaciji (album do 3), a ovde se vide na strani rute i na mapi zajednice.
import { t } from '../app/i18n.js';
import { officialAlbum, pinAlbum } from './api.js';
import { el } from './ui.js';

const loaded = new Map(); // isti album je i u nizu i u oblačiću na mapi
function load(routeId, pinId) {
  if (!loaded.has(pinId)) loaded.set(pinId, (routeId ? pinAlbum(routeId, pinId) : officialAlbum(pinId)).then((list) => {
    const imgs = (list || []).filter((s) => typeof s === 'string' && s.startsWith('data:image/jpeg;base64,'));
    if (!imgs.length) throw new Error('nema slike');
    return imgs;
  }).catch((e) => { loaded.delete(pinId); throw e; }));
  return loaded.get(pinId);
}

function whole(imgs, name) {
  let i = 0;
  const img = el('img', { alt: name }), count = el('span', { class: 'n-mute', role: 'status' });
  const go = (step) => { i = (i + step + imgs.length) % imgs.length; img.src = imgs[i]; if (imgs.length > 1) count.textContent = `${i + 1}/${imgs.length}`; };
  const step = (n, label, sign) => imgs.length > 1 && el('button', { type: 'button', class: 'n-btn', 'aria-label': label, onclick: () => go(n) }, sign);
  const d = el('dialog', { class: 'n-whole', 'aria-label': name }, img,
    el('div', { class: 'n-row' }, el('strong', {}, name), count, step(-1, t('Prethodna slika'), '‹'), step(1, t('Sledeća slika'), '›'),
      el('button', { type: 'button', class: 'n-btn', autofocus: true, onclick: () => d.close() }, t('Zatvori'))));
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
  d.addEventListener('close', () => d.remove());
  go(0); document.body.append(d); d.showModal();
}

// routeId null: zvanična tačka.
export function placePhoto(routeId, pin, name) {
  const b = el('button', { type: 'button', class: 'n-photo', disabled: true, 'aria-label': t('Slika: {name}', { name }) }, t('Učitavam...'));
  load(routeId, pin.id).then((imgs) => {
    b.replaceChildren(el('img', { src: imgs[0], alt: '' }), ...(imgs.length > 1 ? [el('span', {}, `1/${imgs.length}`)] : []));
    b.disabled = false; b.addEventListener('click', () => whole(imgs, name));
  }, () => { b.textContent = t('Slika nije dostupna.'); });
  return b;
}
export const photoPopup = (marker, routeId, pin, name, note) => marker.bindPopup(
  () => el('div', { class: 'n-pop' }, pin.photo && placePhoto(routeId, pin, name), el('strong', {}, name), note && el('span', { class: 'n-mute' }, note)), { minWidth: 240, maxWidth: 240 });
