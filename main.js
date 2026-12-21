import { SITE_CONFIG } from './src/site-config.js';
import { initPreferences, applyTranslations } from './src/preferences.js';

const brandEl = document.getElementById('brand-name');
if (brandEl && SITE_CONFIG.brandName) {
  brandEl.textContent = SITE_CONFIG.brandName;
}

const I18N = {
  en: {
    pageTitle: `${SITE_CONFIG.brandName} — Websites and AI integrations for small businesses`,
    skip: 'Skip to projects',
    navAria: 'Primary navigation',
    navServices: 'Services',
    navProjects: 'Projects',
    navCases: 'Case Studies',
    navContact: 'Contact',
    heroEyebrow: 'Independent Web & AI Studio',
    heroTitle: 'Websites and <em>AI integrations</em> for small businesses',
    heroLead:
      'Fast, accessible websites paired with practical AI and WhatsApp automation that save time and make it easier for customers to reach you. Explore the first five portfolio concepts below — starting with independent businesses in Germany and built to expand internationally.',
    ctaProjects: 'View projects',
    ctaContact: 'Get in touch',
    servicesTitle: 'Services',
    servicesSubtitle: 'Practical digital tools built around how your business actually works.',
    svc1Title: 'Custom websites for small businesses',
    svc1Body:
      'Clear, mobile-first websites with your own visual identity, fast load times, accessible navigation, and verified business details so local and international customers trust you right away.',
    svc2Title: 'AI integration for FAQs & workflows',
    svc2Body:
      'Helpful AI assistants that answer recurring customer questions about hours, pricing, or services, and automate repetitive intake or follow-up tasks behind the scenes.',
    svc3Title: 'WhatsApp booking & direct support',
    svc3Body:
      'Streamlined WhatsApp integrations that let customers book appointments, confirm requests, or jump directly into personal support on the messaging app they already use.',
    servicesNote:
      'Note: The five demos below are standalone front-end portfolio concepts showcasing design and interaction craft — they do not include live booking, messaging, or AI services.',
    projectsTitle: 'Featured Concept Projects',
    projectsSubtitle:
      'Our first five concepts focus on real independent businesses in Germany — the opening chapter of a portfolio growing across countries and industries.',
    casesTitle: 'Case Studies',
    casesSubtitle: 'Customer need, design decisions, and main interaction for each concept.',
    contactEyebrow: 'Start a project',
    contactTitle: 'Ready to upgrade your website or automate routine customer inquiries?',
    contactLead:
      'Tell me about your business, what takes up too much time today, and whether you need a custom website, AI FAQ support, or WhatsApp booking.',
    transparencyTitle: 'Verification, Licensing & Sources',
    transparencyBody:
      'These first five concepts are built around real independent businesses in Germany, cross-checked against public official websites and Google Maps listings. No personal data is collected, and no demo forms submit bookings or orders. Original generated photography is used so the repository can be safely redistributed on GitHub.',
    footerLeft: 'Independent freelance portfolio concepts · No affiliation with the featured businesses.',
    footerRight: 'Built with Vite static multi-page output · GitHub Pages subpath ready.',
    openDemo: 'Open Live Demo ↗',
    caseStudyLink: 'Case Study',
    needLabel: 'Customer Need',
    designLabel: 'Design Decisions',
    interactionLabel: 'Main Interaction',
    emailCta: 'Email me',
    whatsappCta: 'Message on WhatsApp',
    bookingCta: 'Book an intro call',
    contactUnconfigured:
      'Contact details are intentionally left blank until you add your real email, WhatsApp number, or booking link in <code>src/site-config.js</code>. No placeholder address is published.',
  },
  de: {
    pageTitle: `${SITE_CONFIG.brandName} — Websites und KI-Integrationen für kleine Unternehmen`,
    skip: 'Zu den Projekten springen',
    navAria: 'Hauptnavigation',
    navServices: 'Leistungen',
    navProjects: 'Projekte',
    navCases: 'Fallstudien',
    navContact: 'Kontakt',
    heroEyebrow: 'Unabhängiges Web- & KI-Studio',
    heroTitle: 'Websites und <em>KI-Integrationen</em> für kleine Unternehmen',
    heroLead:
      'Schnelle, barrierearme Websites kombiniert mit praxisnaher KI- und WhatsApp-Automatisierung, die Zeit spart und den Kontakt für Kundinnen und Kunden vereinfacht. Entdecken Sie die ersten fünf Konzeptprojekte – gestartet mit unabhängigen Betrieben in Deutschland, offen für internationale Kundschaft.',
    ctaProjects: 'Projekte ansehen',
    ctaContact: 'Kontakt aufnehmen',
    servicesTitle: 'Leistungen',
    servicesSubtitle: 'Praxisnahe digitale Lösungen, abgestimmt auf den Arbeitsalltag kleiner Betriebe.',
    svc1Title: 'Individuelle Websites für kleine Unternehmen',
    svc1Body:
      'Klare, mobilfreundliche Websites mit eigenständigem Design, kurzen Ladezeiten, zugänglicher Navigation und verifizierten Unternehmensdaten für sofortiges Vertrauen.',
    svc2Title: 'KI-Integration für FAQs & Abläufe',
    svc2Body:
      'Nützliche KI-Assistenten, die wiederkehrende Fragen zu Öffnungszeiten, Preisen oder Leistungen beantworten und Routineaufgaben im Hintergrund automatisieren.',
    svc3Title: 'WhatsApp-Buchung & direkter Support',
    svc3Body:
      'Unkomplizierte WhatsApp-Integrationen für Terminvereinbarungen, Rückbestätigungen und direkten, persönlichen Kundenservice im gewohnten Messenger.',
    servicesNote:
      'Hinweis: Die fünf Demos unten sind reine Frontend-Portfolio-Konzepte ohne Live-Buchung, ohne Messaging-Anbindung und ohne aktive KI-Dienste.',
    projectsTitle: 'Ausgewählte Konzeptprojekte',
    projectsSubtitle:
      'Die ersten fünf Konzepte widmen sich echten unabhängigen Betrieben in Deutschland – der Auftakt für ein international wachsendes Portfolio.',
    casesTitle: 'Fallstudien',
    casesSubtitle: 'Kundenbedarf, Designentscheidungen und Hauptinteraktion je Konzept.',
    contactEyebrow: 'Projekt anfragen',
    contactTitle: 'Bereit für eine neue Website oder weniger Routineaufwand im Kundenservice?',
    contactLead:
      'Schreiben Sie kurz, worum es in Ihrem Betrieb geht und ob Sie eine individuelle Website, KI-FAQ-Unterstützung oder WhatsApp-Terminbuchung planen.',
    transparencyTitle: 'Verifizierung, Lizenzen & Quellen',
    transparencyBody:
      'Diese ersten fünf Konzepte basieren auf realen unabhängigen Betrieben in Deutschland, abgeglichen mit offiziellen Websites und Google-Maps-Einträgen. Es werden keine personenbezogenen Daten erhoben; keine Demo sendet Buchungen oder Bestellungen ab. Alle Bilder sind eigenständig generiert und für GitHub geeignet.',
    footerLeft: 'Unabhängige Portfolio-Konzepte · Keine geschäftliche Verbindung zu den vorgestellten Betrieben.',
    footerRight: 'Erstellt mit Vite Multi-Page-Build · Bereit für GitHub-Pages-Unterpfade.',
    openDemo: 'Live-Demo öffnen ↗',
    caseStudyLink: 'Fallstudie',
    needLabel: 'Kundenbedarf',
    designLabel: 'Designentscheidungen',
    interactionLabel: 'Hauptinteraktion',
    emailCta: 'E-Mail schreiben',
    whatsappCta: 'Über WhatsApp schreiben',
    bookingCta: 'Erstgespräch buchen',
    contactUnconfigured:
      'Kontaktdaten sind bewusst leer gelassen, bis Sie Ihre echte E-Mail-Adresse, WhatsApp-Nummer oder einen Buchungslink in <code>src/site-config.js</code> eintragen. Es werden keine Platzhalter-Adressen veröffentlicht.',
  },
};

