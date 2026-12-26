# Strane „Preuzmi”, „Staze za kvad” i kratke strane za linkove rute i sobe (sr i en). Pokreće ga gen.py.
# Strane za link (r/, soba/) otvara telefon bez aplikacije; sa aplikacijom link ide pravo u nju (App Links).
import hashlib, json, os, re

APK = "atv-offroad.apk"

GET = {
 "sr": dict(path="preuzmi/", title="Preuzmi ATV Offroad", desc="Preuzimanje i instalacija aplikacije ATV Offroad za testere.",
  h1="Preuzmi <em>aplikaciju</em>", lead="Verzija za testere, pre izlaska na Google Play. Otvori ovu stranu na Android telefonu.",
  btn="Preuzmi za Android", small="Verzija {v} · {mb} MB",
  steps=[("Preuzmi", "Klikni dugme iznad i sačekaj da se fajl preuzme. Ako telefon pita da li da ga zadrži, potvrdi."),
         ("Dozvoli instalaciju", "Otvori preuzeti fajl. Telefon prvi put traži dozvolu za instalaciju iz pregledača: uključi je i vrati se nazad."),
         ("Instaliraj", "Klikni „Instaliraj”. Ako Google Play Protect ponudi proveru aplikacije, slobodno je pusti.")],
  body=[("Zašto telefon upozorava?", "<p>Android tako radi za svaku aplikaciju koja ne dolazi iz prodavnice. Aplikaciju preuzimaj samo sa ove strane, <strong>atvoffroad.rs/preuzmi</strong>.</p>"),
        ("Nova verzija", "<p>Aplikacija se ne ažurira sama. Kad izađe nova verzija, preuzmi je ovde i instaliraj preko stare. Rute i podešavanja ostaju.</p>"),
        ("Kad aplikacija izađe na Google Play", "<p>Možda ćeš morati da obrišeš ovu verziju pre nego što instaliraš onu sa Google Play-a. Zato se prijavi na nalog u aplikaciji, da ti rute ostanu sačuvane u oblaku.</p>"),
        ("Nešto ne radi?", '<p>Piši na <a href="mailto:{mail}">{mail}</a> i napiši koji telefon imaš.</p>')]),
 "en": dict(path="en/download/", title="Download ATV Offroad", desc="Download and install the ATV Offroad app for testers.",
  h1="Download <em>the app</em>", lead="The tester version, before the Google Play launch. Open this page on your Android phone.",
  btn="Download for Android", small="Version {v} · {mb} MB",
  steps=[("Download", "Tap the button above and wait for the file. If your phone asks whether to keep it, confirm."),
         ("Allow the install", "Open the downloaded file. The first time, your phone asks for permission to install from the browser: turn it on and go back."),
         ("Install", "Tap “Install”. If Google Play Protect offers to scan the app, let it.")],
  body=[("Why does my phone warn me?", "<p>Android does this for every app that does not come from a store. Download the app only from this page, <strong>atvoffroad.rs/en/download</strong>.</p>"),
        ("New versions", "<p>The app does not update itself. When a new version is out, download it here and install it over the old one. Your routes and settings stay.</p>"),
        ("When the app launches on Google Play", "<p>You may have to remove this version before installing the one from Google Play. Sign in to an account in the app so your routes stay saved in the cloud.</p>"),
        ("Something not working?", '<p>Write to <a href="mailto:{mail}">{mail}</a> and tell us which phone you have.</p>')]),
}

