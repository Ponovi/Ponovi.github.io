# Pravi početnu stranu i stranu „Šta je novo“ na srpskom i engleskom iz jednog šablona.
# Pokretanje iz korena repoa:  python3 _izvor/gen.py
# Folder _izvor GitHub Pages ne objavljuje.
from PIL import Image
import json, os
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import hashlib
def V(name):
    # verzija fajla u adresi (?v=...), da pretraživač ne meša staru i novu verziju posle izmene
    return hashlib.sha1(open(os.path.join(ROOT, "assets", name), "rb").read()).hexdigest()[:8]
PLAY = "https://play.google.com/store/apps/details?id=com.atv.offroad"
MAIL = "kontakt@atvoffroad.rs"
SITE = "https://atvoffroad.rs/"
# Dok aplikacija nije javno na Google Play-u, dugmad vode na prijavu za testere.
# Kad izađe: PLAY_LIVE = True i ponovo pokreni generator.
PLAY_LIVE = False
# Strana naloga (strane.py) i njen naziv u zaglavlju.
ACCT = {"sr": ("nalog/", "Moj nalog"), "en": ("en/account/", "My account")}
# Verzija fajla atv-offroad.apk u korenu sajta (strane preuzmi/ i en/download/).
APP_VERSION = "1.5.0"
# Izjave pravih testera: (tekst, ime, vozilo, mesto). Odeljak se prikazuje tek kad lista nije prazna. Samo stvarne izjave, uz pristanak.
IZJAVE = []
# Prijatelji sajta: (ime, logo u assets/prijatelji/, link ili "", opis sr, opis en). Samo ko je pristao da bude na sajtu.
PRIJATELJI = [
 ("ATV Offroad Crew", "atv-offroad-crew.svg", "", "Naš klub. Krenuli smo kao ekipa za vožnju, a sad smo klub.", "Our own club. We started as a group of riding friends, and now we are a club."),
]
# Instagram nalog, npr. "atvoffroad.app". Dok je None, link se ne prikazuje.
INSTAGRAM = "atvoffroad.rs"
# Forma za prijavu testera upisuje u bazu (RPC tester_signup). Dok je False, ostaju mejl i Instagram.
TESTER_FORM = True
SUPA_URL = "https://wsqmrljxrkhwsvngzzvx.supabase.co"
SUPA_KEY = "sb_publishable_Gpam7WuWKFyoCT9YifU9zQ_yMgaStXK"  # javni ključ, isti kao u aplikaciji; baza ga pušta samo do RPC-a

ICONS = {
 "user": '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 "route": '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="5" r="3"/>',
 "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
 "pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
 "map": '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
 "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
 "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
 "play": '<path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/><circle cx="12" cy="12" r="10"/>',
 "wifioff": '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
 "ban": '<circle cx="12" cy="12" r="10"/><path d="M4.929 4.929 19.07 19.071"/>',
 "check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
 "phone": '<rect x="6" y="2" width="12" height="20" rx="2" ry="2"/><path d="M12 18h.01"/>',
 "spark": '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
 "drops": '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"/><path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
 "bino": '<path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M22 16H2"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/>',
 "insta": '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
 "mail": '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 "back": '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
 "sun": '<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
 "down": '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
 "moon": '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
 "arrow": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
}
def ic(name, cls=""):
    return f'<svg class="i {cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[name]}</svg>'

