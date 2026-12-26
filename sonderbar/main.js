import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/sonderbar.json';

initEngagementWidget(widgetKb);

const I18N = {
  de: {
    pageTitle: 'SonderBar Dresden — Cocktails, Whisky & Bar-Kultur',
    skip: 'Zur Getränkekarte springen',
    navAria: 'Hauptnavigation',
    navMenu: 'Barkarte',
    navTastings: 'Tastings',
    navHours: 'Öffnungszeiten & Anfahrt',
    navDir: 'Anfahrt ↗',
    heroTitle: 'Späte Stunden, <em>präzise</em> Gläser.',
    heroLead:
      'Eine unabhängige Dresdner Cocktail-Institution bekannt für eine außergewöhnlich große Auswahl an Drinks, über 100 Whiskys und eigene Spirituosen-Tastings.',
    ctaMenu: 'Beispielkarte entdecken',
    ctaHours: 'Öffnungszeiten & Weg',
    heroHours:
      '<span>Mo–Do 18:00–00:00</span><span aria-hidden="true">·</span><span>Fr–Sa 18:00–02:00</span><span aria-hidden="true">·</span><span>So geschlossen</span>',
    heroCaption: 'Symbolbild · Cocktailkultur bei warmem Barlicht',
    menuEyebrow: 'Interaktive Auswahl',
    menuTitle: 'Beispiel-Barkarte',
    sampleNote:
      'Hinweis: Die SonderBar führt eine sehr umfangreiche Karte vor Ort. Diese interaktive Auswahl zeigt eine <strong>Beispielkarte (Musterdaten & Richtpreise)</strong> zur Demonstration der Filterfunktion.',
    catAria: 'Getränkekategorien',
    cAll: 'Alle',
    cSig: 'Signature',
    cClassic: 'Klassiker',
    cWhisky: 'Whisky-Auswahl',
    cZero: 'Alkoholfrei',
    flavorAria: 'Nach Geschmacksprofil filtern',
    flavorLabel: 'Profil:',
    flAll: 'Alle',
    flHerb: 'Herb',
    flFrisch: 'Frisch',
    flRauchig: 'Rauchig',
    flFruchtig: 'Fruchtig',
    emptyState: 'Keine Drinks in dieser Kombination — wählen Sie ein anderes Geschmacksprofil.',
    acadEyebrow: 'Wissen im Glas',
    acadTitle: 'Tastings & Cocktailkurse',
    acadBody:
      'Laut öffentlichen Angaben veranstaltet die SonderBar regelmäßig Whisky- und Spirituosen-Tastings sowie praxisnahe Cocktailkurse (SonderBar Akademie). Aktuelle Termine finden Sie auf der offiziellen Website.',
    acadBtn: 'Zu sonderbar.de ↗',
    hoursEyebrow: 'Öffnungszeiten',
    hoursTitle: 'Ab 18:00 Uhr',
    hMonThu: 'Montag – Donnerstag',
    hFriSat: 'Freitag & Samstag',
    hSun: 'Sonntag',
    closedWord: 'Geschlossen',
    hoursNote: 'Angaben gemäß offizieller Website (sonderbar.de).',
    dirEyebrow: 'Anfahrt & Kontakt',
    btnMaps: 'Route auf Google Maps ↗',
    btnWeb: 'Website ↗',
    footerNote:
      'Unabhängiges Portfolio-Konzept ohne geschäftliche Verbindung zur genannten Bar. Die angezeigten Drinks und Preise sind fiktive Musterdaten. Offizielle Website: <a href="https://www.sonderbar.de" target="_blank" rel="noopener noreferrer">sonderbar.de</a>.',
    backLink: '← Zurück zur Portfolio-Übersicht',
    sampleChip: 'Muster',
  },
  en: {
    pageTitle: 'SonderBar Dresden — Cocktails, Whisky & Bar Culture',
    skip: 'Skip to drinks menu',
    navAria: 'Primary navigation',
    navMenu: 'Menu',
    navTastings: 'Tastings',
    navHours: 'Hours & Directions',
    navDir: 'Directions ↗',
    heroTitle: 'Late hours, <em>precise</em> pours.',
    heroLead:
      'An independent Dresden cocktail institution known for an expansive drink list, over 100 whiskies, and hosted spirits tastings.',
    ctaMenu: 'Explore sample menu',
    ctaHours: 'Hours & directions',
    heroHours:
      '<span>Mon–Thu 18:00–00:00</span><span aria-hidden="true">·</span><span>Fri–Sat 18:00–02:00</span><span aria-hidden="true">·</span><span>Closed Sun</span>',
    heroCaption: 'Illustrative image · Cocktail craft in warm bar light',
    menuEyebrow: 'Interactive selection',
    menuTitle: 'Sample Drinks Menu',
    sampleNote:
      'Note: SonderBar keeps a much larger menu on site. This interactive list shows a <strong>sample menu (demo data & illustrative prices)</strong> to demonstrate filtering.',
    catAria: 'Drink categories',
    cAll: 'All',
    cSig: 'Signature',
    cClassic: 'Classics',
    cWhisky: 'Whisky flight',
    cZero: 'Zero-proof',
    flavorAria: 'Filter by flavor profile',
    flavorLabel: 'Profile:',
    flAll: 'All',
    flHerb: 'Dry / Herbal',
    flFrisch: 'Crisp',
    flRauchig: 'Smoky',
    flFruchtig: 'Fruity',
    emptyState: 'No drinks match this combination — try another flavor profile.',
    acadEyebrow: 'Craft & curiosity',
    acadTitle: 'Tastings & Cocktail Classes',
    acadBody:
      'According to public listings, SonderBar hosts regular whisky and spirits tastings alongside hands-on cocktail workshops (SonderBar Akademie). Check the official site for upcoming dates.',
    acadBtn: 'Visit sonderbar.de ↗',
    hoursEyebrow: 'Opening hours',
    hoursTitle: 'From 18:00',
    hMonThu: 'Monday – Thursday',
    hFriSat: 'Friday & Saturday',
    hSun: 'Sunday',
    closedWord: 'Closed',
    hoursNote: 'Hours per official website (sonderbar.de).',
    dirEyebrow: 'Directions & contact',
    btnMaps: 'Open route on Google Maps ↗',
    btnWeb: 'Website ↗',
    footerNote:
      'Independent portfolio concept with no affiliation to the bar. Drinks and prices shown are fictional sample data. Official website: <a href="https://www.sonderbar.de" target="_blank" rel="noopener noreferrer">sonderbar.de</a>.',
    backLink: '← Back to portfolio overview',
    sampleChip: 'Sample',
  },
};

