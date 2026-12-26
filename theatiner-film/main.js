import { initPreferences, applyTranslations } from '../src/preferences.js';
import { initEngagementWidget } from '../src/widget/engagement-widget.js';
import widgetKb from '../src/widget/kb/theatiner-film.json';

initEngagementWidget(widgetKb);

const I18N = {
  de: {
    pageTitle: 'Theatiner Filmtheater München — Arthouse-Kino in der Theatinerpassage',
    skip: 'Zum Spielplan springen',
    navAria: 'Hauptnavigation',
    navSchedule: 'Beispiel-Spielplan',
    navHouse: 'Das Haus',
    navVisit: 'Besuch',
    navOfficial: 'Offizielles Programm ↗',
    heroKicker: 'Theatinerstraße 32 · Seit den 1950ern',
    heroTitle: 'KINO<br />FÜR DEN<br /><em>zweiten</em> BLICK.',
    heroLead:
      'Ein denkmalgeschütztes Arthouse-Kino in der Münchner Theatinerpassage — internationale Spiel-, Dokumentar- und Kunstfilme überwiegend in Originalfassung mit Untertiteln (OV/OmU).',
    ctaSchedule: 'Zum Beispiel-Spielplan',
    ctaOfficial: 'Aktuelles Programm auf theatiner-film.de ↗',
    heroCaption: 'Symbolbild · Denkmalgeschütztes Arthouse-Flair',
    schedEyebrow: 'Interaktive Vorschau',
    schedTitle: 'WOCHENSPIELPLAN',
    sampleBanner:
      '<strong>Hinweis: Beispiel-Spielplan (Musterdaten)</strong> — Alle Filmtitel, Zeiten und Vorstellungen unten sind zur Demonstration des Layouts erfunden. Das reale Programm finden Sie unter <a href="https://theatiner-film.de" target="_blank" rel="noopener noreferrer">theatiner-film.de ↗</a>.',
    stripAria: 'Spieltag wählen',
    stat1Label: 'Architektur',
    stat1Body: 'Denkmalgeschütztes Original-Interieur mitten in der Theatinerpassage.',
    stat2Label: 'Schwerpunkt',
    stat2Body: 'Schwerpunkt auf anspruchsvollem internationalem und europäischem Autorenkino.',
    stat3Label: 'Kasse & Kontakt',
    stat3Body: 'Telefonische Kartenreservierung während der regulären Öffnungszeiten möglich.',
    hoursEyebrow: 'Öffnungszeiten',
    hoursTitle: 'Kino & Kasse',
    hoursMonSat: 'Montag – Samstag',
    hoursSun: 'Sonntag',
    hoursNote: 'Alle Zeiten entsprechen den öffentlichen Angaben auf theatiner-film.de.',
    addrEyebrow: 'Adresse',
    footerNote:
      'Unabhängiges Portfolio-Konzept ohne geschäftliche Verbindung zum Kino. Der gezeigte Spielplan enthält ausschließlich fiktive Musterdaten zur Veranschaulichung der Oberfläche. Reales Programm: <a href="https://theatiner-film.de" target="_blank" rel="noopener noreferrer">theatiner-film.de</a>.',
    backLink: '← Zurück zur Portfolio-Übersicht',
    sampleTag: 'Beispiel-Termin',
    realProg: 'Echtes Programm ↗',
    timeSuffix: ' Uhr',
  },
  en: {
    pageTitle: 'Theatiner Filmtheater Munich — Arthouse Cinema in Theatinerpassage',
    skip: 'Skip to schedule',
    navAria: 'Primary navigation',
    navSchedule: 'Sample schedule',
    navHouse: 'The cinema',
    navVisit: 'Visit',
    navOfficial: 'Official program ↗',
    heroKicker: 'Theatinerstraße 32 · Since the 1950s',
    heroTitle: 'CINEMA<br />FOR A<br /><em>second</em> LOOK.',
    heroLead:
      'A landmark arthouse cinema in Munich’s Theatinerpassage — presenting international fiction, documentary, and art films primarily in original version with subtitles (OV/OmU).',
    ctaSchedule: 'View sample schedule',
    ctaOfficial: 'Official program on theatiner-film.de ↗',
    heroCaption: 'Illustrative image · Landmark arthouse atmosphere',
    schedEyebrow: 'Interactive preview',
    schedTitle: 'WEEKLY SCHEDULE',
    sampleBanner:
      '<strong>Note: Sample schedule (demo data)</strong> — All film titles, times, and screenings below are fictional placeholders illustrating the layout. Find the real program at <a href="https://theatiner-film.de" target="_blank" rel="noopener noreferrer">theatiner-film.de ↗</a>.',
    stripAria: 'Choose day',
    stat1Label: 'Architecture',
    stat1Body: 'Heritage-listed 1950s interior right inside the Theatinerpassage arcade.',
    stat2Label: 'Focus',
    stat2Body: 'Curated international and European auteur cinema.',
    stat3Label: 'Box office',
    stat3Body: 'Phone reservations available during regular opening hours.',
    hoursEyebrow: 'Opening hours',
    hoursTitle: 'Cinema & Box Office',
    hoursMonSat: 'Monday – Saturday',
    hoursSun: 'Sunday',
    hoursNote: 'All times match public information on theatiner-film.de.',
    addrEyebrow: 'Address',
    footerNote:
      'Independent portfolio concept with no affiliation to the cinema. All screenings shown are fictional sample data for layout demonstration. Real program: <a href="https://theatiner-film.de" target="_blank" rel="noopener noreferrer">theatiner-film.de</a>.',
    backLink: '← Back to portfolio overview',
    sampleTag: 'Sample screening',
    realProg: 'Official program ↗',
    timeSuffix: '',
  },
};