T = {
 "sr": dict(
  lang="sr", base="", up="", other="en/", other_lang="en", other_label="EN", home="./",
  title="ATV Offroad – mapa staza za kvad, side-by-side i enduro",
  desc="Mapa staza za kvad, side-by-side i enduro u Srbiji. Snimi vožnju, vozi sa ekipom uživo i pošalji SOS. Besplatno za Android, radi i bez interneta.",
  og_title="ATV Offroad – mapa staza za kvad", og_desc="Snimaj ture, deli staze, vozi u grupi. I bez interneta.",
  skip="Preskoči na sadržaj", home_label="ATV Offroad, početna", nav_label="Glavni meni",
  nav=[("#funkcije","Aplikacija"),("rute/","Ture"),("staze-za-kvad/","Gde se vozi"),("#pitanja","Pitanja"),("novosti/","Šta je novo")],
  r_kicker="Sa terena", r_h2="Šta kažu <em>vozači</em>",
  h1="Snimaj staze.<br><em>Vozi sa ekipom.</em>",
  lead="Mapa šumskih puteva, snimanje vožnje i ekipa uživo na istom ekranu. Za kvad, side-by-side i enduro. Mapa i snimanje rade i bez signala.",
  get="Preuzmi na", more="Pogledaj ture vozača", small="Android, na srpskom i engleskom. Bez reklama i pretplate.",
  soon="Besplatno", tester_btn="Preuzmi za Android",
  t_id="tester", t_h2="Preuzmi ranu verziju", t_ver="Verzija {v}", t_new="šta je novo",
  t_lead="Upiši Gmail i dugme za preuzimanje se odmah pojavi ovde. Gmail nam treba jer Google Play traži spisak ljudi koji testiraju aplikaciju.",
  t_lead2="Aplikacija još nije na Google Play-u, pa telefon jednom pita da li dozvoljavaš instalaciju. Šta ne radi dobro, javi nam, i popravićemo.",
  t_qr="Na računaru si? Skeniraj i nastavi na telefonu.",
  t_mail_subject="Hoću da testiram ATV Offroad", t_mail_body="Zdravo,\n\nGmail: \nTelefon (model): \nŠta vozim: \n",
  f_email="Tvoj Gmail", f_phone="Telefon (model)", f_vehicle="Šta voziš", f_opt="nije obavezno",
  f_get="Preuzmi aplikaciju", f_send="Prijavi me i preuzmi", f_sending="Šaljem…", f_sent="Poslato", f_mail_bad="Upiši celu adresu, npr. ime@gmail.com", f_ok="Prijava je uspela! Aplikacija te čeka. Ako si na računaru, otvori atvoffroad.rs/preuzmi na telefonu.", f_err="Nije uspelo. Probaj ponovo ili nam piši e-mailom.",
  f_privacy="Adresu koristimo samo za poziv u test i brišemo je kad aplikacija izađe.", f_alt="Radije e-mailom ili porukom:",
  t_cta="Prijavi se e-mailom", t_ig="Piši TESTER na Instagramu", share_l="Pošalji drugaru", share_txt="Testiram ATV Offroad, mapu staza za kvadove. Prijavi se i ti za rani pristup:", share_ok="Link je kopiran.", t_note="Znaš još nekog ko vozi? Prosledi mu ovu stranu.",
  insta_l="Instagram",
  foot_about="Besplatna Android aplikacija za vožnju kvadom, side-by-side-om i enduro motorom. Snimaj staze, vozi sa ekipom i budi bezbedan i tamo gde nema signala.",
  rights="Sva prava zadržana",
  qr="Skeniraj telefonom i preuzmi",
  hud=dict(avg="km/h", dist="Pređeno", time="Vreme", alt="Visina", rec="SNIMA", paused="PAUZA", slope="NAGIB", pin="Pin", pause="Pauza", resume="Nastavi", finish="Završi i sačuvaj", again="Snimaj rutu", toast="Postavljen pin: Blato / voda"),
  demo_l="Prikaz aplikacije: vožnja uz Bukulju", demo="Vožnja uz Bukulju. Dugmad na telefonu rade, probaj.", demo_sum="Rezime vožnje: staza na karti, 5,8 km, uspon 354 m, najviše 40 km/h",
  f_id="funkcije", f_h2="Od starta do slike za društvo", f_lead="Ovako aplikacija izgleda na telefonu, redom kojim ti treba.",
  koraci=[("ruta","Nađi stazu","Otvori turu drugog vozača ili ubaci svoj GPX. Aplikacija te vodi i javi ako skreneš. Mapu puta skineš kod kuće, pa radi i gde nema signala.","Cela ruta uz Bukulju na mapi, sa trakom za praćenje"),
          ("grupa","Vidi gde je ekipa","Napravi sobu i pošalji kod od četiri cifre. Na mapi vidiš ko vozi, ko je stao i ko je ostao bez signala. Za ovo svima treba internet.","Mapa sa tri vozača u sobi, pinom i trakom sobe"),
          ("pinovi","Obeleži teren","Blato, kvar, opasno mesto, pumpa, izvor, rampa. Dva dodira dok stojiš, i slika ako treba. Kad sledeći put priđeš, aplikacija te upozori.","Izbor od dvanaest vrsta pinova"),
          ("sos","Pozovi pomoć","SOS napiše SMS sa tvojim koordinatama i linkom za mapu, a ti samo pritisneš Pošalji. Iz sobe možeš da pozoveš i celu ekipu.","SOS poruka sa koordinatama i dugmetom za slanje SMS-a"),
          ("rezime","Pokaži gde si bio","Posle vožnje dobiješ sliku sa stazom, kilometrima i usponom, za objavu ili story. Prvih i poslednjih 200 metara se ne vidi, da niko ne zna gde parkiraš.","Rezime vožnje sa stazom, 5,8 km i usponom 354 m")],
  jos_h="Još u aplikaciji",
  jos=[("wrench","Servisna knjižica","Podseti te na filter, ulje i kaiš varijatora po kilometraži."),
       ("back","Nazad na start","Vodi te nazad istim tragom kojim si došao."),
       ("sun","Zalazak i gorivo","Upozori te dok još ima vremena i goriva za povratak."),
       ("down","Offline mapa","Skineš kraj gde voziš ili mapu duž cele rute."),
       ("map","GPX","Uvezeš tuđu rutu, a svoju pošalješ bilo kome."),
       ("moon","Noćna mapa","Ista mapa u tamnim bojama, da ne blješti po mraku.")],
  shots=[("snimanje","Snimanje vožnje","Mapa dok snimanje traje: brzina, pređeni put, vreme i visina na tabli"),
         ("grupa","Ekipa na mapi","Mapa sa tri vozača u sobi i pinom na stazi"),
         ("pinovi","Vrste pinova","Izbor od dvanaest vrsta pinova"),
         ("rezime","Rezime i slika za deljenje","Rezime vožnje sa stazom, dužinom, vremenom i usponom"),
         ("ruta","Ruta na mapi","Cela ruta uz Bukulju na mapi, sa trakom za praćenje"),
         ("ruta-meni","Zajednica, sobe i GPX","Meni rute: objavi u zajednici, napravi sobu, offline mapa, GPX"),
         ("sos","SOS sa lokacijom","SOS prozor sa koordinatama i dugmetom za slanje SMS-a"),
         ("servis","Servisna knjižica","Servisna knjižica sa kilometražom za filter, ulje i kaiš")],
  z_id="zajednica", z_h2="Ture koje su objavili vozači", z_href="rute/", z_link="Sve ture na mapi",
  z_lead="Otvori ih na mapi i preuzmi GPX, bez naloga. Svoju dodaješ iz aplikacije: RUTE, pa Objavi u zajednici.",
  p_id="privatnost", p_h2="Tvoja vožnja je tvoja",
  promise=[("Nema reklama ni praćenja","Nema analitike, reklamnih biblioteka i ne prodajemo podatke."),
           ("Lokacija ostaje u telefonu","U oblak ide samo ruta koju sačuvaš dok si prijavljen, ili dok si u grupnoj vožnji."),
           ("Brisanje iz aplikacije","Profil → Nalog → Obriši nalog briše nalog i sve podatke u oblaku odmah.")],
  privacy="politika-privatnosti/", privacy_l="Politika privatnosti", delete="brisanje-naloga/", delete_l="Brisanje naloga i podataka",
  d_id="prijatelji", d_h2="Voziš sa ekipom ili klubom?", d_lead="Pošalji im link. Kad svi imaju aplikaciju, dovoljan je kod sobe i vidite se na mapi.",
  d_you="Dodaj svoj klub", d_you_p="Imaš klub, servis ili iznajmljuješ kvadove? Stavićemo tvoj logo i link ovde, besplatno.", d_cta="Piši nam", d_subj="Prijatelji sajta",
  q_id="pitanja", q_h2="Česta pitanja",
  faq=[("Kada izlazi na Google Play?","Čim prođe test sa vozačima. Ne moraš da čekaš: prijavi se na ovoj strani i odmah je preuzmi."),
       ("Da li je aplikacija besplatna?","Jeste. Nema reklama ni pretplate."),
       ("Da li radi bez interneta?","Da. Snimanje vožnje, pinovi, SOS poruka i nazad na start rade bez interneta. Mapu za kraj gde voziš skineš unapred, preko menija Offline mapa. Za grupnu vožnju i zajednicu treba signal."),
       ("Gde smem da vozim kvad?","Registrovan kvad sme na javne puteve, a u šumi samo na puteve namenjene vozilima. Nacionalni parkovi imaju stroža pravila. Više na strani <a href=\"staze-za-kvad/\">Staze za kvad u Srbiji</a>."),
       ("Mogu li da otvorim GPX rutu?","Možeš. U RUTE izaberi „Uvezi GPX” i voziš po njoj. Uputstvo je na strani <a href=\"gpx-ruta-za-kvad/\">GPX ruta za kvad</a>."),
       ("Da li mi treba nalog?","Ne za snimanje i čuvanje ruta u telefonu. Nalog (besplatan) treba za grupne sobe, objavu ruta u zajednici i čuvanje ruta u oblaku."),
       ("Da li troši bateriju?","GPS troši bateriju kao i svaka navigacija. Aplikacija koristi lokaciju u pozadini samo dok snimaš turu, i tada se vidi obaveštenje „Snimanje ture je aktivno”."),
       ("Ima li verzija za iPhone?","Za sada samo Android."),
       ("Našao sam grešku ili imam predlog",f'Piši na <a href="mailto:{MAIL}">{MAIL}</a>. Čitamo sve poruke.')],
  foot_label="Podnožje", foot=[("staze-za-kvad/","Staze za kvad"),("aplikacija-za-kvad/","Aplikacija za kvad"),("gpx-ruta-za-kvad/","GPX rute"),("rute/","Rute zajednice"),("politika-privatnosti/","Politika privatnosti"),("brisanje-naloga/","Brisanje naloga"),("uslovi-koriscenja/","Uslovi korišćenja"),("novosti/","Šta je novo"),("medijski-kit/","Medijski kit"),(f"mailto:{MAIL}","Kontakt")], foot_other="English",
  news_path="novosti/",
 ),
 "en": dict(
  lang="en", base="en/", up="../", other="../", other_lang="sr", other_label="SR", home="./",
  title="ATV Offroad – trail map for ATVs, side-by-sides and dirt bikes",
  desc="Trail map for ATVs, side-by-sides and dirt bikes in Serbia. Record rides, ride with friends live and send SOS. Free for Android, works offline.",
  og_title="ATV Offroad – trail map for quads", og_desc="Record rides, share trails, ride as a group. Even offline.",
  skip="Skip to content", home_label="ATV Offroad, home", nav_label="Main menu",
  nav=[("#features","The app"),("routes/","Rides"),("atv-trails-serbia/","Where to ride"),("#faq","FAQ"),("whats-new/","What's new")],
  r_kicker="From the trail", r_h2="What riders <em>say</em>",
  h1="Record trails.<br><em>Ride with your crew.</em>",
  lead="Forest tracks, ride recording and your crew live on one screen. For quads, side-by-sides and dirt bikes. The map and recording work without signal.",
  get="Get it on", more="See riders' trails", small="Android, in English and Serbian. No ads, no subscription.",
  soon="Free", tester_btn="Get it for Android",
  t_id="tester", t_h2="Get the early version", t_ver="Version {v}", t_new="what's new",
  t_lead="Enter your Gmail and the download button appears here right away. We need it because Google Play asks for a list of people who test the app.",
  t_lead2="The app is not on Google Play yet, so your phone asks once whether you allow the install. Tell us what doesn't work and we will fix it.",
  t_qr="On a computer? Scan this and continue on your phone.",
  t_mail_subject="I want to test ATV Offroad", t_mail_body="Hi,\n\nGmail: \nPhone (model): \nWhat I ride: \n",
  f_email="Your Gmail", f_phone="Phone (model)", f_vehicle="What you ride", f_opt="optional",
  f_get="Download the app", f_send="Sign up and download", f_sending="Sending…", f_sent="Sent", f_mail_bad="Enter the full address, e.g. name@gmail.com", f_ok="You're in! The app is ready. On a computer? Open atvoffroad.rs/en/download on your phone.", f_err="That didn't work. Try again or email us.",
  f_privacy="We use the address only for the test invite and delete it when the app launches.", f_alt="Prefer email or a message:",
  t_cta="Sign up by email", t_ig="DM TESTER on Instagram", share_l="Send to a friend", share_txt="I'm testing ATV Offroad, a trail map for quads. Sign up for early access too:", share_ok="Link copied.", t_note="Know someone else who rides? Send them this page.",
  insta_l="Instagram",
  foot_about="A free Android app for riding quads, side-by-sides and dirt bikes. Record trails, ride with your crew and stay safe even where there is no signal.",
  rights="All rights reserved",
  qr="Scan with your phone to get it",
  hud=dict(avg="km/h", dist="Distance", time="Time", alt="Altitude", rec="REC", paused="PAUSED", slope="TILT", pin="Pin", pause="Pause", resume="Resume", finish="Finish & save", again="Record route", toast="Pin placed: Mud / water"),
  demo_l="App preview: a ride up Bukulja", demo="A ride up Bukulja. The buttons work, try them.", demo_sum="Ride summary: the trail on a card, 5.8 km, 354 m climb, 40 km/h top speed",
  f_id="features", f_h2="From the start to the photo you share", f_lead="This is the app on a phone, in the order you need it.",
  koraci=[("ruta","Find a trail","Open another rider's route or import your own GPX. The app guides you and tells you if you leave the route. Download the map at home and it works without signal.","The whole route up Bukulja on the map with the follow bar"),
          ("grupa","See where the crew is","Create a room and send the four-digit code. The map shows who is riding, who stopped and who lost signal. Everyone needs internet for this.","Map with three riders in a room, a pin and the room bar"),
          ("pinovi","Mark the terrain","Mud, breakdown, danger, fuel, spring, gate. Two taps while you stand still, and a photo if it helps. Next time you get close, the app warns you.","Twelve kinds of pins to choose from"),
          ("sos","Call for help","SOS writes a text with your coordinates and a map link, and you just press Send. From a room you can call the whole crew too.","SOS message with coordinates and a button that sends the text"),
          ("rezime","Show where you went","After the ride you get a picture with the trail, distance and climb, for a post or a story. The first and last 200 metres are hidden, so nobody learns where you park.","Ride summary with the trail, 5.8 km and a 354 m climb")],
  jos_h="Also in the app",
  jos=[("wrench","Service log","Reminds you about the air filter, oil and CVT belt by mileage."),
       ("back","Back to start","Guides you back along the track you came on."),
       ("sun","Sunset and fuel","Warns you while there is still time and fuel to get back."),
       ("down","Offline map","Download the area you ride in, or the map along a whole route."),
       ("map","GPX","Import someone's route and send yours to anyone."),
       ("moon","Night map","The same map in dark colours, easy on the eyes after dark.")],
  shots=[("snimanje","Recording a ride","Map while recording: speed, distance, time and altitude on the dashboard"),
         ("grupa","The crew on the map","Map with three riders in a room and a pin on the trail"),
         ("pinovi","Kinds of pins","Twelve kinds of pins to choose from"),
         ("rezime","Summary and share card","Ride summary with the trail, distance, time and climb"),
         ("ruta","A route on the map","The whole route up Bukulja on the map with the follow bar"),
         ("ruta-meni","Community, rooms and GPX","Route menu: publish to community, create a room, offline map, GPX"),
         ("sos","SOS with your location","SOS sheet with coordinates and a button to send the text"),
         ("servis","Service log","Service log with kilometres for air filter, oil and belt")],
  z_id="community", z_h2="Rides published by riders", z_href="routes/", z_link="All rides on the map",
  z_lead="Open them on the map and download the GPX, no account needed. Add yours from the app: ROUTES, then Publish to community.",
  p_id="privacy", p_h2="Your ride is yours",
  promise=[("No ads, no tracking","No analytics, no ad libraries, and we never sell data."),
           ("Location stays on your phone","Only a route you save while signed in, or a live group ride, goes to the cloud."),
           ("Delete it in the app","Profile → Account → Delete account removes your account and all cloud data right away.")],
  privacy="../politika-privatnosti/en/", privacy_l="Privacy policy", delete="delete-account/", delete_l="Delete your account and data",
  d_id="friends", d_h2="Riding with a crew or a club?", d_lead="Send them the link. Once everyone has the app, a room code is enough to see each other on the map.",
  d_you="Add your club", d_you_p="Do you run a club, a workshop or a quad rental? We will put your logo and link here, free of charge.", d_cta="Write to us", d_subj="Friends of the site",
  q_id="faq", q_h2="Common questions",
  faq=[("When does it launch on Google Play?","As soon as testing with riders is done. No need to wait: sign up on this page and download it right away."),
       ("Is the app free?","Yes. No ads and no subscription."),
       ("Does it work without internet?","Yes. Recording, pins, the SOS text and back to start all work offline. Download the map for your area ahead of time from the Offline map menu. Group rides and the community need a signal."),
       ("Where can I ride a quad in Serbia?","A registered quad may use public roads, and in forests only roads meant for vehicles. National parks have stricter rules. More on the page <a href=\"atv-trails-serbia/\">ATV trails in Serbia</a>."),
       ("Can I open a GPX route?","Yes. Choose “Import GPX” in ROUTES and ride it. The steps are on the page <a href=\"gpx-atv-routes/\">GPX routes for ATVs</a>."),
       ("Do I need an account?","Not to record and keep routes on your phone. A free account is needed for ride rooms, sharing routes with the community and cloud backup."),
       ("Does it drain the battery?","GPS uses battery like any navigation app. The app uses location in the background only while you record a ride, and a notification shows while it does."),
       ("Is there an iPhone version?","Android only for now."),
       ("I found a bug or have an idea",f'Write to <a href="mailto:{MAIL}">{MAIL}</a>. We read every message.')],
  foot_label="Footer", foot=[("atv-trails-serbia/","ATV trails in Serbia"),("atv-gps-app/","ATV GPS app"),("gpx-atv-routes/","GPX routes"),("routes/","Community routes"),("../politika-privatnosti/en/","Privacy policy"),("delete-account/","Delete account"),("terms/","Terms of use"),("whats-new/","What's new"),("press-kit/","Press kit"),(f"mailto:{MAIL}","Contact")], foot_other="Srpski",
  news_path="en/whats-new/",
 ),
}

