import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/rauher-mann.json';

initEngagementWidget(widgetKb);

const I18N = {
  de: {
    pageTitle: 'Gasthaus zum Rauhen Mann — Badische Küche in Freiburg',
    skip: 'Zum Inhalt springen',
    brandKicker: 'Seit 1995 · Altstadt Freiburg',
    navAria: 'Hauptnavigation',
    navMenu: 'Speisekarte',
    navDaily: 'Tagesgerichte',
    navVisit: 'Besuch & Reservierung',
    heroEyebrow: 'Im Viertel „Insel“ nahe dem Schwabentor',
    heroTitle: 'Badische Wirtshausküche mit Ruhe & Charakter.',
    heroLead:
      'Ehrliche regionale Küche, ofenfrische Flammkuchen und wechselnde saisonale Gerichte in einem der ältesten Viertel Freiburgs.',
    ctaMenu: 'Zur Speisekarte',
    ctaReserve: 'Tisch telefonisch anfragen',
    heroHours:
      '<span>Di–Sa 12:00–22:00 (Küche bis 21:15)</span><span aria-hidden="true">·</span><span>So 12:00–17:00 (Küche bis 15:30)</span><span aria-hidden="true">·</span><span>Mo Ruhetag</span>',
    heroCaption: 'Symbolbild · Badische Wirtshausküche',
    menuEyebrow: 'Abgeglichener Auszug',
    menuTitle: 'Speisekarte',
    menuNote:
      'Auswahl und Preise abgeglichen mit der offiziellen Speisekarte (<a href="https://www.rauher-mann.de/speisekarte/" target="_blank" rel="noopener noreferrer">rauher-mann.de/speisekarte ↗</a>). Stand ohne Gewähr — Änderungen vor Ort möglich.',
    filterAria: 'Speisekarte filtern',
    fAll: 'Alle Gerichte',
    fFlamm: 'Flammkuchen',
    fVeg: 'Vegetarisch',
    fClassic: 'Badische Klassiker',
    fDessert: 'Desserts',
    officialMenuBtn: 'Vollständige offizielle Speisekarte öffnen ↗',
    dailyEyebrow: 'Feste Wochentradition',
    dailyTitle: 'Alemannische Tagesgerichte',
    dailyLead:
      'Neben der festen Karte pflegt das Haus traditionelle Wochentage mit regionalen Klassikern — genau so, wie man sie aus der badischen Küche kennt.',
    dTue: 'Zieschdig (Dienstag)',
    dFri: 'Fridig (Freitag)',
    dFriDish: 'Fischgericht',
    dSat: 'Samschdig (Samstag)',
    dailyNote: 'Verfügbarkeit und genaue Zubereitung richten sich nach Saison und Tageskarte vor Ort.',
    dessertCaption: 'Symbolbild · Süßer Abschluss mit Apfelküchle & Vanilleeis',
    resEyebrow: 'Reservierung',
    resTitle: 'Einen Tisch reservieren',
    resLead:
      'Reservierungen nimmt das Gasthaus direkt telefonisch oder per E-Mail entgegen. Diese Portfolio-Demo sendet keine Buchungsanfragen ab.',
    labelPhone: 'Telefon',
    labelEmail: 'E-Mail',
    addrEyebrow: 'Adresse & Anfahrt',
    hoursCompact:
      'Dienstag – Samstag: 12:00 – 22:00 Uhr (Küche bis 21:15)<br />Sonntag: 12:00 – 17:00 Uhr (Küche bis 15:30)<br />Montag: Ruhetag',
    btnMaps: 'Route auf Google Maps ↗',
    btnOfficialMenu: 'Offizielle Speisekarte ↗',
    footerNote:
      'Unabhängiges Portfolio-Konzept ohne geschäftliche Verbindung zum genannten Betrieb. Angaben aus öffentlich zugänglichen Quellen (<a href="https://www.rauher-mann.de/speisekarte/" target="_blank" rel="noopener noreferrer">rauher-mann.de/speisekarte</a>); Bilder sind generierte Symbolbilder.',
    backLink: '← Zurück zur Portfolio-Übersicht',
  },
  en: {
    pageTitle: 'Gasthaus zum Rauhen Mann — Regional Cuisine in Freiburg',
    skip: 'Skip to content',
    brandKicker: 'Since 1995 · Freiburg Old Town',
    navAria: 'Primary navigation',
    navMenu: 'Menu',
    navDaily: 'Daily specials',
    navVisit: 'Visit & Reserve',
    heroEyebrow: 'In the historic “Insel” quarter near Schwabentor',
    heroTitle: 'Baden tavern cooking with calm & character.',
    heroLead:
      'Honest regional dishes, crisp house-made Flammkuchen, and rotating seasonal plates in one of Freiburg’s oldest quarters.',
    ctaMenu: 'Browse menu',
    ctaReserve: 'Reserve by phone',
    heroHours:
      '<span>Tue–Sat 12:00–22:00 (kitchen until 21:15)</span><span aria-hidden="true">·</span><span>Sun 12:00–17:00 (kitchen until 15:30)</span><span aria-hidden="true">·</span><span>Closed Mon</span>',
    heroCaption: 'Illustrative image · Regional Baden cuisine',
    menuEyebrow: 'Verified excerpt',
    menuTitle: 'Menu',
    menuNote:
      'Selection and prices cross-checked against the official menu (<a href="https://www.rauher-mann.de/speisekarte/" target="_blank" rel="noopener noreferrer">rauher-mann.de/speisekarte ↗</a>). Subject to change on site.',
    filterAria: 'Filter menu',
    fAll: 'All dishes',
    fFlamm: 'Flammkuchen',
    fVeg: 'Vegetarian',
    fClassic: 'Baden classics',
    fDessert: 'Desserts',
    officialMenuBtn: 'Open full official menu ↗',
    dailyEyebrow: 'Weekly tradition',
    dailyTitle: 'Alemannic daily specials',
    dailyLead:
      'Alongside the permanent menu, the kitchen keeps traditional weekday classics rooted in southern Baden.',
    dTue: 'Zieschdig (Tuesday)',
    dFri: 'Fridig (Friday)',
    dFriDish: 'Fish dish',
    dSat: 'Samschdig (Saturday)',
    dailyNote: 'Availability and preparation vary with the season and daily board.',
    dessertCaption: 'Illustrative image · Warm apple fritters with vanilla ice cream',
    resEyebrow: 'Reservations',
    resTitle: 'Reserve a table',
    resLead:
      'The restaurant accepts reservations directly by phone or email. This portfolio demo does not submit booking requests.',
    labelPhone: 'Phone',
    labelEmail: 'Email',
    addrEyebrow: 'Address & directions',
    hoursCompact:
      'Tuesday – Saturday: 12:00 – 22:00 (kitchen until 21:15)<br />Sunday: 12:00 – 17:00 (kitchen until 15:30)<br />Monday: Closed',
    btnMaps: 'Open route on Google Maps ↗',
    btnOfficialMenu: 'Official menu ↗',
    footerNote:
      'Independent portfolio concept with no affiliation to the featured business. Verified details from public sources (<a href="https://www.rauher-mann.de/speisekarte/" target="_blank" rel="noopener noreferrer">rauher-mann.de/speisekarte</a>); imagery is AI-generated.',
    backLink: '← Back to portfolio overview',
  },
};