const PROJECTS = [
  {
    id: 'cs-laundry',
    href: './express-waschcenter/',
    desktopImg: './screenshots/express-waschcenter-desktop.png',
    mobileImg: './screenshots/express-waschcenter-mobile.png',
    name: 'Express Waschcenter',
    city: 'Hamburg, DE',
    address: 'Zimmerpforte 4–6, 20099 Hamburg',
    cat: { en: 'Laundry Service', de: 'Wäscherei & Reinigung' },
    desc: {
      en: 'Bright, scannable Nordic-utility concept featuring an interactive service selector, live Hamburg open/closed status (Mo–Sa 08:00–18:00), and one-click directions.',
      de: 'Helles, klar strukturiertes Konzept mit interaktiver Service-Auswahl, Live-Öffnungsstatus für Hamburg (Mo–Sa 08:00–18:00) und direkter Route.',
    },
    num: '01 · Hamburg, Germany',
    numDe: '01 · Hamburg, Deutschland',
    need: {
      en: 'Visitors near Hamburg Hauptbahnhof need instant answers: are they open right now, do they handle suits or curtains, and how do I walk there?',
      de: 'Gäste nahe dem Hauptbahnhof brauchen schnelle Antworten: Ist gerade geöffnet, werden Anzüge oder Gardinen gereinigt und wie finde ich den Weg?',
    },
    design: {
      en: 'Porcelain white canvas (with a clean dark counterpart), crisp azure accent, Plus Jakarta Sans + JetBrains Mono, and generous spacing evoke freshly pressed linen.',
      de: 'Porzellanweiß (inkl. kontrastreichem Dunkelmodus), klares Azurblau, Plus Jakarta Sans + JetBrains Mono und ruhige Abstände.',
    },
    interaction: {
      en: 'Keyboard-accessible service tabs update care checklists live, paired with a timezone-aware Hamburg status badge (08:00–18:00) and address copy button.',
      de: 'Tastaturbedienbare Service-Tabs aktualisieren Checklisten sofort, ergänzt um einen zeitzonenbasierten Status (08:00–18:00) und Adress-Kopie.',
    },
  },
  {
    id: 'cs-restaurant',
    href: './rauher-mann/',
    desktopImg: './screenshots/rauher-mann-desktop.png',
    mobileImg: './screenshots/rauher-mann-mobile.png',
    name: 'Gasthaus zum Rauhen Mann',
    city: 'Freiburg, DE',
    address: 'Insel 4, 79098 Freiburg im Breisgau',
    cat: { en: 'Restaurant', de: 'Restaurant' },
    desc: {
      en: 'Warm editorial aesthetic with Cormorant Garamond typography, verified menu excerpt linking directly to the official menu, daily traditions, and phone contact.',
      de: 'Warmes Editorial-Design mit Cormorant Garamond, verifiziertem Speisekarten-Auszug inkl. Direktlink zur offiziellen Karte, Tagesgerichten und Telefonkontakt.',
    },
    num: '02 · Freiburg, Germany',
    numDe: '02 · Freiburg, Deutschland',
    need: {
      en: 'Diners looking for traditional regional cuisine want to scan verified dishes quickly, check kitchen hours, and see how to reserve by phone.',
      de: 'Gäste möchten regionale Klassiker schnell filtern, Küchenzeiten prüfen und unkompliziert telefonisch reservieren.',
    },
    design: {
      en: 'Warm parchment ground (and warm espresso dark mode), terracotta highlights, and classic Cormorant Garamond serifs frame editorial food photography.',
      de: 'Warmes Pergament (sowie Espresso-Dunkelmodus), Terrakotta-Akzente und klassische Cormorant-Garamond-Serifen.',
    },
    interaction: {
      en: 'Category filters slice the verified menu excerpt smoothly and link directly to rauher-mann.de/speisekarte/ for the complete current offering.',
      de: 'Kategoriefilter gliedern den abgeglichenen Kartenauszug flüssig und verlinken direkt auf rauher-mann.de/speisekarte/.',
    },
  },
  {
    id: 'cs-cinema',
    href: './theatiner-film/',
    desktopImg: './screenshots/theatiner-film-desktop.png',
    mobileImg: './screenshots/theatiner-film-mobile.png',
    name: 'Theatiner Filmtheater',
    city: 'Munich, DE',
    address: 'Theatinerstraße 32, 80333 München',
    cat: { en: 'Arthouse Cinema', de: 'Programmkino' },
    desc: {
      en: 'Poster-inspired 1950s cinema layout with bold condensed display type, a 7-day keyboard-accessible date switcher, and clear sample-schedule labeling.',
      de: 'Plakatives 1950er-Jahre-Kino-Layout mit markanter Display-Typografie, 7-Tage-Spielplanwechsler und klar gekennzeichneten Musterdaten.',
    },
    num: '03 · Munich, Germany',
    numDe: '03 · München, Deutschland',
    need: {
      en: 'Arthouse filmgoers want to browse the week’s OV/OmU screenings at a glance while honoring the character of a landmark 1950s cinema.',
      de: 'Kinofans wollen OV/OmU-Vorstellungen der Woche auf einen Blick erfassen und dabei den Charakter des denkmalgeschützten Hauses erleben.',
    },
    design: {
      en: 'Obsidian dark mode (with a warm ivory light variant), velvet burgundy accents, brass highlights, and tall Oswald poster headlines paired with Instrument Serif.',
      de: 'Obsidian-Dunkelmodus (inkl. warmem Elfenbein-Hellmodus), Burgunderrot, Messing sowie Oswald-Plakatschrift mit Instrument Serif.',
    },
    interaction: {
      en: 'A 7-day tab strip switches poster-styled screening cards by day, prominently labeling sample schedules and linking to theatiner-film.de.',
      de: 'Eine 7-Tage-Leiste wechselt die Vorstellungs-Karten tastaturbedienbar und verlinkt direkt zum echten Programm auf theatiner-film.de.',
    },
  },
  {
    id: 'cs-bar',
    href: './sonderbar/',
    desktopImg: './screenshots/sonderbar-desktop.png',
    mobileImg: './screenshots/sonderbar-mobile.png',
    name: 'SonderBar',
    city: 'Dresden, DE',
    address: 'Würzburger Str. 40, 01187 Dresden',
    cat: { en: 'Cocktail Bar', de: 'Cocktailbar' },
    desc: {
      en: 'Intimate emerald and amber-gold palette with dual category and flavor-profile filtering for a clearly labeled sample drinks menu and late-night hours.',
      de: 'Atmosphärisches Smaragd- und Gold-Design mit kombinierter Kategorie- und Geschmacksprofil-Filterung sowie klaren Öffnungszeiten.',
    },
    num: '04 · Dresden, Germany',
    numDe: '04 · Dresden, Deutschland',
    need: {
      en: 'A bar known for hundreds of cocktails and over 100 whiskies needs a way for guests to narrow choices by mood before arriving, plus fast access to hours.',
      de: 'Eine Bar mit riesiger Auswahl braucht schnelle Orientierung nach Geschmack und Kategorie sowie direkten Zugriff auf Öffnungszeiten und Anfahrt.',
    },
    design: {
      en: 'Deep emerald charcoal backdrop (plus a refined sage-cream light mode) with amber-gold accents using Playfair Display and DM Sans.',
      de: 'Tiefes Smaragd-Anthrazit (sowie heller Salbei-Creme-Modus) mit Bernstein-Gold, Playfair Display und DM Sans.',
    },
    interaction: {
      en: 'Two-dimensional local filtering combines drink category tabs with flavor-profile pills and updates dynamically across both languages.',
      de: 'Zweidimensionale Filterung kombiniert Getränkekategorien mit Geschmacksprofilen und passt alle Beschriftungen live an die Sprache an.',
    },
  },
  {
    id: 'cs-print',
    href: './copy-now/',
    desktopImg: './screenshots/copy-now-desktop.png',
    mobileImg: './screenshots/copy-now-mobile.png',
    name: 'Copy now!',
    city: 'Leipzig, DE',
    address: 'Mozartstraße 6, 04107 Leipzig',
    cat: { en: 'Print Shop', de: 'Copyshop & Druckerei' },
    desc: {
      en: 'Bold Swiss-modern CMYK-inspired print studio with a validated local quote builder covering product, format, paper stock, finishing, and quantity.',
      de: 'Markantes CMYK-inspiriertes Studio-Design mit validiertem lokalem Angebotsrechner für Produkt, Format, Papier, Veredelung und Auflage.',
    },
    num: '05 · Leipzig, Germany',
    numDe: '05 · Leipzig, Deutschland',
    need: {
      en: 'Students and local businesses near the university library want fast orientation on formats, paper stocks, binding options, and rough print costs before walking in.',
      de: 'Studierende und Betriebe brauchen schnelle Orientierung zu Formaten, Papieren, Bindungen und ungefähren Druckkosten.',
    },
    design: {
      en: 'Swiss-modern CMYK palette (cyan, vermilion, ochre, ink black), crisp 2px borders, offset shadows, and Space Grotesk + IBM Plex Mono — balanced in both light and dark modes.',
      de: 'Schweizer CMYK-Palette (Cyan, Zinnober, Ocker, Schwarz), klare 2px-Rahmen und Space Grotesk + IBM Plex Mono in Hell- und Dunkelmodus.',
    },
    interaction: {
      en: 'A client-side quote builder syncs slider and number input (1–250), validates blank/negative/decimal/over-max inputs transparently, and updates totals live.',
      de: 'Der lokale Rechner synchronisiert Schieberegler und Zahlenfeld (1–250), validiert Fehleingaben transparent und aktualisiert den Richtpreis live.',
    },
  },
];