def head(t, path, title, desc, up, extra="", alts=None):
    # početna deli svoj slogan, ostale strane svoj naslov i opis
    og_title, og_desc = (t["og_title"], t["og_desc"]) if path == t["base"] else (title.replace(" – ATV Offroad", ""), desc)
    alt = {"sr": SITE + path.replace("en/whats-new/", "novosti/").replace("en/", "", 1) if path.startswith("en/") else SITE + path,
           "en": SITE + ("en/whats-new/" if path in ("novosti/", "en/whats-new/") else "en/")}
    alt["sr"] = SITE + ("novosti/" if path in ("novosti/", "en/whats-new/") else "")
    if alts: alt = {"sr": SITE + alts[0], "en": SITE + alts[1]}
    return f'''<!DOCTYPE html>
<html lang="{t["lang"]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{SITE}{path}">
<link rel="alternate" hreflang="sr" href="{alt["sr"]}">
<link rel="alternate" hreflang="en" href="{alt["en"]}">
<link rel="alternate" hreflang="x-default" href="{alt["en"]}">
<meta name="theme-color" content="#09090b">
<link rel="icon" type="image/png" href="{up}assets/favicon.png?v=3">
<link rel="apple-touch-icon" href="{up}assets/apple-touch-icon.png?v=2">
<link rel="preload" href="{up}assets/fonts/saira-condensed-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:type" content="website">
<meta property="og:site_name" content="ATV Offroad">
<meta property="og:locale" content="{"sr_RS" if t["lang"] == "sr" else "en_US"}">
<meta property="og:locale:alternate" content="{"en_US" if t["lang"] == "sr" else "sr_RS"}">
<meta property="og:title" content="{og_title}">
<meta property="og:description" content="{og_desc}">
<meta property="og:image" content="{SITE}assets/og-{t["lang"]}.jpg?v=2">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{t["og_title"]}">
<meta property="og:url" content="{SITE}{path}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{SITE}assets/og-{t["lang"]}.jpg?v=2">
{extra}<link rel="stylesheet" href="{up}assets/sajt.css?v={V("sajt.css")}">
</head>'''

