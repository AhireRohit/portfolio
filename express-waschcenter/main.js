import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/express-waschcenter.json';

initEngagementWidget(widgetKb);

const OPEN_HOUR = 8;
const CLOSE_HOUR = 18;

const I18N = {
  de: {
    pageTitle: 'Express Waschcenter Hamburg — Wäscherei & Textilreinigung in St. Georg',
    skip: 'Zum Hauptinhalt springen',
    navAria: 'Hauptnavigation',
    navServices: 'Leistungen',
    navHours: 'Öffnungszeiten',
    navDirections: 'Anfahrt',
    navPlan: 'Route planen',
    heroEyebrow: 'Direkt am Hansaplatz · 5 Min. vom Hauptbahnhof',
    heroTitle: 'Frische Wäsche, klarer Kopf.',
    heroLead:
      'Vom schnellen Komplettservice bis zur eigenen chemischen Reinigung vor Ort: Das Express Waschcenter in Hamburg St. Georg kümmert sich verlässlich um Alltagswäsche, Anzüge, Heimtextilien und Gewerbekunden.',
    ctaService: 'Leistung auswählen',
    ctaMaps: 'Auf Google Maps öffnen',
    factsAria: 'Kurzinformationen',
    factAddress: 'Adresse',
    factPhone: 'Telefon',
    factHours: 'Öffnungszeiten',
    factHoursVal: 'Mo–Sa, 08:00–18:00 Uhr',
    svcEyebrow: 'Service-Auswahl',
    svcTitle: 'Welche Wäsche steht an?',
    svcDesc:
      'Wählen Sie eine Kategorie, um den passenden Ablauf, typische Textilien und praktische Hinweise direkt zu sehen. Die aufgeführten Leistungsarten entsprechen dem verifizierten Angebot; konkrete Preise erhalten Sie vor Ort.',
    tabsAria: 'Leistungskategorien',
    tabKomplett: 'Komplettservice',
    tabReinigung: 'Textilreinigung',
    tabSpezial: 'Spezialpflege & Mangel',
    tabGewerbe: 'Gewerbe & Hol-Service',
    hoursEyebrow: 'Öffnungszeiten',
    hoursTitle: 'Wann wir für Sie da sind',
    hoursListAria: 'Wochenübersicht Öffnungszeiten',
    day1: 'Montag',
    day2: 'Dienstag',
    day3: 'Mittwoch',
    day4: 'Donnerstag',
    day5: 'Freitag',
    day6: 'Samstag',
    day0: 'Sonntag & Feiertage',
    closedWord: 'Geschlossen',
    hoursNote:
      'Hinweis: An Feiertagen gelten abweichende Schließtage. Der Status oben richtet sich nach der aktuellen Uhrzeit in Hamburg (MEZ/MESZ).',
    dirEyebrow: 'Anfahrt & Kontakt',
    dirTitle: 'Mitten in St. Georg',
    hintWalk: 'Fußweg',
    hintWalkVal: 'Ca. 5 Gehminuten vom Hamburger Hauptbahnhof',
    hintPhone: 'Telefon',
    hintEmail: 'E-Mail',
    hintWeb: 'Website',
    btnMaps: 'Route in Google Maps öffnen ↗',
    btnCopy: 'Adresse kopieren',
    stepsEyebrow: 'Ablauf',
    stepsTitle: 'In drei klaren Schritten zu frischer Wäsche',
    step1Title: 'Vorbeibringen oder abholen lassen',
    step1Body:
      'Geben Sie Ihre Wäsche Montag bis Samstag direkt am Hansaplatz ab oder fragen Sie telefonisch nach dem Hol- und Bringservice im Hamburger Raum.',
    step2Title: 'Passende Pflege vor Ort',
    step2Body:
      'Ob Alltagswäsche im Komplettservice oder Anzug in der hauseigenen Reinigungsmaschine: Die Behandlung richtet sich nach Material und Pflegeetikett.',
    step3Title: 'Ordentlich gelegt abholen',
    step3Body:
      'Viele Standardaufträge (z. B. bis 8 kg Komplettservice) sind laut Betriebsangabe innerhalb weniger Stunden abholbereit.',
    footerNote:
      'Unabhängiges Portfolio-Konzept zu Demonstrationszwecken. Es besteht keine geschäftliche Verbindung zum genannten Betrieb. Verifizierte Angaben laut öffentlicher Website (<a href="https://www.express-waschcenter.de" target="_blank" rel="noopener noreferrer">express-waschcenter.de</a>).',
    backLink: '← Zurück zur Portfolio-Übersicht',
    asideTurnaround: 'Bearbeitungszeit',
    asideIdeal: 'Typisch geeignet für',
    asidePriceTitle: 'Preisauskunft',
    asidePriceText:
      'Auf dieser Portfolio-Demo werden keine fiktiven Preise angezeigt. Verbindliche Auskünfte erhalten Sie direkt im Geschäft oder telefonisch.',
    asideCall: 'Kurz anrufen: 040 280 46 55',
    copiedOk: 'Adresse in die Zwischenablage kopiert.',
  },
  en: {
    pageTitle: 'Express Waschcenter Hamburg — Laundry & Dry Cleaning in St. Georg',
    skip: 'Skip to main content',
    navAria: 'Primary navigation',
    navServices: 'Services',
    navHours: 'Hours',
    navDirections: 'Directions',
    navPlan: 'Plan route',
    heroEyebrow: 'Right at Hansaplatz · 5 min from Central Station',
    heroTitle: 'Fresh laundry, clear mind.',
    heroLead:
      'From fast full-service wash-dry-fold to in-house dry cleaning: Express Waschcenter in Hamburg St. Georg reliably cares for everyday laundry, suits, home textiles, and commercial accounts.',
    ctaService: 'Choose a service',
    ctaMaps: 'Open in Google Maps',
    factsAria: 'Quick facts',
    factAddress: 'Address',
    factPhone: 'Phone',
    factHours: 'Opening hours',
    factHoursVal: 'Mon–Sat, 08:00–18:00',
    svcEyebrow: 'Service selector',
    svcTitle: 'What laundry needs care?',
    svcDesc:
      'Select a category to see the matching workflow, typical fabrics, and practical notes. Service types reflect the verified public offering; exact pricing is provided on site.',
    tabsAria: 'Service categories',
    tabKomplett: 'Full service',
    tabReinigung: 'Dry cleaning',
    tabSpezial: 'Specialty care & press',
    tabGewerbe: 'Commercial & pickup',
    hoursEyebrow: 'Opening hours',
    hoursTitle: 'When we are open',
    hoursListAria: 'Weekly opening hours',
    day1: 'Monday',
    day2: 'Tuesday',
    day3: 'Wednesday',
    day4: 'Thursday',
    day5: 'Friday',
    day6: 'Saturday',
    day0: 'Sunday & holidays',
    closedWord: 'Closed',
    hoursNote:
      'Note: Public holidays may differ. The live status badge above uses current local time in Hamburg (CET/CEST).',
    dirEyebrow: 'Directions & contact',
    dirTitle: 'Right in St. Georg',
    hintWalk: 'On foot',
    hintWalkVal: 'Approx. 5-minute walk from Hamburg Hauptbahnhof',
    hintPhone: 'Phone',
    hintEmail: 'Email',
    hintWeb: 'Website',
    btnMaps: 'Open route in Google Maps ↗',
    btnCopy: 'Copy address',
    stepsEyebrow: 'Process',
    stepsTitle: 'Three clear steps to fresh laundry',
    step1Title: 'Drop off or request pickup',
    step1Body:
      'Drop off your laundry Monday through Saturday at Hansaplatz, or call to ask about pickup and delivery across Hamburg.',
    step2Title: 'Tailored care on site',
    step2Body:
      'Whether everyday wash-dry-fold or suits in the in-house cleaning machine, care follows fabric type and label guidance.',
    step3Title: 'Pick up neatly folded',
    step3Body:
      'According to the business, many standard orders (e.g. up to 8 kg full service) are ready within a few hours.',
    footerNote:
      'Independent portfolio concept for demonstration purposes with no affiliation to the featured business. Verified details from the public website (<a href="https://www.express-waschcenter.de" target="_blank" rel="noopener noreferrer">express-waschcenter.de</a>).',
    backLink: '← Back to portfolio overview',
    asideTurnaround: 'Turnaround',
    asideIdeal: 'Typically suited for',
    asidePriceTitle: 'Pricing info',
    asidePriceText:
      'No fictional prices are shown in this portfolio demo. Confirm exact quotes directly in store or by phone.',
    asideCall: 'Call: 040 280 46 55',
    copiedOk: 'Address copied to clipboard.',
  },
};

