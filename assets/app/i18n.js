// Prevod za strane „Moj nalog” i ruta. Isti dogovor kao u aplikaciji: ključ je srpski tekst.
// Fajlovi u services/ i utils/ su doslovne kopije iz atv-mapa/src (kopira ih _izvor/gen.py): ne menjaj ih ovde.
const EN = {
  'Mejl': 'Email', 'Šifra': 'Password', 'Prijavi se': 'Sign in', 'Prijavljujem...': 'Signing in...', 'Odjavi se': 'Sign out',
  'Nemaš nalog ili si zaboravio šifru? Oboje rešavaš u aplikaciji, u delu Profil i nalog.': 'No account, or forgot your password? Both are handled in the app, under Profile & account.',
  'Mejl ili šifra nisu ispravni.': 'Wrong email or password.',
  'Nalog još nije potvrđen. Otvori aplikaciju i upiši kod iz mejla.': 'Your account is not confirmed yet. Open the app and enter the code from the email.',
  'Previše pokušaja. Sačekaj malo pa probaj ponovo.': 'Too many attempts. Wait a little and try again.',
  'Nema veze sa serverom. Proveri internet.': 'Cannot reach the server. Check your connection.',
  'Prijava je istekla. Prijavi se ponovo.': 'Your session has expired. Sign in again.',
  'Nešto nije uspelo. Probaj ponovo.': 'Something went wrong. Try again.',
  'Učitavam...': 'Loading...', 'Probaj ponovo': 'Try again', 'Vozač': 'Rider', 'Ruta': 'Route',
  'Prijavi se da vidiš rutu na mapi': 'Sign in to see the route on the map',
  'Rute vide samo prijavljeni vozači. Isti mejl i šifra kao u aplikaciji.': 'Only signed-in riders can see routes. Use the same email and password as in the app.',
  'Ove rute više nema u Zajednici': 'This route is no longer in the Community',
  'Vlasnik ju je sklonio, ili link nije ceo.': 'The owner took it down, or the link is incomplete.',
  'dužina': 'distance', 'uspon': 'climb', 'vreme vožnje': 'riding time', 'težina': 'difficulty',
  'Lagano': 'Easy', 'Srednje': 'Medium', 'Teško': 'Hard',
  'Prohodno. Ocenio vozač {ago}.': 'Passable. Reported by a rider {ago}.', 'Nije prohodno. Ocenio vozač {ago}.': 'Not passable. Reported by a rider {ago}.',
  'danas': 'today', 'juče': 'yesterday', 'pre {n} dana': '{n} days ago',
  'Preuzmi GPX': 'Download GPX', 'Profil visine': 'Elevation', 'najniže {n} m': 'lowest {n} m', 'najviše {n} m': 'highest {n} m',
  'Visina od {a} do {b} metara': 'Elevation from {a} to {b} metres', 'Tačke na putu': 'Points on the way', 'Mapa rute {name}': 'Map of route {name}',
  'Ruta pokazuje kuda je neko prošao. Ne znači da je prolaz svuda dozvoljen.': 'A route shows where someone rode. It does not mean access is allowed everywhere.',
  'Noćna': 'Night', 'Staze': 'Trails', 'Topo': 'Topo', 'Satelit': 'Satellite',
  'Blato / Voda': 'Mud / Water', 'Kvar / Pomoć': 'Breakdown / Help', 'Vidikovac / Kamp': 'Viewpoint / Camp', 'Prepreka / Opasno': 'Obstacle / Danger',
  'Gorivo / Pumpa': 'Fuel', 'Prodavnica / Piće': 'Shop / Drinks', 'Vulkanizer / Servis': 'Tyres / Service', 'Izvor / Pijaća voda': 'Spring / Drinking water',
  'Rampa / Privatno': 'Gate / Private', 'Vitlo / Hard uspon': 'Winch / Hard climb', 'Hram / Crkva': 'Church', 'Parking / Istovar': 'Parking / Unloading',
  'Isti mejl i šifra kao u aplikaciji. Nema povezivanja ni drugog naloga.': 'The same email and password as in the app. Nothing to link, no second account.',
  'Voženih tura: {n}, ukupno {km} km': 'Rides: {n}, {km} km in total', 'Moje rute': 'My routes', 'Ubaci GPX': 'Import GPX', 'Nacrtaj rutu': 'Draw a route',
  'Ruta koju ovde nacrtaš ili ubaciš stiže u telefon kad sledeći put otvoriš aplikaciju.': 'A route you draw or import here reaches your phone the next time you open the app.',
  'Još nemaš ruta u oblaku. Snimi vožnju u aplikaciji, ubaci GPX ili nacrtaj rutu.': 'No routes in the cloud yet. Record a ride in the app, import a GPX or draw a route.',
  'Vidi zajednica': 'Community can see it', 'Vidim samo ja': 'Only I can see it', 'Uvezena, samo za tebe': 'Imported, only for you',
  'Obriši': 'Delete', 'Obriši {name}': 'Delete {name}', 'Preuzmi GPX: {name}': 'Download GPX: {name}', 'Odustani': 'Cancel',
  'Objaviti rutu?': 'Publish this route?', 'Objavi': 'Publish',
  'Rutu „{name}” će videti svi prijavljeni vozači. Sa početka i kraja se skida po 200 m, da se ne vidi gde živiš. Objavom prihvataš': 'All signed-in riders will see “{name}”. 200 m is cut from the start and the end, so nobody sees where you live. By publishing you accept the',
  'pravila zajednice': 'community rules',
  'Obrisati rutu?': 'Delete this route?', 'Ruta „{name}” se briše iz oblaka i iz telefona. Ovo se ne može poništiti.': '“{name}” will be deleted from the cloud and from your phone. This cannot be undone.',
  'Ruta je prekratka za objavu, jer se sa oba kraja skida po 200 m.': 'The route is too short to publish, because 200 m is cut from each end.',
  'Objava nije prošla: ruta je prijavljena ili ti je objavljivanje zabranjeno.': 'Not published: the route was reported or you are banned from publishing.',
  'Ruta je objavljena u Zajednici.': 'The route is now in the Community.', 'Rutu sada vidiš samo ti.': 'Only you can see the route now.', 'Ruta je obrisana.': 'The route was deleted.',
  'Ruta „{name}” je sačuvana.': '“{name}” was saved.', 'Fajl je prevelik (najviše 15 MB).': 'The file is too large (15 MB at most).',
  'Fajl nije ispravan GPX (XML greška).': 'Not a valid GPX file (XML error).', 'GPX ne sadrži putanju (potrebne bar 2 tačke).': 'The GPX has no track (needs at least 2 points).',
  'Klikni na mapu da dodaš tačke. Između njih ide prava linija, pa na krivinama dodaj više tačaka.': 'Click the map to add points. They are joined by straight lines, so add more points on bends.',
  'Vrati korak': 'Undo', 'Obriši sve': 'Clear all', 'Moja lokacija': 'My location', 'Lokacija nije dostupna.': 'Location is not available.', 'Naziv rute': 'Route name', 'Sačuvaj rutu': 'Save route', 'Upiši naziv rute.': 'Enter a route name.', 'Dodaj bar dve tačke.': 'Add at least two points.',
  'Mapa za crtanje rute': 'Map for drawing a route',
};
export const LANG = globalThis.document?.documentElement.lang === 'en' ? 'en' : 'sr';
export const LOCALE = LANG === 'en' ? 'en-GB' : 'sr-Latn-RS';
export function t(text, vars) {
  const s = (LANG === 'en' && EN[text]) || text;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;
}
