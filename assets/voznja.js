// Živa mapa na vrhu početne: vožnja uz Bukulju na pravoj mapi, sa istom tablom i dugmadima kao u aplikaciji.
// Put je staza iz OpenStreetMap-a, u tačkama mape (zum 15) od njenog starta: [x, y, visina u metrima].
const PUT = [[229.1,-34.7,400],[234.6,-37.3,399],[240.1,-41.8,398],[244.3,-47.6,397],[248.6,-53.3,396],[253.7,-58.3,396],[259.2,-62.9,396],[264.8,-67.4,397],[270.3,-72.0,398],[275.8,-76.5,399],[281.4,-81.1,400],[286.4,-86.2,402],[290.5,-90.6,403],[294.6,-95.6,403],[298.4,-101.1,404],[303.1,-106.2,404],[307.4,-110.9,406],[312.3,-115.0,407],[316.8,-119.8,409],[319.3,-125.3,411],[321.0,-131.3,413],[320.9,-137.4,415],[320.9,-144.0,415],[320.3,-150.4,416],[320.1,-156.8,416],[322.9,-162.6,416],[327.3,-167.1,418],[332.7,-170.2,419],[339.2,-172.9,419],[342.9,-178.2,419],[339.5,-183.1,417],[334.8,-187.7,414],[330.4,-192.3,410],[326.1,-198.0,406],[320.7,-202.4,402],[314.3,-203.1,400],[308.0,-201.5,398],[301.9,-202.4,396],[296.5,-206.6,395],[290.2,-207.5,393],[283.8,-208.5,391],[277.3,-209.7,389],[271.2,-211.0,388],[265.0,-212.4,386],[259.3,-214.4,383],[253.7,-216.7,381],[247.9,-218.5,378],[241.4,-221.3,375],[235.4,-225.1,372],[229.4,-226.7,370],[224.1,-229.5,367],[218.0,-231.2,365],[211.8,-232.1,363],[204.7,-231.4,361],[198.9,-229.8,360],[193.0,-227.6,359],[189.0,-223.1,359],[183.3,-220.7,358],[177.3,-221.8,358],[170.9,-218.9,357],[166.5,-214.4,356],[164.8,-208.2,356],[159.0,-205.3,356],[153.0,-203.5,356],[152.9,-210.3,356],[157.0,-216.1,358],[158.7,-223.0,360],[160.4,-230.0,362],[165.0,-234.8,364],[171.0,-238.6,364],[177.0,-242.4,364],[183.0,-246.2,364],[189.0,-250.0,364],[194.0,-255.1,364],[199.0,-260.2,365],[204.1,-265.2,366],[208.5,-269.3,367],[213.1,-273.2,368],[217.8,-277.2,368],[222.5,-281.1,369],[227.1,-285.0,370],[233.9,-287.3,370],[239.8,-288.9,371],[246.1,-290.9,372],[251.3,-295.1,373],[255.3,-299.6,375],[259.1,-304.4,377],[263.9,-308.9,379],[271.0,-309.6,381],[277.1,-309.9,383],[283.0,-310.7,384],[289.5,-309.6,385],[283.7,-313.7,387],[279.6,-318.4,388],[282.4,-323.7,390],[288.6,-327.3,392],[294.9,-330.6,394],[300.1,-333.9,396],[305.3,-337.2,398],[310.5,-340.4,400],[314.5,-344.9,402],[318.2,-349.7,405],[321.9,-354.6,407],[325.6,-359.4,410],[330.5,-362.9,412],[335.3,-366.5,414],[340.2,-370.1,416],[345.0,-373.6,418],[350.3,-378.4,421],[355.2,-383.6,423],[360.3,-386.9,425],[365.5,-389.9,427],[370.8,-393.0,429],[376.0,-396.0,432],[381.6,-398.3,435],[387.4,-400.4,438],[392.5,-404.9,442],[396.2,-410.3,444],[396.7,-416.8,446],[394.9,-423.0,448],[396.0,-430.4,450],[400.6,-434.8,452],[405.9,-437.8,454],[411.7,-441.8,457],[416.7,-445.3,459],[422.0,-448.8,461],[427.3,-452.4,463],[432.0,-456.2,465],[438.1,-459.2,468],[444.0,-461.9,470],[449.2,-465.1,472],[454.3,-468.8,473],[449.2,-473.7,472],[443.7,-477.6,471],[438.8,-481.3,470],[434.0,-486.5,470],[438.8,-491.0,471],[445.2,-493.9,474],[450.2,-497.4,476],[455.2,-501.1,479],[459.4,-505.7,481],[463.6,-510.3,484],[468.2,-514.6,487],[472.8,-519.0,490],[476.7,-524.5,492],[478.5,-530.5,494],[479.9,-536.5,496],[481.0,-542.4,497],[481.9,-548.8,498],[480.8,-555.7,498],[477.1,-561.2,498],[475.6,-568.0,499],[481.8,-570.3,501],[487.9,-572.2,505],[495.2,-570.6,511],[501.2,-570.0,515],[507.4,-570.1,519],[512.2,-575.2,522],[518.1,-578.9,525],[523.7,-582.2,527],[527.9,-577.8,529],[529.7,-571.5,532],[531.3,-565.2,535],[534.1,-559.8,537],[536.7,-553.7,540],[541.1,-548.0,543],[543.7,-541.9,545],[548.3,-536.7,548],[553.5,-533.3,551],[559.7,-532.2,553],[562.3,-525.6,556],[567.3,-530.1,560],[573.6,-528.4,563],[579.5,-527.2,568],[583.6,-521.7,572],[590.4,-522.7,576],[594.4,-527.6,579],[599.1,-531.4,581],[604.7,-533.9,582],[610.3,-536.4,583],[615.5,-539.5,584],[620.8,-542.2,585],[626.5,-544.5,586],[632.1,-546.8,588],[638.4,-546.3,591],[643.8,-543.7,595],[649.6,-539.7,601],[655.7,-536.0,608],[661.1,-533.4,612],[666.5,-530.7,616],[673.3,-528.7,622],[680.1,-526.8,627],[687.2,-525.7,632],[693.3,-526.0,636],[699.5,-526.3,637],[706.3,-528.5,637],[711.3,-531.8,637],[718.0,-533.2,637],[724.1,-532.3,638],[730.1,-531.9,640],[736.2,-532.2,642],[742.3,-532.5,643],[748.8,-535.5,644],[754.5,-538.4,645],[761.2,-539.2,646],[760.8,-532.2,649],[759.3,-525.6,652],[758.3,-518.5,655],[757.3,-511.4,661],[756.5,-504.4,667],[756.9,-498.3,672],[757.9,-492.1,677],[758.1,-485.0,682],[758.0,-477.8,687],[755.9,-471.2,690],[751.9,-466.2,691],[745.7,-463.4,692],[738.5,-464.6,692]];
const METARA = 3.42; // metara po tački mape na zumu 15 i ovoj širini
const MAPA = [-30, -1033], POZADINA = [-1565, -1203]; // gornji levi ugao slike in.webp i out.webp
const BRZINA = 38; // tačaka mape u sekundi

