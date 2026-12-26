// Prijava i podaci za „Moj nalog” i stranu rute: isti Supabase nalog kao u aplikaciji.
// Ključ je javni (kao u aplikaciji); šta ko sme da čita i menja odlučuje baza (RLS).
import { t } from '../app/i18n.js';

const URL_ = 'https://wsqmrljxrkhwsvngzzvx.supabase.co', KEY = 'sb_publishable_Gpam7WuWKFyoCT9YifU9zQ_yMgaStXK';
const STORE = 'atv_nalog';
const read = () => { try { return JSON.parse(localStorage.getItem(STORE)); } catch { return null; } };
let mem = null; // privatni režim bez skladišta: prijava traje dok je strana otvorena
const session = () => read() || mem;
function save(d) {
  mem = d && { access: d.access_token, refresh: d.refresh_token, exp: Date.now() + d.expires_in * 1000, user: { id: d.user.id, email: d.user.email } };
  try { if (mem) localStorage.setItem(STORE, JSON.stringify(mem)); else localStorage.removeItem(STORE); } catch { /* ostaje mem */ }
}
export const currentUser = () => session()?.user || null;

async function send(path, { method = 'GET', body, headers = {}, token = KEY } = {}) {
  let r;
  try {
    r = await fetch(URL_ + path, { method, headers: { apikey: KEY, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', ...headers },
      body: body === undefined ? undefined : JSON.stringify(body) });
  } catch { throw new Error(t('Nema veze sa serverom. Proveri internet.')); }
  return { r, data: await r.json().catch(() => null) };
}

// Greška nosi i kod servera (code), da forma zna kad treba da pređe na upis koda iz mejla.
const AUTH_ERR = {
  invalid_credentials: 'E-mail ili šifra nisu ispravni.', email_not_confirmed: 'Nalog još nije potvrđen. Upiši kod iz e-maila.',
  otp_expired: 'Kod nije ispravan ili je istekao. Zatraži novi.', same_password: 'Nova šifra mora biti drugačija od stare.',
  weak_password: 'Šifra je preslaba ili je već procurila na internetu. Izaberi drugu.', user_already_exists: 'Nalog sa ovim e-mailom već postoji. Prijavi se ili zatraži novu šifru.',
  mfa_verification_failed: 'Kod nije ispravan. Sačekaj sledeći u aplikaciji za kodove.', mfa_challenge_expired: 'Kod nije ispravan. Sačekaj sledeći u aplikaciji za kodove.',
  email_address_invalid: 'Upiši ispravnu e-mail adresu.', validation_failed: 'Upiši ispravnu e-mail adresu.',
};
async function auth(path, body, opt = {}) {
  const { r, data } = await send('/auth/v1/' + path, { method: 'POST', body, ...opt });
  if (r.ok) return data;
  const code = data?.error_code || '';
  throw Object.assign(new Error(t(r.status === 429 ? 'Previše pokušaja. Sačekaj malo pa probaj ponovo.' : AUTH_ERR[code] || 'Nešto nije uspelo. Probaj ponovo.')), { code });
}

// Potvrda u dva koraka: posle šifre se prijava NE čuva dok ne stigne i kod iz aplikacije za kodove (greška 'mfa').
let half = null;
const verified = (user) => (user?.factors || []).find((f) => f.status === 'verified');
function enter(d) {
  const f = verified(d.user);
  if (!f) return save(d);
  half = { access: d.access_token, factor: f.id };
  throw Object.assign(new Error(t('Upiši kod iz aplikacije za kodove.')), { code: 'mfa' });
}
async function checkCode(factor, code, access) {
  const { id } = await auth(`factors/${factor}/challenge`, {}, { token: access });
  save(await auth(`factors/${factor}/verify`, { challenge_id: id, code: code.replace(/\D/g, '') }, { token: access }));
}
export async function confirmSecondStep(code) { await checkCode(half.factor, code, half.access); half = null; }

// Uključivanje i isključivanje potvrde (samo admin strana). Server traži kod i za isključivanje i za novu šifru.
const factors = async () => (await auth('user', undefined, { method: 'GET', token: await token() })).factors || [];
export const hasSecondStep = async () => !!verified({ factors: await factors() });
export async function startSecondStep() {
  for (const f of await factors()) if (f.status !== 'verified') await removeFactor(f.id); // ostatak prekinutog podešavanja
  const d = await auth('factors', { factor_type: 'totp', friendly_name: 'admin', issuer: 'ATV Offroad' }, { token: await token() });
  return { id: d.id, svg: d.totp.qr_code, key: d.totp.secret };
}
export const finishSecondStep = async (id, code) => checkCode(id, code, await token());
const removeFactor = async (id) => auth('factors/' + id, undefined, { method: 'DELETE', token: await token() });
export async function stopSecondStep() { for (const f of await factors()) await removeFactor(f.id); }

export const signIn = async (email, password) => enter(await auth('token?grant_type=password', { email, password }));
// atv_model je prazan da baza ne upiše podrazumevano vozilo: vozač ga bira u aplikaciji.
export async function signUp(email, password, nickname) {
  const d = await auth('signup', { email, password, data: { nickname, atv_model: '' } });
  // Za postojeći potvrđen mejl server vraća lažan uspeh bez identiteta i ne šalje kod.
  if (d?.identities?.length === 0) throw Object.assign(new Error(t(AUTH_ERR.user_already_exists)), { code: 'user_already_exists' });
}
export const resendCode = (email) => auth('resend', { type: 'signup', email });
export const sendResetCode = (email) => auth('recover', { email });
// Tačan kod odmah prijavljuje i važi jednom.
export const verifyCode = async (type, email, token) => enter(await auth('verify', { type, email, token }));
export const setPassword = async (password) => auth('user', { password }, { method: 'PUT', token: await token() });

export async function signOut() {
  const s = session();
  save(null);
  if (s) await send('/auth/v1/logout?scope=local', { method: 'POST', token: s.access }).catch(() => {});
}

const expired = () => Object.assign(new Error(t('Prijava je istekla. Prijavi se ponovo.')), { expired: true });
// Jedan jezičak osvežava prijavu, ostali čekaju i uzimaju njegovu (kod za osvežavanje važi jednom).
const alone = (fn) => (navigator.locks ? navigator.locks.request('atv_nalog', fn) : fn());
export async function token(old) {
  const fresh = (s) => s && s.access !== old && s.exp - Date.now() > 60000;
  if (!session()) throw expired();
  if (!fresh(session())) await alone(async () => {
    const s = session();
    if (!s) throw expired();
    if (fresh(s)) return;
    const { r, data } = await send('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.refresh } });
    if (r.ok) save(data);
    else if (r.status >= 500 || r.status === 429) throw new Error(t('Nešto nije uspelo. Probaj ponovo.'));
    else { save(null); throw expired(); }
  });
  return session().access;
}

async function rest(path, opt = {}) {
  let access = await token();
  let { r, data } = await send('/rest/v1/' + path, { ...opt, token: access });
  if (r.status === 401) {
    access = await token(access);
    ({ r, data } = await send('/rest/v1/' + path, { ...opt, token: access }));
  }
  if (!r.ok) { console.error('Server:', r.status, data); throw new Error(t('Nešto nije uspelo. Probaj ponovo.')); }
  return data;
}

// Gost (bez prijave) čita samo ono što baza daje svima: open_routes, open_pin_album i zvanične tačke.
async function guest(path, opt) {
  const { r, data } = await send('/rest/v1/' + path, opt);
  if (!r.ok) { console.error('Server:', r.status, data); throw new Error(t('Nešto nije uspelo. Probaj ponovo.')); }
  return data;
}
const rpc = (name, body) => [`rpc/${name}`, { method: 'POST', body }];

const q = encodeURIComponent;
const mine = () => 'user_id=eq.' + q(currentUser()?.id || '');
export const myProfile = async () => (await rest(`profiles?id=eq.${q(currentUser()?.id || '')}&select=nickname,avatar,atv_model`))[0] || {};
// 'admin', 'mod' ili null. Samo za prikaz: svaku admin funkciju baza proverava ponovo.
export const myRole = () => rest('rpc/my_role', { method: 'POST', body: {} });
export const myRoutes = () => rest(`routes?${mine()}&select=id,name,difficulty,distance_km,duration_sec,elevation_gain,visibility,created_at,movingSec:payload->movingSec,createdAt:payload->>createdAt,imported:payload->imported&order=created_at.desc`);
// Putanje su velike, pa stižu posle spiska.
// shortcut: najviše 60 putanja; vozač sa više ruta za starije vidi spisak bez sličice.
export const myTracks = () => rest(`routes?${mine()}&select=id,track:payload->track&order=created_at.desc&limit=60`);
export const myRoute = async (id) => (await rest(`routes?${mine()}&id=eq.${q(id)}&select=payload,visibility`))[0] || null;
export const publicRoute = async (id) => (await (currentUser() ? rest(`public_routes?id=eq.${q(id)}&select=public_payload`) : guest(...rpc('open_routes', { p_id: id }))))[0]?.public_payload || null;
// shortcut: cele putanje 60 ruta (preporučene, pa najnovije); kad ih bude više desetina, spisak treba da nosi skraćene putanje.
export const publicRoutes = () => (currentUser() ? rest('public_routes?select=id,public_payload&order=public_payload->recommended.desc.nullslast,created_at.desc&limit=60') : guest(...rpc('open_routes', {})));
// Album uz tačku (JPEG data URL, najviše 3). Baza proverava da li je tačka deo javne rute.
export const pinAlbum = (route, pin) => (currentUser() ? rest : guest)(...rpc(currentUser() ? 'pin_album' : 'open_pin_album', { p_route: route, p_pin: pin }));
export const officialAlbum = (pin) => guest(...rpc('global_pin_album', { p_pin: pin }));
export const officialPins = () => guest('global_pins?select=id,type,kind,note,lat,lon,photo&limit=2000');
export const insertRoute = (row) => rest('routes', { method: 'POST', body: { ...row, user_id: currentUser().id }, headers: { Prefer: 'return=minimal' } });
export const updateRoute = async (id, row) => (await rest(`routes?${mine()}&id=eq.${q(id)}&select=visibility`, { method: 'PATCH', body: row, headers: { Prefer: 'return=representation' } }))[0];
export const deleteRoute = (id) => rest(`routes?${mine()}&id=eq.${q(id)}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } });
