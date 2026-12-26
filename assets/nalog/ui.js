// Zajednički delovi strana „Moj nalog” i ruta. Sav tekst sa servera ide kroz textContent, nikad kroz innerHTML.
import { t, LANG, LOCALE } from '../app/i18n.js';
import { PIN_TYPES, pinIcon } from '../app/pinovi.js';
import { avatarUri, resolveAvatarId } from '../app/utils/avatars.js';
import { buildGpx, slugify } from '../app/services/gpx.js';
import { confirmSecondStep, resendCode, sendResetCode, setPassword, signIn, signUp, verifyCode } from './api.js';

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
export const hours = (sec) => { const m = Math.max(1, Math.round(sec / 60)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
export const nameOf = (p) => p.note || p.kind || (PIN_TYPES[p.type] || PIN_TYPES.vidikovac).label;
// Ikonica tačke za spisak, ista kao na mapi. Crtež je iz našeg koda, ne iz podataka vozača.
export function pinMark(p) {
  const { svg, color } = pinIcon(p.type, p.note, p.kind), i = el('i', { 'aria-hidden': 'true' });
  i.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>`;
  i.style.borderColor = color;
  return i;
}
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

// Prijava, registracija i nova šifra. Registracija i nova šifra idu preko koda iz mejla, kao u aplikaciji.
const STRONG = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/s; // isto pravilo ima server
export function loginForm(title, lead, done) {
  const box = el('div', { class: 'n-login' });
  let email = '', pass = ''; // prelaze iz koraka u korak, samo u memoriji

  const field = (label, props, hint) => el('label', {}, t(label), el('input', { required: true, ...props }), hint && el('span', { class: 'n-note' }, t(hint)));
  const mail = (props) => field('E-mail', { name: 'email', type: 'email', pattern: '.+@.+\\..+', title: t('Upiši celu adresu, npr. ime@gmail.com'), autocomplete: 'username', value: email, ...props });
  function password(label, fresh) {
    const f = field(label, { name: 'pass', type: 'password', autocomplete: fresh ? 'new-password' : 'current-password', maxlength: fresh && 72 }, fresh && 'Najmanje 8 znakova, sa slovima i brojevima.');
    const input = f.querySelector('input');
    const eye = el('button', { type: 'button', class: 'n-link', 'aria-pressed': 'false', onclick: () => {
      const on = input.type === 'password'; input.type = on ? 'text' : 'password'; eye.textContent = t(on ? 'Sakrij' : 'Prikaži'); eye.setAttribute('aria-pressed', String(on)); } }, t('Prikaži'));
    return el('div', { class: 'n-pass' }, f, eye);
  }
  const code = (label = 'Kod iz e-maila') => field(label, { name: 'code', inputmode: 'numeric', autocomplete: 'one-time-code', pattern: '\\s*(\\d\\s*){6}', maxlength: 12, class: 'n-code' });
  const link = (text, onclick) => el('button', { type: 'button', class: 'n-link', onclick }, t(text));

  function step({ head, tabs, text, fields, ok, wait, run, links = [], info }) {
    const msg = el('p', { class: 'n-msg', role: 'alert' }), btn = el('button', { class: 'n-btn main' }, t(ok));
    const note = el('p', { class: 'n-ok', role: 'status' }, info);
    const f = el('form', {}, el('h2', {}, head), tabs, text && el('p', { class: 'n-lead' }, text), note, ...fields, msg, btn, links.length > 0 && el('div', { class: 'n-row' }, ...links));
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(f));
      const state = (cls, label) => { btn.className = `n-btn main ${cls}`; btn.textContent = t(label); btn.disabled = cls !== ''; };
      state('radi', wait); msg.textContent = '';
      // run vraća sledeći korak kad je server prihvatio podatke: kvačica se vidi pola sekunde, pa se ide dalje.
      try {
        const next = await run(v);
        if (next) { state('gotovo', 'Gotovo'); await new Promise((r) => setTimeout(r, 500)); await next(); }
      } catch (err) { msg.textContent = err.message; }
      state('', ok);
    });
    const first = box.childElementCount > 0; // pri otvaranju strane fokus ostaje gde je bio
    box.replaceChildren(f);
    if (first) f.querySelector('input:not([readonly])').focus();
  }
  const tabs = (on) => el('div', { class: 'n-tabs' }, ...[['Prijava', login], ['Registracija', register]].map(([name, go]) =>
    el('button', { type: 'button', 'aria-pressed': String(on === name), onclick: () => { email = box.querySelector('[name=email]').value.trim(); go(); } }, t(name))));
  const strong = (p) => { if (!STRONG.test(p)) throw new Error(t('Šifra mora imati najmanje 8 znakova, i slova i brojeve.')); };

  function login() {
    step({ head: title, tabs: tabs('Prijava'), text: lead, fields: [mail(), password('Šifra')], ok: 'Prijavi se', wait: 'Prijavljujem...',
      links: [link('Zaboravio sam šifru', () => { email = box.querySelector('[name=email]').value.trim(); forgot(); })],
      run: async (v) => {
        email = v.email.trim(); pass = v.pass;
        try { await signIn(email, pass); }
        catch (err) {
          if (err.code === 'mfa') { secondStep(done); return null; }
          if (err.code !== 'email_not_confirmed') throw err;
          await resendCode(email).catch(() => {}); // ako je kod tek poslat, server odbija novi, a stari važi
          enterCode('email'); return null; // prijava nije uspela, pa nema kvačice
        }
        return done;
      } });
  }
  function register() {
    const rules = el('label', { class: 'n-check' }, el('input', { type: 'checkbox', required: true }),
      el('span', {}, t('Prihvatam') + ' ', el('a', { href: LANG === 'en' ? '/politika-privatnosti/en/#rules' : '/politika-privatnosti/#pravila', target: '_blank', rel: 'noopener' }, t('pravila zajednice'))));
    step({ head: t('Napravi nalog'), tabs: tabs('Registracija'), text: t('Besplatan je i isti nalog važi i u aplikaciji.'),
      fields: [field('Nadimak', { name: 'nick', maxlength: 30, autocomplete: 'nickname', pattern: '.*\\S.*' }, 'Vide ga ostali vozači.'), mail(), password('Šifra', true), rules],
      ok: 'Napravi nalog', wait: 'Pravim nalog...',
      run: async (v) => { strong(v.pass); email = v.email.trim(); pass = v.pass; await signUp(email, pass, v.nick.trim()); return () => enterCode('email'); } });
  }
  function forgot() {
    step({ head: t('Nova šifra'), text: t('Upiši e-mail naloga. Poslaćemo ti kod za novu šifru.'), fields: [mail()], ok: 'Pošalji kod', wait: 'Šaljem...',
      links: [link('Nazad na prijavu', login)], run: async (v) => { email = v.email.trim(); await sendResetCode(email); return () => enterCode('recovery'); } });
  }
  // Nalog sa potvrdom u dva koraka: posle šifre (ili koda iz mejla) ide kod iz aplikacije za kodove.
  function secondStep(next) {
    step({ head: t('Potvrda u dva koraka'), text: t('Upiši kod od 6 cifara iz aplikacije za kodove na telefonu.'), fields: [code('Kod')], ok: 'Potvrdi', wait: 'Proveravam...',
      links: [link('Nazad na prijavu', login)], run: async (v) => { await confirmSecondStep(v.code); return next; } });
  }
  function newPassword() {
    const f = password('Nova šifra', true); f.querySelector('input').value = pass;
    step({ head: t('Nova šifra'), fields: [f], ok: 'Sačuvaj novu šifru', wait: 'Proveravam...',
      run: async (v) => { strong(v.pass); await setPassword(v.pass); toast(t('Nova šifra je sačuvana. Prijavljen si.')); return done; } });
  }
  // type 'email' potvrđuje nov nalog, 'recovery' menja zaboravljenu šifru.
  function enterCode(type) {
    const reset = type === 'recovery'; let verified = false;
    const again = link('Pošalji kod ponovo', () => busy(again, async () => { await (reset ? sendResetCode : resendCode)(email); toast(t('Poslali smo nov kod. Važi samo poslednji.')); }));
    const back = link('Nazad na prijavu', login);
    const codeField = code();
    step({ head: t(reset ? 'Nova šifra' : 'Potvrdi nalog'), info: t(reset ? 'Ako postoji nalog za {email}, stigao je kod od 6 cifara. Proveri i spam.' : 'Poslali smo kod od 6 cifara na {email}. Proveri i spam.', { email }),
      fields: [mail({ readonly: true }), codeField, reset && password('Nova šifra', true)], ok: reset ? 'Sačuvaj novu šifru' : 'Potvrdi nalog', wait: 'Proveravam...', links: [again, back],
      run: async (v) => {
        const next = reset ? v.pass : pass;
        if (reset) strong(next);
        if (!verified) {
          try { await verifyCode(type, email, v.code.replace(/\D/g, '')); }
          catch (err) {
            if (err.code !== 'mfa') throw err;
            pass = next; secondStep(newPassword); return null;
          }
          verified = true; codeField.remove(); again.remove(); back.remove(); // kod je potrošen, ostaje samo šifra
        }
        // I nov nalog dobija upravo upisanu šifru: ako je neko ranije započeo registraciju tim mejlom, važila bi njegova.
        try { await setPassword(next); } catch (err) { if (reset || err.code !== 'same_password') throw err; }
        toast(t(reset ? 'Nova šifra je sačuvana. Prijavljen si.' : 'Nalog je potvrđen. Prijavljen si.'));
        return done;
      } });
  }
  login();
  return box;
}

// Sivi obrisi u istom rasporedu kao prava strana, da ništa ne skoči kad podaci stignu. Čitač ekrana čuje samo „Učitavam”.
export function kostur(kind) {
  const bar = (w, h = 16) => { const b = el('span', { class: 'k' }); b.style.cssText = `width:${w};max-width:100%;height:${h}px`; return b; };
  const map = () => el('div', { class: 'n-map' }), times = (n, f) => Array.from({ length: n }, f);
  const face = (size) => { const f = bar(`${size}px`, size); f.style.borderRadius = '50%'; f.style.flex = 'none'; return f; };
  const parts = {
    nalog: () => [el('div', { class: 'n-me' }, el('div', { class: 'n-id' }, el('div', { class: 'n-face' }, face(76), bar('160px', 40)), bar('220px', 76), bar('100%', 48), bar('130px', 46)), map()),
      el('div', { class: 'n-head' }, bar('170px', 34), bar('300px', 46)),
      el('ul', { class: 'n-list' }, ...times(3, () => el('li', {}, el('span', { class: 'n-pic' }, el('canvas', { width: 480, height: 300 })), el('div', { class: 'n-name' }, bar('200px', 20), bar('240px'), bar('120px')), el('div', { class: 'n-do' }, bar('176px', 24)))))],
    rute: () => [map(), el('div', { class: 'n-row n-filter' }, ...times(4, () => bar('84px', 46))),
      el('ul', { class: 'n-cards' }, ...times(6, () => el('li', {}, el('div', { class: 'n-card' }, el('canvas', { width: 720, height: 450 }), bar('70%', 22), bar('55%', 18), bar('40%', 30)))))],
    ruta: () => [el('div', { class: 'n-route' }, el('div', { class: 'n-side' }, bar('80%', 56), bar('50%', 44), bar('100%', 110), bar('100%', 54), bar('100%', 46)), el('div', { class: 'n-main' }, map()))],
  };
  return el('div', { role: 'status', 'aria-label': t('Učitavam...') }, el('div', { class: 'k-page', 'aria-hidden': 'true' }, ...parts[kind]()));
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