const box = document.querySelector('[data-voznja]');
if (box) {
  const hero = box.closest('.hero'), ekran = box.querySelector('.ekran'), pozadina = hero.querySelector('.h-mapa');
  const $ = (s) => box.querySelector(s), v = {};
  for (const el of box.querySelectorAll('[data-v]')) v[el.dataset.v] = el;
  const svet = box.querySelectorAll('.svet'), igla = $('.ja svg'), pauza = $('.d-pauza'), pin = $('.d-pin'), poruka = $('.d-poruka');
  const platna = [$('canvas'), hero.querySelector('.h-trag')].map((c) => ({ c, g: c.getContext('2d') }));
  const mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const duz = [0];
  for (let i = 1; i < PUT.length; i++) duz.push(duz[i - 1] + Math.hypot(PUT[i][0] - PUT[i - 1][0], PUT[i][1] - PUT[i - 1][1]));
  const kraj = duz.at(-1);
  const na = (d) => {
    d = Math.max(0, Math.min(kraj, d));
    let i = duz.findIndex((x) => x >= d); i = Math.max(1, i);
    const k = (d - duz[i - 1]) / (duz[i] - duz[i - 1] || 1), a = PUT[i - 1], b = PUT[i];
    return { i, x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, h: a[2] + (b[2] - a[2]) * k };
  };
  // mekši pravac i nagib: gleda malo unazad i malo unapred
  const nagib = (d) => { const a = na(d - 25), b = na(d + 25); return { ugao: Math.atan2(b.x - a.x, a.y - b.y) * 180 / Math.PI, posto: (b.h - a.h) / (50 * METARA) * 100 }; };

  let d = kraj * (mirno ? 0.7 : 0.5), stanje = mirno ? 'pauza' : 'vozi', vidi = false, pre = 0, kraju = 0, tajmer;
  const pinovi = [];
  const drugari = [...box.querySelectorAll('.drug')].map((el) => ({ el, za: +el.dataset.za }));

  let s = 1, W = 390, H = 844, X = 0, Y = 0;
  const mera = () => {
    const r = ekran.getBoundingClientRect(), h = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = ekran.clientWidth; H = ekran.clientHeight; s = r.width / W;
    X = r.left - h.left + r.width / 2; Y = r.top - h.top + r.height * 0.52;
    [[W, H, s], [h.width, h.height, 1]].forEach(([w, hh, k], i) => {
      const { c } = platna[i]; c.width = w * k * dpr; c.height = hh * k * dpr; platna[i].k = k * dpr;
    });
    crtaj(performance.now());
  };

  function trag({ g, c, k }, cx, cy, mapa, p, sirina, boja) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
    g.setTransform(k, 0, 0, k, 0, 0); g.lineJoin = g.lineCap = 'round';
    g.beginPath();
    for (let i = 0; i < p.i; i++) g.lineTo(cx + (PUT[i][0] - p.x) * mapa, cy + (PUT[i][1] - p.y) * mapa);
    g.lineTo(cx, cy);
    g.lineWidth = sirina * 1.9; g.strokeStyle = 'rgba(9,9,11,.75)'; g.stroke();
    g.lineWidth = sirina; g.strokeStyle = boja; g.stroke();
  }

  function crtaj(t) {
    const p = na(d), n = nagib(d), cx = W / 2, cy = H * 0.52;
    for (const el of svet) el.style.transform = `translate3d(${cx - p.x}px,${cy - p.y}px,0)`;
    trag(platna[0], cx, cy, 1, p, 5.5, '#f5a524');
    if (pozadina.offsetWidth) {
      pozadina.style.transform = `translate3d(${X - (p.x - POZADINA[0]) * s}px,${Y - (p.y - POZADINA[1]) * s}px,0) scale(${s})`;
      trag(platna[1], X, Y, s, p, 5, 'rgba(245,165,36,.75)');
    }
    igla.style.transform = `rotate(${n.ugao}deg)`;
    for (const f of drugari) { const q = na(d + f.za); f.el.style.transform = `translate(${q.x}px,${q.y}px)`; }
    const km = d * METARA / 1000, vozi = stanje === 'vozi', sek = km / 24 * 3600;
    v.speed.textContent = vozi ? Math.round(Math.max(9, 27 - Math.abs(n.posto) * 0.7 + Math.sin(t / 900) * 3)) : 0;
    v.dist.textContent = km.toFixed(2); v.alt.textContent = Math.round(p.h);
    v.time.textContent = `${String(Math.floor(sek / 60)).padStart(2, '0')}:${String(Math.floor(sek % 60)).padStart(2, '0')}`;
    v.nagib.textContent = `${n.posto > 0.5 ? '+' : ''}${Math.round(n.posto)}%`;
    v.nagib.parentElement.className = n.posto > 0.5 ? 'gore' : n.posto < -0.5 ? 'dole' : '';
  }

  function stavi(novo) {
    stanje = novo; box.dataset.stanje = novo;
    pauza.setAttribute('aria-pressed', String(novo === 'pauza'));
    pauza.lastElementChild.textContent = novo === 'pauza' ? pauza.dataset.nastavi : pauza.dataset.pauza;
    crtaj(performance.now()); pokreni();
  }
  function zavrsi() { kraju = performance.now(); stavi('kraj'); }
  function nova() { d = 0; for (const el of pinovi.splice(0)) el.remove(); stavi('vozi'); }

  let radi = false;
  function korak(t) {
    if (!vidi || document.hidden || stanje === 'pauza') { radi = false; return; }
    const dt = Math.min(t - pre, 60) / 1000; pre = t;
    if (stanje === 'vozi') { d += dt * BRZINA; if (d >= kraj) { d = kraj; zavrsi(); } else crtaj(t); }
    else if (t - kraju > 6000 && !mirno && !box.contains(document.activeElement)) nova();
    requestAnimationFrame(korak);
  }
  function pokreni() { if (!radi && vidi && stanje !== 'pauza') { radi = true; pre = performance.now(); requestAnimationFrame(korak); } }

  pauza.addEventListener('click', () => stavi(stanje === 'pauza' ? 'vozi' : 'pauza'));
  $('.d-kraj').addEventListener('click', () => { zavrsi(); $('.d-nova').focus({ preventScroll: true }); });
  $('.d-nova').addEventListener('click', () => { nova(); pauza.focus({ preventScroll: true }); });
  pin.addEventListener('click', () => {
    const p = na(d), el = $('.d-uzor').cloneNode(true);
    el.hidden = false; el.style.left = `${p.x}px`; el.style.top = `${p.y}px`;
    svet[1].append(el); pinovi.push(el);
    poruka.classList.add('ima'); clearTimeout(tajmer); tajmer = setTimeout(() => poruka.classList.remove('ima'), 2200);
  });

  new ResizeObserver(mera).observe(hero);
  addEventListener('load', mera); // fontovi i slike mogu da pomere telefon
  new IntersectionObserver(([e]) => { vidi = e.isIntersecting; pokreni(); }, { threshold: 0.15 }).observe(box);
  document.addEventListener('visibilitychange', pokreni);
  stavi(stanje); box.classList.add('spremno');
}