# Izvori: MUP preko Paragraf Lex (avgust 2026), Zakon o šumama čl. 51, JP NP Fruška gora i JP NP Tara.
_Z = "https://www.paragraf.rs/dnevne-vesti/250826/250826-vest6.html"
_F = "https://www.dnevnik.rs/lat/novi-sad/ne-igrajte-sa-zakonom-sumi-voznja-kvadova-motora-na-fruskoj-gori-moze-vas-skupo-kostati-2025-06-05"
_K = "https://npkopaonik.rs/en/atv-trail/"
_ZL = "https://www.zlatibor.org.rs/sr/sta-raditi/aktivni-odmor/Kvadovi-i-cetvorotockasi/"
_FN = "https://www.novosti.rs/srbija/vesti/1216343/kvadovima-nije-mesto-fruskoj-gori-odrzan-sastanak-predstavnika-nacionalnog-parka-ljubitelja-cetvorotockasa"
_T = "https://www.politika.rs/sr/clanak/500174/Na-Tari-poceli-da-kaznjavaju-bahate-vozace-kvadova"
TRAILS = {
 "sr": dict(path="staze-za-kvad/", title="Staze za kvad u Srbiji: gde smeš da voziš – ATV Offroad",
  desc="Gde u Srbiji smeš da voziš kvad, koja ti dozvola treba, šta važi u šumi i nacionalnim parkovima i kako da nađeš proverenu stazu.",
  h1="Staze za kvad <em>u Srbiji</em>", lead="Gde smeš da voziš, šta ti treba i kako da nađeš stazu koju je neko već prošao.",
  key=["Registrovan kvad sme na javni put. Van puta voziš samo tamo gde je to dozvoljeno.",
       "U šumi voziš samo putevima koji su namenjeni vozilima.",
       "Nacionalni parkovi imaju svoja, stroža pravila."],
  body=[
   ("Gde smeš da voziš", f'''<ul>
<li><strong>Javni put.</strong> Registrovan kvad može da učestvuje u saobraćaju na javnim putevima, i u naseljenim mestima (<a href="{_Z}">objašnjenje MUP-a</a>). Kvad sa zelenim tablicama vodi se kao traktor ili radna mašina, pa za njega važe ta pravila i ne sme na auto-put.</li>
<li><strong>Šuma.</strong> Zakon o šumama, član 51, zabranjuje „kretanje motornim vozilima izvan puteva koji su za to namenjeni, osim za službene potrebe” (<a href="{_F}">Dnevnik</a>).</li>
<li><strong>Nacionalni parkovi.</strong> Tara je najavila prekršajne prijave za vožnju van puteva i staza koje su za to namenjene (<a href="{_T}">Politika</a>), a uprava Fruške gore je podnosila krivične prijave (<a href="{_F}">Dnevnik</a>). Pre polaska pitaj upravu parka.</li>
<li><strong>Privatan posed.</strong> Livada, njiva i voćnjak imaju vlasnika. Pitaj pre nego što prođeš.</li>
</ul>'''),
   ("Gde se vozi: Kopaonik, Zlatibor, Tara, Fruška gora", f'''<table class="stack"><thead><tr><th>Planina</th><th>Šta se zna</th></tr></thead><tbody>
<tr><td data-l="Planina">Kopaonik</td><td data-l="Šta se zna">Nacionalni park ima obeleženu ATV stazu, dugu oko 13 km. Kretanje van nje je strogo zabranjeno. Mapu za telefon daje <a href="{_K}">uprava parka</a>.</td></tr>
<tr><td data-l="Planina">Zlatibor</td><td data-l="Šta se zna">Turistička organizacija navodi vožnje do Tornika, zlatiborskih jezera, Semegnjeva i Čigote, a kvad može i da se iznajmi u centru (<a href="{_ZL}">Zlatibor</a>).</td></tr>
<tr><td data-l="Planina">Tara</td><td data-l="Šta se zna">Nacionalni park. Samo putevi i staze koji su za to namenjeni, uz prijave za ostale (<a href="{_T}">Politika</a>).</td></tr>
<tr><td data-l="Planina">Fruška gora</td><td data-l="Šta se zna">Nacionalni park. Na sastanku sa vozačima u martu 2023. uprava je rekla da je vožnja van javnih puteva protivzakonita, a uređena staza je tada bila samo predlog (<a href="{_FN}">Novosti</a>).</td></tr>
</tbody></table>
<p>Za druge planine pitaj lokalnu turističku organizaciju ili šumsku upravu pre polaska.</p>'''),
   ("Dozvola i kaciga", f'''<p>Prema <a href="{_Z}">objašnjenju MUP-a</a>:</p>
<table class="stack"><thead><tr><th>Vozilo</th><th>Kategorija</th></tr></thead><tbody>
<tr><td data-l="Vozilo">Laki četvorocikl (do 350 kg i 45 km/h)</td><td data-l="Kategorija">AM ili B</td></tr>
<tr><td data-l="Vozilo">Teški četvorocikl (do 400 kg i 15 kW)</td><td data-l="Kategorija">B1 ili B</td></tr>
<tr><td data-l="Vozilo">Kvad registrovan kao traktor ili radna mašina</td><td data-l="Kategorija">F</td></tr>
</tbody></table>
<p>Vozač i putnik nose zakopčanu homologovanu kacigu, osim kad vozilo ima ugrađenu kabinu.</p>'''),
   ("Kako da nađeš stazu", '''<ol>
<li><strong>Pogledaj Zajednicu u aplikaciji.</strong> Vozači objavljuju rute koje su stvarno prošli, sa dužinom, usponom i težinom. „Najbliže meni” ih ređa po udaljenosti.</li>
<li><strong>Proveri da li je prohodna.</strong> Uz rutu stoji poslednja ocena vozača: prohodno ili nije, i kog dana.</li>
<li><strong>Pogledaj pinove.</strong> Blato, rampa, izvor i opasna mesta su označeni na ruti.</li>
<li><strong>Skini mapu pre polaska.</strong> U brdima često nema signala, a offline mapa radi i bez njega.</li>
</ol>
<p>Ruta u aplikaciji pokazuje kuda je neko prošao. Ne znači da je prolaz svuda dozvoljen, pa proveri znakove i rampe na terenu.</p>'''),
   ("Šta poneti", '''<ul>
<li>Kacigu, rukavice i čizme</li>
<li>Vitlo ili sajlu i traku za drvo</li>
<li>Alat i komplet za gume</li>
<li>Vodu, prvu pomoć i punu bateriju u telefonu</li>
<li>Bar još jednog vozača. Ako ideš sam, javi nekom kuda si krenuo i kad se vraćaš.</li>
</ul>'''),
   ("Čuvaj staze", '<p>Ostani na tragu, uspori pored ljudi i životinja, zatvori kapiju za sobom i ponesi svoje smeće. Staze se zatvaraju zbog onih koji to ne rade.</p><p>Kako da izabereš aplikaciju: <a href="../aplikacija-za-kvad/">Aplikacija za kvad</a>.</p>')],
  note="Tekst je informativan i nije pravni savet. Propisi se menjaju, pa pre puta proveri važeća pravila. Provereno 26. decembra 2026.",),
 "en": dict(path="en/atv-trails-serbia/", title="ATV trails in Serbia: where you can ride – ATV Offroad",
  desc="Where you can legally ride a quad in Serbia, which licence you need, the rules in forests and national parks, and how to find a proven trail.",
  h1="ATV trails <em>in Serbia</em>", lead="Where you can ride, what you need and how to find a trail someone has already ridden.",
  key=["A registered quad may use public roads. Off the road, ride only where it is allowed.",
       "In forests, stay on roads meant for vehicles.",
       "National parks have their own, stricter rules."],
  body=[
   ("Where you can ride", f'''<ul>
<li><strong>Public roads.</strong> A registered quad may use public roads, including in towns (<a href="{_Z}">Interior Ministry explanation, in Serbian</a>). A quad with green plates counts as a tractor or work machine, follows those rules and may not use motorways.</li>
<li><strong>Forests.</strong> Article 51 of the Forest Act bans driving motor vehicles off the roads meant for them, except for official purposes (<a href="{_F}">Dnevnik, in Serbian</a>).</li>
<li><strong>National parks.</strong> Tara has announced misdemeanour charges for riding off designated roads and trails (<a href="{_T}">Politika, in Serbian</a>), and the Fruška gora park authority has filed criminal complaints (<a href="{_F}">Dnevnik</a>). Ask the park before you go.</li>
<li><strong>Private land.</strong> Meadows, fields and orchards have owners. Ask before you cross.</li>
</ul>'''),
   ("Where people ride: Kopaonik, Zlatibor, Tara, Fruška gora", f'''<table class="stack"><thead><tr><th>Mountain</th><th>What is known</th></tr></thead><tbody>
<tr><td data-l="Mountain">Kopaonik</td><td data-l="What is known">The national park has a marked ATV trail, about 13 km long. Leaving it is strictly prohibited. The <a href="{_K}">park authority</a> offers a map for your phone.</td></tr>
<tr><td data-l="Mountain">Zlatibor</td><td data-l="What is known">The tourist board lists rides to Tornik, the Zlatibor lakes, Semegnjevo and Čigota, and you can rent a quad in the centre (<a href="{_ZL}">Zlatibor, in Serbian</a>).</td></tr>
<tr><td data-l="Mountain">Tara</td><td data-l="What is known">National park. Designated roads and trails only, with charges for riding elsewhere (<a href="{_T}">Politika, in Serbian</a>).</td></tr>
<tr><td data-l="Mountain">Fruška gora</td><td data-l="What is known">National park. At a meeting with riders in March 2023 the authority said riding off public roads is illegal, and a dedicated trail was only a proposal at the time (<a href="{_FN}">Novosti, in Serbian</a>).</td></tr>
</tbody></table>
<p>For other mountains, ask the local tourist board or forest office before you go.</p>'''),
   ("Licence and helmet", f'''<p>According to the <a href="{_Z}">Interior Ministry</a>:</p>
<table class="stack"><thead><tr><th>Vehicle</th><th>Category</th></tr></thead><tbody>
<tr><td data-l="Vehicle">Light quad (up to 350 kg and 45 km/h)</td><td data-l="Category">AM or B</td></tr>
<tr><td data-l="Vehicle">Heavy quad (up to 400 kg and 15 kW)</td><td data-l="Category">B1 or B</td></tr>
<tr><td data-l="Vehicle">Quad registered as a tractor or work machine</td><td data-l="Category">F</td></tr>
</tbody></table>
<p>The rider and passenger wear a fastened, approved helmet, unless the vehicle has a built-in cabin.</p>'''),
   ("How to find a trail", '''<ol>
<li><strong>Look in the app's Community.</strong> Riders publish routes they actually rode, with distance, climb and difficulty. “Nearest to me” sorts them by distance.</li>
<li><strong>Check that it is passable.</strong> Each route shows the latest rider report: passable or not, and on which day.</li>
<li><strong>Look at the pins.</strong> Mud, gates, springs and dangerous spots are marked on the route.</li>
<li><strong>Download the map first.</strong> There is often no signal in the hills, and the offline map works without it.</li>
</ol>
<p>A route in the app shows where someone rode. It does not mean access is allowed everywhere, so check the signs and gates on site.</p>'''),
   ("What to bring", '''<ul>
<li>Helmet, gloves and boots</li>
<li>A winch or cable and a tree strap</li>
<li>Tools and a tyre repair kit</li>
<li>Water, first aid and a full phone battery</li>
<li>At least one more rider. If you go alone, tell someone where you are going and when you will be back.</li>
</ul>'''),
   ("Look after the trails", '<p>Stay on the track, slow down near people and animals, close gates behind you and take your rubbish home. Trails get closed because of those who don’t.</p><p>How to choose an app: <a href="../atv-gps-app/">ATV GPS app</a>.</p>')],
  note="This page is for information and is not legal advice. Rules change, so check what applies before you travel. Checked on 26 December 2026.",),
}

