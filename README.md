# ATV Offroad – sajt

Sajt aplikacije ATV Offroad: https://ponovi.github.io/

| Strana | Putanja |
|---|---|
| Početna | `index.html`, `en/index.html` |
| Šta je novo | `novosti/`, `en/whats-new/` |
| Preuzimanje APK-a | `preuzmi/`, `en/download/` |
| Staze za kvad (tekst za pretragu) | `staze-za-kvad/`, `en/atv-trails-serbia/` |
| Aplikacija za kvad i GPX ruta (tekstovi za pretragu) | `aplikacija-za-kvad/`, `gpx-ruta-za-kvad/`, `en/atv-gps-app/`, `en/gpx-atv-routes/` |
| Kratak opis sajta za AI, piše se ručno | `llms.txt` |
| Linkovi iz aplikacije (noindex); `r/` prikazuje javnu rutu svima, a privatnu samo vlasniku | `r/`, `soba/` |
| Politika privatnosti | `politika-privatnosti/`, `politika-privatnosti/en/` |
| Brisanje naloga (link za Google Play) | `brisanje-naloga/`, `en/delete-account/` |
| Uslovi korišćenja | `uslovi-koriscenja/`, `en/terms/` |
| Moj nalog (prijava, registracija, nova šifra, rute, GPX, crtanje; noindex) | `nalog/`, `en/account/` |
| Rute zajednice: javne ture na mapi i kao slike, bez prijave (baza: `open_routes`; tabela `private.routes_members_only` drži rute koje gost ne vidi) | `rute/`, `en/routes/` |
| Admin (skrivena, noindex) | `admin/` |

Čist HTML i CSS, bez builda. GitHub objavi svaku izmenu za minut.

- Početna i „Šta je novo” se prave iz `_izvor/gen.py` (oba jezika iz jednog šablona):
  izmeni tekst tamo pa pokreni `python3 _izvor/gen.py`. Folder `_izvor` se ne objavljuje.
- „Šta je novo” se puni iz `_izvor/changelog.json`, kopije fajla `atv-mapa/src/changelog.json` (isti tekst vidi aplikacija posle ažuriranja).
- Admin strana `admin/`: ulaz je dugme „Admin panel” na strani „Moj nalog” (vidi ga samo admin), a prijava je zajednička (`assets/nalog/api.js`); baza proverava admin ulogu za svaku funkciju. Prijave testera (CSV), statistika i greške.
- Potvrda u dva koraka za admina: uključuje se na admin strani (kartica „Poruke”), a kod se posle toga traži pri prijavi na sajtu i u aplikaciji. Pravilo u bazi je u `atv-mapa/docs/potvrda_u_dva_koraka.sql`. Izgubljen telefon: upiši sačuvani ključ u novu aplikaciju za kodove, ili obriši faktor SQL-om iz istog fajla.
- Deo „Ture drugih vozača” na početnoj (`assets/zajednica.js`) sam se pojavi kad ima bar 10 javnih tura.
- Uslovi korišćenja se prave iz `_izvor/uslovi.py` (isti generator ih pokreće).
- Izjave testera: lista `IZJAVE` u `_izvor/gen.py`. Odeljak „Šta kažu vozači” se pojavi tek kad lista nije prazna. Samo prave izjave, uz pristanak vozača.
- Prijatelji sajta: lista `PRIJATELJI` u `_izvor/gen.py`, a logo ide u `assets/prijatelji/`. Samo ko je pristao da bude na sajtu.
- Preuzimanje i strane za linkove se prave iz `_izvor/strane.py` (isti generator ih pokreće).
- Nova verzija APK-a: zameni `atv-offroad.apk` u korenu, podigni `APP_VERSION` u `_izvor/gen.py`, prekopiraj `changelog.json` i pokreni generator.
- `.well-known/assetlinks.json` sadrži otisak ključa kojim je APK potpisan. Bez njega linkovi rute otvaraju sajt umesto aplikacije.
- „Moj nalog” i ruta: kod je u `assets/nalog/`, a mapa je Leaflet iz `assets/leaflet/`. `assets/app/` je kopija koda aplikacije (GPX, skraćivanje javne rute, avatari, ikonice tačaka); generator je osvežava kad je `atv-mapa` u susednom folderu. Uvezena i nacrtana ruta je uvek privatna.
- Stil: `assets/sajt.css`. Animacija na vrhu: `assets/scena.js`. Vrteška slika: `assets/vrteska.js`.
- Ikonica u kartici i na početnom ekranu telefona: PNG u `assets/` se pravi iz `_izvor/favicon.svg` (96×96) i `_izvor/apple-touch-icon.svg` (180×180). Posle izmene podigni `?v=` u linkovima.
- Snimci ekrana: `assets/slike/` (`sr-*` i `en-*`, 780×1688).

## Sopstveni domen (npr. atvoffroad.rs)

1. Kupi domen kod bilo kog registra.
2. U DNS podešavanjima domena dodaj četiri A zapisa za `@`:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`,
   i CNAME zapis `www` → `ponovi.github.io`.
3. U ovom repou: Settings → Pages → Custom domain, upiši domen i sačuvaj.
   Kad se pojavi kvačica, uključi „Enforce HTTPS”.
4. Javi Claude-u da zameni `https://ponovi.github.io/` novim domenom u stranama i u sitemap.xml.

## Prijave testera

Forma u sekciji „Rani pristup” upisuje u Supabase tabelu `tester_signups` preko RPC `tester_signup` (javni ključ, samo upis, najviše 60 prijava na sat).
Čita ih samo admin (`admin_testers()`), a SQL je u `atv-mapa/docs/prijave_testera.sql`.
Na sajtu piše da adrese brišemo kad aplikacija izađe: posle izlaska pokreni `delete from public.tester_signups;` i stavi `PLAY_LIVE = True`.
