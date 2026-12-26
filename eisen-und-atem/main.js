import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/eisen-und-atem.json';

initEngagementWidget(widgetKb);

const I18N = {
  de: {
    pageTitle: 'EISEN & ATEM — Kraftstudio & Conditioning in Berlin',
    skip: 'Zum Kursplan springen',
    brandSub: 'KRAFT · CONDITIONING · BERLIN',
    navAria: 'Hauptnavigation',
    navSchedule: 'Kursplan',
    navPricing: 'Mitgliedschaft',
    navStudio: 'Studio',
    heroEyebrow: 'DEMO-KONZEPT · BERLIN-KREUZBERG',
    heroTitle: 'STARKES EISEN.<br />KLARER <span>FOKUS.</span>',
    heroLead: 'Ein fokussiertes Performance-Studio ohne Ablenkung: Freihanteln, geführte Kleingruppen, olympisches Gewichtheben und gezielte Mobility-Sessions.',
    ctaSchedule: 'Kursplan ansehen',
    ctaPricing: 'Beitrag berechnen',
    statHours: 'Mo–Sa geöffnet (Muster)',
    statGroup: 'Athleten pro Kurs',
    statSpace: 'Trainingsfläche',
    heroCaption: 'Foto: Victor Freitas / Unsplash (kostenlose Lizenz)',
    schedEyebrow: 'Muster-Wochenplan',
    schedTitle: 'KURSPLAN',
    schedNote: 'Alle Kurse und Zeiten sind fiktive Beispielangaben zur Demonstration der Filterfunktion.',
    filterAria: 'Kurse filtern',
    fAll: 'Alle',
    fStrength: 'Kraft',
    fHiit: 'HIIT & Conditioning',
    fMobility: 'Mobility',
    priceEyebrow: 'Lokaler Rechner · Musterpreise',
    priceTitle: 'MITGLIEDSCHAFT',
    billingAria: 'Zahlungsrhythmus',
    billMonthly: 'Monatlich',
    billAnnual: 'Jährlich (−15 %)',
    studioCaption: 'Foto: @VisualsByRoyalZ / Unsplash (kostenlose Lizenz)',
    studioEyebrow: 'Trainingsphilosophie',
    studioTitle: 'KEIN LÄRM. NUR FORTSCHRITT.',
    studioBody: 'Offene Plattformen, kalibrierte Scheiben, erfahrene Coaches und eine ruhige Community. Alles ist auf langfristigen Kraftaufbau und saubere Technik ausgelegt.',
    conceptBadge: 'Hinweis: Eigenständiges Portfolio-Konzept ohne realen Geschäftsbetrieb. Keine Buchung oder Zahlung aktiv.',
    backLink: '← Zurück zum Portfolio',
    perMonth: '/ Monat',
    selectedText: (name, price, bill) => `Auswahl: ${name} — ${price} € / Monat (${bill === 'annual' ? 'jährliche Beispielrechnung' : 'monatlich kündbar, Muster'})`,
    annualNote: 'Alle Preise sind unverbindliche Musterdaten ohne Zahlungsabwicklung.',
  },
  en: {
    pageTitle: 'EISEN & ATEM — Strength & Conditioning Studio Berlin',
    skip: 'Skip to class schedule',
    brandSub: 'STRENGTH · CONDITIONING · BERLIN',
    navAria: 'Primary navigation',
    navSchedule: 'Schedule',
    navPricing: 'Membership',
    navStudio: 'Studio',
    heroEyebrow: 'DEMO CONCEPT · BERLIN-KREUZBERG',
    heroTitle: 'HEAVY IRON.<br />CLEAR <span>FOCUS.</span>',
    heroLead: 'A focused performance gym free of distractions: free weights, coached small groups, Olympic lifting platforms, and dedicated mobility sessions.',
    ctaSchedule: 'View schedule',
    ctaPricing: 'Estimate plan',
    statHours: 'Open Mon–Sat (sample)',
    statGroup: 'Athletes per class',
    statSpace: 'Training floor',
    heroCaption: 'Photo: Victor Freitas / Unsplash (free license)',
    schedEyebrow: 'Sample weekly schedule',
    schedTitle: 'CLASSES',
    schedNote: 'All classes and times are fictional sample data illustrating live filtering.',
    filterAria: 'Filter classes',
    fAll: 'All',
    fStrength: 'Strength',
    fHiit: 'HIIT & Conditioning',
    fMobility: 'Mobility',
    priceEyebrow: 'Local estimator · Sample prices',
    priceTitle: 'MEMBERSHIP',
    billingAria: 'Billing cadence',
    billMonthly: 'Monthly',
    billAnnual: 'Annual (−15%)',
    studioCaption: 'Photo: @VisualsByRoyalZ / Unsplash (free license)',
    studioEyebrow: 'Philosophy',
    studioTitle: 'NO NOISE. JUST PROGRESS.',
    studioBody: 'Open lifting platforms, calibrated plates, attentive coaches, and a focused community built around sustainable strength and clean technique.',
    conceptBadge: 'Note: Standalone portfolio concept with no real business affiliation. No live booking or payment is active.',
    backLink: '← Back to portfolio',
    perMonth: '/ month',
    selectedText: (name, price, bill) => `Selected: ${name} — €${price} / month (${bill === 'annual' ? 'annual sample rate' : 'monthly sample rate'})`,
    annualNote: 'All prices are illustrative demo figures with no payment processing.',
  },
};