# Poređenje: samo ono što piše u zvaničnom opisu svake aplikacije, provereno 26. 12. 2026. Kad se nešto promeni, prvo proveri izvor.
_WL = "https://apps.apple.com/us/app/-/id432102730"
_ST = "https://apps.apple.com/al/app/id6744456909"
_OX = "https://play.google.com/store/apps/details?id=onxmaps.offroad&amp;hl=en_US"
_WT = "https://www.wildtrack.life/en/trail-navigation-app"
APPS = {
 "sr": dict(path="aplikacija-za-kvad/", title="Aplikacija za kvad: mapa staza i GPS bez interneta – ATV Offroad",
  desc="Kako da izabereš aplikaciju za kvad: offline mapa, snimanje staze, grupna vožnja i SOS. Poređenje ATV Offroad, Wikiloc, Stracks, WildTrack i onX.",
  h1="Aplikacija <em>za kvad</em>", lead="ATV Offroad je besplatna Android aplikacija iz Srbije, sa mapom staza za kvad, side-by-side i enduro. Snima vožnju, radi bez interneta i pokazuje ekipu uživo.",
  key=["Za vožnju po Srbiji traži offline mapu, jer u brdima često nema signala.",
       "ATV Offroad je u testiranju i još nije na Google Play-u. Do izlaska je dobijaš kao tester.",
       "Ako imaš iPhone, uzmi jednu od ostalih iz tabele."],
  body=[
   ("Šta aplikacija za kvad treba da ima", '''<ul>
<li><strong>Mapu koja radi bez interneta.</strong> Skineš je kod kuće za kraj u koji ideš.</li>
<li><strong>Snimanje sa ugašenim ekranom.</strong> Telefon je u džepu, a trag se beleži.</li>
<li><strong>Povratak istim putem.</strong> Kad zalutaš, vratiš se svojim tragom.</li>
<li><strong>Oznake na terenu.</strong> Blato, rampa, gorivo, izvor i mesto za vitlo.</li>
<li><strong>SOS sa koordinatama.</strong> SMS prolazi i kad interneta nema, ako ima mreže za poruke.</li>
<li><strong>GPX.</strong> Da rutu preneseš iz druge aplikacije ili u nju.</li>
</ul>'''),
   ("Poređenje aplikacija", f'''<table class="stack"><thead><tr><th>Aplikacija</th><th>Za koga je</th><th>Dobro je da znaš</th></tr></thead><tbody>
<tr><td data-l="Aplikacija"><strong>ATV Offroad</strong></td><td data-l="Za koga je">Kvad, side-by-side i enduro, na srpskom i engleskom</td><td data-l="Dobro je da znaš">Besplatna, bez reklama, offline mapa, grupna vožnja, SOS i servisna knjižica. Samo Android, još u testiranju, pa je javnih ruta za sada malo.</td></tr>
<tr><td data-l="Aplikacija"><a href="{_WL}">Wikiloc</a></td><td data-l="Za koga je">Sve aktivnosti u prirodi</td><td data-l="Dobro je da znaš">Ima i staze za kvad u Srbiji. Offline mape su besplatne, a navigacija po ruti traži Premium.</td></tr>
<tr><td data-l="Aplikacija"><a href="{_ST}">Stracks</a></td><td data-l="Za koga je">Enduro, kvad i 4x4</td><td data-l="Dobro je da znaš">Sam pravi kružnu rutu po stazama. Osnovna verzija je besplatna, uz pretplatu za više.</td></tr>
<tr><td data-l="Aplikacija"><a href="{_WT}">WildTrack</a></td><td data-l="Za koga je">Motocikl, enduro i 4x4</td><td data-l="Dobro je da znaš">GPX navigacija, offline mape i praćenje grupe. Osnovno je besplatno.</td></tr>
<tr><td data-l="Aplikacija"><a href="{_OX}">onX Offroad</a></td><td data-l="Za koga je">Vozači u Americi</td><td data-l="Dobro je da znaš">U opisu se navode mape za SAD, pa za Srbiju nije pravi izbor.</td></tr>
</tbody></table>
<p>Podaci o drugim aplikacijama su iz njihovih zvaničnih opisa, provereni 26. decembra 2026. ATV Offroad je naša aplikacija, pa uzmi to u obzir.</p>'''),
   ("Koju da uzmeš", '''<ul>
<li><strong>Voziš kvad po Srbiji, sa ekipom i Android telefonom:</strong> ATV Offroad.</li>
<li><strong>Hoćeš što više već objavljenih ruta:</strong> Wikiloc.</li>
<li><strong>Hoćeš da ti aplikacija sama sastavi krug:</strong> Stracks.</li>
</ul>
<p>Možeš i da ih kombinuješ: rutu izvezi kao GPX i uvezi je u ATV Offroad.</p>'''),
   ("Pre prve vožnje", '<p>Pogledaj <a href="../staze-za-kvad/">gde u Srbiji smeš da voziš kvad</a>. Ruta u bilo kojoj aplikaciji ne znači da je prolaz dozvoljen.</p>')],
  note="Tekst piše Jovan Janković, autor aplikacije ATV Offroad."),
 "en": dict(path="en/atv-gps-app/", title="ATV GPS app for Serbia: offline trail map – ATV Offroad",
  desc="How to choose an ATV app: offline map, ride recording, group rides and SOS. ATV Offroad compared with Wikiloc, Stracks, WildTrack and onX.",
  h1="ATV <em>GPS app</em>", lead="ATV Offroad is a free Android app from Serbia with a trail map for quads, side-by-sides and dirt bikes. It records your ride, works offline and shows your crew live.",
  key=["For riding in Serbia, look for an offline map. There is often no signal in the hills.",
       "ATV Offroad is in testing and not on Google Play yet. Until launch you get it as a tester.",
       "If you have an iPhone, pick one of the other apps in the table."],
  body=[
   ("What an ATV app should have", '''<ul>
<li><strong>A map that works offline.</strong> Download the area at home before you go.</li>
<li><strong>Recording with the screen off.</strong> The phone stays in your pocket and the track is saved.</li>
<li><strong>Back the way you came.</strong> If you get lost, follow your own track back.</li>
<li><strong>Trail markers.</strong> Mud, gates, fuel, springs and winch points.</li>
<li><strong>SOS with coordinates.</strong> A text can get through without internet, as long as there is network for messages.</li>
<li><strong>GPX.</strong> To move routes between apps.</li>
</ul>'''),
   ("App comparison", f'''<table class="stack"><thead><tr><th>App</th><th>Who it is for</th><th>Good to know</th></tr></thead><tbody>
<tr><td data-l="App"><strong>ATV Offroad</strong></td><td data-l="Who it is for">Quads, side-by-sides and dirt bikes, in Serbian and English</td><td data-l="Good to know">Free, no ads, offline map, group rides, SOS and a service log. Android only and still in testing, so there are few public routes for now.</td></tr>
<tr><td data-l="App"><a href="{_WL}">Wikiloc</a></td><td data-l="Who it is for">All outdoor activities</td><td data-l="Good to know">Has quad trails in Serbia too. Offline maps are free, following a route needs Premium.</td></tr>
<tr><td data-l="App"><a href="{_ST}">Stracks</a></td><td data-l="Who it is for">Enduro, quads and 4x4</td><td data-l="Good to know">Builds a loop on trails for you. The basic version is free, with a subscription for more.</td></tr>
<tr><td data-l="App"><a href="{_WT}">WildTrack</a></td><td data-l="Who it is for">Motorcycles, enduro and 4x4</td><td data-l="Good to know">GPX navigation, offline maps and group tracking. The core is free.</td></tr>
<tr><td data-l="App"><a href="{_OX}">onX Offroad</a></td><td data-l="Who it is for">Riders in the US</td><td data-l="Good to know">Its listing describes maps for the US, so it is not the right pick for Serbia.</td></tr>
</tbody></table>
<p>Details of other apps come from their official listings, checked on 26 December 2026. ATV Offroad is our own app, so keep that in mind.</p>'''),
   ("Which one to pick", '''<ul>
<li><strong>You ride a quad in Serbia with friends and an Android phone:</strong> ATV Offroad.</li>
<li><strong>You want as many published routes as possible:</strong> Wikiloc.</li>
<li><strong>You want the app to build a loop for you:</strong> Stracks.</li>
</ul>
<p>You can also combine them: export a route as GPX and import it into ATV Offroad.</p>'''),
   ("Before your first ride", '<p>Check <a href="../atv-trails-serbia/">where you can ride a quad in Serbia</a>. A route in any app does not mean access is allowed.</p>')],
  note="Written by Jovan Janković, the author of ATV Offroad."),
}
GUIDES = [(TRAILS, "2026-12-21"), (APPS, "2026-12-26")]  # (tekst, dan prve objave)
CHECKED = "2026-12-26"  # dan poslednje prave izmene sadržaja, ne objave

