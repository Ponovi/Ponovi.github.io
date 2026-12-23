// Slike mesta: vozač ih dodaje uz tačku u aplikaciji, a ovde se vide na strani rute.
import { t } from '../app/i18n.js';
import { pinPhoto } from './api.js';
import { el } from './ui.js';

const loaded = new Map(); // ista slika je i u nizu i u oblačiću na mapi
function load(routeId, pinId) {
  if (!loaded.has(pinId)) loaded.set(pinId, pinPhoto(routeId, pinId).then((s) => {
    if (typeof s !== 'string' || !s.startsWith('data:image/jpeg;base64,')) throw new Error('nema slike');
    return s;
  }).catch((e) => { loaded.delete(pinId); throw e; }));
  return loaded.get(pinId);
}

function whole(src, name) {
  const d = el('dialog', { class: 'n-whole', 'aria-label': name }, el('img', { src, alt: name }),
    el('div', { class: 'n-row' }, el('strong', {}, name), el('button', { type: 'button', class: 'n-btn', autofocus: true, onclick: () => d.close() }, t('Zatvori'))));
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => d.remove());
  document.body.append(d); d.showModal();
}

export function placePhoto(routeId, pin, name) {
  const b = el('button', { type: 'button', class: 'n-photo', disabled: true, 'aria-label': t('Slika: {name}', { name }) }, t('Učitavam...'));
  load(routeId, pin.id).then((src) => {
    b.replaceChildren(el('img', { src, alt: '' })); b.disabled = false; b.addEventListener('click', () => whole(src, name));
  }, () => { b.textContent = t('Slika nije dostupna.'); });
  return b;
}