const DISHES = [
  {
    name: 'Flammkuchen Badische Art',
    category: 'flammkuchen',
    catLabel: { de: 'Flammkuchen', en: 'Flammkuchen' },
    price: { de: '13,90 €', en: '€13.90' },
    desc: {
      de: 'Hausgemachter, dünner Boden mit Sauerrahm, Speck und Käse.',
      en: 'House-made thin flatbread with sour cream, bacon, and cheese.',
    },
    tags: { de: ['Hausgemacht'], en: ['House-made'] },
  },
  {
    name: 'Flammkuchen Elsässer Art',
    category: 'flammkuchen',
    catLabel: { de: 'Flammkuchen', en: 'Flammkuchen' },
    price: { de: '14,90 €', en: '€14.90' },
    desc: {
      de: 'Klassisch belegt mit Sauerrahm, Zwiebeln, Speck und Käse.',
      en: 'Classic Alsatian style with sour cream, onions, bacon, and cheese.',
    },
    tags: { de: ['Klassiker'], en: ['Classic'] },
  },
  {
    name: 'Flammkuchen Süße Art',
    category: 'flammkuchen',
    catLabel: { de: 'Flammkuchen', en: 'Flammkuchen' },
    price: { de: '13,90 €', en: '€13.90' },
    desc: {
      de: 'Süße Variante mit frischen Äpfeln, Zimt und Zucker.',
      en: 'Sweet flatbread topped with fresh apples, cinnamon, and sugar.',
    },
    tags: { de: ['Süß', 'Vegetarisch'], en: ['Sweet', 'Vegetarian'] },
  },
  {
    name: 'Flammkuchen Vegi Art',
    category: 'flammkuchen',
    catLabel: { de: 'Flammkuchen', en: 'Flammkuchen' },
    price: { de: '15,90 €', en: '€15.90' },
    desc: {
      de: 'Mit Sauerrahm, Zwiebeln, Brokkoli, Tomaten und Käse.',
      en: 'Topped with sour cream, onions, broccoli, tomatoes, and cheese.',
    },
    tags: { de: ['Vegetarisch'], en: ['Vegetarian'] },
  },
  {
    name: 'Hausgemachte Käsespätzle',
    category: 'vegetarisch',
    catLabel: { de: 'Vegetarisch', en: 'Vegetarian' },
    price: { de: '17,90 €', en: '€17.90' },
    desc: {
      de: 'Mit Zwiebelschmelze und frischem Beilagensalat.',
      en: 'House-made cheese spätzle with caramelized onions and side salad.',
    },
    tags: { de: ['Vegetarisch', 'Regional'], en: ['Vegetarian', 'Regional'] },
  },
  {
    name: 'Sellerieschnitzel in der Nusskruste',
    category: 'vegetarisch',
    catLabel: { de: 'Vegetarisch', en: 'Vegetarian' },
    price: { de: '17,90 €', en: '€17.90' },
    desc: {
      de: 'An Karottencrème mit Butterreis und Salat.',
      en: 'Nut-crusted celeriac cutlet on carrot cream with buttered rice and salad.',
    },
    tags: { de: ['Vegetarisch'], en: ['Vegetarian'] },
  },
  {
    name: 'Gemüseschnitzel',
    category: 'vegetarisch',
    catLabel: { de: 'Vegetarisch', en: 'Vegetarian' },
    price: { de: '16,90 €', en: '€16.90' },
    desc: {
      de: 'Mit Kartoffelpüree und frischem Salat.',
      en: 'Vegetable cutlet served with mashed potatoes and fresh salad.',
    },
    tags: { de: ['Vegetarisch'], en: ['Vegetarian'] },
  },
  {
    name: 'Badisches Dreierlei',
    category: 'klassiker',
    catLabel: { de: 'Badische Klassiker', en: 'Baden classics' },
    price: { de: '18,90 €', en: '€18.90' },
    desc: {
      de: 'Wurstsalat, Bibeliskäs und Brägele (lt. offizieller Speisekarte).',
      en: 'Regional trio: sausage salad, Bibeliskäs herb quark, and fried potatoes (per official menu).',
    },
    tags: { de: ['Badisch'], en: ['Baden'] },
  },
  {
    name: 'Ochsenfleisch am Samschdig',
    category: 'klassiker',
    catLabel: { de: 'Badische Klassiker', en: 'Baden classics' },
    price: { de: 'Tagesgericht', en: 'Saturday special' },
    desc: {
      de: 'Samstags-Spezialität mit Suppe vorweg und Salat (Preis laut Tageskarte vor Ort).',
      en: 'Traditional Saturday dish served with starter soup and salad (price posted on site).',
    },
    tags: { de: ['Tageskarte'], en: ['Daily board'] },
  },
  {
    name: 'Schwarzwälder Kirschwasserparfait',
    category: 'desserts',
    catLabel: { de: 'Desserts', en: 'Desserts' },
    price: { de: '9,90 €', en: '€9.90' },
    desc: {
      de: 'Mit heißen Schattenmorellen und Sahne.',
      en: 'Black Forest cherry brandy parfait with warm sour cherries and cream.',
    },
    tags: { de: ['Dessert'], en: ['Dessert'] },
  },
  {
    name: 'Apfelküchle',
    category: 'desserts',
    catLabel: { de: 'Desserts', en: 'Desserts' },
    price: { de: '8,90 €', en: '€8.90' },
    desc: {
      de: 'Mit Vanilleeis und Sahne.',
      en: 'Warm apple fritters with vanilla ice cream and whipped cream.',
    },
    tags: { de: ['Dessert', 'Warm'], en: ['Dessert', 'Warm'] },
  },
  {
    name: 'Schwarzwaldbecher',
    category: 'desserts',
    catLabel: { de: 'Desserts', en: 'Desserts' },
    price: { de: '8,90 €', en: '€8.90' },
    desc: {
      de: 'Hausgemachter Eisbecher mit heißer Waldfrucht-Variante.',
      en: 'Ice cream sundae with warm berry option.',
    },
    tags: { de: ['Dessert'], en: ['Dessert'] },
  },
];

let currentLang = 'de';
let activeFilter = 'alle';

const grid = document.getElementById('menu-grid');
const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

function renderDishes(filter, lang) {
  const list = filter === 'alle' ? DISHES : DISHES.filter((d) => d.category === filter);
  grid.innerHTML = list
    .map(
      (d) => `
      <article class="menu-item">
        <div class="menu-item-head">
          <h3>${d.name}</h3>
          <span class="price">${d.price[lang]}</span>
        </div>
        <p class="menu-desc">${d.desc[lang]}</p>
        <div class="tag-row">
          <span class="dish-tag">${d.catLabel[lang]}</span>
          ${d.tags[lang].map((t) => `<span class="dish-tag">${t}</span>`).join('')}
        </div>
      </article>
    `
    )
    .join('');
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderDishes(activeFilter, currentLang);
  });
});

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang }) => {
    currentLang = lang;
    applyTranslations(I18N, lang);
    renderDishes(activeFilter, lang);
  },
});
