import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/copy-now.json';

initEngagementWidget(widgetKb);

const MIN_QTY = 1;
const MAX_QTY = 250;

const DEFAULT_STATE = {
  product: 'flyer',
  size: 'a4',
  paper: '90',
  finishing: 'none',
  qty: 25,
};

const I18N = {
  de: {
    pageTitle: 'Copy now! Leipzig — Druckerei, Copyshop & Abschlussarbeiten',
    skip: 'Zum Kalkulator springen',
    navAria: 'Hauptnavigation',
    navCalc: 'Kalkulator',
    navServices: 'Leistungen',
    navContact: 'Standort',
    navDir: 'Anfahrt ↗',
    tag1: 'Gegenüber der UB Albertina',
    tag2: 'Sofort-Service',
    heroTitle: 'Präziser Druck.<br />Ohne Umwege.',
    heroLead:
      'Digitaldruck, Großformate bis DIN A0, Bindungen für Abschlussarbeiten, Scans und Visitenkarten direkt an der Mozartstraße in Leipzig.',
    ctaCalc: 'Richtpreis berechnen',
    ctaContact: 'Öffnungszeiten & Kontakt',
    heroCaption: 'Symbolbild · Papier- und Farbvielfalt im Print-Studio',
    calcKicker: 'Lokale Berechnung · Keine Datenübertragung',
    calcTitle: 'Angebot konfigurieren',
    notePill:
      '<strong>Illustrative Beispielpreise:</strong> Alle Summen dienen der Orientierung im Browser und stellen kein verbindliches Angebot dar. Es werden keine Daten gesendet.',
    f1Legend: '1. Produkt',
    pFlyer: 'Flyer / Infoblatt',
    pPoster: 'Poster / Plan',
    pThesis: 'Abschlussarbeit',
    pCards: 'Visitenkarten',
    f2Legend: '2. Format',
    f3Legend: '3. Papier',
    pa90: '90 g/m² Standard',
    pa120: '120 g/m² Satin',
    pa250: '250 g/m² Karton',
    f4Legend: '4. Veredelung / Bindung',
    fiNone: 'Ohne',
    fiSpiral: 'Spiralbindung',
    fiHard: 'Hardcover',
    fiLam: 'Laminierung',
    f5Legend: '5. Auflage / Exemplare (1–250)',
    qtyRangeAria: 'Auflage wählen',
    qtyInputAria: 'Auflage als ganze Zahl zwischen 1 und 250',
    unitLabel: 'Stk.',
    sumTitle: 'ZUSAMMENFASSUNG',
    btnReset: 'Zurücksetzen',
    totalLabel: 'Unverbindlicher Richtpreis (inkl. Beispiel-MwSt.)',
    sumDisclaimer:
      'Reine Demo-Berechnung im Browser. Verbindliche Stückpreise für Großformat, Bindungen und Prägung erhalten Sie direkt vor Ort oder auf <a href="https://www.copy-now.de" target="_blank" rel="noopener noreferrer">copy-now.de ↗</a>.',
    btnCall: 'Rückfragen: 0341 58153950',
    svcKicker: 'Verifiziertes Angebot',
    svcTitle: 'Alles unter einem Dach',
    s1Title: 'Druck & Kopie',
    s1Body: 'S/W- und Farbdruck von DIN A5 bis DIN A0 — für Handouts, Pläne, Flyer und Poster.',
    s2Title: 'Abschlussarbeiten',
    s2Body: 'Sofort-Service ohne Anmeldung mit Spiral-, Softcover- und Hardcover-Bindung inkl. Prägung.',
    s3Title: 'Scans & Laminierung',
    s3Body: 'Digitalisierung und Schutzfolien bis Großformat (DIN A0) direkt am Tresen.',
    s4Title: 'Büro & Passbilder',
    s4Body: 'Visitenkarten, Stempel sowie biometrische Pass- und Bewerbungsfotos zum Sofort-Mitnehmen.',
    hoursKicker: 'Öffnungszeiten',
    hoursTitle: 'Wann wir drucken',
    hMonFri: 'Montag – Freitag',
    hSat: 'Samstag',
    hSun: 'Sonntag',
    closedWord: 'Geschlossen',
    addrKicker: 'Adresse',
    btnMaps: 'Route auf Google Maps ↗',
    footerNote:
      'Unabhängiges Portfolio-Konzept ohne geschäftliche Verbindung zum genannten Copyshop. Der Preisrechner nutzt illustrative Beispielwerte und übermittelt keine Daten. Offizielle Website: <a href="https://www.copy-now.de" target="_blank" rel="noopener noreferrer">copy-now.de</a>.',
    backLink: '← Zurück zur Portfolio-Übersicht',
    rowProduct: 'Produkt',
    rowSize: 'Format',
    rowPaper: 'Papier',
    rowFinish: 'Ausführung',
    rowQty: 'Auflage',
    rowUnit: 'Stückpreis (ca.)',
    rowDiscount: 'Staffelrabatt (Beispiel)',
    invalidBlank: 'Bitte geben Sie eine ganze Zahl zwischen 1 und 250 ein.',
    invalidRange: 'Erlaubt sind ganze Zahlen zwischen 1 und 250.',
    invalidDecimal: 'Bitte geben Sie eine ganze Zahl ohne Nachkommastellen ein (1–250).',
    normalizedTo: (v) => `Wert wurde automatisch auf ${v} korrigiert (erlaubt: 1–250).`,
    pendingTotal: '—',
    pendingQty: 'Ungültige Eingabe',
  },
  en: {
    pageTitle: 'Copy now! Leipzig — Print Shop, Copy Center & Thesis Binding',
    skip: 'Skip to quote builder',
    navAria: 'Primary navigation',
    navCalc: 'Quote builder',
    navServices: 'Services',
    navContact: 'Location',
    navDir: 'Directions ↗',
    tag1: 'Opposite UB Albertina library',
    tag2: 'Express service',
    heroTitle: 'Precise print.<br />Zero detours.',
    heroLead:
      'Digital printing, large formats up to DIN A0, thesis binding, scanning, and business cards right on Mozartstraße in Leipzig.',
    ctaCalc: 'Estimate quote',
    ctaContact: 'Hours & contact',
    heroCaption: 'Illustrative image · Paper and color swatches in studio',
    calcKicker: 'Local calculation · No data leaves your browser',
    calcTitle: 'Build an illustrative quote',
    notePill:
      '<strong>Illustrative example pricing:</strong> All totals stay local in your browser for orientation only and are not a binding offer. No data is transmitted.',
    f1Legend: '1. Product',
    pFlyer: 'Flyer / Handout',
    pPoster: 'Poster / Plan',
    pThesis: 'Thesis (sample ~60 pp.)',
    pCards: 'Business cards',
    f2Legend: '2. Size',
    f3Legend: '3. Paper stock',
    pa90: '90 gsm Standard',
    pa120: '120 gsm Satin',
    pa250: '250 gsm Cardstock',
    f4Legend: '4. Finishing / Binding',
    fiNone: 'None',
    fiSpiral: 'Spiral binding',
    fiHard: 'Hardcover',
    fiLam: 'Lamination',
    f5Legend: '5. Quantity / Copies (1–250)',
    qtyRangeAria: 'Select quantity',
    qtyInputAria: 'Quantity as a whole number between 1 and 250',
    unitLabel: 'pcs.',
    sumTitle: 'SUMMARY',
    btnReset: 'Reset',
    totalLabel: 'Non-binding estimate (incl. example VAT)',
    sumDisclaimer:
      'Client-side demo estimate only. Confirm exact pricing for large format, binding, and embossing on site or at <a href="https://www.copy-now.de" target="_blank" rel="noopener noreferrer">copy-now.de ↗</a>.',
    btnCall: 'Questions: 0341 58153950',
    svcKicker: 'Verified offering',
    svcTitle: 'Everything under one roof',
    s1Title: 'Print & Copy',
    s1Body: 'B&W and color printing from DIN A5 to DIN A0 for handouts, plans, flyers, and posters.',
    s2Title: 'Thesis binding',
    s2Body: 'Walk-in express service with spiral, softcover, and hardcover binding plus embossing.',
    s3Title: 'Scanning & lamination',
    s3Body: 'Large-format scanning and protective lamination up to DIN A0 right at the counter.',
    s4Title: 'Office & ID photos',
    s4Body: 'Business cards, stamps, and biometric passport/application photos ready to take home.',
    hoursKicker: 'Opening hours',
    hoursTitle: 'When we print',
    hMonFri: 'Monday – Friday',
    hSat: 'Saturday',
    hSun: 'Sunday',
    closedWord: 'Closed',
    addrKicker: 'Address',
    btnMaps: 'Open route on Google Maps ↗',
    footerNote:
      'Independent portfolio concept with no affiliation to the print shop. Quote totals use illustrative sample prices and never send data. Official website: <a href="https://www.copy-now.de" target="_blank" rel="noopener noreferrer">copy-now.de</a>.',
    backLink: '← Back to portfolio overview',
    rowProduct: 'Product',
    rowSize: 'Size',
    rowPaper: 'Paper',
    rowFinish: 'Finishing',
    rowQty: 'Quantity',
    rowUnit: 'Unit price (approx.)',
    rowDiscount: 'Volume discount (sample)',
    invalidBlank: 'Please enter a whole number between 1 and 250.',
    invalidRange: 'Allowed range is whole numbers from 1 to 250.',
    invalidDecimal: 'Please enter a whole number without decimals (1–250).',
    normalizedTo: (v) => `Input was adjusted to ${v} (allowed range: 1–250).`,
    pendingTotal: '—',
    pendingQty: 'Invalid input',
  },
};