const SERVICES = {
  de: {
    komplett: {
      badge: 'Beliebter Alltagsservice',
      title: 'Komplettservice: Waschen, Trocknen & Legen',
      description:
        'Für alle, die keine Zeit vor der Trommel verbringen möchten: Sie geben Ihre Alltagswäsche ab und holen sie sauber, trocken und ordentlich zusammengelegt wieder ab.',
      turnaround: 'Oft in wenigen Stunden fertig (z. B. bis 8 kg)',
      idealFor: 'Alltagskleidung, Bettwäsche, Handtücher, Sportwäsche',
      items: [
        'Sortierung nach Farben und Pflegehinweisen vor dem Waschen',
        'Schonende Nutzung moderner Maschinen mit Ökostrom',
        'Trocknen und ordentliches Zusammenlegen im Paket enthalten',
        'Persönliche Annahme direkt am Hansaplatz in St. Georg',
      ],
    },
    reinigung: {
      badge: 'Eigene Reinigungsmaschine vor Ort',
      title: 'Chemische Textilreinigung im eigenen Haus',
      description:
        'Empfindliche Garderobe bleibt direkt in St. Georg: Dank hauseigener Reinigungsmaschine werden Anzüge, Mäntel und Kleider fachgerecht behandelt.',
      turnaround: 'Abholzeit nach Aufwand bei der Annahme',
      idealFor: 'Anzüge, Blazer, Wollmäntel, Abendkleider, Seide',
      items: [
        'Begutachtung von Flecken und Material direkt an der Theke',
        'Hauseigene Textilreinigung ohne Umweg über externe Großwäschereien',
        'Formgerechte Aufbereitung und knitterfreie Ausgabe',
        'Individuelle Auskunft zu Sondertextilien und Preisen vor Ort',
      ],
    },
    spezial: {
      badge: 'Heimtextilien & Leder',
      title: 'Spezialpflege, Heißmangel & mehr',
      description:
        'Für Stücke, die eine ruhige Hand und passende Maschinen brauchen — von glatt gemangelter Tischwäsche bis zu Gardinen, Teppichen und Leder.',
      turnaround: 'Nach Absprache je nach Material & Größe',
      idealFor: 'Gardinen, Teppiche, Lederjacken, Tisch- & Bettwäsche',
      items: [
        'Heißmangel für knitterfreie Bett- und Tischwäsche',
        'Lederreinigung für Jacken und besondere Bekleidungsstücke',
        'Gardinen- und Teppichreinigung für frische Wohnräume',
        'Klare Empfehlung vorab, welche Pflege zum Material passt',
      ],
    },
    gewerbe: {
      badge: 'B2B & Hamburg-weit',
      title: 'Gewerbe-, Hotelservice & Hol-/Bringservice',
      description:
        'Für Hotels, Gastronomie, Praxen und Büros in Hamburg übernimmt das Express Waschcenter regelmäßige Textilmengen — auf Wunsch inklusive Abholung und Lieferung.',
      turnaround: 'Planbare Turnusse nach Vereinbarung',
      idealFor: 'Hotels, Restaurants, Arztpraxen, Studios & Firmen',
      items: [
        'Individuelles Angebot abgestimmt auf Menge und Abholrhythmus',
        'Hol- und Bringservice im gesamten Hamburger Raum möglich',
        'Verlässliche Ansprechpartner direkt im Familienbetrieb',
        'Direkte Kontaktaufnahme per Telefon oder E-Mail',
      ],
    },
  },
  en: {
    komplett: {
      badge: 'Popular everyday option',
      title: 'Full service: wash, dry & fold',
      description:
        'Drop off your everyday laundry and pick it up clean, dry, and neatly folded without waiting beside the machines.',
      turnaround: 'Often ready within a few hours (e.g. up to 8 kg)',
      idealFor: 'Everyday clothes, bedding, towels, sportswear',
      items: [
        'Sorted by color and care labels before washing',
        'Modern machines powered by green electricity',
        'Drying and neat folding included in the service',
        'In-person drop-off right at Hansaplatz in St. Georg',
      ],
    },
    reinigung: {
      badge: 'In-house cleaning machine',
      title: 'Dry cleaning done on site',
      description:
        'Delicate garments stay right in St. Georg: suits, coats, and dresses are treated directly in the shop’s own cleaning machine.',
      turnaround: 'Pickup timing confirmed at drop-off',
      idealFor: 'Suits, blazers, wool coats, evening wear, silk',
      items: [
        'Spot and fabric inspection directly at the counter',
        'In-house dry cleaning without outsourcing to remote plants',
        'Careful shaping and crease-free pickup',
        'Individual advice for specialty fabrics and pricing on site',
      ],
    },
    spezial: {
      badge: 'Home textiles & leather',
      title: 'Specialty care, rotary press & more',
      description:
        'For items that need gentle handling and dedicated equipment — from pressed table linens to curtains, rugs, and leather.',
      turnaround: 'Confirmed per item based on fabric & size',
      idealFor: 'Curtains, rugs, leather jackets, table & bed linens',
      items: [
        'Rotary heat press (Heißmangel) for crisp bed and table linens',
        'Leather cleaning for jackets and specialty garments',
        'Curtain and carpet cleaning for fresher living spaces',
        'Clear upfront guidance on the best care method',
      ],
    },
    gewerbe: {
      badge: 'B2B across Hamburg',
      title: 'Commercial, hotel & pickup service',
      description:
        'For hotels, restaurants, clinics, and offices in Hamburg, Express Waschcenter handles recurring textile loads — with pickup and delivery available.',
      turnaround: 'Scheduled routes by agreement',
      idealFor: 'Hotels, restaurants, medical practices, studios & offices',
      items: [
        'Custom quotes matched to volume and schedule',
        'Pickup and delivery across the greater Hamburg area',
        'Direct point of contact in the family-run business',
        'Reachable quickly by phone or email',
      ],
    },
  },
};