def header(t, up, home, other, nav):
    links = "".join(f'<a href="{h}">{l}</a>' for h, l in nav)
    return f'''<body>
<script>if([11,0,1].includes(new Date().getMonth()))document.documentElement.classList.add("zima");try{{localStorage.setItem("atv_jezik","{t["lang"]}")}}catch(e){{}}</script>
<a class="skip" href="#glavno">{t["skip"]}</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="{home}" aria-label="{t["home_label"]}"><img src="{up}assets/logo.svg" alt="" width="34" height="34"><span class="atv">ATV</span> <b>OFFROAD</b></a>
    <nav class="nav" aria-label="{t["nav_label"]}">{links}<a class="acct" href="{up}{ACCT[t["lang"]][0]}">{ic("user")}{ACCT[t["lang"]][1]}</a><a class="lang" href="{other}" hreflang="{t["other_lang"]}" lang="{t["other_lang"]}">{t["other_label"]}</a></nav>
  </div>
</header>'''

def footer(t, links, other, home):
    up = t["_up"]
    a = "".join(f'<a href="{h}">{l}</a>' for h, l in links if not h.startswith("mailto:"))
    chips = f'<a class="chip" href="mailto:{MAIL}">{ic("mail")}{MAIL}</a>'
    if INSTAGRAM:
        chips = f'<a class="chip" href="https://www.instagram.com/{INSTAGRAM}/" rel="me">{ic("insta")}@{INSTAGRAM}</a>' + chips
    return f'''<footer>
  <div class="wrap foot">
    <a class="brand" href="{home}" aria-label="{t["home_label"]}"><img src="{up}assets/logo.svg" alt="" width="34" height="34" loading="lazy">ATV <b>OFFROAD</b></a>
    <p class="foot-about">{t["foot_about"]}</p>
    <div class="chips">{chips}</div>
    <nav aria-label="{t["foot_label"]}">{a}<a href="{other}" hreflang="{t["other_lang"]}" lang="{t["other_lang"]}">{t["foot_other"]}</a></nav>
    <p class="copy">© 2026 ATV Offroad · Replay Studio RS · Jovan Janković, Aranđelovac · {t["rights"]}</p>
  </div>
</footer>'''

def play_btn(t, cls="", home=""):
    if not PLAY_LIVE:
        return f'<a class="btn btn-play {cls}" href="{home}#{t["t_id"]}">{ic("phone")}<span><small>{t["soon"]}</small>{t["tester_btn"]}</span></a>'
    return f'<a class="btn btn-play {cls}" href="{PLAY}">{ic("play")}<span><small>{t["get"]}</small>Google Play</span></a>'

def qr_card(t, up):
    if not PLAY_LIVE:
        return ""  # QR vodi na Play listing, koji još ne postoji
    return f'<div class="qr"><img src="{up}assets/qr-play.svg" alt="" width="84" height="84"><span>{t["qr"]}</span></div>'