function renderProjects(lang) {
  const s = I18N[lang];
  const grid = document.getElementById('project-grid');
  grid.innerHTML = PROJECTS.map(
    (p) => `
    <article class="project-card">
      <div class="card-media">
        <img src="${p.desktopImg}" alt="${lang === 'de' ? 'Desktop-Vorschau von' : 'Desktop preview of'} ${p.name}" loading="lazy" />
        <img class="mobile-thumb" src="${p.mobileImg}" alt="${lang === 'de' ? 'Mobil-Vorschau von' : 'Mobile preview of'} ${p.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="pill">${p.cat[lang]}</span>
          <span class="city">${p.city}</span>
        </div>
        <h3>${p.name}</h3>
        <p class="card-address">${p.address}</p>
        <p class="card-desc">${p.desc[lang]}</p>
        <div class="card-actions">
          <a class="btn btn-primary btn-sm" href="${p.href}">${s.openDemo}</a>
          <a class="text-link" href="#${p.id}">${s.caseStudyLink}</a>
        </div>
      </div>
    </article>`
  ).join('');
}

function renderCases(lang) {
  const s = I18N[lang];
  const list = document.getElementById('cases-list');
  list.innerHTML = PROJECTS.map(
    (p) => `
    <article class="case-item" id="${p.id}">
      <div class="case-title">
        <span>${lang === 'de' ? p.numDe : p.num}</span>
        <h3>${p.name}</h3>
      </div>
      <div class="case-cols">
        <div>
          <h4>${s.needLabel}</h4>
          <p>${p.need[lang]}</p>
        </div>
        <div>
          <h4>${s.designLabel}</h4>
          <p>${p.design[lang]}</p>
        </div>
        <div>
          <h4>${s.interactionLabel}</h4>
          <p>${p.interaction[lang]}</p>
        </div>
      </div>
    </article>`
  ).join('');
}