let currentLang = 'de';
let currentService = 'komplett';

const panelEl = document.getElementById('service-detail');
const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));

function renderService(key, lang) {
  const data = SERVICES[lang][key] || SERVICES[lang].komplett;
  const t = I18N[lang];
  panelEl.setAttribute('aria-labelledby', `tab-${key}`);
  panelEl.style.animation = 'none';
  void panelEl.offsetHeight;
  panelEl.style.animation = '';

  panelEl.innerHTML = `
    <div>
      <span class="service-meta">${data.badge}</span>
      <h3>${data.title}</h3>
      <p>${data.description}</p>
      <ul class="checklist">
        ${data.items.map((item) => `<li><span>${item}</span></li>`).join('')}
      </ul>
    </div>
    <aside class="service-aside">
      <div>
        <p class="aside-label">${t.asideTurnaround}</p>
        <p class="aside-value">${data.turnaround}</p>
      </div>
      <div>
        <p class="aside-label">${t.asideIdeal}</p>
        <p class="aside-value">${data.idealFor}</p>
      </div>
      <div>
        <p class="aside-label">${t.asidePriceTitle}</p>
        <p class="aside-note">${t.asidePriceText}</p>
      </div>
      <a class="btn btn-primary" href="tel:+49402804655">${t.asideCall}</a>
    </aside>
  `;
}