const DAYS = [
  {
    id: 'mo',
    dow: { de: 'Montag', en: 'Monday' },
    dateLabel: '16.02',
    films: [
      {
        title: 'Nachtzug nach Trieste',
        meta: { de: 'Italien · 112 Min. · OmU', en: 'Italy · 112 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Ein atmosphärisches Kammerdrama über eine nächtliche Zugfahrt zwischen Erinnerung und Aufbruch.',
          en: 'Sample listing: An atmospheric chamber drama set aboard an overnight train between memory and departure.',
        },
        time: '17:30',
        format: 'OmU',
        accent: '#8f1d2c',
      },
      {
        title: 'Die Stille der Gärten',
        meta: { de: 'Frankreich · 98 Min. · OV', en: 'France · 98 min · OV' },
        synopsis: {
          de: 'Mustervorstellung: Poetische Beobachtung eines botanischen Archivs im Wandel der Jahreszeiten.',
          en: 'Sample listing: A poetic observation of a botanical archive across the turning seasons.',
        },
        time: '19:45',
        format: 'OV',
        accent: '#c9a25b',
      },
      {
        title: 'Späte Bilder aus Lissabon',
        meta: { de: 'Portugal · 105 Min. · OmU', en: 'Portugal · 105 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Restaurierte Kopie eines ruhigen Autorenfilms über Stadtlicht und Abschied.',
          en: 'Sample listing: A restored print of a quiet auteur film about city light and farewell.',
        },
        time: '21:15',
        format: 'OmU · 35mm',
        accent: '#4f6d7a',
      },
    ],
  },
  {
    id: 'di',
    dow: { de: 'Dienstag', en: 'Tuesday' },
    dateLabel: '17.02',
    films: [
      {
        title: 'Der Archivar des Meeres',
        meta: { de: 'Dänemark · 101 Min. · OmU', en: 'Denmark · 101 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Dokumentarisches Porträt eines Küstenkartografen zwischen analogem Archiv und Klimawandel.',
          en: 'Sample listing: Documentary portrait of a coastal cartographer working between analog archives and changing tides.',
        },
        time: '16:45',
        format: 'OmU',
        accent: '#4f6d7a',
      },
      {
        title: 'Winterlichter',
        meta: { de: 'Österreich · 118 Min. · DF', en: 'Austria · 118 min · German' },
        synopsis: {
          de: 'Mustervorstellung: Drei Geschwister treffen sich über ein Wochenende in einem verlassenen Alpengasthof.',
          en: 'Sample listing: Three siblings gather for a winter weekend at a quiet alpine inn.',
        },
        time: '19:00',
        format: 'DF',
        accent: '#8f1d2c',
      },
      {
        title: 'Nachtzug nach Trieste',
        meta: { de: 'Italien · 112 Min. · OmU', en: 'Italy · 112 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Abendvorstellung im klassischen Saal in Originalfassung mit deutschen Untertiteln.',
          en: 'Sample listing: Evening screening in original version with German subtitles.',
        },
        time: '21:00',
        format: 'OmU',
        accent: '#c9a25b',
      },
    ],
  },
  {
    id: 'mi',
    dow: { de: 'Mittwoch', en: 'Wednesday' },
    dateLabel: '18.02',
    films: [
      {
        title: 'Die Stille der Gärten',
        meta: { de: 'Frankreich · 98 Min. · OmU', en: 'France · 98 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Nachmittagsvorstellung für Liebhaber des ruhigen europäischen Kinos.',
          en: 'Sample listing: Afternoon screening for lovers of contemplative European cinema.',
        },
        time: '17:00',
        format: 'OmU',
        accent: '#c9a25b',
      },
      {
        title: 'Atelier im Nebel',
        meta: { de: 'Belgien · 94 Min. · OV', en: 'Belgium · 94 min · OV' },
        synopsis: {
          de: 'Mustervorstellung: Ein Wochenende mit einer Bildhauerin zwischen Zweifel, Licht und Form.',
          en: 'Sample listing: A weekend beside a sculptor navigating doubt, light, and form.',
        },
        time: '19:15',
        format: 'OV',
        accent: '#8f1d2c',
      },
      {
        title: 'Späte Bilder aus Lissabon',
        meta: { de: 'Portugal · 105 Min. · OmU', en: 'Portugal · 105 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Spätvorstellung mit kurzem Einführungstext im Foyer.',
          en: 'Sample listing: Late screening accompanied by a short printed introduction.',
        },
        time: '21:15',
        format: 'OmU',
        accent: '#4f6d7a',
      },
    ],
  },
  {
    id: 'do',
    dow: { de: 'Donnerstag', en: 'Thursday' },
    dateLabel: '19.02',
    films: [
      {
        title: 'Zwischen zwei Taktarten',
        meta: { de: 'Deutschland · 89 Min. · DF', en: 'Germany · 89 min · German' },
        synopsis: {
          de: 'Mustervorstellung: Musikdokumentation über junge Kammermusiker in Süddeutschland.',
          en: 'Sample listing: Music documentary following young chamber musicians in southern Germany.',
        },
        time: '17:15',
        format: 'DF',
        accent: '#c9a25b',
      },
      {
        title: 'Sommer in Marseille',
        meta: { de: 'Frankreich · 121 Min. · OmU', en: 'France · 121 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Neustart-Beispiel im Abendprogramm — sonniges Ensemblekino in OmU.',
          en: 'Sample listing: Sunlit ensemble drama in original version with subtitles.',
        },
        time: '19:30',
        format: 'OmU',
        accent: '#8f1d2c',
      },
      {
        title: 'Atelier im Nebel',
        meta: { de: 'Belgien · 94 Min. · OmU', en: 'Belgium · 94 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Späte Arthouse-Vorstellung.',
          en: 'Sample listing: Late arthouse screening.',
        },
        time: '21:25',
        format: 'OmU',
        accent: '#4f6d7a',
      },
    ],
  },
  {
    id: 'fr',
    dow: { de: 'Freitag', en: 'Friday' },
    dateLabel: '20.02',
    films: [
      {
        title: 'Der Archivar des Meeres',
        meta: { de: 'Dänemark · 101 Min. · OmU', en: 'Denmark · 101 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Dokumentarfilm-Reihe am frühen Abend.',
          en: 'Sample listing: Early evening documentary series.',
        },
        time: '17:00',
        format: 'OmU',
        accent: '#4f6d7a',
      },
      {
        title: 'Sommer in Marseille',
        meta: { de: 'Frankreich · 121 Min. · OV', en: 'France · 121 min · OV' },
        synopsis: {
          de: 'Mustervorstellung: Freitags-Highlight in Originalversion.',
          en: 'Sample listing: Friday evening feature in original version.',
        },
        time: '19:15',
        format: 'OV',
        accent: '#8f1d2c',
      },
      {
        title: 'Nachtzug nach Trieste',
        meta: { de: 'Italien · 112 Min. · OmU', en: 'Italy · 112 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Späte Vorstellung im großen Stil der 50er-Jahre.',
          en: 'Sample listing: Late screening inside the 1950s auditorium.',
        },
        time: '21:30',
        format: 'OmU',
        accent: '#c9a25b',
      },
    ],
  },
  {
    id: 'sa',
    dow: { de: 'Samstag', en: 'Saturday' },
    dateLabel: '21.02',
    films: [
      {
        title: 'Winterlichter',
        meta: { de: 'Österreich · 118 Min. · DF', en: 'Austria · 118 min · German' },
        synopsis: {
          de: 'Mustervorstellung: Samstagnachmittag im klassischen Kinosaal.',
          en: 'Sample listing: Saturday afternoon screening.',
        },
        time: '16:30',
        format: 'DF',
        accent: '#8f1d2c',
      },
      {
        title: 'Die Stille der Gärten',
        meta: { de: 'Frankreich · 98 Min. · OmU', en: 'France · 98 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Früher Abendfilm vor dem Dinner in der Altstadt.',
          en: 'Sample listing: Early evening screening before dinner in the old town.',
        },
        time: '18:45',
        format: 'OmU',
        accent: '#c9a25b',
      },
      {
        title: 'Sommer in Marseille',
        meta: { de: 'Frankreich · 121 Min. · OmU', en: 'France · 121 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Hauptvorstellung am Samstagabend.',
          en: 'Sample listing: Saturday evening feature.',
        },
        time: '20:45',
        format: 'OmU',
        accent: '#4f6d7a',
      },
    ],
  },
  {
    id: 'so',
    dow: { de: 'Sonntag', en: 'Sunday' },
    dateLabel: '22.02',
    films: [
      {
        title: 'Zwischen zwei Taktarten',
        meta: { de: 'Deutschland · 89 Min. · DF', en: 'Germany · 89 min · German' },
        synopsis: {
          de: 'Mustervorstellung: Sonntagsmatinee zur frühen Kinoöffnung ab 11:00 Uhr.',
          en: 'Sample listing: Sunday matinee following the 11:00 opening.',
        },
        time: '11:30',
        format: 'Matinee · DF',
        accent: '#c9a25b',
      },
      {
        title: 'Späte Bilder aus Lissabon',
        meta: { de: 'Portugal · 105 Min. · OmU', en: 'Portugal · 105 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Nachmittagsklassiker im ruhigen Programm.',
          en: 'Sample listing: Quiet afternoon classic.',
        },
        time: '15:30',
        format: 'OmU',
        accent: '#4f6d7a',
      },
      {
        title: 'Nachtzug nach Trieste',
        meta: { de: 'Italien · 112 Min. · OmU', en: 'Italy · 112 min · Subtitled' },
        synopsis: {
          de: 'Mustervorstellung: Sonntagsabend-Vorstellung.',
          en: 'Sample listing: Sunday evening screening.',
        },
        time: '19:30',
        format: 'OmU',
        accent: '#8f1d2c',
      },
    ],
  },
];