const LABELS = {
  product: {
    flyer: { de: 'Flyer / Infoblatt', en: 'Flyer / Handout' },
    poster: { de: 'Poster / Plan', en: 'Poster / Plan' },
    thesis: { de: 'Abschlussarbeit (ca. 60 S.)', en: 'Thesis (sample ~60 pp.)' },
    cards: { de: 'Visitenkarten', en: 'Business cards' },
  },
  size: {
    a5: 'DIN A5',
    a4: 'DIN A4',
    a3: 'DIN A3',
    a1: 'DIN A1',
  },
  paper: {
    '90': { de: '90 g/m² Standard', en: '90 gsm Standard' },
    '120': { de: '120 g/m² Satin', en: '120 gsm Satin' },
    '250': { de: '250 g/m² Karton', en: '250 gsm Cardstock' },
  },
  finishing: {
    none: { de: 'Ohne Veredelung', en: 'None' },
    spiral: { de: 'Spiralbindung', en: 'Spiral binding' },
    hardcover: { de: 'Hardcover-Bindung', en: 'Hardcover' },
    laminate: { de: 'Laminierung', en: 'Lamination' },
  },
};

const PRODUCT_BASE = { flyer: 0.45, poster: 4.5, thesis: 18.0, cards: 0.35 };
const SIZE_MULT = { a5: 0.85, a4: 1.0, a3: 1.85, a1: 4.2 };
const PAPER_ADD = { '90': 0.0, '120': 0.15, '250': 0.45 };
const FINISH_ADD = { none: 0.0, spiral: 6.5, hardcover: 11.5, laminate: 1.8 };