function selectTab(activeBtn) {
  currentService = activeBtn.dataset.service;
  tabButtons.forEach((b) => {
    const isActive = b === activeBtn;
    b.classList.toggle('is-active', isActive);
    b.setAttribute('aria-selected', String(isActive));
    b.setAttribute('tabindex', isActive ? '0' : '-1');
  });
  renderService(currentService, currentLang);
}

tabButtons.forEach((btn, idx) => {
  btn.addEventListener('click', () => selectTab(btn));
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = tabButtons[(idx + dir + tabButtons.length) % tabButtons.length];
      selectTab(next);
      next.focus();
    }
  });
});

export function getHamburgStatus(date = new Date(), lang = 'de') {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const dayStr = parts.find((p) => p.type === 'weekday')?.value;
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  const day = weekdayMap[dayStr] ?? date.getDay();
  const mins = hour * 60 + minute;

  const isOpen = day >= 1 && day <= 6 && mins >= OPEN_HOUR * 60 && mins < CLOSE_HOUR * 60;

  let label;
  if (lang === 'en') {
    label = isOpen
      ? 'Open now · until 18:00'
      : day === 0
        ? 'Closed Sundays · Mon from 08:00'
        : mins < OPEN_HOUR * 60
          ? 'Opens today at 08:00'
          : day === 6
            ? 'Closed now · Mon from 08:00'
            : 'Closed now · Tomorrow from 08:00';
  } else {
    label = isOpen
      ? 'Jetzt geöffnet · bis 18:00 Uhr'
      : day === 0
        ? 'Sonntags geschlossen · Mo ab 08:00'
        : mins < OPEN_HOUR * 60
          ? 'Heute ab 08:00 Uhr geöffnet'
          : day === 6
            ? 'Jetzt geschlossen · Mo ab 08:00'
            : 'Jetzt geschlossen · Morgen ab 08:00';
  }

  return { day, isOpen, label, badgeText: lang === 'en' ? (isOpen ? 'Open' : 'Closed') : isOpen ? 'Geöffnet' : 'Geschlossen' };
}

