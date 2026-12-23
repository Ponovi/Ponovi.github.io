// Pravi _izvor/gen.py iz atv-mapa/src/constants.js: ne menjaj ovde.
import { t } from './i18n.js';
const ICON = {
  siren: [null, '<path d="M7 18v-6a5 5 0 1 1 10 0v6"></path><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"></path><path d="M21 12h1"></path><path d="M18.5 4.5 18 5"></path><path d="M2 12h1"></path><path d="M12 2v1"></path><path d="m4.929 4.929.707.707"></path><path d="M12 12v6"></path>'],
  binoculars: [null, '<path d="M10 10h4"></path><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"></path><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"></path><path d="M22 16H2"></path><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"></path><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"></path>'],
  trendingUp: [null, '<path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path>'],
  shoppingBasket: [null, '<path d="m15 11-1 9"></path><path d="m19 11-4-7"></path><path d="M2 11h20"></path><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"></path><path d="M4.5 15.5h15"></path><path d="m5 11 4-7"></path><path d="m9 11 1 9"></path>'],
  wrench: [null, '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path>'],
  squareParking: [null, '<path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16"></path><rect width="18" height="18" x="3" y="3" rx="2"></rect>'],
  droplet: [null, '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"></path>'],
  flame: [null, '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"></path>'],
  towerControl: [null, '<path d="M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z"></path><path d="M8 13v9"></path><path d="M16 22v-9"></path><path d="m9 6 1 7"></path><path d="m15 6-1 7"></path><path d="M12 6V2"></path><path d="M13 2h-2"></path>'],
  signpost: [null, '<path d="M12 13v8"></path><path d="M12 3v3"></path><path d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"></path>'],
  fence: [null, '<path d="M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"></path><path d="M6 8h4"></path><path d="M6 18h4"></path><path d="m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"></path><path d="M14 8h4"></path><path d="M14 18h4"></path><path d="m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"></path>'],
  cable: [null, '<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"></path><path d="M17 21v-2"></path><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"></path><path d="M21 21v-2"></path><path d="M3 5V3"></path><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"></path><path d="M7 5V3"></path>'],
  trendingDown: [null, '<path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path>'],
  mountain: [null, '<path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"></path>'],
  stone: [null, '<path d="M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6-4a4 4 0 0 0 1.576-4.592l-2-6a4 4 0 0 0-2.53-2.53z"></path><path d="M11.99 22 14 12l7.822 3.184"></path><path d="M14 12 8.47 2.302"></path>'],
  treePine: [null, '<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"></path><path d="M12 22v-3"></path>'],
  triangleRight: [null, '<path d="M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z"></path>'],
  tractor: [null, '<path d="m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20"></path><path d="M16 18h-5"></path><path d="M18 5a1 1 0 0 0-1 1v5.573"></path><path d="M3 4h8.129a1 1 0 0 1 .99.863L13 11.246"></path><path d="M4 11V4"></path><path d="M7 15h.01"></path><path d="M8 10.1V4"></path><circle cx="18" cy="18" r="2"></circle><circle cx="7" cy="15" r="5"></circle>'],
  lifeBuoy: [null, '<circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24"></path><path d="m14.83 9.17 4.24-4.24"></path><path d="m14.83 14.83 4.24 4.24"></path><path d="m9.17 14.83-4.24 4.24"></path><circle cx="12" cy="12" r="4"></circle>'],
  linkBroken: [null, '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"></path><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"></path><path d="M17 20v2"></path><path d="M2 7h2"></path><path d="M20 17h2"></path><path d="M7 2v2"></path>'],
  thermometer: [null, '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0"></path>'],
  fuel: [null, '<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"></path><path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"></path><path d="M2 21h13"></path><path d="M3 9h11"></path>'],
  gauge: [null, '<path d="m12 14 4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path>'],
  cog: [null, '<path d="M11 10.27 7 3.34"></path><path d="m11 13.73-4 6.93"></path><path d="M12 22v-2"></path><path d="M12 2v2"></path><path d="M14 12h8"></path><path d="m17 20.66-1-1.73"></path><path d="m17 3.34-1 1.73"></path><path d="M2 12h2"></path><path d="m20.66 17-1.73-1"></path><path d="m20.66 7-1.73 1"></path><path d="m3.34 17 1.73-1"></path><path d="m3.34 7 1.73 1"></path><circle cx="12" cy="12" r="2"></circle><circle cx="12" cy="12" r="8"></circle>'],
  coffee: [null, '<path d="M10 2v2"></path><path d="M14 2v2"></path><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"></path><path d="M6 2v2"></path>'],
  utensils: [null, '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"></path>'],
  croissant: [null, '<path d="M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487"></path><path d="M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132"></path><path d="M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42"></path><path d="M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14"></path><path d="M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676"></path>'],
  truck: [null, '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path><path d="M15 18H9"></path><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path><circle cx="17" cy="18" r="2"></circle><circle cx="7" cy="18" r="2"></circle>'],
  waves: [null, '<path d="M2 12q2.5 2 5 0t5 0 5 0 5 0"></path><path d="M2 19q2.5 2 5 0t5 0 5 0 5 0"></path><path d="M2 5q2.5 2 5 0t5 0 5 0 5 0"></path>'],
  castle: [null, '<path d="M10 5V3"></path><path d="M14 5V3"></path><path d="M15 21v-3a3 3 0 0 0-6 0v3"></path><path d="M18 3v8"></path><path d="M18 5H6"></path><path d="M22 11H2"></path><path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"></path><path d="M6 3v8"></path>'],
  cross: [null, '<path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"></path>'],
  tombstone: [null, '<path d="M11 10h2"></path><path d="M19 21V10a7 7 0 0 0-14 0v11"></path><path d="M2 21h20"></path><path d="M9 14h6"></path>'],
};