let currentLang = 'de';
let state = { ...DEFAULT_STATE };
let qtyValidationKey = null; // null | 'invalidBlank' | 'invalidRange' | 'invalidDecimal'
let normalizedNoticeValue = null;

const summaryList = document.getElementById('summary-list');
const totalEl = document.getElementById('total-price');
const totalBox = document.getElementById('total-box');
const qtyRange = document.getElementById('qty-range');
const qtyInput = document.getElementById('qty-input');
const qtyFeedback = document.getElementById('qty-feedback');
const resetBtn = document.getElementById('reset-calc');

function formatEUR(value, lang) {
  return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
  }).format(value);
}

function getDiscount(qty) {
  if (qty >= 100) return 0.18;
  if (qty >= 50) return 0.1;
  if (qty >= 25) return 0.05;
  return 0;
}

function validateRawQty(raw) {
  const trimmed = String(raw ?? '').trim();
  if (trimmed === '') return { valid: false, reason: 'invalidBlank' };
  const num = Number(trimmed);
  if (!Number.isFinite(num)) return { valid: false, reason: 'invalidBlank' };
  if (!Number.isInteger(num)) return { valid: false, reason: 'invalidDecimal' };
  if (num < MIN_QTY || num > MAX_QTY) return { valid: false, reason: 'invalidRange' };
  return { valid: true, value: num };
}

function normalizeQty(raw) {
  const trimmed = String(raw ?? '').trim();
  const num = Number(trimmed);
  if (trimmed === '' || !Number.isFinite(num) || num < MIN_QTY) return MIN_QTY;
  if (num > MAX_QTY) return MAX_QTY;
  return Math.round(num);
}

