import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/baeckerei-kornwerk.json';

initEngagementWidget(widgetKb);

const I18N = {
  de: {
    pageTitle: 'Bäckerei Kornwerk: Sauerteig & Handwerksbäckerei',
    skip: 'Zum Sortiment springen',
    brandSub: 'Sauerteig & Backstube',
    navAria: 'Hauptnavigation',
    navMenu: 'Sortiment',
    navOven: 'Ofen-Zeitplan',
    navCraft: 'Handwerk',
    heroEyebrow: 'Konzept-Demo · Handwerksbäckerei',
    heroTitle: 'Lange Teigführung, warme Kruste.',
    heroLead: 'Täglich frisch gebackenes Natursauerteig-Brot, knusprige Baguettes und ehrliches Feingebäck aus regionalem Getreide.',
    ctaMenu: 'Sortiment ansehen',
    ctaOven: 'Wann kommt es aus dem Ofen?',
    heroCaption: 'Foto: Unsplash (kostenlose Lizenz)',
    menuEyebrow: 'Muster-Auslage',
    menuTitle: 'Tagesfrisch aus dem Ofen',
    filterAria: 'Sortiment filtern',
    fAll: 'Alle', fBread: 'Sauerteig', fRolls: 'Brötchen', fPastry: 'Feingebäck', fCoffee: 'Kaffee',
    ovenEyebrow: 'Beispiel-Backplan',
    ovenTitle: 'Ofen-Zeitplan',
    ovenNote: 'Alle Zeiten und Preise sind Musterdaten zur Veranschaulichung der Oberfläche.',
    o1: 'Brötchen & Laugengebäck', oWarm: 'Erster Schuss',
    o2: 'Croissants & Franzbrötchen', oButter: 'Buttrig & warm',
    o3: 'Bauernlaib & Dinkel-Sauerteig', oLong: '36 Std. Gare',
    o4: 'Traditions-Baguette & Focaccia', oNoon: 'Mittagsofen',
    craftCaption: 'Foto: Unsplash (kostenlose Lizenz)',
    craftEyebrow: 'Ohne Backmischungen',
    craftTitle: 'Drei Zutaten, viel Geduld.',
    craftBody: 'Mehl, Wasser, Meersalz und Zeit — mehr braucht ein gutes Brot nicht. Dieses Konzept zeigt, wie eine lokale Bäckerei Sortiment und Backzeiten klar präsentiert.',
    demoNote: 'Hinweis: Eigenständiges Portfolio-Konzept ohne realen Geschäftsbetrieb. Keine Vorbestellung oder Zahlung aktiv.',
    backLink: '← Zurück zum Portfolio',
  },
  en: {
    pageTitle: 'Bäckerei Kornwerk: Sourdough & Artisan Bakery',
    skip: 'Skip to baked goods',
    brandSub: 'Sourdough & Bakehouse',
    navAria: 'Primary navigation',
    navMenu: 'Menu',
    navOven: 'Oven schedule',
    navCraft: 'Craft',
    heroEyebrow: 'Concept demo · Artisan bakery',
    heroTitle: 'Slow fermentation, crisp crust.',
    heroLead: 'Daily natural sourdough loaves, blistered baguettes, and honest morning pastries milled from regional grain.',
    ctaMenu: 'Browse menu',
    ctaOven: 'Check oven times',
    heroCaption: 'Photo: Unsplash (free license)',
    menuEyebrow: 'Sample counter',
    menuTitle: 'Fresh from the oven',
    filterAria: 'Filter bakery items',
    fAll: 'All', fBread: 'Sourdough', fRolls: 'Rolls', fPastry: 'Pastries', fCoffee: 'Coffee',
    ovenEyebrow: 'Sample bake schedule',
    ovenTitle: 'Oven schedule',
    ovenNote: 'All times and prices are fictional sample data illustrating the layout.',
    o1: 'Morning rolls & pretzels', oWarm: 'First bake',
    o2: 'Croissants & cinnamon rolls', oButter: 'Warm & flaky',
    o3: 'Country loaf & spelt sourdough', oLong: '36h proof',
    o4: 'Baguette & rosemary focaccia', oNoon: 'Midday oven',
    craftCaption: 'Photo: Unsplash (free license)',
    craftEyebrow: 'No premixes',
    craftTitle: 'Three ingredients and patience.',
    craftBody: 'Flour, water, sea salt, and time. This concept shows how a neighborhood bakery presents daily loaves and bake times cleanly.',
    demoNote: 'Note: Standalone portfolio concept with no real business affiliation. No live pre-orders or payments.',
    backLink: '← Back to portfolio',
  },
};

const ITEMS = [
  { cat: 'sauerteig', name: 'Bauernlaib Roggenmisch', price: { de: '5,40 €', en: '€5.40' }, desc: { de: 'Kräftige Kruste, 36 Std. kalte Gare (Beispiel).', en: 'Dark crust, 36h cold proof (sample).' } },
  { cat: 'sauerteig', name: 'Dinkel-Saatenbrot', price: { de: '5,90 €', en: '€5.90' }, desc: { de: 'Mit geröstetem Sesam, Leinsamen & Sonnenblumenkernen.', en: 'Toasted sesame, flax, and sunflower seeds.' } },
  { cat: 'broetchen', name: 'Weizenbrötchen rustikal', price: { de: '0,65 €', en: '€0.65' }, desc: { de: 'Auf Stein gebacken, außen splittrig (Beispiel).', en: 'Stone-baked morning roll (sample).' } },
  { cat: 'broetchen', name: 'Laugenstange mit Salz', price: { de: '1,40 €', en: '€1.40' }, desc: { de: 'Klassisch mit grobem Meersalz.', en: 'Classic pretzel stick with sea salt.' } },
  { cat: 'feingebaeck', name: 'Butter-Croissant', price: { de: '2,30 €', en: '€2.30' }, desc: { de: 'Blättriger Tourierteig mit Bioland-Butter.', en: 'Flaky laminated pastry with cultured butter.' } },
  { cat: 'feingebaeck', name: 'Zimtschnecke / Franzbrötchen', price: { de: '2,80 €', en: '€2.80' }, desc: { de: 'Karamellisierter Zimtzucker, jeden Morgen warm.', en: 'Caramelized cinnamon pastry baked each morning.' } },
  { cat: 'kaffee', name: 'Flat White', price: { de: '3,90 €', en: '€3.90' }, desc: { de: 'Doppelter Espresso mit feinporiger Milch.', en: 'Double espresso with velvety steamed milk.' } },
  { cat: 'kaffee', name: 'Filterkaffee Handaufguss', price: { de: '3,40 €', en: '€3.40' }, desc: { de: 'Wechselnde Röstung aus kleiner Rösterei.', en: 'Rotating single-origin batch brew.' } },
];

let lang = 'de';
let active = 'alle';

function render() {
  const list = active === 'alle' ? ITEMS : ITEMS.filter((i) => i.cat === active);
  document.getElementById('item-grid').innerHTML = list.map((i) => `
    <article class="item-card">
      <div class="item-head"><h3>${i.name}</h3><span class="price">${i.price[lang]}</span></div>
      <p>${i.desc[lang]}</p>
    </article>
  `).join('');
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    active = btn.dataset.cat;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    render();
  });
});

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang: next }) => {
    lang = next;
    applyTranslations(I18N, lang);
    render();
  },
});