// presetIcons: opis -> sopstvena ikonica. Pin sa drugim (ručno upisanim) opisom ima ikonicu tipa.
// Kod goriva su i stari opisi „Prodavnica / piće” i „Vulkanizer / servis”, da stari pinovi dobiju pravu ikonicu.
export const PIN_TYPES = {
  blato: {
    label: t("Blato / Voda"),
    short: t("BLATO"),
    color: '#a16207',
    presets: ['Duboko blato', 'Duboka bara / potok', 'Klizav kolotrag', 'Močvaran teren'],
    presetIcons: {
      'Duboka bara / potok': ICON.waves,
      'Klizav kolotrag': ICON.tractor,
    },
    svg: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>'
  },
  kvar: {
    label: t("Kvar / Pomoć"),
    short: t("KVAR"),
    color: '#d9402c',
    presets: ['Probušena guma', 'Pukao kaiš', 'Pregrevanje / hladnjak', 'Ostao bez goriva'],
    presetIcons: {
      'Probušena guma': ICON.lifeBuoy,
      'Pukao kaiš': ICON.linkBroken,
      'Pregrevanje / hladnjak': ICON.thermometer,
      'Ostao bez goriva': ICON.fuel,
    },
    svg: '<path d="M7 18v-6a5 5 0 1 1 10 0v6"></path><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"></path><path d="M21 12h1"></path><path d="M18.5 4.5 18 5"></path><path d="M2 12h1"></path><path d="M12 2v1"></path><path d="m4.929 4.929.707.707"></path><path d="M12 12v6"></path>'
  },
  vidikovac: {
    label: t("Vidikovac / Kamp"),
    short: t('VIDIK.'),
    color: '#16a34a',
    presets: ['Odličan vidikovac', 'Mesto za pauzu / vatru', 'Lovačka čeka', 'Raskrsnica staza'],
    presetIcons: {
      'Mesto za pauzu / vatru': ICON.flame,
      'Lovačka čeka': ICON.towerControl,
      'Raskrsnica staza': ICON.signpost,
    },
    svg: '<path d="M10 10h4"></path><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"></path><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"></path><path d="M22 16H2"></path><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"></path><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"></path>'
  },
  opasnost: {
    label: t("Prepreka / Opasno"),
    short: t("OPASNO"),
    color: '#ea580c',
    presets: ['Palo drvo preko puta', 'Odron / kamenje', 'Duboka jaruga', 'Opasan bočni nagib'],
    presetIcons: {
      'Palo drvo preko puta': ICON.treePine,
      'Odron / kamenje': ICON.stone,
      'Opasan bočni nagib': ICON.triangleRight,
    },
    svg: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
  },
  gorivo: {
    label: t("Gorivo / Pumpa"),
    short: t("GORIVO"),
    color: '#ca8a04',
    presets: ['Benzinska pumpa', 'Pumpa radi 0–24', 'Gorivo kod meštana'],
    presetIcons: {
      'Prodavnica / piće': ICON.shoppingBasket,
      'Vulkanizer / servis': ICON.wrench,
    },
    svg: '<line x1="3" y1="22" x2="15" y2="22"/><line x1="4" y1="9" x2="14" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/>'
  },
  prodavnica: {
    label: t("Prodavnica / Piće"),
    short: t("RADNJA"),
    color: '#db2777',
    presets: ['Seoska prodavnica', 'Kafana / piće', 'Hrana / roštilj', 'Pekara'],
    presetIcons: {
      'Kafana / piće': ICON.coffee,
      'Hrana / roštilj': ICON.utensils,
      'Pekara': ICON.croissant,
    },
    svg: '<path d="m15 11-1 9"></path><path d="m19 11-4-7"></path><path d="M2 11h20"></path><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"></path><path d="M4.5 15.5h15"></path><path d="m5 11 4-7"></path><path d="m9 11 1 9"></path>'
  },
  servis: {
    label: t("Vulkanizer / Servis"),
    short: t("SERVIS"),
    color: '#4f46e5',
    presets: ['Vulkanizer', 'Moto servis', 'Kompresor za gume', 'Delovi'],
    presetIcons: {
      'Vulkanizer': ICON.lifeBuoy,
      'Kompresor za gume': ICON.gauge,
      'Delovi': ICON.cog,
    },
    svg: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path>'
  },
  izvor: {
    label: t("Izvor / Pijaća voda"),
    short: t("IZVOR"),
    color: '#0284c7',
    presets: ['Izvor pijaće vode', 'Planinski potok', 'Česma pored puta', 'Voda za pranje hladnjaka'],
    presetIcons: {
      'Izvor pijaće vode': ICON.droplet,
      'Česma pored puta': ICON.droplet,
      'Voda za pranje hladnjaka': ICON.droplet,
    },
    svg: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>'
  },
  rampa: {
    label: t("Rampa / Privatno"),
    short: t("RAMPA"),
    color: '#9333ea',
    presets: ['Zaključana šumska rampa', 'Privatni posed', 'Zarasla slepa staza', 'Psi čuvari / tor'],
    presetIcons: {
      'Privatni posed': ICON.fence,
    },
    svg: '<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>'
  },
  vitlo: {
    label: t("Vitlo / Hard uspon"),
    short: t("VITLO"),
    color: '#e11d48',
    presets: ['Obavezno vitlo', 'Ekstremno strm uspon', 'Kamenjar / stene', 'Opasan spust'],
    presetIcons: {
      'Obavezno vitlo': ICON.cable,
      'Kamenjar / stene': ICON.mountain,
      'Opasan spust': ICON.trendingDown,
    },
    svg: '<path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path>'
  },
  hram: {
    label: t("Hram / Crkva"),
    short: t("HRAM"),
    color: '#0d9488',
    presets: ['Crkva', 'Manastir', 'Kapela / zavetni krst', 'Groblje'],
    presetIcons: {
      'Manastir': ICON.castle,
      'Kapela / zavetni krst': ICON.cross,
      'Groblje': ICON.tombstone,
    },
    svg: '<path d="M10 9h4"></path><path d="M12 7v5"></path><path d="M14 21v-3a2 2 0 0 0-4 0v3"></path><path d="m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9"></path><path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14"></path>'
  },
  parking: {
    label: t("Parking / Istovar"),
    short: t("PARKING"),
    color: '#64748b',
    presets: ['Parking za auto i prikolicu', 'Mesto za istovar kvada', 'Besplatan parking'],
    presetIcons: {
      'Mesto za istovar kvada': ICON.truck,
    },
    svg: '<path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16"></path><rect width="18" height="18" x="3" y="3" rx="2"></rect>'
  },
};

// Ikonica i boja jednog pina. kind = izabrana podvrsta iz brzog izbora (npr. 'Kafana / piće'), pa opis
// može biti bilo koje ime. Stari pinovi bez kind: podvrsta se prepoznaje po opisu.
export function pinIcon(type, note, kind) {
  const cfg = PIN_TYPES[type] || PIN_TYPES.vidikovac;
  const key = cfg.presets.includes(kind) ? kind : String(note || '').trim();
  const own = cfg.presetIcons?.[key];
  return { icon: own ? own[0] : cfg.icon, svg: own ? own[1] : cfg.svg, color: cfg.color, own: !!own, key: own ? key : '' };
}