const CLASSES = [
  { cat: 'kraft', day: { de: 'Montag', en: 'Monday' }, time: '07:00', name: 'Barbell Foundation', coach: 'M. Weber', desc: { de: 'Kniebeuge, Bankdrücken & Technik-Feedback in Kleingruppe.', en: 'Squat, bench, and focused technique feedback in small groups.' }, level: 'All Levels' },
  { cat: 'hiit', day: { de: 'Montag', en: 'Monday' }, time: '18:30', name: 'Metcon Engine', coach: 'L. Klein', desc: { de: 'Ruderergometer, Kettlebells und kurze, harte Intervalle.', en: 'Rowing intervals, kettlebells, and structured output blocks.' }, level: 'High Intensity' },
  { cat: 'mobility', day: { de: 'Dienstag', en: 'Tuesday' }, time: '19:00', name: 'Atem & Gelenke', coach: 'S. Hoffmann', desc: { de: 'Aktive Hüft-, Schulter- und Wirbelsäulenmobilität nach der Schicht.', en: 'Active hip, shoulder, and spine mobility to restore range of motion.' }, level: 'Recovery' },
  { cat: 'kraft', day: { de: 'Mittwoch', en: 'Wednesday' }, time: '17:30', name: 'Olympic Lifting', coach: 'M. Weber', desc: { de: 'Reißen und Stoßen mit Fokus auf Timing und Geschwindigkeit.', en: 'Snatch and clean & jerk progressions focused on timing and speed.' }, level: 'Intermediate' },
  { cat: 'hiit', day: { de: 'Donnerstag', en: 'Thursday' }, time: '18:00', name: 'Sled & Carry Lab', coach: 'L. Klein', desc: { de: 'Kraftausdauer mit Schlitten, Sandsäcken und Farmer Walks.', en: 'Work-capacity training with sled pushes, sandbags, and carries.' }, level: 'High Intensity' },
  { cat: 'mobility', day: { de: 'Samstag', en: 'Saturday' }, time: '11:00', name: 'Sunday Reset Prep', coach: 'S. Hoffmann', desc: { de: 'Ruhige Ganzkörper-Session mit Atemarbeit und Faszienpflege.', en: 'Calm full-body flow pairing breathwork with joint maintenance.' }, level: 'Recovery' },
];

const TIERS = [
  { id: 'open', name: 'Open Gym', monthly: 59, perks: { de: ['Freihantel- & Platform-Zugang', 'Umkleiden & Duschen', 'Monatlicher Trainingsplan-Check'], en: ['Full free-weight & platform access', 'Lockers & showers', 'Monthly training check-in'] } },
  { id: 'group', name: 'Athletes', monthly: 95, perks: { de: ['Alles aus Open Gym', 'Unbegrenzte Kleingruppenkurse', 'Video-Technikanalyse'], en: ['Everything in Open Gym', 'Unlimited small-group classes', 'Video technique feedback'] } },
  { id: 'pro', name: 'Coaching+', monthly: 149, perks: { de: ['Alles aus Athletes', '2× Personal Coaching / Monat', 'Individueller Zyklusplan'], en: ['Everything in Athletes', '2× personal coaching / month', 'Custom mesocycle programming'] } },
];

let lang = 'de';
let activeCat = 'alle';
let billing = 'monthly';
let selectedTier = 'group';

function renderClasses() {
  const list = activeCat === 'alle' ? CLASSES : CLASSES.filter((c) => c.cat === activeCat);
  document.getElementById('class-grid').innerHTML = list.map((c) => `
    <article class="class-card">
      <div class="class-top"><span>${c.day[lang]}</span><span>${c.time}</span></div>
      <h3>${c.name}</h3>
      <p>${c.desc[lang]}</p>
      <div class="class-meta"><span>Coach: ${c.coach}</span><span>${c.level}</span></div>
    </article>
  `).join('');
}

function renderPricing() {
  const t = I18N[lang];
  const mult = billing === 'annual' ? 0.85 : 1;
  document.getElementById('tier-grid').innerHTML = TIERS.map((tier) => {
    const price = Math.round(tier.monthly * mult);
    const active = tier.id === selectedTier;
    return `
      <button type="button" class="tier-card ${active ? 'is-selected' : ''}" data-tier="${tier.id}" aria-pressed="${active}">
        <h3>${tier.name}</h3>
        <div class="tier-price">${lang === 'de' ? `${price} €` : `€${price}`} <span>${t.perMonth}</span></div>
        <ul>${tier.perks[lang].map((p) => `<li>${p}</li>`).join('')}</ul>
      </button>
    `;
  }).join('');

  document.querySelectorAll('.tier-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTier = btn.dataset.tier;
      renderPricing();
    });
  });

  const current = TIERS.find((x) => x.id === selectedTier) || TIERS[1];
  const finalPrice = Math.round(current.monthly * mult);
  document.getElementById('calc-summary').innerHTML = `
    <strong>${t.selectedText(current.name, finalPrice, billing)}</strong>
    <span style="color:var(--muted);font-size:0.84rem">${t.annualNote}</span>
  `;
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.cat;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderClasses();
  });
});

document.querySelectorAll('.bill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    billing = btn.dataset.bill;
    document.querySelectorAll('.bill-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderPricing();
  });
});

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang: next }) => {
    lang = next;
    applyTranslations(I18N, lang);
    renderClasses();
    renderPricing();
  },
});
