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
 "arrow": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
}
def ic(name, cls=""):
    return f'<svg class="i {cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[name]}</svg>'

# Ruta u sceni na vrhu (koordinate ekrana telefona 390×844)
ROUTE = "M78 700 C 130 650, 40 600, 110 555 S 262 528, 228 462 S 104 410, 166 352 S 338 334, 300 262 S 196 214, 250 168"

T = {
 "sr": dict(
  lang="sr", base="", up="", other="en/", other_lang="en", other_label="EN", home="./",
  title="ATV Offroad – mapa staza za kvad, side-by-side i enduro",
  desc="Mapa staza za kvad, side-by-side i enduro u Srbiji. Snimi vožnju, vozi sa ekipom uživo i pošalji SOS. Besplatno za Android, radi i bez interneta.",
  og_title="ATV Offroad – mapa staza za kvad", og_desc="Snimaj ture, deli staze, vozi u grupi. I bez interneta.",
  skip="Preskoči na sadržaj", home_label="ATV Offroad, početna", nav_label="Glavni meni",
  nav=[("#funkcije","Funkcije"),("#slike","Slike"),("#privatnost","Privatnost"),("staze-za-kvad/","Staze"),("novosti/","Šta je novo")],
  r_kicker="Sa terena", r_h2="Šta kažu <em>vozači</em>",
  kicker="Mapa staza i aplikacija za kvad", winter="Zimsko izdanje",
  h1="Snimaj staze.<br><em>Vozi sa ekipom.</em>",
  lead="Mapa staza za kvadove, side-by-side i enduro motore. Snimi vožnju, podeli rutu i vozite zajedno, i tamo gde nema signala.",
  get="Preuzmi na", more="Pogledaj funkcije",
  soon="Besplatno", tester_btn="Preuzmi za Android",
  t_id="tester", t_kicker="Rani pristup", t_h2="Vozi pre <em>svih ostalih</em>",
  t_lead="Upiši svoj Gmail i odmah preuzmi aplikaciju. Besplatna je, a tvoje primedbe sa terena ulaze u sledeću verziju.",
  t_steps=[("Upiši svoj Gmail","Treba nam za spisak testera na Google Play-u. Koristimo ga samo za test i nigde ga ne objavljujemo."),
           ("Preuzmi odmah","Čim se prijaviš, ovde se pojavi dugme za preuzimanje. Otvori ga na svom Android telefonu."),
           ("Instaliraj i vozi","Aplikacija još nije na Google Play-u, pa telefon jednom traži dozvolu za instalaciju. Na strani za preuzimanje piše kako.")],
  t_mail_subject="Hoću da testiram ATV Offroad", t_mail_body="Zdravo,\n\nGmail: \nTelefon (model): \nŠta vozim: \n",
  f_email="Tvoj Gmail", f_phone="Telefon (model)", f_vehicle="Šta voziš", f_opt="nije obavezno",
  f_get="Preuzmi aplikaciju", f_send="Prijavi me i preuzmi", f_sending="Šaljem…", f_sent="Poslato", f_mail_bad="Upiši celu adresu, npr. ime@gmail.com", f_ok="Prijava je uspela! Aplikacija te čeka. Ako si na računaru, otvori atvoffroad.rs/preuzmi na telefonu.", f_err="Nije uspelo. Probaj ponovo ili nam piši e-mailom.",
  f_privacy="Adresu koristimo samo za poziv u test i brišemo je kad aplikacija izađe.", f_alt="Radije e-mailom ili porukom:",
  t_cta="Prijavi se e-mailom", t_ig="Piši TESTER na Instagramu", share_l="Pošalji drugaru", share_txt="Testiram ATV Offroad, mapu staza za kvadove. Prijavi se i ti za rani pristup:", share_ok="Link je kopiran.", t_note="Znaš još nekog ko vozi? Prosledi mu ovu stranu.",
  insta_l="Instagram",
  foot_about="Besplatna Android aplikacija za vožnju kvadom, side-by-side-om i enduro motorom. Snimaj staze, vozi sa ekipom i budi bezbedan i tamo gde nema signala.",
  rights="Sva prava zadržana",
  qr="Skeniraj telefonom i preuzmi",
  facts=[("phone","Android"),("ban","Bez reklama"),("wifioff","Radi bez interneta"),("check","Besplatno")],
  hud=dict(dist="Pređeno", time="Vreme", alt="Visina", rec="Snima", pin="Pin", pause="Pauza", finish="Završi i sačuvaj", toast="Postavljen pin: Blato / voda", you="Ti"),
  scene_label="Animacija: vožnja se snima, ruta se crta na mapi, drugari voze ispred, a pinovi se pojavljuju usput.",
  f_id="funkcije", f_kicker="Funkcije", f_h2="Sve što treba <em>na terenu</em>",
  f_lead="Napravljeno za vožnju, ne za kancelariju: krupna tabla koja se čita u pokretu, dugmad za rukavice i mapa koja radi i u šumi.",
  f_big=[("route","Snimi svaku vožnju","Jedan dodir i krećeš. Pređeni put, vreme, brzina, visina i nagib na tabli koja se čita u pokretu. Snima i sa ugašenim ekranom.","sr-detalj-tabla"),
         ("pin","Pinovi koji znače","Blato, kvar, vidikovac, opasnost, gorivo, vulkanizer, izvor, rampa, vitlo, parking. Jedan dodir dok voziš, i upozorenje kad se približiš.","sr-detalj-pin")],
  f_small=[("users","Vozite zajedno","Napravi sobu i pošalji kod. Drugari su na mapi uživo, i vidiš ko vozi, ko stoji i ko je bez signala."),
           ("map","Rute i offline mape","Tvoje rute i staze zajednice sa profilom visine, uvoz i izvoz GPX, i mapa za kraj bez signala."),
           ("shield","Bezbednost","SOS SMS sa tačnim koordinatama, upozorenja za zalazak, gorivo i skretanje, i nazad na start tvojim tragom."),
           ("wrench","Servisna knjižica","Filter vazduha, ulje i kaiš varijatora po kilometraži, sa podsetnikom kad dođe vreme.")],
  s_id="slike", s_kicker="Ekrani", s_h2="Iz <em>aplikacije</em>", s_aria="Snimci ekrana, prevuci levo i desno",
  shots=[("snimanje","Snimanje vožnje","Mapa dok snimanje traje: brzina, pređeni put, vreme i visina na tabli"),
         ("pin","Pin jednim dodirom","Postavljanje pina Blato / voda sa brzim izborom opisa"),
         ("rezime","Rezime i slika za deljenje","Rezime vožnje sa stazom, dužinom, vremenom i usponom"),
         ("rute","Tvoje rute","Lista ruta sa težinom, dužinom i profilom visine"),
         ("ruta-meni","Zajednica, sobe i GPX","Meni rute: objavi u zajednici, napravi sobu, offline mapa, GPX"),
         ("sos","SOS sa lokacijom","SOS prozor sa koordinatama i dugmetom za slanje SMS-a"),
         ("servis","Servisna knjižica","Servisna knjižica sa kilometražom za filter, ulje i kaiš"),
         ("meni","Nazad na start i offline mapa","Meni sa opcijama: nazad na start, meri daljinu, offline mapa, servis")],
  z_id="zajednica", z_kicker="Javnih tura", z_h2="Ture drugih vozača", z_href="rute/", z_link="Pogledaj ture",
  z_lead="Pogledaj ih na mapi, sa slikama mesta i usponom, pa preuzmi GPX ili otvori turu u aplikaciji. Nalog ti ne treba.",
  c_kicker="Posle vožnje", c_h2="Pokaži gde si <em>bio</em>",
  c_lead="Od svake ture aplikacija napravi karticu sa stazom, kilometražom, usponom i brzinom. Pošalji je društvu ili na društvene mreže jednim dodirom.",
  c_note="Početak i kraj staze se ne prikazuju, da se ne vidi gde živiš ili parkiraš.",
  c_alt="Kartica vožnje: Rudnik – vidikovac, 8 km, uspon 364 m",
  p_id="privatnost", p_kicker="Privatnost", p_h2="Tvoja vožnja je <em>tvoja</em>",
  promise=[("Nema reklama ni praćenja","Nema analitike, reklamnih biblioteka i ne prodajemo podatke."),
           ("Lokacija ostaje u telefonu","U oblak ide samo ruta koju sačuvaš dok si prijavljen, ili dok si u grupnoj vožnji."),
           ("Brisanje iz aplikacije","Profil → Nalog → Obriši nalog briše nalog i sve podatke u oblaku odmah.")],
  privacy="politika-privatnosti/", privacy_l="Politika privatnosti", delete="brisanje-naloga/", delete_l="Brisanje naloga i podataka",
  n_kicker="Šta je novo", n_h2="Nova <em>verzija 1.5</em>",
  n_lead="Potvrđen poziv sobi u pomoć, javne ture bez naloga i vraćanje obrisane rute.", n_link="Sve novosti",
  d_id="prijatelji", d_kicker="Klubovi, servisi, iznajmljivanje", d_h2="Prijatelji <em>sajta</em>",
  d_you="Tvoj klub ovde?", d_you_p="Imaš klub, servis ili iznajmljuješ kvadove? Piši nam i dodaćemo tvoj logo i link, besplatno.", d_cta="Piši nam", d_subj="Prijatelji sajta",
  q_id="pitanja", q_kicker="Pitanja", q_h2="Česta <em>pitanja</em>",
  faq=[("Kada izlazi na Google Play?","Čim prođe test sa vozačima. Ne moraš da čekaš: prijavi se na ovoj strani i odmah je preuzmi."),
       ("Da li je aplikacija besplatna?","Jeste. Nema reklama ni pretplate."),
       ("Da li radi bez interneta?","Da. Snimanje vožnje, pinovi, SOS poruka i nazad na start rade bez interneta. Mapu za kraj gde voziš skineš unapred, preko menija Offline mapa. Za grupnu vožnju i zajednicu treba signal."),
       ("Gde smem da vozim kvad?","Registrovan kvad sme na javne puteve, a u šumi samo na puteve namenjene vozilima. Nacionalni parkovi imaju stroža pravila. Više na strani <a href=\"staze-za-kvad/\">Staze za kvad u Srbiji</a>."),
       ("Mogu li da otvorim GPX rutu?","Možeš. U RUTE izaberi „Uvezi GPX” i voziš po njoj. Uputstvo je na strani <a href=\"gpx-ruta-za-kvad/\">GPX ruta za kvad</a>."),
       ("Da li mi treba nalog?","Ne za snimanje i čuvanje ruta u telefonu. Nalog (besplatan) treba za grupne sobe, objavu ruta u zajednici i čuvanje ruta u oblaku."),
       ("Da li troši bateriju?","GPS troši bateriju kao i svaka navigacija. Aplikacija koristi lokaciju u pozadini samo dok snimaš turu, i tada se vidi obaveštenje „Snimanje ture je aktivno”."),
       ("Ima li verzija za iPhone?","Za sada samo Android."),
       ("Našao sam grešku ili imam predlog",f'Piši na <a href="mailto:{MAIL}">{MAIL}</a>. Čitamo sve poruke.')],
  end_h2="Spreman za <em>teren?</em>", end_lead="Preuzmi ATV Offroad i snimi prvu turu već ovog vikenda.",
  end_lead_soon="Prijavi se, preuzmi aplikaciju i snimi prvu turu već ovog vikenda.",
  foot_label="Podnožje", foot=[("staze-za-kvad/","Staze za kvad"),("aplikacija-za-kvad/","Aplikacija za kvad"),("gpx-ruta-za-kvad/","GPX rute"),("rute/","Rute zajednice"),("politika-privatnosti/","Politika privatnosti"),("brisanje-naloga/","Brisanje naloga"),("uslovi-koriscenja/","Uslovi korišćenja"),("novosti/","Šta je novo"),("medijski-kit/","Medijski kit"),(f"mailto:{MAIL}","Kontakt")], foot_other="English",
  news_path="novosti/",
 ),
 "en": dict(
  lang="en", base="en/", up="../", other="../", other_lang="sr", other_label="SR", home="./",
  title="ATV Offroad – trail map for ATVs, side-by-sides and dirt bikes",
  desc="Trail map for ATVs, side-by-sides and dirt bikes in Serbia. Record rides, ride with friends live and send SOS. Free for Android, works offline.",
  og_title="ATV Offroad – trail map for quads", og_desc="Record rides, share trails, ride as a group. Even offline.",
  skip="Skip to content", home_label="ATV Offroad, home", nav_label="Main menu",
  nav=[("#features","Features"),("#screens","Screens"),("#privacy","Privacy"),("atv-trails-serbia/","Trails"),("whats-new/","What's new")],
  r_kicker="From the trail", r_h2="What riders <em>say</em>",
  kicker="ATV trail map and GPS app", winter="Winter edition",
  h1="Record trails.<br><em>Ride with your crew.</em>",
  lead="A trail map made for quads, side-by-sides and dirt bikes. Record your ride, share the route and ride together, even where there is no signal.",
  get="Get it on", more="See the features",
  soon="Free", tester_btn="Get it for Android",
  t_id="tester", t_kicker="Early access", t_h2="Ride it <em>before anyone else</em>",
  t_lead="Enter your Gmail and download the app right away. It is free, and your feedback from the trail goes into the next version.",
  t_steps=[("Enter your Gmail","We need it for the testers list on Google Play. We use it only for testing and never publish it."),
           ("Download right away","As soon as you sign up, a download button appears here. Open it on your Android phone."),
           ("Install and ride","The app is not on Google Play yet, so your phone asks once for permission to install it. The download page shows how.")],
  t_mail_subject="I want to test ATV Offroad", t_mail_body="Hi,\n\nGmail: \nPhone (model): \nWhat I ride: \n",
  f_email="Your Gmail", f_phone="Phone (model)", f_vehicle="What you ride", f_opt="optional",
  f_get="Download the app", f_send="Sign up and download", f_sending="Sending…", f_sent="Sent", f_mail_bad="Enter the full address, e.g. name@gmail.com", f_ok="You're in! The app is ready. On a computer? Open atvoffroad.rs/en/download on your phone.", f_err="That didn't work. Try again or email us.",
  f_privacy="We use the address only for the test invite and delete it when the app launches.", f_alt="Prefer email or a message:",
  t_cta="Sign up by email", t_ig="DM TESTER on Instagram", share_l="Send to a friend", share_txt="I'm testing ATV Offroad, a trail map for quads. Sign up for early access too:", share_ok="Link copied.", t_note="Know someone else who rides? Send them this page.",
  insta_l="Instagram",
  foot_about="A free Android app for riding quads, side-by-sides and dirt bikes. Record trails, ride with your crew and stay safe even where there is no signal.",
  rights="All rights reserved",
  qr="Scan with your phone to get it",
  facts=[("phone","Android"),("ban","No ads"),("wifioff","Works offline"),("check","Free")],
  hud=dict(dist="Distance", time="Time", alt="Altitude", rec="Rec", pin="Pin", pause="Pause", finish="Finish & save", toast="Pin placed: Mud / water", you="You"),
  scene_label="Animation: a ride is recorded, the route draws on the map, friends ride ahead and pins appear along the way.",
  f_id="features", f_kicker="Features", f_h2="Everything you need <em>on the trail</em>",
  f_lead="Built for riding, not for the office: a big dashboard you can read on the move, buttons sized for gloves and a map that works deep in the woods.",
  f_big=[("route","Record every ride","One tap and you're off. Distance, time, speed, elevation and slope on a dashboard you can read on the move. Keeps recording with the screen off.","en-detalj-tabla"),
         ("pin","Pins that matter","Mud, breakdown, viewpoint, hazard, fuel, tyre shop, spring, gate, winch point, parking. One tap while riding, and a warning when you get close.","en-detalj-pin")],
  f_small=[("users","Ride together","Create a room and share the code. Friends are live on the map, and you see who is moving, who stopped and who lost signal."),
           ("map","Routes and offline maps","Your routes and community trails with elevation profile, GPX import and export, and maps for places with no signal."),
           ("shield","Safety","SOS text with your exact coordinates, sunset, fuel and off-route warnings, and back to start along your own track."),
           ("wrench","Service log","Air filter, oil and CVT belt by kilometres, with a reminder when service is due.")],
  s_id="screens", s_kicker="Screens", s_h2="Inside <em>the app</em>", s_aria="Screenshots, swipe left and right",
  shots=[("snimanje","Recording a ride","Map while recording: speed, distance, time and altitude on the dashboard"),
         ("pin","One-tap pins","Placing a Mud / water pin with quick descriptions"),
         ("rezime","Summary and share card","Ride summary with the trail, distance, time and climb"),
         ("rute","Your routes","Route list with difficulty, distance and elevation profile"),
         ("ruta-meni","Community, rooms and GPX","Route menu: publish to community, create a room, offline map, GPX"),
         ("sos","SOS with your location","SOS sheet with coordinates and a button to send the text"),
         ("servis","Service log","Service log with kilometres for air filter, oil and belt"),
         ("meni","Back to start and offline maps","Options menu: back to start, measure, offline map, service")],
  z_id="community", z_kicker="Public rides", z_h2="Rides from other riders", z_href="routes/", z_link="See the rides",
  z_lead="View them on the map with photos of places and climb, then download the GPX or open the ride in the app. No account needed.",
  c_kicker="After the ride", c_h2="Show where <em>you went</em>",
  c_lead="Every ride becomes a card with the trail, distance, climb and speed. Send it to your friends or post it with one tap.",
  c_note="The start and end of the trail are hidden, so nobody sees where you live or park.",
  c_alt="Ride card: Rudnik viewpoint, 8 km, 364 m climb",
  p_id="privacy", p_kicker="Privacy", p_h2="Your ride is <em>yours</em>",
  promise=[("No ads, no tracking","No analytics, no ad libraries, and we never sell data."),
           ("Location stays on your phone","Only a route you save while signed in, or a live group ride, goes to the cloud."),
           ("Delete it in the app","Profile → Account → Delete account removes your account and all cloud data right away.")],
  privacy="../politika-privatnosti/en/", privacy_l="Privacy policy", delete="delete-account/", delete_l="Delete your account and data",
  n_kicker="What's new", n_h2="New: <em>version 1.5</em>",
  n_lead="Confirmed help calls to your room, public routes without an account and undo after deleting a route.", n_link="All updates",
  d_id="friends", d_kicker="Clubs, workshops, rentals", d_h2="Friends of the <em>site</em>",
  d_you="Your club here?", d_you_p="Do you run a club, a workshop or a quad rental? Write to us and we will add your logo and link, free of charge.", d_cta="Write to us", d_subj="Friends of the site",
  q_id="faq", q_kicker="FAQ", q_h2="Common <em>questions</em>",
  faq=[("When does it launch on Google Play?","As soon as testing with riders is done. No need to wait: sign up on this page and download it right away."),
       ("Is the app free?","Yes. No ads and no subscription."),
       ("Does it work without internet?","Yes. Recording, pins, the SOS text and back to start all work offline. Download the map for your area ahead of time from the Offline map menu. Group rides and the community need a signal."),
       ("Where can I ride a quad in Serbia?","A registered quad may use public roads, and in forests only roads meant for vehicles. National parks have stricter rules. More on the page <a href=\"atv-trails-serbia/\">ATV trails in Serbia</a>."),
       ("Can I open a GPX route?","Yes. Choose “Import GPX” in ROUTES and ride it. The steps are on the page <a href=\"gpx-atv-routes/\">GPX routes for ATVs</a>."),
       ("Do I need an account?","Not to record and keep routes on your phone. A free account is needed for ride rooms, sharing routes with the community and cloud backup."),
       ("Does it drain the battery?","GPS uses battery like any navigation app. The app uses location in the background only while you record a ride, and a notification shows while it does."),
       ("Is there an iPhone version?","Android only for now."),
       ("I found a bug or have an idea",f'Write to <a href="mailto:{MAIL}">{MAIL}</a>. We read every message.')],
  end_h2="Ready to <em>ride?</em>", end_lead="Get ATV Offroad and record your first ride this weekend.",
  end_lead_soon="Sign up, download the app and record your first ride this weekend.",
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
<meta property="og:image" content="{SITE}assets/og-{t["lang"]}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{t["og_title"]}">
<meta property="og:url" content="{SITE}{path}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{SITE}assets/og-{t["lang"]}.jpg">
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

def scene(t, up):
    h = t["hud"]
    pins = f'''<span class="sc-pin sc-p1" style="--at:.34">{ic("drops")}</span><span class="sc-pin sc-p2" style="--at:.72">{ic("bino")}</span>'''
    return f'''<div class="phone hero-phone" role="img" aria-label="{t["scene_label"]}">
  <div class="sc" data-scene>
    <img class="sc-topo" src="{up}assets/topo-hero.svg" alt="">
    <svg class="sc-map" viewBox="0 0 390 844" aria-hidden="true">
      <path class="sc-case" d="{ROUTE}" pathLength="1"/>
      <path class="sc-line" d="{ROUTE}" pathLength="1"/>
      <circle cx="78" cy="700" r="7" fill="#fff" stroke="#09090b" stroke-width="3"/>
    </svg>
    {pins}
    <img class="sc-rider sc-f1" src="{up}assets/kacige/k2.svg" alt="">
    <img class="sc-rider sc-f2" src="{up}assets/kacige/k3.svg" alt="">
    <img class="sc-rider sc-me" src="{up}assets/kacige/k1.svg" alt="">
    <div class="sc-hud">
      <div class="sc-speed"><b data-v="speed">0</b><i>km/h</i></div>
      <div><small>{h["dist"]}</small><b><span data-v="dist">0.00</span><i>km</i></b></div>
      <div><small>{h["time"]}</small><b data-v="time">00:00</b></div>
      <div><small>{h["alt"]}</small><b><span data-v="alt">412</span><i>m</i></b></div>
      <p><span class="sc-rec">● {h["rec"]}</span><span class="sc-gps">● GPS ±4m</span></p>
    </div>
    <div class="sc-toast"><span>✓</span>{h["toast"]}</div>
    <div class="sc-bar"><span class="sc-btn">{ic("pin")}{h["pin"]}</span><span class="sc-btn sc-pause">II {h["pause"]}</span><span class="sc-btn sc-fin">■ {h["finish"]}</span></div>
  </div>
</div>'''

def index(t):
    up = t["up"]; t["_up"] = up
    L = t["lang"]
    ld = {"@context":"https://schema.org","@type":"MobileApplication","name":"ATV Offroad","operatingSystem":"Android",
          "applicationCategory":"TravelApplication","inLanguage":["sr","en"],"description":t["desc"],"featureList":[h for _, h, *_ in t["f_big"] + t["f_small"]],"screenshot":[f"{SITE}assets/slike/{L}-{n}.webp" for n, *_ in t["shots"][:4]],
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
    extra = f'<link rel="preload" href="{up}assets/topo-hero.svg" as="image" type="image/svg+xml" fetchpriority="high">\n<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n<script type="application/ld+json">{json.dumps(faq_ld, ensure_ascii=False)}</script>\n<script type="application/ld+json">{json.dumps(org, ensure_ascii=False)}</script>\n<script type="application/ld+json">{json.dumps(site, ensure_ascii=False)}</script>\n'
    facts = "".join(f'<li>{ic(i)}{l}</li>' for i, l in t["facts"])
    dim = {n: Image.open(os.path.join(ROOT, "assets/slike", n + ".webp")).size for *_, n in t["f_big"]}
    big = "".join(f'''<article class="card big spot">
        <div class="txt"><div class="ic">{ic(i)}</div><h3>{h}</h3><p>{p}</p></div>
        <div class="peek"><img src="{up}assets/slike/{img}.webp" srcset="{up}assets/slike/{img}-s.webp 400w, {up}assets/slike/{img}.webp 780w" sizes="(max-width: 1000px) 90vw, 480px" alt="" width="{dim[img][0]}" height="{dim[img][1]}" loading="lazy"></div>
      </article>''' for i, h, p, img in t["f_big"])
    small = "".join(f'<article class="card spot"><div class="ic">{ic(i)}</div><h3>{h}</h3><p>{p}</p></article>' for i, h, p in t["f_small"])
    shots = "".join(f'<figure><img src="{up}assets/slike/{L}-{n}.webp" srcset="{up}assets/slike/{L}-{n}-s.webp 400w, {up}assets/slike/{L}-{n}.webp 780w" sizes="236px" alt="{a}" width="780" height="1688" loading="lazy"><figcaption>{c}</figcaption></figure>' for n, c, a in t["shots"])
    promise = "".join(f'<div><strong>{a}</strong><span>{b}</span></div>' for a, b in t["promise"])
    steps = "".join(f'<li class="spot"><b>{i}</b><div><strong>{a}</strong><span>{b}</span></div></li>' for i, (a, b) in enumerate(t["t_steps"], 1))
    mailto = f'mailto:{MAIL}?subject={quote(t["t_mail_subject"])}&amp;body={quote(t["t_mail_body"])}'
    ig_btn = f'<a class="btn btn-ghost" href="https://ig.me/m/{INSTAGRAM}">{ic("insta")}{t["t_ig"]}</a>' if INSTAGRAM else ""
    form = f'''<form class="prijava" data-url="{SUPA_URL}" data-key="{SUPA_KEY}" data-lang="{L}" data-ok="{t["f_ok"]}" data-err="{t["f_err"]}" data-sending="{t["f_sending"]}" data-sent="{t["f_sent"]}">
      <label class="f-email"><span>{t["f_email"]}</span><input type="email" name="email" required maxlength="120" autocomplete="email" inputmode="email" pattern=".+@.+\\..+" title="{t["f_mail_bad"]}" placeholder="ime@gmail.com"></label>
      <label><span>{t["f_phone"]} <i>{t["f_opt"]}</i></span><input name="phone" maxlength="60" placeholder="Samsung A54"></label>
      <label><span>{t["f_vehicle"]} <i>{t["f_opt"]}</i></span><input name="vehicle" maxlength="60" placeholder="CFMOTO CForce 625"></label>
      <button class="btn btn-play" type="submit">{ic("mail")}<span>{t["f_send"]}</span></button>
      <p class="f-msg" role="status" aria-live="polite"></p>
      <a class="btn btn-play f-get" href="{up}{"en/download/" if L == "en" else "preuzmi/"}" hidden>{ic("phone")}<span>{t["f_get"]}</span></a>
      <p class="muted f-note">{t["f_privacy"]}</p>
    </form>
    <p class="muted f-alt">{t["f_alt"]} <a href="{mailto}">{MAIL}</a>{f' · <a href="https://ig.me/m/{INSTAGRAM}">@{INSTAGRAM}</a>' if INSTAGRAM else ""}</p>'''
    tester = "" if PLAY_LIVE else f'''
<section id="{t["t_id"]}" class="band tester">
  <div class="topo" aria-hidden="true"></div>
  <div class="wrap">
    <div class="label">{t["t_kicker"]}</div>
    <h2>{t["t_h2"]}</h2>
    <p class="lead">{t["t_lead"]}</p>
    <ol class="steps">{steps}</ol>
    {form if TESTER_FORM else f'<div class="cta"><a class="btn btn-play" href="{mailto}">{ic("mail")}<span><small>{MAIL}</small>{t["t_cta"]}</span></a>{ig_btn}</div>'}
    <div class="share"><p class="muted">{t["t_note"]}</p>
      <button class="btn btn-ghost" type="button" data-share data-url="{SITE}{"en/testers/" if L == "en" else "testeri/"}" data-text="{t["share_txt"]}" data-ok="{t["share_ok"]}">{ic("users")}{t["share_l"]}</button>
      <a class="btn btn-ghost wa" href="https://wa.me/?text={quote(t["share_txt"] + " " + SITE + ("en/testers/" if L == "en" else "testeri/"))}">WhatsApp</a>
      <a class="btn btn-ghost vb" href="viber://forward?text={quote(t["share_txt"] + " " + SITE + ("en/testers/" if L == "en" else "testeri/"))}">Viber</a>
    </div>
  </div>
</section>
'''
    quotes = "" if not IZJAVE else f'''<section class="alt">
  <div class="wrap">
    <div class="label">{t["r_kicker"]}</div>
    <h2>{t["r_h2"]}</h2>
    <div class="quotes">{"".join(f'<figure class="spot"><blockquote>„{q}”</blockquote><figcaption><b>{n}</b>{v} · {m}</figcaption></figure>' for q, n, v, m in IZJAVE)}</div>
  </div>
</section>
'''
    def friend(n, logo, url, *opis):
        name = f'<a href="{url}">{n}</a>' if url else n
        return f'<article class="card friend spot"><img src="{up}assets/prijatelji/{logo}" alt="" width="112" height="112" loading="lazy"><div><h3>{name}</h3><p>{opis[L == "en"]}</p></div></article>'
    friends = "".join(friend(*p) for p in PRIJATELJI)
    faq = "".join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in t["faq"])
    news = t["news_path"].replace("en/", "") if L == "en" else t["news_path"]
    html = head(t, t["base"], t["title"], t["desc"], up, extra) + "\n" + header(t, up, t["home"], t["other"], t["nav"]) + f'''

<main id="glavno">
<section class="hero">
  <div class="topo" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-txt">
      <h1><span class="label">{t["kicker"]}</span> {t["h1"]}</h1>
      <p class="lead">{t["lead"]}</p>
      <div class="cta">
        {play_btn(t)}
        <a class="btn btn-ghost" href="#{t["f_id"]}">{t["more"]}</a>
      </div>
      {qr_card(t, up)}
    </div>
    <div class="hero-art">{scene(t, up)}</div>
  </div>
  <div class="wrap"><ul class="facts">{facts}</ul></div>
</section>

<section id="{t["f_id"]}">
  <div class="wrap">
    <div class="label">{t["f_kicker"]}</div>
    <h2>{t["f_h2"]}</h2>
    <p class="lead">{t["f_lead"]}</p>
    <div class="bento">{big}{small}</div>
  </div>
</section>

<section id="{t["s_id"]}" class="alt">
  <div class="wrap">
    <div class="label">{t["s_kicker"]}</div>
    <h2>{t["s_h2"]}</h2>
  </div>
  <div class="shots" tabindex="0" role="region" aria-label="{t["s_aria"]}">{shots}</div>
</section>

<section id="{t["z_id"]}" data-zajednica data-url="{SUPA_URL}" data-key="{SUPA_KEY}" hidden>
  <div class="wrap news-teaser">
    <div>
      <div class="label">{t["z_kicker"]}: <span data-broj></span></div>
      <h2>{t["z_h2"]}</h2>
      <p class="lead">{t["z_lead"]}</p>
    </div>
    <a class="btn btn-ghost" href="{t["z_href"]}">{t["z_link"]} {ic("arrow")}</a>
  </div>
</section>

<section class="band">
  <div class="topo" aria-hidden="true"></div>
  <div class="wrap split">
    <div>
      <div class="label">{t["c_kicker"]}</div>
      <h2>{t["c_h2"]}</h2>
      <p class="lead">{t["c_lead"]}</p>
      <p class="muted">{t["c_note"]}</p>
    </div>
    <img class="ridecard" src="{up}assets/slike/{L}-kartica.webp" alt="{t["c_alt"]}" width="656" height="820" loading="lazy">
  </div>
</section>

<section id="{t["p_id"]}">
  <div class="wrap">
    <div class="label">{t["p_kicker"]}</div>
    <h2>{t["p_h2"]}</h2>
    <div class="promise">{promise}</div>
    <div class="links">
      <a class="btn btn-ghost" href="{t["privacy"]}">{t["privacy_l"]}</a>
      <a class="btn btn-ghost" href="{t["delete"]}">{t["delete_l"]}</a>
    </div>
  </div>
</section>

{tester}
{quotes}<section class="alt">
  <div class="wrap news-teaser">
    <div>
      <div class="label">{t["n_kicker"]}</div>
      <h2>{t["n_h2"]}</h2>
      <p class="lead">{t["n_lead"]}</p>
    </div>
    <a class="btn btn-ghost" href="{news}">{t["n_link"]} {ic("arrow")}</a>
  </div>
</section>

<section id="{t["q_id"]}">
  <div class="wrap faq">
    <div class="label">{t["q_kicker"]}</div>
    <h2>{t["q_h2"]}</h2>
    {faq}
  </div>
</section>

<section id="{t["d_id"]}" class="alt">
  <div class="wrap">
    <div class="label">{t["d_kicker"]}</div>
    <h2>{t["d_h2"]}</h2>
    <div class="friends">{friends}<article class="card friend spot"><div><h3>{t["d_you"]}</h3><p>{t["d_you_p"]}</p><a class="btn btn-ghost" href="mailto:{MAIL}?subject={quote(t["d_subj"])}">{ic("mail")}{t["d_cta"]}</a></div></article></div>
  </div>
</section>

<section class="final">
  <div class="topo" aria-hidden="true"></div>
  <div class="wrap">
    <img class="final-logo" src="{up}assets/logo.svg" alt="" width="96" height="96">
    <h2>{t["end_h2"]}</h2>
    <p class="lead">{t["end_lead"] if PLAY_LIVE else t["end_lead_soon"]}</p>
    <div class="final-cta">{play_btn(t)}{qr_card(t, up)}</div>
  </div>
</section>
</main>

{footer(t, t["foot"], t["other"], t["home"])}
<script src="{up}assets/vrteska.js?v={V("vrteska.js")}" defer></script>
<script src="{up}assets/scena.js?v={V("scena.js")}" defer></script>
<script src="{up}assets/zajednica.js?v={V("zajednica.js")}" defer></script>
<script src="{up}assets/efekti.js?v={V("efekti.js")}" defer></script>
{f'<script src="{up}assets/prijava.js?v={V("prijava.js")}" defer></script>' if TESTER_FORM and not PLAY_LIVE else ""}
</body>
</html>
'''
    out = os.path.join(ROOT, t["base"], "index.html")
    open(out, "w", encoding="utf-8").write(html)

NEWS = {
 "sr": dict(path="novosti/", up="../", title="Šta je novo – ATV Offroad", desc="Novosti i izmene u aplikaciji ATV Offroad, po verzijama.",
   h1="Šta je <em>novo</em>", lead="Sve izmene u aplikaciji, od najnovije.", home="../", other="../en/whats-new/",
   foot=[("../rute/","Rute zajednice"),("../politika-privatnosti/","Politika privatnosti"),("../brisanje-naloga/","Brisanje naloga"),("../uslovi-koriscenja/","Uslovi korišćenja"),(f"mailto:{MAIL}","Kontakt")],
   nav=[("../#funkcije","Funkcije"),("../#slike","Slike")],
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
   nav=[("../#features","Features"),("../#screens","Screens")],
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
   contact_h="Kontakt", nav=[("../#funkcije","Funkcije"),("../#tester","Postani tester")],
   foot=[("../rute/","Rute zajednice"),("../politika-privatnosti/","Politika privatnosti"),("../brisanje-naloga/","Brisanje naloga"),("../uslovi-koriscenja/","Uslovi korišćenja"),("../novosti/","Šta je novo")]),
 "en": dict(path="en/press-kit/", up="../../", other="../../medijski-kit/", home="../",
   title="Press kit – ATV Offroad", desc="Logo, screenshots, description and contact for press, clubs and partners.",
   h1="Press <em>kit</em>", lead="Everything you need to write about ATV Offroad or share it with your club. Free to use.",
   short_h="In short", short="ATV Offroad is a free Android app for riding quads, side-by-sides and dirt bikes: trail recording, live group rides, trail pins and SOS with your location, even with no signal.",
   long_h="Longer description", long="The app is made by Replay Studio RS from Serbia, for riders who go where there is no road and no signal. A ride records with one tap and keeps going with the screen off. The crew sees each other live on the map, and pins warn about mud, breakdowns or hazards. No ads, no tracking, and location stays on the phone until the rider shares a route.",
   facts_h="Facts", facts=[("Platform","Android"),("Price","Free, no ads or subscription"),("Languages","Serbian and English"),("Status","Testing with riders, coming soon to Google Play"),("Made by","Replay Studio RS (Jovan Janković), Aranđelovac, Serbia")],
   logo_h="Logo and colours", logo_note="Don't alter or stretch the logo. On light backgrounds, put it on a dark tile.",
   shots_h="Screenshots", shots_note="Click an image for full size (780 × 1688).",
   contact_h="Contact", nav=[("../#features","Features"),("../#tester","Become a tester")],
   foot=[("../routes/","Community routes"),("../../politika-privatnosti/en/","Privacy policy"),("../delete-account/","Delete account"),("../terms/","Terms of use"),("../whats-new/","What's new")]),
}

def kit(L):
    t = dict(T[L]); k = KIT[L]; up = k["up"]; t["_up"] = up
    facts = "".join(f"<tr><th>{a}</th><td>{b}</td></tr>" for a, b in k["facts"])
    colors = "".join(f'<li><span style="background:{c}"></span><b>{n}</b><code>{c}</code></li>' for n, c in [("Amber","#f59e0b"),("Noć / Night","#09090b"),("Tekst / Text","#fafafa")])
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