function updateHamburgStatus(lang) {
  const status = getHamburgStatus(new Date(), lang);
  const heroPill = document.getElementById('hero-status-pill');
  const badge = document.getElementById('hours-status-badge');

  if (heroPill) {
    heroPill.textContent = status.label;
    heroPill.classList.toggle('is-open', status.isOpen);
    heroPill.classList.toggle('is-closed', !status.isOpen);
  }
  if (badge) {
    badge.textContent = status.badgeText;
    badge.classList.toggle('is-open', status.isOpen);
    badge.classList.toggle('is-closed', !status.isOpen);
  }

  document.querySelectorAll('#hours-list li').forEach((li) => {
    li.classList.toggle('is-today', Number(li.dataset.day) === status.day);
  });
}

const copyBtn = document.getElementById('copy-address-btn');
const copyFeedback = document.getElementById('copy-feedback');

if (copyBtn && copyFeedback) {
  copyBtn.addEventListener('click', async () => {
    const address = 'Express Waschcenter Rusu UG, Zimmerpforte 4–6, 20099 Hamburg';
    try {
      await navigator.clipboard.writeText(address);
      copyFeedback.textContent = I18N[currentLang].copiedOk;
    } catch {
      copyFeedback.textContent = address;
    }
    setTimeout(() => {
      copyFeedback.textContent = '';
    }, 3500);
  });
}

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang }) => {
    currentLang = lang;
    applyTranslations(I18N, lang);
    renderService(currentService, lang);
    updateHamburgStatus(lang);
  },
});