def demo(t, up):
    """Telefon na vrhu: prava tabla aplikacije nad pravom mapom. Kreće ga assets/voznja.js."""
    h = t["hud"]; L = t["lang"]
    who = [("k2", "Miloš", 70), ("k3", "Jelena", -84)]
    drug = "".join(f'<span class="drug" data-za="{za}"><b>{n}</b><img src="{up}assets/kacige/{k}.svg" alt="" width="32" height="32"></span>' for k, n, za in who)
    pin = '<svg class="d-pinic d-uzor" viewBox="0 0 34 44" hidden><path d="M17 42C17 42 3 27 3 17A14 14 0 1 1 31 17C31 27 17 42 17 42Z" fill="#151412" stroke="#f5a524" stroke-width="2.2"/><g transform="translate(8 8) scale(.75)" fill="none" stroke="#f5a524" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></g></svg>'
    cell = lambda k, l, u="": f'<div><small>{l}</small><b data-v="{k}">{"00:00" if k == "time" else "0"}</b>{f"<i>{u}</i>" if u else ""}</div>'
    return f'''<figure class="demo" data-voznja aria-label="{t["demo_l"]}">
      <div class="tel"><div class="okvir"><div class="ekran">
        <div class="svet"><img src="{up}assets/mapa/in.webp" srcset="{up}assets/mapa/in-s.webp 1212w, {up}assets/mapa/in.webp 2020w" sizes="(max-width:480px) 500px, 830px" alt="" width="1010" height="1448" fetchpriority="high"></div>
        <canvas aria-hidden="true"></canvas>
        <div class="svet" aria-hidden="true">{drug}</div>
        <div class="ja" aria-hidden="true"><svg viewBox="0 0 46 46"><path d="M23 0 29.5 9h-13z" fill="#6aa8ff" stroke="#09090b" stroke-width="1.5" stroke-linejoin="round"/></svg><img src="{up}assets/kacige/k1.svg" alt="" width="32" height="32"></div>
        <div class="hud" aria-hidden="true">
          <div class="hud-g"><div class="hud-b"><b data-v="speed">0</b><i>km/h</i></div><div class="hud-t">{cell("dist", h["dist"], "km")}{cell("time", h["time"])}{cell("alt", h["alt"], "m")}</div></div>
          <p><span class="sn"><span class="v">{h["rec"]}</span><span class="p">{h["paused"]}</span></span><span class="gps">● GPS ±4m</span><span>{h["slope"]} <span data-v="nagib">0%</span></span></p>
        </div>
        {pin}
        <div class="d-poruka" role="status">{h["toast"]}</div>
        <img class="rezime" src="{up}assets/slike/{L}-rezime.webp" alt="{t["demo_sum"]}" width="780" height="1688" loading="lazy">
        <div class="dugmad">
          <button type="button" class="d-pin">{ic("pin")}<span>{h["pin"]}</span></button>
          <button type="button" class="d-pauza" aria-pressed="false" data-pauza="{h["pause"]}" data-nastavi="{h["resume"]}"><span>{h["pause"]}</span></button>
          <button type="button" class="d-kraj"><span>{h["finish"]}</span></button>
          <button type="button" class="d-nova"><span>{h["again"]}</span></button>
        </div>
      </div></div></div>
      <figcaption>{t["demo"]} <small>{"Mapa" if L == "sr" else "Map"}: <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>, CyclOSM</small></figcaption>
    </figure>'''