# Link koji aplikacija deli: /soba/?k=<kod>. Strana ne prikazuje ništa o sobi.
OPEN = {"soba/": ("Grupna vožnja", "Group ride", "Drugar te zove u sobu za grupnu vožnju. Otvori je u aplikaciji ATV Offroad.", "A friend invited you to a group ride room. Open it in the ATV Offroad app.")}

# Moj nalog i ruta (/r/?id=<ruta>): sadržaj crta assets/nalog/*.js posle prijave; bez nje se o ruti ne vidi ništa.
ACC = {"sr": dict(title="Moj nalog – ATV Offroad", desc="Tvoje rute iz aplikacije ATV Offroad: pregled na mapi, GPX, crtanje i objava.", rules="politika-privatnosti/#pravila"),
       "en": dict(title="My account – ATV Offroad", desc="Your ATV Offroad routes: view on the map, GPX, drawing and publishing.", rules="politika-privatnosti/en/#rules")}
LIST = {"sr": dict(path="rute/", title="Rute zajednice – ATV Offroad", desc="Javne ture koje su vozači snimili i objavili u aplikaciji ATV Offroad.",
          h1="Rute zajednice", lead="Ture koje su vozači snimili i objavili. Pogledaj ih ovde, a vozi ih iz aplikacije."),
        "en": dict(path="en/routes/", title="Community routes – ATV Offroad", desc="Public rides that riders recorded and published in the ATV Offroad app.",
          h1="Community routes", lead="Rides that riders recorded and published. Browse them here, ride them from the app.")}
