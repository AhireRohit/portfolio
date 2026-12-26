import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/forno-rosso.json';

initEngagementWidget(widgetKb);

const I18N = {
  de: {
    pageTitle: 'FORNO ROSSO: Neapolitanische Pizza aus dem Holzofen',
    skip: 'Zur Speisekarte springen',
    brandSub: 'Pizza Napoletana',
    navAria: 'Hauptnavigation',
    navMenu: 'Pizza-Karte',
    navBuilder: 'Selbst belegen',
    heroEyebrow: 'Konzept-Demo · Holzofen-Pizzeria',
    heroTitle: '48 Stunden Teig. 90 Sekunden Feuer.',
    heroLead: 'Luftiger Rand, fruchtige San-Marzano-Tomaten, frischer Basilikum und Büffelmozzarella — gebacken bei 450 °C im Kuppelofen.',
    ctaMenu: 'Pizza-Karte ansehen',
    ctaBuilder: 'Eigene Pizza testen',
    heroCaption: 'Foto: Unsplash (kostenlose Lizenz)',
    menuEyebrow: 'Musterkarte',
    menuTitle: 'Aus dem Steinofen',
    filterAria: 'Pizzen filtern',
    fAll: 'Alle', fClass: 'Classiche', fBianca: 'Bianca', fVegi: 'Vegetarisch', fDolci: 'Dolci',
    bEyebrow: 'Lokale Vorschau · Beispielpreise',
    bTitle: 'Pizza-Konfigurator',
    bNote: 'Reine Browser-Demo ohne Bestellung oder Zahlung.',
    lBase: '1. Basis wählen',
    lToppings: '2. Beläge ergänzen',
    sumLabel: 'Beispielpreis',
    demoNote: 'Eigenständiges Portfolio-Konzept ohne realen Geschäftsbetrieb.',
    backLink: '← Zurück zum Portfolio',
  },
  en: {
    pageTitle: 'FORNO ROSSO: Wood-Fired Neapolitan Pizza',
    skip: 'Skip to pizza menu',
    brandSub: 'Wood-Fired Pizzeria',
    navAria: 'Primary navigation',
    navMenu: 'Menu',
    navBuilder: 'Pizza builder',
    heroEyebrow: 'Concept demo · Wood-fired pizzeria',
    heroTitle: '48-hour dough. 90-second fire.',
    heroLead: 'Airy blistered crust, San Marzano tomatoes, fresh basil, and buffalo mozzarella baked at 450 °C.',
    ctaMenu: 'Browse menu',
    ctaBuilder: 'Build a pizza',
    heroCaption: 'Photo: Unsplash (free license)',
    menuEyebrow: 'Sample menu',
    menuTitle: 'From the stone oven',
    filterAria: 'Filter pizzas',
    fAll: 'All', fClass: 'Classics', fBianca: 'Bianca', fVegi: 'Vegetarian', fDolci: 'Dolci',
    bEyebrow: 'Local preview · Sample prices',
    bTitle: 'Pizza builder',
    bNote: 'Client-side demo only with no ordering or payment.',
    lBase: '1. Choose base',
    lToppings: '2. Add toppings',
    sumLabel: 'Sample total',
    demoNote: 'Standalone portfolio concept with no real business affiliation.',
    backLink: '← Back to portfolio',
  },
};

const PIZZAS = [
  { cat: 'classiche', name: 'Margherita DOC', price: { de: '11,50 €', en: '€11.50' }, desc: { de: 'San Marzano, Fior di Latte, Basilikum, Olivenöl (Beispiel).', en: 'San Marzano, fior di latte, basil, olive oil (sample).' } },
  { cat: 'classiche', name: 'Diavola', price: { de: '14,50 €', en: '€14.50' }, desc: { de: 'Würzige Salami Napoletana, Chili-Öl, Mozzarella.', en: 'Spicy Neapolitan salami, chili oil, mozzarella.' } },
  { cat: 'bianca', name: 'Tartufo Bianca', price: { de: '15,90 €', en: '€15.90' }, desc: { de: 'Ricotta-Creme, Trüffel, Champignons, Thymian.', en: 'Ricotta base, truffle cream, mushrooms, thyme.' } },
  { cat: 'bianca', name: 'Quattro Formaggi', price: { de: '13,90 €', en: '€13.90' }, desc: { de: 'Gorgonzola, Provolone, Parmesan, Fior di Latte.', en: 'Gorgonzola, provolone, parmesan, fior di latte.' } },
  { cat: 'vegi', name: 'Ortolana', price: { de: '13,50 €', en: '€13.50' }, desc: { de: 'Gegrillte Zucchini, Aubergine, Paprika, Basilikum.', en: 'Charred zucchini, eggplant, roasted pepper, basil.' } },
  { cat: 'dolci', name: 'Tiramisu della Casa', price: { de: '6,90 €', en: '€6.90' }, desc: { de: 'Espresso-Löffelbiskuit, Mascarpone, Kakao.', en: 'Espresso ladyfingers, mascarpone cream, cocoa.' } },
];

const TOPPING_PRICES = { bufala: 2.5, basil: 0.8, salami: 2.8, truffle: 3.5, olives: 1.9, chili: 1.5 };
let lang = 'de';
let cat = 'alle';
let base = 'rossa';

function fmt(val) {
  return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(val);
}

function renderPizzas() {
  const list = cat === 'alle' ? PIZZAS : PIZZAS.filter((p) => p.cat === cat);
  document.getElementById('pizza-grid').innerHTML = list.map((p) => `
    <article class="pizza-card">
      <div class="pizza-head"><h3>${p.name}</h3><span class="price">${p.price[lang]}</span></div>
      <p>${p.desc[lang]}</p>
    </article>
  `).join('');
}

function renderBuilder() {
  const checked = Array.from(document.querySelectorAll('.topping-grid input:checked')).map((i) => i.value);
  const basePrice = base === 'rossa' ? 8.9 : 9.9;
  const total = basePrice + checked.reduce((a, k) => a + (TOPPING_PRICES[k] || 0), 0);
  document.getElementById('pizza-price').textContent = fmt(total);
  document.getElementById('pizza-desc').textContent =
    lang === 'de'
      ? `Basis: ${base === 'rossa' ? 'Tomate' : 'Ricotta'} · ${checked.length} ausgewählte Beläge`
      : `Base: ${base === 'rossa' ? 'Tomato' : 'Ricotta'} · ${checked.length} selected toppings`;
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    cat = btn.dataset.cat;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderPizzas();
  });
});

document.querySelectorAll('.choice-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    base = btn.dataset.base;
    document.querySelectorAll('.choice-btn').forEach((b) => {
      b.classList.toggle('is-selected', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderBuilder();
  });
});

document.querySelectorAll('.topping-grid input').forEach((chk) => chk.addEventListener('change', renderBuilder));

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang: next }) => {
    lang = next;
    applyTranslations(I18N, lang);
    renderPizzas();
    renderBuilder();
  },
});
