// Početna: tri ture vozača sa slikom reljefa. Bez tura ili bez mreže odeljak se ne vidi.
import { publicRoutes } from './api.js';
import { card, clean } from './kartica.js';

const s = document.querySelector('[data-zajednica]');
if (document.readyState !== 'complete') await new Promise((r) => addEventListener('load', r, { once: true })); // prvo mapa na vrhu
publicRoutes().then((list) => {
  const ture = list.map(clean).filter(Boolean).slice(0, 3);
  if (!ture.length) return;
  s.querySelector('ul').append(...ture.map((r) => card(r, s.dataset.up)));
  s.hidden = false;
}).catch(() => {});