let currentLang = 'de';
let activeDayId = DAYS[0].id;

const dateStrip = document.getElementById('date-strip');
const grid = document.getElementById('screenings-grid');

function renderStrip(lang) {
  dateStrip.innerHTML = DAYS.map(
    (d) => `
      <button
        class="date-btn ${d.id === activeDayId ? 'is-active' : ''}"
        role="tab"
        type="button"
        id="day-tab-${d.id}"
        aria-selected="${d.id === activeDayId}"
        aria-controls="screenings-grid"
        data-day="${d.id}"
      >
        <span class="dow">${d.dow[lang]}</span>
        <span class="num">${d.dateLabel}</span>
      </button>
    `
  ).join('');

  const btns = Array.from(dateStrip.querySelectorAll('.date-btn'));
  btns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      activeDayId = btn.dataset.day;
      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderFilms(activeDayId, currentLang);
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = btns[(idx + dir + btns.length) % btns.length];
        next.click();
        next.focus();
      }
    });
  });
}

function renderFilms(dayId, lang) {
  const day = DAYS.find((d) => d.id === dayId) || DAYS[0];
  const t = I18N[lang];
  grid.setAttribute('aria-labelledby', `day-tab-${day.id}`);
  grid.innerHTML = day.films
    .map(
      (f) => `
      <article class="screening-card" style="--poster-accent:${f.accent}">
        <div>
          <div class="card-top">
            <span class="format-tag">${f.format}</span>
            <span class="sample-tag">${t.sampleTag}</span>
          </div>
          <h3 class="film-title">${f.title}</h3>
          <p class="film-meta">${f.meta[lang]}</p>
          <p class="film-synopsis">${f.synopsis[lang]}</p>
        </div>
        <div class="card-bottom">
          <span class="time-pill">${f.time}${t.timeSuffix}</span>
          <a class="official-mini" href="https://theatiner-film.de" target="_blank" rel="noopener noreferrer">
            ${t.realProg}
          </a>
        </div>
      </article>
    `
    )
    .join('');
}

initPreferences({
  defaultLang: 'de',
  onChange: ({ lang }) => {
    currentLang = lang;
    applyTranslations(I18N, lang);
    renderStrip(lang);
    renderFilms(activeDayId, lang);
  },
});