NOJS = '<noscript><p class="n-empty">Za ovu stranu uključi JavaScript. / This page needs JavaScript.</p></noscript>'
INTENT = r'''<script>
// Android otvara link pravo u aplikaciji; dugme to radi i kad je link otvoren u pregledaču.
if (/Android/i.test(navigator.userAgent)) document.getElementById('otvori').href =
  'intent://' + location.host + location.pathname + location.search.replace(/[^\w?=&-]/g, '') +
  '#Intent;scheme=https;package=com.atv.offroad;S.browser_fallback_url=' + encodeURIComponent(location.origin + '/preuzmi/') + ';end';
</script>'''
TOAST = '<div id="javi" class="n-toast" role="status"></div>'


def modules(root, f):
    """Svi moduli koje fajl f uvozi, i oni posredni, sa verzijom u adresi. Bez verzije pregledač posle objave
    meša nov fajl sa starim iz keša (važi 10 minuta), uvoz pukne i strana ostane prazna."""
    seen = []
    def walk(f):
        for d in re.findall(r"^import [^;]*?from '(\.[^']+)'", open(os.path.join(root, f), encoding="utf-8").read(), re.M):
            d = os.path.normpath(os.path.join(os.path.dirname(f), d))
            if d not in seen: seen.append(d); walk(d)
    walk(f)
    return {d: d + "?v=" + hashlib.sha1(open(os.path.join(root, d), "rb").read()).hexdigest()[:8] for d in seen}


