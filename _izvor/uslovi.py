# Pravi strane „Uslovi korišćenja” (sr) i „Terms of use” (en). Pokreće ga gen.py.
import os

S = {
 "sr": dict(path="uslovi-koriscenja/", up="../", lang="sr", other="../en/terms/", ol="en", home="../", nav="Jezik", foot="Podnožje",
  title="Uslovi korišćenja – ATV Offroad", desc="Uslovi korišćenja aplikacije ATV Offroad: bezbednost na terenu, odgovornost, javne rute i pravila zajednice.",
  h1="Uslovi <em>korišćenja</em>", meta="Važe od 26. decembra 2026.",
  key=["Aplikacija pomaže na terenu, ali ne zamenjuje tvoju procenu, opremu ni hitne službe.",
       "Za vožnju, put kojim ideš i poštovanje propisa odgovoran si ti.",
       "Ruta koju objaviš ostaje tvoja. Objavom nam dozvoljavaš da je prikazujemo drugim vozačima."],
  body=[
   ("Ko pruža aplikaciju", "<p>Aplikaciju ATV Offroad („aplikacija”, „mi”) razvija i održava Replay Studio RS, odnosno fizičko lice Jovan Janković iz Aranđelovca, Srbija. Korišćenjem aplikacije prihvataš ove uslove i <a href=\"../politika-privatnosti/\">Politiku privatnosti</a>. Ako se ne slažeš, nemoj da koristiš aplikaciju.</p>"),
   ("Bezbednost na terenu", "<ul><li>Off-road vožnja je opasna. Vozi u skladu sa svojim znanjem, stanjem vozila i uslovima na terenu, sa kacigom i zaštitnom opremom.</li><li>Ne rukuj telefonom dok voziš. Pin i ostale radnje radi kad staneš ili neka ih uradi suvozač.</li><li>Mapa, rute, pinovi i upozorenja mogu biti netačni, zastareli ili nepotpuni. Teren se menja, a GPS može da greši i po nekoliko desetina metara.</li><li>SOS poruka se šalje kao obična SMS poruka i zavisi od mobilne mreže, baterije i telefona. Aplikacija ne poziva hitne službe i ne garantuje da će poruka stići. U hitnom slučaju zovi <strong>112</strong>.</li><li>Upozorenja za zalazak sunca, gorivo i skretanje sa rute su pomoć, a ne garancija.</li></ul>"),
   ("Zakoni i tuđi posed", "<p>Sam proveravaš da li smeš da voziš određenim putem. Ruta u aplikaciji ne znači da je prolaz dozvoljen. Ne vozi kroz privatne posede bez dozvole, zaštićena područja, šume i puteve gde je saobraćaj vozila zabranjen.</p>"),
   ("Nalog", "<p>Za snimanje ruta nalog nije potreban. Za grupnu vožnju, objavu ruta i čuvanje u oblaku praviš besplatan nalog. Čuvaj lozinku i ne daj nalog drugima. Aplikacija je namenjena punoletnim vozačima.</p>"),
   ("Javne rute, pinovi i slike", "<p>Rute, nazivi, opisi, pinovi i slike koje objaviš ostaju tvoji. Objavom nam daješ besplatno, neisključivo pravo da ih čuvamo i prikazujemo drugim korisnicima u aplikaciji i svima na sajtu, i bez prijave, dok ih ne skloniš ili ne obrišeš nalog. Naziv javne rute možemo da izmenimo, a rutu da preporučimo. Objavljuj samo ono što si stvarno vozio i što ne krši tuđa prava. Slike treba da budu tvoje i da pokazuju mesto. Ne objavljuj lica ljudi ni tablice bez njihovog pristanka. Sliku koja nema veze sa mestom možemo da obrišemo. Važe <a href=\"../politika-privatnosti/#pravila\">pravila zajednice</a>: sadržaj koji ih krši sklanjamo, a ponovljeno kršenje znači zabranu objavljivanja ili gašenje naloga.</p>"),
   ("Grupna vožnja", "<p>U grupnoj sobi tvoja trenutna pozicija se vidi samo članovima te sobe. Kod sobe deli samo sa ljudima sa kojima voziš. Pozicija drugih vozača može da kasni ili da se ne osvežava kad nema signala.</p>"),
   ("Aplikacija je besplatna", "<p>Aplikaciju dajemo besplatno i „takvu kakva jeste”. Trudimo se da radi pouzdano, ali ne garantujemo da će uvek biti dostupna, bez grešaka ili prilagođena tvojoj nameni. Možemo da menjamo, dodajemo ili uklanjamo funkcije.</p>"),
   ("Odgovornost", "<p>U meri koju zakon dozvoljava, ne odgovaramo za povrede, štetu na vozilu ili imovini, kazne, gubitak podataka ni drugu štetu nastalu vožnjom ili oslanjanjem na podatke iz aplikacije. Ovo ne ograničava odgovornost koju zakon ne dozvoljava da se isključi.</p>"),
   ("Mape", "<p>Podloge mape daju OpenStreetMap saradnici, CyclOSM, OpenTopoMap i Esri, a reljef na sajtu Mapzen, pod njihovim uslovima. Podaci © OpenStreetMap saradnici.</p>"),
   ("Izmene i pravo", "<p>Ako promenimo uslove, ažuriraćemo datum na vrhu ove strane, a o većim izmenama obavestićemo te u aplikaciji. Na ove uslove primenjuje se pravo Republike Srbije.</p>"),
   ("Kontakt", "<p>Pitanja i primedbe: <a href=\"mailto:{MAIL}\">{MAIL}</a>.</p>"),
  ],
  foot_links=[("../","Početna"),("../rute/","Rute zajednice"),("../politika-privatnosti/","Politika privatnosti"),("../brisanje-naloga/","Brisanje naloga"),("mailto:{MAIL}","Kontakt")]),
 "en": dict(path="en/terms/", up="../../", lang="en", other="../../uslovi-koriscenja/", ol="sr", home="../", nav="Language", foot="Footer",
  title="Terms of use – ATV Offroad", desc="Terms of use for the ATV Offroad app: safety on the trail, responsibility, public routes and community rules.",
  h1="Terms <em>of use</em>", meta="Effective 26 December 2026.",
  key=["The app helps on the trail, but it does not replace your judgement, your gear or the emergency services.",
       "You are responsible for how you ride, where you ride and for following the law.",
       "Routes you publish stay yours. By publishing, you let us show them to other riders."],
  body=[
   ("Who provides the app", "<p>The ATV Offroad app (“the app”, “we”) is developed and maintained by Replay Studio RS, that is, the individual Jovan Janković of Aranđelovac, Serbia. By using the app you accept these terms and the <a href=\"../../politika-privatnosti/en/\">Privacy policy</a>. If you do not agree, do not use the app.</p>"),
   ("Safety on the trail", "<ul><li>Off-road riding is dangerous. Ride within your skill, your vehicle's condition and the conditions on the ground, with a helmet and protective gear.</li><li>Do not handle your phone while riding. Drop pins and use other features when stopped, or let a passenger do it.</li><li>The map, routes, pins and warnings can be wrong, outdated or incomplete. Terrain changes, and GPS can be off by tens of metres.</li><li>The SOS message is sent as an ordinary text message and depends on the mobile network, the battery and the phone. The app does not call emergency services and does not guarantee the message arrives. In an emergency, call <strong>112</strong>.</li><li>Sunset, fuel and off-route warnings are an aid, not a guarantee.</li></ul>"),
   ("Laws and private land", "<p>It is up to you to check whether you may ride a given track. A route in the app does not mean passage is allowed. Do not ride through private land without permission, protected areas, forests or tracks closed to vehicles.</p>"),
   ("Account", "<p>You do not need an account to record routes. Group rides, publishing routes and cloud storage need a free account. Keep your password safe and do not share your account. The app is meant for adult riders.</p>"),
   ("Public routes, pins and photos", "<p>Routes, names, descriptions, pins and photos you publish stay yours. By publishing, you give us a free, non-exclusive right to store them and show them to other users in the app and to anyone on the website, without signing in, until you remove them or delete your account. We may change the name of a public route and recommend the route. Publish only what you actually rode and what does not infringe anyone's rights. Photos should be your own and show the place. Do not publish people's faces or number plates without their consent. We may delete a photo that has nothing to do with the place. The <a href=\"../../politika-privatnosti/en/#rules\">community rules</a> apply: content that breaks them is removed, and repeated breaches mean a publishing ban or account closure.</p>"),
   ("Group rides", "<p>In a group room your live position is visible only to members of that room. Share the room code only with people you ride with. Other riders' positions can lag or stop updating when there is no signal.</p>"),
   ("The app is free", "<p>We provide the app free of charge and “as is”. We work to keep it reliable, but we do not guarantee it will always be available, error-free or fit for your particular purpose. We may change, add or remove features.</p>"),
   ("Liability", "<p>To the extent the law allows, we are not liable for injury, damage to vehicles or property, fines, loss of data or other harm arising from riding or from relying on data in the app. This does not limit any liability that cannot be excluded by law.</p>"),
   ("Maps", "<p>Map tiles are provided by OpenStreetMap contributors, CyclOSM, OpenTopoMap and Esri, and the website relief by Mapzen, under their own terms. Data © OpenStreetMap contributors.</p>"),
   ("Changes and governing law", "<p>If we change these terms, we will update the date at the top of this page and tell you about major changes in the app. These terms are governed by the law of the Republic of Serbia.</p>"),
   ("Contact", "<p>Questions and feedback: <a href=\"mailto:{MAIL}\">{MAIL}</a>.</p>"),
  ],
  foot_links=[("../","Home"),("../routes/","Community routes"),("../../politika-privatnosti/en/","Privacy policy"),("../delete-account/","Delete account"),("mailto:{MAIL}","Contact")]),
}

