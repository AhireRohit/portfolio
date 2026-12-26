import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/kiosk-ecke-42.json';

initEngagementWidget(widgetKb);

const I18N = {
  de: {
    pageTitle: 'KIOSK ECKE 42: Späti, Getränke & Paketshop',
    skip: 'Zum Sortiment springen',
    brandSub: 'Kiosk & Paketshop',
    navAria: 'Hauptnavigation',
    navShelf: 'Sortiment',
    navServices: 'Paket & Service',
    heroTitle: 'Alles für den schnellen Halt an der Ecke.',
    heroLead: 'Kühle Getränke, Snacks, Kaffee to go, Zeitschriften und unkomplizierte Paketannahme — täglich bis spät abends geöffnet.',
    ctaShelf: 'Ins Regal schauen',
    ctaServices: 'Paketdienste prüfen',
    hoursLine: 'Musterzeiten: Täglich 07:00 – 23:00 Uhr',
    heroCaption: 'Foto: Danny Greenberg / Unsplash (kostenlose Lizenz)',
    shelfEyebrow: 'Muster-Sortiment',
    shelfTitle: 'Kategorien im Kiosk',
    filterAria: 'Kategorien filtern',
    fAll: 'Alle', fDrinks: 'Getränke', fSnacks: 'Snacks', fCoffee: 'Kaffee',
    svcEyebrow: 'Beispiel-Services',
    svcTitle: 'Paketshop & Alltagshilfe',
    s1: 'Annahme & Abholung kleiner bis mittlerer Pakete (Musterangabe).',
    s2t: 'Kartenzahlung', s2: 'EC-Karte, Visa, Mastercard und kontaktloses Zahlen ab 1 €.',
    s3t: 'Druck & Scan', s3: 'Retourenlabel schnell in S/W ausdrucken (Beispielservice).',
    demoNote: 'Hinweis: Eigenständiges Portfolio-Konzept ohne realen Geschäftsbetrieb. Alle Angaben sind Musterdaten.',
    backLink: '← Zurück zum Portfolio',
  },
  en: {
    pageTitle: 'KIOSK ECKE 42: Corner Shop, Drinks & Parcel Hub',
    skip: 'Skip to shelf',
    brandSub: 'Corner Shop & Parcels',
    navAria: 'Primary navigation',
    navShelf: 'Shelves',
    navServices: 'Parcel & Services',
    heroTitle: 'Everything you need on the corner.',
    heroLead: 'Chilled drinks, late-night snacks, coffee to go, magazines, and simple parcel pickup every day until 23:00.',
    ctaShelf: 'Browse shelves',
    ctaServices: 'Check parcel services',
    hoursLine: 'Sample hours: Daily 07:00 – 23:00',
    heroCaption: 'Photo: Danny Greenberg / Unsplash (free license)',
    shelfEyebrow: 'Sample inventory',
    shelfTitle: 'Shop categories',
    filterAria: 'Filter categories',
    fAll: 'All', fDrinks: 'Drinks', fSnacks: 'Snacks', fCoffee: 'Coffee',
    svcEyebrow: 'Sample services',
    svcTitle: 'Parcel desk & everyday help',
    s1: 'Drop-off and pickup for small to medium parcels (sample note).',
    s2t: 'Card payments', s2: 'Debit, Visa, Mastercard, and contactless payments from €1.',
    s3t: 'Print & scan', s3: 'Quick B&W return-label printing (sample service).',
    demoNote: 'Note: Standalone portfolio concept with no real business affiliation. All details are sample data.',
    backLink: '← Back to portfolio',
  },
};

const SHELF = [
  { cat: 'drinks', name: 'Mate & Limos gekühlt', price: { de: 'ab 2,20 €', en: 'from €2.20' }, desc: { de: 'Große Auswahl im Kühlregal (Musterpreis).', en: 'Chilled selection ready to grab (sample).' } },
  { cat: 'drinks', name: 'Wasser & Schorlen', price: { de: 'ab 1,50 €', en: 'from €1.50' }, desc: { de: 'Still, medium und spritzig.', en: 'Still, sparkling, and fruit spritzers.' } },
  { cat: 'snacks', name: 'Nüsse, Riegel & Chips', price: { de: 'ab 1,80 €', en: 'from €1.80' }, desc: { de: 'Klassiker für unterwegs und den Abend.', en: 'Everyday classics for the commute or evening.' } },
  { cat: 'snacks', name: 'Süßes & Eis', price: { de: 'ab 1,20 €', en: 'from €1.20' }, desc: { de: 'Kleine Extras direkt an der Theke.', en: 'Sweet picks right at the counter.' } },
  { cat: 'kaffee', name: 'Espresso / Cappuccino to go', price: { de: 'ab 2,50 €', en: 'from €2.50' }, desc: { de: 'Frisch aus dem Siebträger (Muster).', en: 'Freshly brewed to go (sample).' } },
  { cat: 'kaffee', name: 'Belegtes Brötchen', price: { de: 'ab 3,20 €', en: 'from €3.20' }, desc: { de: 'Vormittags frisch in der Auslage.', en: 'Available mornings while stock lasts.' } },
];

let lang = 'de';
let cat = 'alle';

function updateStatus() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date());
  const mins = Number(parts.find((p) => p.type === 'hour').value) * 60 + Number(parts.find((p) => p.type === 'minute').value);
  const open = mins >= 7 * 60 && mins < 23 * 60;
  const el = document.getElementById('kiosk-status');
  el.textContent = lang === 'de'
    ? open ? 'Musterstatus: Geöffnet · bis 23:00 Uhr' : 'Musterstatus: Geschlossen · ab 07:00 Uhr'
    : open ? 'Sample status: Open · until 23:00' : 'Sample status: Closed · opens 07:00';
}

function renderShelf() {
  const list = cat === 'alle' ? SHELF : SHELF.filter((s) => s.cat === cat);
  document.getElementById('shelf-grid').innerHTML = list.map((s) => `
    <article class="shelf-card">
      <span>${s.price[lang]}</span>
      <strong>${s.name}</strong>
      <p>${s.desc[lang]}</p>
    </article>
  `).join('');
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    cat = btn.dataset.cat;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderShelf();
  });
});

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang: next }) => {
    lang = next;
    applyTranslations(I18N, lang);
    updateStatus();
    renderShelf();
  },
});