def importmap(mods, up):
    # Mora da stoji pre svih modulepreload i module oznaka.
    return '<script type="importmap">' + json.dumps({"imports": {up + d: up + v for d, v in mods.items()}}) + "</script>"


def preload(root, name, up):
    """Svi moduli strane odmah: inače pregledač tek iz jednog fajla saznaje za sledeći, pa čeka u četiri kruga."""
    mods = modules(root, f"assets/nalog/{name}.js")
    return importmap(mods, up) + '\n<link rel="preconnect" href="https://wsqmrljxrkhwsvngzzvx.supabase.co" crossorigin>\n' + "\n".join(f'<link rel="modulepreload" href="{up}{v}">' for v in mods.values())


def admin(root):
    """admin/index.html se piše ručno; generator u njemu osvežava samo spisak verzija."""
    fp = os.path.join(root, "admin/index.html"); h = open(fp, encoding="utf-8").read()
    h, n = re.subn(r'<script type="importmap">.*?</script>', lambda _: importmap(modules(root, "admin/index.html"), "../"), h)
    assert n == 1, "admin/index.html nema importmap"
    open(fp, "w", encoding="utf-8").write(h)

def _save(root, path, html):
    d = os.path.join(root, path); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html)


def pages(L, t, up_of, g):
    """g: modul gen (head, header, footer, konstante)."""
    root, mail = g["ROOT"], g["MAIL"]
    # Preuzmi
    p = GET[L]; up = up_of(p["path"]); t["_up"] = up
    alts = (GET["sr"]["path"], GET["en"]["path"]); other = up + (alts[1] if L == "sr" else alts[0]); home = up + t["base"]
    foot = [(home + h if not h.startswith(("mailto:", "../")) else (up + h[3:] if h.startswith("../") else h), l) for h, l in t["foot"]]
    apk = os.path.join(root, APK)
    if os.path.exists(apk):
        size = f"{os.path.getsize(apk) / 1e6:.1f}"
        small = p["small"].format(v=g["APP_VERSION"], mb=size.replace(".", ",") if L == "sr" else size)
        steps = "".join(f'<li class="spot"><b>{i}</b><div><strong>{a}</strong><span>{b}</span></div></li>' for i, (a, b) in enumerate(p["steps"], 1))
        body = "".join(f"<h2>{a}</h2>{b.format(mail=mail)}" for a, b in p["body"])
        _save(root, p["path"], g["head"](t, p["path"], p["title"], p["desc"], up, '<meta name="robots" content="noindex">\n', alts) + "\n" + g["header"](t, up, home, other, []) + f'''
<main id="glavno" class="doc">
<div class="label">ATV Offroad</div>
<h1>{p["h1"]}</h1>
<p class="lead">{p["lead"]}</p>
<div class="cta"><a class="btn btn-play" href="{up}{APK}?v={g["APP_VERSION"]}" download="{APK}">{g["ic"]("phone")}<span><small>{small}</small>{p["btn"]}</span></a></div>
<ol class="steps">{steps}</ol>
{body}
</main>
{g["footer"](t, foot, other, home)}
</body>
</html>
''')
    # Tekstovi za pretragu: staze i aplikacija za kvad
    for G, first in GUIDES:
        p = G[L]; up = up_of(p["path"]); t["_up"] = up
        alts = (G["sr"]["path"], G["en"]["path"]); other = up + (alts[1] if L == "sr" else alts[0]); home = up + t["base"]
        foot = [(home + h if not h.startswith(("mailto:", "../")) else (up + h[3:] if h.startswith("../") else h), l) for h, l in t["foot"]]
        key = "".join(f"<p>{x}</p>" for x in p["key"]); body = "".join(f"<h2>{a}</h2>{b}" for a, b in p["body"])
        ld = {"@context": "https://schema.org", "@type": "Article", "headline": p["title"].split(" – ")[0], "description": p["desc"], "inLanguage": L,
              "datePublished": first, "dateModified": CHECKED, "mainEntityOfPage": g["SITE"] + p["path"], "image": f'{g["SITE"]}assets/og-{L}.jpg',
              "author": {"@type": "Person", "name": "Jovan Janković"}, "publisher": {"@type": "Organization", "name": "Replay Studio RS"}}
        ld = f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n'
        _save(root, p["path"], g["head"](dict(t, og_title=p["title"].split(" – ")[0], og_desc=p["desc"]), p["path"], p["title"], p["desc"], up, ld, alts) + "\n" + g["header"](t, up, home, other, [(home + h, l) for h, l in t["nav"]]) + f'''
<main id="glavno" class="doc">
<div class="label">ATV Offroad</div>
<h1>{p["h1"]}</h1>
<p class="lead">{p["lead"]}</p>
<div class="box key sum">{key}</div>
{body}
<p class="muted">{p["note"]}</p>
<p style="margin-top:32px">{g["play_btn"](t, home=home)}</p>
</main>
{g["footer"](t, foot, other, home)}
</body>
</html>
''')