const DRINKS = [
  {
    name: 'Elbe Smoke Negroni',
    cat: 'signature',
    catLabel: { de: 'Signature', en: 'Signature' },
    flavor: 'rauchig',
    flavorLabel: { de: 'Rauchig', en: 'Smoky' },
    price: { de: '12,50 €', en: '€12.50' },
    notes: {
      de: 'Beispiel: Dry Gin, roter Wermut, Bitter-Likör, Zeste und dezenter Rosmarinrauch.',
      en: 'Sample: Dry gin, sweet vermouth, bitter aperitif, orange peel, light rosemary smoke.',
    },
  },
  {
    name: 'Plauen Botanical Sour',
    cat: 'signature',
    catLabel: { de: 'Signature', en: 'Signature' },
    flavor: 'frisch',
    flavorLabel: { de: 'Frisch', en: 'Crisp' },
    price: { de: '11,50 €', en: '€11.50' },
    notes: {
      de: 'Beispiel: Kräuterdestillat, Zitrone, grüner Apfel, Eiweiß-Alternative.',
      en: 'Sample: Herbal spirit, lemon, green apple, vegan foam.',
    },
  },
  {
    name: 'Bergamotte Highball',
    cat: 'signature',
    catLabel: { de: 'Signature', en: 'Signature' },
    flavor: 'fruchtig',
    flavorLabel: { de: 'Fruchtig', en: 'Fruity' },
    price: { de: '10,80 €', en: '€10.80' },
    notes: {
      de: 'Beispiel: Aperitif, Bergamotte-Likör, trockener Tonic, Grapefruit.',
      en: 'Sample: Aperitif, bergamot liqueur, dry tonic, grapefruit.',
    },
  },
  {
    name: 'Dry Martini',
    cat: 'klassiker',
    catLabel: { de: 'Klassiker', en: 'Classic' },
    flavor: 'herb',
    flavorLabel: { de: 'Herb', en: 'Dry / Herbal' },
    price: { de: '11,00 €', en: '€11.00' },
    notes: {
      de: 'Beispiel: Gin oder Wodka, trockener Wermut, Olive oder Zitronenzeste.',
      en: 'Sample: Gin or vodka, dry vermouth, olive or lemon twist.',
    },
  },
  {
    name: 'Old Fashioned',
    cat: 'klassiker',
    catLabel: { de: 'Klassiker', en: 'Classic' },
    flavor: 'rauchig',
    flavorLabel: { de: 'Rauchig', en: 'Smoky' },
    price: { de: '11,80 €', en: '€11.80' },
    notes: {
      de: 'Beispiel: Bourbon, Zuckerwürfel, Aromatic Bitters, großes Eis.',
      en: 'Sample: Bourbon, demerara cube, aromatic bitters, clear cube.',
    },
  },
  {
    name: 'Whisky Sour',
    cat: 'klassiker',
    catLabel: { de: 'Klassiker', en: 'Classic' },
    flavor: 'frisch',
    flavorLabel: { de: 'Frisch', en: 'Crisp' },
    price: { de: '10,90 €', en: '€10.90' },
    notes: {
      de: 'Beispiel: Rye Whisky, frische Zitrone, Rohrzucker, Orangenzeste.',
      en: 'Sample: Rye whisky, fresh lemon, raw sugar, orange twist.',
    },
  },
  {
    name: 'Islay Peat Dram (4 cl)',
    cat: 'whisky',
    catLabel: { de: 'Whisky-Auswahl', en: 'Whisky flight' },
    flavor: 'rauchig',
    flavorLabel: { de: 'Rauchig', en: 'Smoky' },
    price: { de: '13,50 €', en: '€13.50' },
    notes: {
      de: 'Beispiel aus dem Whisky-Regal: deutlicher Torfrauch, Salzluft, dunkle Schokolade.',
      en: 'Sample pour: bold peat smoke, sea salt, dark chocolate.',
    },
  },
  {
    name: 'Speyside Sherry Cask (4 cl)',
    cat: 'whisky',
    catLabel: { de: 'Whisky-Auswahl', en: 'Whisky flight' },
    flavor: 'fruchtig',
    flavorLabel: { de: 'Fruchtig', en: 'Fruity' },
    price: { de: '12,00 €', en: '€12.00' },
    notes: {
      de: 'Beispiel: getrocknete Feige, Vanille, feine Würze im Abgang.',
      en: 'Sample pour: dried fig, vanilla, gentle oak spice.',
    },
  },
  {
    name: 'Bitter Orange Spritz 0%',
    cat: 'alkoholfrei',
    catLabel: { de: 'Alkoholfrei', en: 'Zero-proof' },
    flavor: 'herb',
    flavorLabel: { de: 'Herb', en: 'Dry / Herbal' },
    price: { de: '7,80 €', en: '€7.80' },
    notes: {
      de: 'Beispiel: Alkoholfreier Bitter-Aperitif, Soda, Blutorangenscheibe.',
      en: 'Sample: Zero-proof bitter aperitif, soda, blood orange slice.',
    },
  },
  {
    name: 'Garden Tonic 0%',
    cat: 'alkoholfrei',
    catLabel: { de: 'Alkoholfrei', en: 'Zero-proof' },
    flavor: 'frisch',
    flavorLabel: { de: 'Frisch', en: 'Crisp' },
    price: { de: '7,50 €', en: '€7.50' },
    notes: {
      de: 'Beispiel: Kräuter-Hydrolat, Gurke, Limette, trockenes Tonic Water.',
      en: 'Sample: Herbal distillate, cucumber, lime, dry tonic water.',
    },
  },
];

