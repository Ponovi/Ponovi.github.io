// Zajednički delovi strana „Moj nalog” i ruta. Sav tekst sa servera ide kroz textContent, nikad kroz innerHTML.
import { t, LOCALE } from '../app/i18n.js';
import { avatarUri, resolveAvatarId } from '../app/utils/avatars.js';
import { buildGpx, slugify } from '../app/services/gpx.js';
import { signIn } from './api.js';

export function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...kids.filter((x) => x != null && x !== false));
  return e;
}
export const num = (n, d = 1) => Number(n || 0).toLocaleString(LOCALE, { minimumFractionDigits: d, maximumFractionDigits: d });
export const DIFF = { easy: ['Lagano', '#5bc08a'], medium: ['Srednje', '#f5a524'], hard: ['Teško', '#ff6b5e'] };
export function ago(at) {
  const day = (d) => new Date(d).setHours(0, 0, 0, 0), n = Math.round((day(Date.now()) - day(at)) / 864e5);
  return n <= 0 ? t('danas') : n === 1 ? t('juče') : n < 30 ? t('pre {n} dana', { n }) : new Date(at).toLocaleDateString(LOCALE);
}
export const avatar = (id, nick) => el('img', { class: 'n-ava', src: avatarUri(resolveAvatarId(id, nick)), alt: '' });

let toastTimer;
export function toast(text, bad = false) {
  const box = document.getElementById('javi');
  box.textContent = text; box.className = 'n-toast on' + (bad ? ' bad' : '');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { box.className = 'n-toast'; }, 6000);
}

// Dugme je zaključano dok posao traje; greška se vidi u poruci.
export async function busy(btn, fn) {
  btn.disabled = true;
  try { return await fn(); } catch (e) { toast(e.message, true); if (e.expired) location.reload(); return undefined; } finally { btn.disabled = false; }
}

export function confirmBox({ title, body, ok, danger }) {
  return new Promise((done) => {
    const d = el('dialog', { class: 'n-dialog', 'aria-labelledby': 'n-dt' }, el('h2', { id: 'n-dt' }, title), el('p', {}, ...body),
      el('div', { class: 'n-row' }, el('button', { type: 'button', class: 'n-btn', autofocus: true, onclick: () => d.close() }, t('Odustani')),
        el('button', { type: 'button', class: 'n-btn ' + (danger ? 'red' : 'main'), onclick: () => d.close('da') }, ok)));
    d.addEventListener('close', () => { d.remove(); done(d.returnValue === 'da'); });
    document.body.append(d); d.showModal();
  });
}

export function loginForm(title, lead, done) {
  const msg = el('p', { class: 'n-msg', role: 'alert' });
  const btn = el('button', { class: 'n-btn main' }, t('Prijavi se'));
  const f = el('form', { class: 'n-login' }, el('h2', {}, title), el('p', { class: 'n-lead' }, lead),
    el('label', {}, t('Mejl'), el('input', { name: 'email', type: 'email', autocomplete: 'username', required: true })),
    el('label', {}, t('Šifra'), el('input', { name: 'pass', type: 'password', autocomplete: 'current-password', required: true })),
    msg, btn, el('p', { class: 'n-note' }, t('Nemaš nalog ili si zaboravio šifru? Oboje rešavaš u aplikaciji, u delu Profil i nalog.')));
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true; btn.textContent = t('Prijavljujem...'); msg.textContent = '';
    try { await signIn(f.elements.email.value.trim(), f.elements.pass.value); await done(); }
    catch (err) { msg.textContent = err.message; btn.disabled = false; btn.textContent = t('Prijavi se'); }
  });
  return f;
}

export function failBox(err, retry) {
  return el('div', { class: 'n-empty' }, el('p', { role: 'alert' }, err.message), el('button', { type: 'button', class: 'n-btn', onclick: retry }, t('Probaj ponovo')));
}

export function downloadGpx(route) {
  const url = URL.createObjectURL(new Blob([buildGpx(route, { creator: 'ATV Offroad' })], { type: 'application/gpx+xml' }));
  const a = el('a', { href: url, download: slugify(route.name) + '.gpx' });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