def _assets(up, g):
    return f'''<link rel="stylesheet" href="{up}assets/leaflet/leaflet.css">
<link rel="stylesheet" href="{up}assets/nalog/nalog.css?v={g["V"]("nalog/nalog.css")}">
<script defer src="{up}assets/leaflet/leaflet.js"></script>
'''


def account(L, t, g):
    p = ACC[L]; path = g["ACCT"][L][0]; up = "../" * path.count("/"); t["_up"] = up
    alts = (g["ACCT"]["sr"][0], g["ACCT"]["en"][0]); other = up + alts[1 if L == "sr" else 0]; home = up + t["base"]
    foot = [(home + h if not h.startswith(("mailto:", "../")) else (up + h[3:] if h.startswith("../") else h), l) for h, l in t["foot"]]
    _save(g["ROOT"], path, g["head"](t, path, p["title"], p["desc"], up, '<meta name="robots" content="noindex">\n' + _assets(up, g), alts) + "\n" + g["header"](t, up, home, other, []) + f'''
<main id="glavno" class="n-page"><div id="nalog" data-up="{up}" data-rules="{up}{p["rules"]}"></div>{NOJS}</main>
{TOAST}
{preload(g["ROOT"], "nalog", up)}
<script type="module" src="{up}assets/nalog/nalog.js?v={g["V"]("nalog/nalog.js")}"></script>
{g["footer"](t, foot, other, home)}
</body>
</html>
''')


def community(L, t, g):
    p = LIST[L]; path = p["path"]; up = "../" * path.count("/"); t["_up"] = up
    alts = (LIST["sr"]["path"], LIST["en"]["path"]); other = up + alts[1 if L == "sr" else 0]; home = up + t["base"]
    foot = [(home + h if not h.startswith(("mailto:", "../")) else (up + h[3:] if h.startswith("../") else h), l) for h, l in t["foot"]]
    _save(g["ROOT"], path, g["head"](t, path, p["title"], p["desc"], up, '<meta name="robots" content="noindex">\n' + _assets(up, g), alts) + "\n" + g["header"](t, up, home, other, []) + f'''
<main id="glavno" class="n-page"><div id="rute-uvod"><h1>{p["h1"]}</h1><p class="n-lead">{p["lead"]}</p></div>
<div id="rute" data-up="{up}"></div>{NOJS}</main>
{TOAST}
{preload(g["ROOT"], "rute", up)}
<script type="module" src="{up}assets/nalog/rute.js?v={g["V"]("nalog/rute.js")}"></script>
{g["footer"](t, foot, other, home)}
</body>
</html>
''')