def index(t):
    up = t["up"]; t["_up"] = up
    L = t["lang"]
    slika = lambda n: f"{up}assets/slike/{L}-{n}"
    ld = {"@context":"https://schema.org","@type":"MobileApplication","name":"ATV Offroad","operatingSystem":"Android",
          "applicationCategory":"TravelApplication","inLanguage":["sr","en"],"description":t["desc"],"featureList":[h for _, h, *_ in t["koraci"] + t["jos"]],"screenshot":[f"{SITE}assets/slike/{L}-{n}.webp" for n, *_ in t["shots"][:4]],
          "offers":{"@type":"Offer","price":"0","priceCurrency":"EUR"},"author":{"@type":"Person","name":"Jovan Janković","address":{"@type":"PostalAddress","addressLocality":"Aranđelovac","addressCountry":"RS"}},"publisher":{"@type":"Organization","name":"Replay Studio RS"},
          "url":SITE+t["base"]}
    if PLAY_LIVE: ld["installUrl"] = PLAY
    if INSTAGRAM: ld["sameAs"] = [f"https://www.instagram.com/{INSTAGRAM}/"]
    import re
    faq_ld = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
        {"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":re.sub(r"<[^>]+>","",ans)}} for q, ans in t["faq"]]}
    org = {"@context":"https://schema.org","@type":"Organization","name":"Replay Studio RS","url":SITE,"logo":SITE+"assets/ikonica-192.png","email":MAIL,
           "founder":{"@type":"Person","name":"Jovan Janković"},"address":{"@type":"PostalAddress","addressLocality":"Aranđelovac","addressCountry":"RS"}}
    if INSTAGRAM: org["sameAs"] = [f"https://www.instagram.com/{INSTAGRAM}/"]
    site = {"@context":"https://schema.org","@type":"WebSite","name":"ATV Offroad","url":SITE+t["base"],"inLanguage":L,"publisher":{"@type":"Organization","name":"Replay Studio RS"}}
    extra = "".join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>\n' for x in (ld, faq_ld, org, site)) + f'<link rel="stylesheet" href="{up}assets/nalog/nalog.css?v={V("nalog/nalog.css")}">\n'
    koraci = "".join(f'''<article class="korak"><h3>{h}</h3><p>{p}</p><img src="{slika(n)}.webp" srcset="{slika(n)}-s.webp 400w, {slika(n)}.webp 780w" sizes="350px" alt="{a}" width="780" height="1688" loading="lazy"></article>''' for n, h, p, a in t["koraci"])
    ekrani = "".join(f'<img class="k-ekran{" sad" if not i else ""}" src="{slika(n)}-s.webp" srcset="{slika(n)}-s.webp 400w, {slika(n)}.webp 780w" sizes="314px" alt="{a}" width="780" height="1688" loading="lazy">' for i, (n, h, p, a) in enumerate(t["koraci"]))
    jos = "".join(f"<li>{ic(i)}<strong>{h}</strong><span>{p}</span></li>" for i, h, p in t["jos"])
    promise = "".join(f'<div><strong>{a}</strong><span>{b}</span></div>' for a, b in t["promise"])
    mailto = f'mailto:{MAIL}?subject={quote(t["t_mail_subject"])}&amp;body={quote(t["t_mail_body"])}'
    ig_btn = f'<a class="btn btn-ghost" href="https://ig.me/m/{INSTAGRAM}">{ic("insta")}{t["t_ig"]}</a>' if INSTAGRAM else ""
    news = t["news_path"].replace("en/", "") if L == "en" else t["news_path"]
    form = f'''<form class="prijava" data-url="{SUPA_URL}" data-key="{SUPA_KEY}" data-lang="{L}" data-ok="{t["f_ok"]}" data-err="{t["f_err"]}" data-sending="{t["f_sending"]}" data-sent="{t["f_sent"]}">
      <label class="f-email"><span>{t["f_email"]}</span><input type="email" name="email" required maxlength="120" autocomplete="email" inputmode="email" pattern=".+@.+\\..+" title="{t["f_mail_bad"]}" placeholder="ime@gmail.com"></label>
      <label><span>{t["f_phone"]} <i>{t["f_opt"]}</i></span><input name="phone" maxlength="60" placeholder="Samsung A54"></label>
      <label><span>{t["f_vehicle"]} <i>{t["f_opt"]}</i></span><input name="vehicle" maxlength="60" placeholder="CFMOTO CForce 625"></label>
      <button class="btn btn-play" type="submit">{ic("down")}<span>{t["f_send"]}</span></button>
      <p class="f-msg" role="status" aria-live="polite"></p>
      <a class="btn btn-play f-get" href="{up}{"en/download/" if L == "en" else "preuzmi/"}" hidden>{ic("phone")}<span>{t["f_get"]}</span></a>
      <p class="muted f-note">{t["f_privacy"]}</p>
    </form>'''
    tester = "" if PLAY_LIVE else f'''
<section id="{t["t_id"]}" class="alt tester">
  <div class="wrap preuzmi">
    <div>
      <h2>{t["t_h2"]}</h2>
      <p class="lead">{t["t_lead"]}</p>
      <p class="muted">{t["t_lead2"]}</p>
      <p class="muted">{t["t_ver"].format(v=APP_VERSION)}, <a href="{news}">{t["t_new"]}</a>. {t["f_alt"]} <a href="{mailto}">{MAIL}</a>{f', <a href="https://ig.me/m/{INSTAGRAM}">@{INSTAGRAM}</a>' if INSTAGRAM else ""}</p>
      <div class="qr"><img src="{up}assets/qr-{L}.svg" alt="" width="96" height="96" loading="lazy"><span>{t["t_qr"]}</span></div>
    </div>
    {form if TESTER_FORM else f'<div class="cta"><a class="btn btn-play" href="{mailto}">{ic("mail")}<span><small>{MAIL}</small>{t["t_cta"]}</span></a>{ig_btn}</div>'}
  </div>
</section>
'''
    quotes = "" if not IZJAVE else f'''<section>
  <div class="wrap">
    <h2>{t["r_h2"]}</h2>
    <div class="quotes">{"".join(f'<figure class="spot"><blockquote>„{q}”</blockquote><figcaption><b>{n}</b>{v} · {m}</figcaption></figure>' for q, n, v, m in IZJAVE)}</div>
  </div>
</section>
'''
    def friend(n, logo, url, *opis):
        name = f'<a href="{url}">{n}</a>' if url else n
        return f'<article class="card friend"><img src="{up}assets/prijatelji/{logo}" alt="" width="112" height="112" loading="lazy"><div><h3>{name}</h3><p>{opis[L == "en"]}</p></div></article>'
    friends = "".join(friend(*p) for p in PRIJATELJI)
    share = SITE + ("en/testers/" if L == "en" else "testeri/")
    share_txt = quote(t["share_txt"] + " " + share)
    faq = "".join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in t["faq"])
    from strane import importmap, modules
    html = head(t, t["base"], t["title"], t["desc"], up, extra) + "\n" + header(t, up, t["home"], t["other"], t["nav"]) + f'''

<main id="glavno">
<section class="hero">
  <div class="h-mapa" aria-hidden="true"></div><canvas class="h-trag" aria-hidden="true"></canvas>
  <div class="wrap hero-grid">
    <div class="hero-txt">
      <h1>{t["h1"]}</h1>
      <p class="lead">{t["lead"]}</p>
      <div class="cta">
        {play_btn(t)}
        <a class="more" href="{t["z_href"]}">{t["more"]} {ic("arrow")}</a>
      </div>
      <p class="sitno">{t["small"]}</p>
      {qr_card(t, up)}
    </div>
    {demo(t, up)}
  </div>
</section>

<section id="{t["f_id"]}">
  <div class="wrap">
    <h2>{t["f_h2"]}</h2>
    <p class="lead">{t["f_lead"]}</p>
    <div class="koraci" data-koraci>
      <div class="k-lista"><div class="k-traka" aria-hidden="true"><i></i></div>{koraci}</div>
      <div class="k-tel"><div class="tel"><div class="k-okvir">{ekrani}</div></div></div>
    </div>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <h2>{t["jos_h"]}</h2>
    <ul class="jos">{jos}</ul>
  </div>
</section>

<section id="{t["z_id"]}" data-zajednica data-up="{up}" hidden>
  <div class="wrap">
    <div class="ture-vrh"><div><h2>{t["z_h2"]}</h2><p class="lead">{t["z_lead"]}</p></div><a class="more" href="{t["z_href"]}">{t["z_link"]} {ic("arrow")}</a></div>
    <ul class="n-cards"></ul>
  </div>
</section>
{tester}{quotes}
<section id="{t["d_id"]}">
  <div class="wrap">
    <h2>{t["d_h2"]}</h2>
    <p class="lead">{t["d_lead"]}</p>
    <div class="share">
      <button class="btn btn-ghost" type="button" data-share data-url="{share}" data-text="{t["share_txt"]}" data-ok="{t["share_ok"]}">{ic("users")}{t["share_l"]}</button>
      <a class="btn btn-ghost wa" href="https://wa.me/?text={share_txt}">WhatsApp</a>
      <a class="btn btn-ghost vb" href="viber://forward?text={share_txt}">Viber</a>
    </div>
    <div class="friends">{friends}<article class="card friend"><div><h3>{t["d_you"]}</h3><p>{t["d_you_p"]}</p><a class="btn btn-ghost" href="mailto:{MAIL}?subject={quote(t["d_subj"])}">{ic("mail")}{t["d_cta"]}</a></div></article></div>
  </div>
</section>

<section id="{t["p_id"]}" class="alt">
  <div class="wrap">
    <h2>{t["p_h2"]}</h2>
    <div class="promise">{promise}</div>
    <div class="links">
      <a href="{t["privacy"]}">{t["privacy_l"]}</a>
      <a href="{t["delete"]}">{t["delete_l"]}</a>
    </div>
  </div>
</section>

<section id="{t["q_id"]}">
  <div class="wrap faq">
    <h2>{t["q_h2"]}</h2>
    {faq}
  </div>
</section>
</main>
<div class="dno" inert>{play_btn(t)}</div>

{footer(t, t["foot"], t["other"], t["home"])}
<script src="{up}assets/voznja.js?v={V("voznja.js")}" defer></script>
<script src="{up}assets/efekti.js?v={V("efekti.js")}" defer></script>
{f'<script src="{up}assets/prijava.js?v={V("prijava.js")}" defer></script>' if TESTER_FORM and not PLAY_LIVE else ""}
{importmap(modules(ROOT, "assets/nalog/zajednica.js"), up)}
<script type="module" src="{up}assets/nalog/zajednica.js?v={V("nalog/zajednica.js")}"></script>
</body>
</html>
'''
    out = os.path.join(ROOT, t["base"], "index.html")
    open(out, "w", encoding="utf-8").write(html)