def terms(L, ROOT, SITE, MAIL, css_v):
    s = S[L]; up = s["up"]
    key = "".join(f"<p>{k}</p>" for k in s["key"])
    body = "\n".join(f"<h2>{h}</h2>\n{b}" for h, b in s["body"]).replace("{MAIL}", MAIL)
    foot = " ".join(f'<a href="{h}">{t}</a>' for h, t in s["foot_links"]).replace("{MAIL}", MAIL)
    html = f'''<!DOCTYPE html>
<html lang="{L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{s["title"]}</title>
<meta name="description" content="{s["desc"]}">
<link rel="canonical" href="{SITE}{s["path"]}">
<link rel="alternate" hreflang="sr" href="{SITE}uslovi-koriscenja/">
<link rel="alternate" hreflang="en" href="{SITE}en/terms/">
<meta name="theme-color" content="#09090b">
<link rel="icon" type="image/png" href="{up}assets/favicon.png?v=3">
<link rel="stylesheet" href="{up}assets/sajt.css?v={css_v}">
</head>
<body>
<script>if([11,0,1].includes(new Date().getMonth()))document.documentElement.classList.add("zima")</script>
<header class="top">
  <div class="wrap">
    <a class="brand" href="{s["home"]}"><img src="{up}assets/logo.svg" alt="" width="34" height="34"><span class="atv">ATV</span> <b>OFFROAD</b></a>
    <nav class="nav" aria-label="{s["nav"]}"><a class="lang" href="{s["other"]}" hreflang="{s["ol"]}" lang="{s["ol"]}">{s["ol"].upper()}</a></nav>
  </div>
</header>
<main class="doc">
<div class="label">ATV Offroad · Replay Studio RS</div>
<h1>{s["h1"]}</h1>
<p class="muted doc-meta">{s["meta"]}</p>
<div class="box key sum">{key}</div>
{body}
</main>
<footer>
  <div class="wrap foot">
    <span>© 2026 ATV Offroad · Replay Studio RS · Jovan Janković, Aranđelovac</span>
    <nav aria-label="{s["foot"]}">{foot}</nav>
  </div>
</footer>
</body>
</html>
'''
    d = os.path.join(ROOT, s["path"]); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html)