function renderFeedback(lang) {
  const t = I18N[lang];
  if (qtyValidationKey) {
    qtyInput.setAttribute('aria-invalid', 'true');
    qtyFeedback.textContent = t[qtyValidationKey];
    qtyFeedback.classList.remove('is-normalized');
    qtyFeedback.hidden = false;
    return;
  }
  qtyInput.removeAttribute('aria-invalid');
  if (normalizedNoticeValue !== null) {
    qtyFeedback.textContent = t.normalizedTo(normalizedNoticeValue);
    qtyFeedback.classList.add('is-normalized');
    qtyFeedback.hidden = false;
    return;
  }
  qtyFeedback.textContent = '';
  qtyFeedback.hidden = true;
}

function updateUI(lang = currentLang) {
  const t = I18N[lang];

  document.querySelectorAll('.choice-grid').forEach((group) => {
    const field = group.dataset.field;
    group.querySelectorAll('.choice-btn').forEach((btn) => {
      const selected = btn.dataset.value === state[field];
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });
  });

  renderFeedback(lang);

  const isValid = qtyValidationKey === null;
  totalBox.classList.toggle('is-invalid', !isValid);

  const rows = [
    [t.rowProduct, LABELS.product[state.product][lang]],
    [t.rowSize, LABELS.size[state.size]],
    [t.rowPaper, LABELS.paper[state.paper][lang]],
    [t.rowFinish, LABELS.finishing[state.finishing][lang]],
  ];

  if (!isValid) {
    rows.push([t.rowQty, t.pendingQty]);
    totalEl.textContent = t.pendingTotal;
  } else {
    qtyRange.value = String(state.qty);
    const unitBase = PRODUCT_BASE[state.product] * SIZE_MULT[state.size];
    const paperCost = PAPER_ADD[state.paper] * (state.product === 'thesis' ? 12 : 1);
    const finishCost = FINISH_ADD[state.finishing];
    const subtotal = (unitBase + paperCost + finishCost) * state.qty;
    const discountRate = getDiscount(state.qty);
    const total = subtotal * (1 - discountRate);

    rows.push([t.rowQty, `${state.qty} ${t.unitLabel}`]);
    rows.push([t.rowUnit, formatEUR(total / state.qty, lang)]);
    if (discountRate > 0) {
      rows.push([t.rowDiscount, `−${Math.round(discountRate * 100)} %`]);
    }
    totalEl.textContent = formatEUR(total, lang);
  }

  summaryList.innerHTML = rows
    .map(
      ([k, v]) => `
      <div class="summary-row">
        <dt>${k}</dt>
        <dd>${v}</dd>
      </div>
    `
    )
    .join('');
}

document.querySelectorAll('.choice-grid').forEach((group) => {
  const field = group.dataset.field;
  group.querySelectorAll('.choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state[field] = btn.dataset.value;
      updateUI();
    });
  });
});

qtyRange.addEventListener('input', () => {
  state.qty = normalizeQty(qtyRange.value);
  qtyInput.value = String(state.qty);
  qtyValidationKey = null;
  normalizedNoticeValue = null;
  updateUI();
});

qtyInput.addEventListener('input', () => {
  normalizedNoticeValue = null;
  const check = validateRawQty(qtyInput.value);
  if (!check.valid) {
    qtyValidationKey = check.reason;
    updateUI();
    return;
  }
  qtyValidationKey = null;
  state.qty = check.value;
  updateUI();
});

qtyInput.addEventListener('blur', () => {
  const check = validateRawQty(qtyInput.value);
  if (!check.valid) {
    const fixed = normalizeQty(qtyInput.value);
    state.qty = fixed;
    qtyInput.value = String(fixed);
    qtyRange.value = String(fixed);
    qtyValidationKey = null;
    normalizedNoticeValue = fixed;
    updateUI();
  }
});

resetBtn.addEventListener('click', () => {
  state = { ...DEFAULT_STATE };
  qtyInput.value = String(state.qty);
  qtyRange.value = String(state.qty);
  qtyValidationKey = null;
  normalizedNoticeValue = null;
  updateUI();
});

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang }) => {
    currentLang = lang;
    applyTranslations(I18N, lang);
    updateUI(lang);
  },
});