def route_page(g):
    up = "../"
    _save(g["ROOT"], "r/", f'''<!DOCTYPE html>
<html lang="sr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ruta – ATV Offroad</title>
<meta name="description" content="Drugar ti je poslao rutu. Otvori je u aplikaciji ATV Offroad.">
<meta name="robots" content="noindex">
<meta property="og:title" content="Ruta – ATV Offroad">
<meta property="og:description" content="Drugar ti je poslao rutu. Otvori je u aplikaciji ATV Offroad.">
<meta property="og:image" content="https://atvoffroad.rs/assets/og-sr.jpg">
<meta name="theme-color" content="#09090b">
<link rel="icon" type="image/png" href="../assets/favicon.png?v=3">
<link rel="stylesheet" href="../assets/sajt.css?v={g["V"]("sajt.css")}">
{_assets(up, g)}<script>// jezik poslednje otvorene strane sajta; ko prvi put dođe preko linka dobija jezik pregledača
var j;try{{j=localStorage.getItem('atv_jezik')}}catch(e){{}}if(j?j==='en':!/^(sr|hr|bs|me|cnr|sh)/i.test(navigator.language))document.documentElement.lang='en';
function jezik(l){{try{{localStorage.setItem('atv_jezik',l)}}catch(e){{}}location.reload()}}</script>
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="../"><img src="../assets/logo.svg" alt="" width="34" height="34"><span class="atv">ATV</span> <b>OFFROAD</b></a>
<nav class="nav"><a class="acct samo-sr" href="../nalog/">{g["ic"]("user")}Moj nalog</a><a class="acct samo-en" href="../en/account/">{g["ic"]("user")}My account</a><button type="button" class="lang samo-sr" lang="en" aria-label="English" onclick="jezik('en')">EN</button><button type="button" class="lang samo-en" lang="sr" aria-label="Srpski" onclick="jezik('sr')">SR</button></nav></div></header>
<main class="n-page">
<div id="uvod">
<h1><span class="samo-sr">Ruta za tebe</span><span class="samo-en">A route for you</span></h1>
<p class="lead"><span class="samo-sr">Drugar ti je poslao rutu. Otvori je u aplikaciji ATV Offroad, ili se prijavi i pogledaj je ovde.</span><span class="samo-en">A friend sent you a route. Open it in the ATV Offroad app, or sign in and view it here.</span></p>
<div class="cta"><a class="btn btn-play" id="otvori" href="../preuzmi/"><span class="samo-sr">Otvori u aplikaciji</span><span class="samo-en">Open in the app</span></a>
<a class="btn btn-ghost samo-sr" href="../preuzmi/">Nemam aplikaciju</a><a class="btn btn-ghost samo-en" href="../en/download/">Get the app</a></div>
</div>
<div id="ruta"></div>{NOJS}
</main>
{TOAST}
{INTENT}
{preload(g["ROOT"], "ruta", "../")}
<script type="module" src="../assets/nalog/ruta.js?v={g["V"]("nalog/ruta.js")}"></script>
</body>
</html>
''')


def open_pages(root, css):
    for path, (hs, he, ps, pe) in OPEN.items():
        _save(root, path, f'''<!DOCTYPE html>
<html lang="sr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{hs} – ATV Offroad</title>
<meta name="description" content="{ps}">
<meta name="robots" content="noindex">
<meta property="og:title" content="{hs} – ATV Offroad">
<meta property="og:description" content="{ps}">
<meta property="og:image" content="https://atvoffroad.rs/assets/og-sr.jpg">
<meta name="theme-color" content="#09090b">
<link rel="icon" type="image/png" href="../assets/favicon.png?v=3">
<link rel="stylesheet" href="../assets/sajt.css?v={css}">
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="../"><img src="../assets/logo.svg" alt="" width="34" height="34"><span class="atv">ATV</span> <b>OFFROAD</b></a></div></header>
<main class="doc nf">
<div class="label">ATV Offroad</div>
<h1>{hs}</h1>
<p class="lead">{ps} <span lang="en">{pe}</span></p>
<div class="cta"><a class="btn btn-play" id="otvori" href="../preuzmi/">Otvori u aplikaciji · Open</a>
<a class="btn btn-ghost" href="../preuzmi/">Nemam aplikaciju</a> <a class="btn btn-ghost" href="../en/download/" lang="en">Get the app</a></div>
</main>
{INTENT}
</body>
</html>
''')