// Ekrani aplikacije: korak koji je na sredini prozora pali svoj ekran u telefonu, a traka pored njega se boji.
{
  const put = document.querySelector('[data-koraci]');
  if (put) {
    const koraci = [...put.querySelectorAll('.korak')], ekrani = [...put.querySelectorAll('.k-ekran')], traka = put.querySelector('.k-traka i');
    const gledaj = () => {
      const sred = innerHeight * 0.55;
      let n = koraci.findLastIndex((k) => k.getBoundingClientRect().top < sred); n = Math.max(0, n);
      koraci.forEach((k, i) => k.classList.toggle('sad', i === n));
      ekrani.forEach((e, i) => e.classList.toggle('sad', i === n));
      const r = put.querySelector('.k-lista').getBoundingClientRect();
      traka.style.transform = `scaleY(${Math.max(0, Math.min(1, (sred - r.top) / r.height))})`;
    };
    let ceka = false;
    addEventListener('scroll', () => { if (!ceka) { ceka = true; requestAnimationFrame(() => { ceka = false; gledaj(); }); } }, { passive: true });
    addEventListener('resize', gledaj); gledaj();
  }
}

// Dugme za preuzimanje na dnu telefona: kad žive mape više nema na ekranu, pa do prijave.
{
  const traka = document.querySelector('.dno'), od = document.querySelector('.hero'), prijava = document.getElementById('tester');
  if (traka && od && prijava) {
    const vidi = new Map();
    const io = new IntersectionObserver((l) => {
      for (const e of l) vidi.set(e.target, e.isIntersecting || (e.target === prijava && e.boundingClientRect.top < 0));
      const ima = !vidi.get(od) && !vidi.get(prijava);
      traka.classList.toggle('ima', ima); traka.inert = !ima;
    });
    io.observe(od); io.observe(prijava);
  }
}