function renderContact(lang) {
  const s = I18N[lang];
  const container = document.getElementById('contact-actions');
  const actions = [];

  if (SITE_CONFIG.contactEmail) {
    actions.push(`<a class="btn btn-invert" href="mailto:${SITE_CONFIG.contactEmail}">${s.emailCta}: ${SITE_CONFIG.contactEmail}</a>`);
  }
  if (SITE_CONFIG.whatsappNumber) {
    const clean = SITE_CONFIG.whatsappNumber.replace(/\D+/g, '');
    actions.push(`<a class="btn btn-invert-outline" href="https://wa.me/${clean}" target="_blank" rel="noopener noreferrer">${s.whatsappCta} ↗</a>`);
  }
  if (SITE_CONFIG.bookingUrl) {
    actions.push(`<a class="btn btn-invert-outline" href="${SITE_CONFIG.bookingUrl}" target="_blank" rel="noopener noreferrer">${s.bookingCta} ↗</a>`);
  }

  if (actions.length === 0) {
    container.innerHTML = `<div class="contact-config-note">${s.contactUnconfigured}</div>`;
  } else {
    container.innerHTML = actions.join('');
  }
}

initPreferences({
  defaultLang: 'en',
  onChange: ({ lang }) => {
    applyTranslations(I18N, lang);
    renderProjects(lang);
    renderCases(lang);
    renderContact(lang);
  },
});