let currentLang = 'de';
let activeCat = 'alle';
let activeFlavor = 'alle';

const grid = document.getElementById('drinks-grid');
const emptyState = document.getElementById('empty-state');
const catBtns = Array.from(document.querySelectorAll('.cat-btn'));
const flavorBtns = Array.from(document.querySelectorAll('.flavor-pill'));

function renderDrinks(lang) {
  const t = I18N[lang];
  const filtered = DRINKS.filter((d) => {
    const okCat = activeCat === 'alle' || d.cat === activeCat;
    const okFlavor = activeFlavor === 'alle' || d.flavor === activeFlavor;
    return okCat && okFlavor;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = filtered
    .map(
      (d) => `
      <article class="drink-card">
        <div class="drink-head">
          <h3>${d.name}</h3>
          <span class="drink-price">${d.price[lang]}</span>
        </div>
        <p class="drink-notes">${d.notes[lang]}</p>
        <div class="drink-meta">
          <span class="chip">${d.catLabel[lang]}</span>
          <span class="chip">${d.flavorLabel[lang]}</span>
          <span class="chip">${t.sampleChip}</span>
        </div>
      </article>
    `
    )
    .join('');
}

catBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.cat;
    catBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderDrinks(currentLang);
  });
});

flavorBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFlavor = btn.dataset.flavor;
    flavorBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderDrinks(currentLang);
  });
});

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang }) => {
    currentLang = lang;
    applyTranslations(I18N, lang);
    renderDrinks(lang);
  },
});