NEWS = {
 "sr": dict(path="novosti/", up="../", title="Šta je novo – ATV Offroad", desc="Novosti i izmene u aplikaciji ATV Offroad, po verzijama.",
   h1="Šta je <em>novo</em>", lead="Sve izmene u aplikaciji, od najnovije.", home="../", other="../en/whats-new/",
   foot=[("../rute/","Rute zajednice"),("../politika-privatnosti/","Politika privatnosti"),("../brisanje-naloga/","Brisanje naloga"),("../uslovi-koriscenja/","Uslovi korišćenja"),(f"mailto:{MAIL}","Kontakt")],
   nav=[("../#funkcije","Aplikacija"),("../rute/","Ture")],
   back="← Nazad na početnu",
   rel=[("1.2","U pripremi","Uskoro na Google Play", [
      ("Engleski jezik","Aplikacija je na srpskom i engleskom. Jezik biraš pri prvom pokretanju, a menjaš ga u profilu. I obaveštenja stižu na tvom jeziku."),
      ("Novi izgled „Topografija”","Tamne tople boje, izohipse u prozorima, uske cifre koje se čitaju u vožnji i jedna amber boja za sva glavna dugmad."),
      ("Veći brzinomer","Brzina je krupno levo, a pored nje pređeni put, vreme i visina. Nagib i GPS su u donjem redu."),
      ("Nova slika vožnje","Kartica za deljenje sa izohipsama, ogromnim kilometrima i tri podatka: vožnja, uspon i maksimalna brzina."),
      ("Novi pinovi i ruta","Pin je tamna kapljica sa ikonicom u boji, a linija rute ima tamni obod da se vidi i na svetloj mapi."),
      ("Noćna mapa","Novi sloj mape za vožnju po mraku."),
      ("Tri puta manja","APK je sa 13 MB pao na 3,3 MB, a aplikacija se brže pokreće.")]),
     ("1.1","Prva verzija","", [
      ("Snimanje vožnje","Pređeni put, vreme, brzina, visina i nagib, i snimanje sa ugašenim ekranom."),
      ("Grupna vožnja","Soba sa kodom, drugari uživo na mapi i poziv u pomoć celoj sobi."),
      ("Pinovi, rute i zajednica","Pinovi za teren, zvanične tačke, uvoz i izvoz GPX i objava ruta u zajednici."),
      ("Bezbednost i servis","SOS SMS sa lokacijom, upozorenja, nazad na start i servisna knjižica.")])]),
 "en": dict(path="en/whats-new/", up="../../", title="What's new – ATV Offroad", desc="Updates and changes in the ATV Offroad app, by version.",
   h1="What's <em>new</em>", lead="Every change in the app, newest first.", home="../", other="../../novosti/",
   foot=[("../routes/","Community routes"),("../../politika-privatnosti/en/","Privacy policy"),("../delete-account/","Delete account"),("../terms/","Terms of use"),(f"mailto:{MAIL}","Contact")],
   nav=[("../#features","The app"),("../routes/","Rides")],
   back="← Back to home",
   rel=[("1.2","In the works","Coming soon to Google Play", [
      ("English language","The app speaks Serbian and English. Pick your language on first launch and change it in your profile. Notifications arrive in your language too."),
      ("New “Topography” look","Warm dark colours, contour lines in every sheet, narrow digits you can read while riding and one amber colour for every main button."),
      ("Bigger speedometer","Speed sits large on the left, with distance, time and altitude next to it. Slope and GPS are on the bottom row."),
      ("New ride card","A share card with contour lines, huge kilometres and three numbers: ride time, climb and top speed."),
      ("New pins and route line","Pins are dark drops with a coloured icon, and the route line has a dark outline so it stays visible on light maps."),
      ("Night map","A new map layer for riding after dark."),
      ("Three times smaller","The APK went from 13 MB to 3.3 MB, and the app starts faster.")]),
     ("1.1","First version","", [
      ("Ride recording","Distance, time, speed, elevation and slope, and recording with the screen off."),
      ("Group rides","A room with a code, friends live on the map and a call for help to the whole room."),
      ("Pins, routes and community","Trail pins, official points, GPX import and export and sharing routes with the community."),
      ("Safety and service","SOS text with your location, warnings, back to start and a service log.")])]),
}


# „Šta je novo” se puni iz changelog.json (isti fajl koristi aplikacija: atv-mapa/src/changelog.json).
# Kopiraj ga ovde posle svake verzije aplikacije; bez fajla ostaje lista iznad.
_cl = os.path.join(os.path.dirname(os.path.abspath(__file__)), "changelog.json")
if os.path.exists(_cl):
    _rel = json.load(open(_cl, encoding="utf-8"))
    for _L in ("sr", "en"):
        NEWS[_L]["rel"] = [(r["version"], r["status"][_L], r["note"][_L], [tuple(it[_L]) for it in r["items"]]) for r in _rel]

def news(L):
    t = dict(T[L]); n = NEWS[L]; up = n["up"]; t["_up"] = up
    t["other_lang"] = "en" if L == "sr" else "sr"
    rels = ""
    for ver, tag, sub, items in n["rel"]:
        li = "".join(f'<li><strong>{a}</strong><span>{b}</span></li>' for a, b in items)
        sub_html = f'<span class="muted">{sub}</span>' if sub else ""
        rels += f'''<article class="rel">
  <div class="rel-head"><span class="ver">{ver}</span><span class="tag">{tag}</span>{sub_html}</div>
  <ul>{li}</ul>
</article>'''
    html = head(t, n["path"], n["title"], n["desc"], up) + "\n" + header(t, up, n["home"], n["other"], n["nav"]) + f'''
<main id="glavno" class="doc news">
<div class="label">ATV Offroad</div>
<h1>{n["h1"]}</h1>
<p class="lead">{n["lead"]}</p>
{rels}
<p style="margin-top:40px">{play_btn(t, home=n["home"])}</p>
<p class="muted"><a href="{n["home"]}">{n["back"]}</a></p>
</main>
{footer(t, n["foot"], n["other"], n["home"])}
</body>
</html>
'''
    d = os.path.join(ROOT, n["path"]); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html)

KIT = {
 "sr": dict(path="medijski-kit/", up="../", other="../en/press-kit/", home="../",
   title="Medijski kit – ATV Offroad", desc="Logo, snimci ekrana, opis i kontakt za medije, klubove i saradnike.",
   h1="Medijski <em>kit</em>", lead="Sve što ti treba da pišeš o aplikaciji ATV Offroad ili da je podeliš sa svojim klubom. Slobodno koristi.",
   short_h="Ukratko", short="ATV Offroad je besplatna Android aplikacija za vožnju kvadom, side-by-side-om i enduro motorom: snimanje staza, grupna vožnja uživo, pinovi na terenu i SOS sa lokacijom, i bez signala.",
   long_h="Duži opis", long="Aplikaciju pravi Replay Studio RS iz Srbije, za vozače koji idu tamo gde nema puta ni signala. Vožnja se snima jednim dodirom i radi i sa ugašenim ekranom. Ekipa vidi jedni druge na mapi u realnom vremenu, a pinovi upozoravaju na blato, kvar ili opasnost. Nema reklama ni praćenja, a lokacija ostaje u telefonu dok vozač sam ne podeli rutu.",
   facts_h="Činjenice", facts=[("Platforma","Android"),("Cena","Besplatno, bez reklama i pretplate"),("Jezici","srpski i engleski"),("Status","Test sa vozačima, uskoro na Google Play"),("Autor","Replay Studio RS (Jovan Janković), Aranđelovac, Srbija")],
   logo_h="Logo i boje", logo_note="Logo ne menjaj i ne razvlači. Na svetloj pozadini stavi ga na tamnu podlogu.",
   shots_h="Snimci ekrana", shots_note="Klikni sliku za punu veličinu (780 × 1688).",
   contact_h="Kontakt", nav=[("../#funkcije","Aplikacija"),("../#tester","Postani tester")],
   foot=[("../rute/","Rute zajednice"),("../politika-privatnosti/","Politika privatnosti"),("../brisanje-naloga/","Brisanje naloga"),("../uslovi-koriscenja/","Uslovi korišćenja"),("../novosti/","Šta je novo")]),
 "en": dict(path="en/press-kit/", up="../../", other="../../medijski-kit/", home="../",
   title="Press kit – ATV Offroad", desc="Logo, screenshots, description and contact for press, clubs and partners.",
   h1="Press <em>kit</em>", lead="Everything you need to write about ATV Offroad or share it with your club. Free to use.",
   short_h="In short", short="ATV Offroad is a free Android app for riding quads, side-by-sides and dirt bikes: trail recording, live group rides, trail pins and SOS with your location, even with no signal.",
   long_h="Longer description", long="The app is made by Replay Studio RS from Serbia, for riders who go where there is no road and no signal. A ride records with one tap and keeps going with the screen off. The crew sees each other live on the map, and pins warn about mud, breakdowns or hazards. No ads, no tracking, and location stays on the phone until the rider shares a route.",
   facts_h="Facts", facts=[("Platform","Android"),("Price","Free, no ads or subscription"),("Languages","Serbian and English"),("Status","Testing with riders, coming soon to Google Play"),("Made by","Replay Studio RS (Jovan Janković), Aranđelovac, Serbia")],
   logo_h="Logo and colours", logo_note="Don't alter or stretch the logo. On light backgrounds, put it on a dark tile.",
   shots_h="Screenshots", shots_note="Click an image for full size (780 × 1688).",
   contact_h="Contact", nav=[("../#features","The app"),("../#tester","Become a tester")],
   foot=[("../routes/","Community routes"),("../../politika-privatnosti/en/","Privacy policy"),("../delete-account/","Delete account"),("../terms/","Terms of use"),("../whats-new/","What's new")]),
}

