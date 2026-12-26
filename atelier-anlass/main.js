import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/atelier-anlass.json';

initEngagementWidget(widgetKb);

const I18N = {
  de: {
    pageTitle: 'ATELIER ANLASS — Eventplanung & Inszenierung',
    skip: 'Zum Budgetrechner springen',
    brandKicker: 'EVENTPLANUNG · KÖLN',
    navAria: 'Hauptnavigation',
    navConcepts: 'Konzepte',
    navCalc: 'Budgetrechner',
    navProcess: 'Ablauf',
    heroEyebrow: 'DEMO-KONZEPT · HOCHZEITEN, GALAS & KULTUR',
    heroTitle: 'Feste mit <em>Atmosphäre</em> und ruhiger Hand.',
    heroLead: 'Von intimen Candlelight-Dinnern bis zu kuratierten Firmenabenden: Wir verbinden Szenografie, Floristik, Licht und Ablaufplanung zu Abenden, die bleiben.',
    ctaCalc: 'Budget grob planen',
    ctaConcepts: 'Stile entdecken',
    heroCaption: 'Foto: Taylor Gray / Unsplash (kostenlose Lizenz)',
    conEyebrow: 'Kuratierte Formate',
    conTitle: 'Anlässe & Stimmungen',
    filterAria: 'Formate filtern',
    fAll: 'Alle',
    fWedding: 'Hochzeit',
    fBusiness: 'Firmen-Event',
    fDinner: 'Private Dinner',
    calcEyebrow: 'Lokal im Browser · Musterwerte',
    calcTitle: 'Interaktiver Budgetrahmen',
    calcNote: 'Reine Orientierung mit fiktiven Beispielwerten. Es werden keine Anfragen oder Daten übermittelt.',
    lType: '1. Veranstaltungsart',
    tWedding: 'Hochzeit',
    tBusiness: 'Firmen-Event',
    tGala: 'Gala / Kultur',
    tDinner: 'Private Dinner',
    lGuests: '2. Gästezahl',
    guestsAria: 'Gästezahl wählen',
    lAddons: '3. Optionale Module',
    aFloral: 'Floraldesign & Kerzen',
    aMusic: 'Live-Musik / DJ',
    aLight: 'Lichtkonzept',
    aPhoto: 'Editorial-Fotografie',
    sumKicker: 'UNVERBINDLICHER RICHTWERT',
    sumDisclaimer: 'Beispielrechnung ohne verbindliches Angebot oder Buchungsfunktion.',
    procEyebrow: 'Arbeitsweise',
    procTitle: 'Von der ersten Idee bis zur letzten Kerze.',
    p1t: 'Kuratierung & Budget',
    p1b: 'Raumgefühl, Prioritäten und realistischer Kostenrahmen.',
    p2t: 'Design & Gewerke',
    p2b: 'Stimmige Auswahl aus Floristik, Kulinarik, Musik und Licht.',
    p3t: 'Ruhige Regie vor Ort',
    p3b: 'Zeitplan, Koordination und unauffällige Begleitung am Abend.',
    detailCaption: 'Foto: Tómas Rekstad / Unsplash (kostenlose Lizenz)',
    backLink: '← Zurück zum Portfolio',
    rType: 'Format',
    rGuests: 'Gäste',
    rModules: 'Module',
    rNone: 'Basis',
  },
  en: {
    pageTitle: 'ATELIER ANLASS — Event Planning & Production',
    skip: 'Skip to budget estimator',
    brandKicker: 'EVENT STUDIO · COLOGNE',
    navAria: 'Primary navigation',
    navConcepts: 'Concepts',
    navCalc: 'Estimator',
    navProcess: 'Process',
    heroEyebrow: 'DEMO CONCEPT · WEDDINGS, GALAS & CULTURE',
    heroTitle: 'Gatherings with <em>atmosphere</em> and calm direction.',
    heroLead: 'From candlelit dinners to curated company evenings, we unite scenography, florals, lighting, and run-of-show planning into memorable nights.',
    ctaCalc: 'Estimate budget',
    ctaConcepts: 'Explore styles',
    heroCaption: 'Photo: Taylor Gray / Unsplash (free license)',
    conEyebrow: 'Curated formats',
    conTitle: 'Occasions & Moods',
    filterAria: 'Filter concepts',
    fAll: 'All',
    fWedding: 'Wedding',
    fBusiness: 'Corporate',
    fDinner: 'Private Dinner',
    calcEyebrow: 'Local estimate · Sample figures',
    calcTitle: 'Interactive Budget Range',
    calcNote: 'Illustrative planning tool using fictional sample rates. No inquiries or data are sent.',
    lType: '1. Event type',
    tWedding: 'Wedding',
    tBusiness: 'Corporate event',
    tGala: 'Gala / Culture',
    tDinner: 'Private dinner',
    lGuests: '2. Guest count',
    guestsAria: 'Choose guest count',
    lAddons: '3. Optional modules',
    aFloral: 'Florals & candles',
    aMusic: 'Live music / DJ',
    aLight: 'Lighting design',
    aPhoto: 'Editorial photography',
    sumKicker: 'NON-BINDING ESTIMATE',
    sumDisclaimer: 'Sample calculation only — no live booking or inquiry submission.',
    procEyebrow: 'How we work',
    procTitle: 'From first sketch to final candle.',
    p1t: 'Curation & Budget',
    p1b: 'Spatial feel, priorities, and a realistic investment range.',
    p2t: 'Design & Partners',
    p2b: 'Cohesive florals, culinary partners, music, and lighting.',
    p3t: 'Calm On-Site Direction',
    p3b: 'Run-of-show timing and discreet coordination all evening.',
    detailCaption: 'Photo: Tómas Rekstad / Unsplash (free license)',
    backLink: '← Back to portfolio',
    rType: 'Type',
    rGuests: 'Guests',
    rModules: 'Modules',
    rNone: 'Base only',
  },
};