def kit(L):
    t = dict(T[L]); k = KIT[L]; up = k["up"]; t["_up"] = up
    facts = "".join(f"<tr><th>{a}</th><td>{b}</td></tr>" for a, b in k["facts"])
    colors = "".join(f'<li><span style="background:{c}"></span><b>{n}</b><code>{c}</code></li>' for n, c in [("Amber","#f5a524"),("Noć / Night","#09090b"),("Tekst / Text","#f2efe9")])
    shots = "".join(f'<a href="{up}assets/slike/{L}-{n}.webp"><img src="{up}assets/slike/{L}-{n}-s.webp" alt="{a}" width="400" height="866" loading="lazy"></a>' for n, c, a in t["shots"])
    insta = f' · <a href="https://www.instagram.com/{INSTAGRAM}/">@{INSTAGRAM}</a>' if INSTAGRAM else ""
    html = head(t, k["path"], k["title"], k["desc"], up, alts=("medijski-kit/", "en/press-kit/")) + "\n" + header(t, up, k["home"], k["other"], k["nav"]) + f'''
<main id="glavno" class="doc kit">
<div class="label">ATV Offroad</div>
<h1>{k["h1"]}</h1>
<p class="lead">{k["lead"]}</p>
<h2>{k["short_h"]}</h2><p>{k["short"]}</p>
<h2>{k["long_h"]}</h2><p>{k["long"]}</p>
<h2>{k["facts_h"]}</h2><table class="kit-facts">{facts}</table>
<h2>{k["logo_h"]}</h2>
<div class="kit-logos">
  <a class="kit-logo" href="{up}assets/logo.svg" download><img src="{up}assets/logo.svg" alt="ATV Offroad logo" width="120" height="120"><span>SVG</span></a>
  <a class="kit-logo" href="{up}assets/ikonica-192.png" download><img src="{up}assets/ikonica-192.png" alt="" width="96" height="96"><span>PNG 192</span></a>
  <a class="kit-logo wide" href="{up}assets/og-{L}.jpg" download><img src="{up}assets/og-{L}.jpg" alt="" width="1200" height="630" loading="lazy"><span>1200 × 630</span></a>
</div>
<ul class="kit-colors">{colors}</ul>
<p class="muted">{k["logo_note"]}</p>
<h2>{k["shots_h"]}</h2>
<div class="kit-shots">{shots}</div>
<p class="muted">{k["shots_note"]}</p>
<h2>{k["contact_h"]}</h2>
<p><a href="mailto:{MAIL}">{MAIL}</a>{insta}</p>
</main>
{footer(t, k["foot"], k["other"], k["home"])}
</body>
</html>
'''
    d = os.path.join(ROOT, k["path"]); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html)

import re as _re
for f in ("brisanje-naloga/index.html", "en/delete-account/index.html", "politika-privatnosti/index.html", "politika-privatnosti/en/index.html", "404.html"):
    fp = os.path.join(ROOT, f); h = open(fp, encoding="utf-8").read()
    open(fp, "w", encoding="utf-8").write(_re.sub(r'assets/sajt\.css(\?v=\w+)?"', f'assets/sajt.css?v={V("sajt.css")}"', h))

import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from uslovi import terms
from strane import pages, open_pages, account, admin, community, route_page
# GPX, privatnost javne rute i avatari su isti kod kao u aplikaciji: kopira se kad je atv-mapa pored ovog repoa.
import shutil
_APP = os.path.join(os.path.dirname(ROOT), "atv-mapa", "src")
if os.path.isdir(_APP):
    for f in ("services/gpx.js", "services/cloudPayload.js", "utils/geo.js", "utils/elevation.js", "utils/id.js", "utils/avatars.js", "utils/sanitize.js"):
        shutil.copyfile(os.path.join(_APP, f), os.path.join(ROOT, "assets/app", f))
    # Ikonice tačaka: isti crteži i boje kao u aplikaciji, samo bez React ikonica i bez npm paketa.
    _c = open(os.path.join(_APP, "constants.js"), encoding="utf-8").read()
    _c = _c[_c.index("const ICON = {"):_c.index("export const DIFFICULTIES")]
    _c = _re.sub(r"^(  \w+: \[)\w+, ", r"\1null, ", _c, flags=_re.M)
    _c = _re.sub(r"^    icon: \w+,\n", "", _c, flags=_re.M)
    _i = open(os.path.join(_APP, "map/icons.js"), encoding="utf-8").read()
    _i, _n = _re.subn(r"^import L from 'leaflet';$", "const L = globalThis.L;", _i, flags=_re.M)
    _i = _i.replace("'../constants.js'", "'./pinovi.js'").replace("'../utils/", "'./utils/")
    assert _n == 1 and "./pinovi.js" in _i and "null, '<" in _c
    _head = "// Pravi _izvor/gen.py iz atv-mapa/src/%s: ne menjaj ovde.\n"
    open(os.path.join(ROOT, "assets/app/pinovi.js"), "w", encoding="utf-8").write(_head % "constants.js" + "import { t } from './i18n.js';\n" + _c.rstrip() + "\n")
    open(os.path.join(ROOT, "assets/app/ikonice.js"), "w", encoding="utf-8").write(_head % "map/icons.js" + _i)
open_pages(ROOT, V("sajt.css")); route_page(globals()); admin(ROOT)
for L in ("sr", "en"):
    pages(L, dict(T[L]), lambda p: "../" * p.count("/"), globals())
    account(L, dict(T[L]), globals()); community(L, dict(T[L]), globals())
    kit(L); terms(L, ROOT, SITE, MAIL, V("sajt.css"))
for L in ("sr", "en"):
    index(T[L]); news(L)
print("ok")