const CONCEPTS = [
  { cat: 'hochzeit', tag: { de: 'Hochzeit', en: 'Wedding' }, title: 'Orangerie im Kerzenlicht', desc: { de: 'Lange Tafeln, Leinenservietten, saisonale Weiß-Floristik und Jazz-Trio.', en: 'Long linen tables, seasonal white florals, and a live jazz trio.' }, meta: '80–140 Gäste' },
  { cat: 'business', tag: { de: 'Firmen-Event', en: 'Corporate' }, title: 'Sommerfest im Werkhof', desc: { de: 'Klare Lichtarchitektur, Street-Food-Stationen und akustische Bühne.', en: 'Warm architectural lighting, curated food stations, and an acoustic stage.' }, meta: '100–250 Gäste' },
  { cat: 'dinner', tag: { de: 'Private Dinner', en: 'Private Dinner' }, title: 'Tafelrunde unter Freunden', desc: { de: 'Vier-Gänge-Menü im Altbau-Salon mit handgeschriebener Menükarte.', en: 'Four-course supper in a historic salon with letterpress menus.' }, meta: '20–45 Gäste' },
];

const BASE_PER_GUEST = { hochzeit: 145, business: 110, gala: 175, dinner: 130 };
const ADDON_COSTS = { floral: 2200, music: 1800, light: 1500, photo: 2400 };
const TYPE_LABELS = {
  hochzeit: { de: 'Hochzeit', en: 'Wedding' },
  business: { de: 'Firmen-Event', en: 'Corporate event' },
  gala: { de: 'Gala / Kultur', en: 'Gala / Culture' },
  dinner: { de: 'Private Dinner', en: 'Private dinner' },
};

let lang = 'de';
let activeFilter = 'alle';
let eventType = 'hochzeit';
let guests = 80;

function formatEUR(val) {
  return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
  }).format(val);
}

function renderConcepts() {
  const list = activeFilter === 'alle' ? CONCEPTS : CONCEPTS.filter((c) => c.cat === activeFilter);
  document.getElementById('concepts-grid').innerHTML = list.map((c) => `
    <article class="concept-card">
      <span class="concept-tag">${c.tag[lang]}</span>
      <h3>${c.title}</h3>
      <p>${c.desc[lang]}</p>
      <span class="concept-meta">${c.meta}</span>
    </article>
  `).join('');
}

function renderCalc() {
  const t = I18N[lang];
  const checked = Array.from(document.querySelectorAll('.addon-pill input:checked')).map((i) => i.value);
  const addonSum = checked.reduce((acc, k) => acc + (ADDON_COSTS[k] || 0), 0);
  const base = guests * BASE_PER_GUEST[eventType] + addonSum;
  const low = Math.round((base * 0.9) / 100) * 100;
  const high = Math.round((base * 1.15) / 100) * 100;

  document.getElementById('guests-val').textContent = String(guests);
  document.getElementById('summary-range').textContent = `${formatEUR(low)} – ${formatEUR(high)}`;
  document.getElementById('summary-details').innerHTML = `
    <div class="summary-row"><dt>${t.rType}</dt><dd>${TYPE_LABELS[eventType][lang]}</dd></div>
    <div class="summary-row"><dt>${t.rGuests}</dt><dd>${guests}</dd></div>
    <div class="summary-row"><dt>${t.rModules}</dt><dd>${checked.length > 0 ? checked.length : t.rNone}</dd></div>
  `;
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderConcepts();
  });
});

document.querySelectorAll('.choice-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    eventType = btn.dataset.type;
    document.querySelectorAll('.choice-btn').forEach((b) => {
      b.classList.toggle('is-selected', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderCalc();
  });
});

document.getElementById('guests-range').addEventListener('input', (e) => {
  guests = Number(e.target.value);
  renderCalc();
});

document.querySelectorAll('.addon-pill input').forEach((chk) => {
  chk.addEventListener('change', renderCalc);
});

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang: next }) => {
    lang = next;
    applyTranslations(I18N, lang);
    renderConcepts();
    renderCalc();
  },
});
