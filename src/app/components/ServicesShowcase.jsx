import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Check, Minus, Plus } from 'lucide-react';

const SERVICE_CATEGORIES = [
  {
    id: 'business',
    index: '01',
    title: { en: 'Business websites', de: 'Unternehmenswebsites' },
    desc: {
      en: 'Clear, mobile-ready sites that present your services, opening hours, and directions so new customers can reach you quickly.',
      de: 'Klare, mobile Websites für Leistungen, Öffnungszeiten und Anfahrt, damit neue Kunden Sie sofort finden.',
    },
    desktopImg: './screenshots/rauher-mann-desktop.png',
    mobileImg: './screenshots/express-waschcenter-mobile.png',
    imgAlt: {
      en: 'Preview of Gasthaus zum Rauhen Mann and Express Waschcenter concepts',
      de: 'Vorschau der Konzepte Gasthaus zum Rauhen Mann und Express Waschcenter',
    },
    demoHref: './rauher-mann/',
    demoLabel: { en: 'Open restaurant demo', de: 'Restaurant-Demo öffnen' },
    actionLabel: { en: 'Preview details', de: 'Vorschau öffnen' },
  },
  {
    id: 'ecommerce',
    index: '02',
    title: { en: 'E-commerce websites', de: 'E-Commerce-Websites' },
    desc: {
      en: 'Fast online stores with product options, clear pricing, cart flows, and straightforward checkout paths built for phones and desktops.',
      de: 'Schnelle Online-Shops mit Varianten, klaren Preisen, Warenkorb und unkomplizierter Kasse auf Smartphone und Desktop.',
    },
    desktopImg: './screenshots/forno-rosso-desktop.png',
    mobileImg: './screenshots/baeckerei-kornwerk-mobile.png',
    imgAlt: {
      en: 'Preview of FORNO ROSSO and Bäckerei Kornwerk concepts',
      de: 'Vorschau der Konzepte FORNO ROSSO und Bäckerei Kornwerk',
    },
    demoHref: './forno-rosso/',
    demoLabel: { en: 'Open pizzeria demo', de: 'Pizzeria-Demo öffnen' },
    actionLabel: { en: 'Try cart preview', de: 'Warenkorb testen' },
  },
  {
    id: 'booking',
    index: '03',
    title: { en: 'Booking & customer automation', de: 'Buchung & Kundenautomation' },
    desc: {
      en: 'Structured booking requests, rule-based FAQ chatbots, and WhatsApp handoffs that save time on repetitive daily inquiries.',
      de: 'Strukturierte Terminanfragen, regelbasierte FAQ-Chatbots und WhatsApp-Übergaben für weniger Aufwand bei Routinefragen.',
    },
    desktopImg: './screenshots/atelier-anlass-desktop.png',
    mobileImg: './screenshots/eisen-und-atem-mobile.png',
    imgAlt: {
      en: 'Preview of Atelier Anlass and EISEN & ATEM concepts',
      de: 'Vorschau der Konzepte Atelier Anlass und EISEN & ATEM',
    },
    demoHref: './atelier-anlass/',
    demoLabel: { en: 'Open events demo', de: 'Event-Demo öffnen' },
    actionLabel: { en: 'Try inquiry preview', de: 'Anfrage-Flow testen' },
  },
  {
    id: 'webapps',
    index: '04',
    title: { en: 'Custom web apps & dashboards', de: 'Web-Apps & Dashboards' },
    desc: {
      en: 'Interactive quote calculators, internal order views, and tailored tools that replace manual spreadsheets.',
      de: 'Interaktive Angebotsrechner, interne Bestellübersichten und individuelle Werkzeuge statt manueller Tabellen.',
    },
    desktopImg: './screenshots/copy-now-desktop.png',
    mobileImg: './screenshots/kiosk-ecke-42-mobile.png',
    imgAlt: {
      en: 'Preview of Copy now! and KIOSK ECKE 42 concepts',
      de: 'Vorschau der Konzepte Copy now! und KIOSK ECKE 42',
    },
    demoHref: './copy-now/',
    demoLabel: { en: 'Open print calculator', de: 'Druckrechner öffnen' },
    actionLabel: { en: 'Try order preview', de: 'Dashboard testen' },
  },
];

const SHARED_FEATURES = [
  { en: 'Responsive design', de: 'Responsives Design' },
  { en: 'Authentication', de: 'Login & Kundenkonten' },
  { en: 'Payment integration', de: 'Zahlungsanbindung' },
  { en: 'SEO foundations', de: 'SEO-Grundlagen' },
  { en: 'Performance optimization', de: 'Performance-Optimierung' },
];

export default function ServicesShowcase({ lang, projectCount = 10 }) {
  const [previewId, setPreviewId] = useState(null);
  const [cartQty, setCartQty] = useState(1);
  const [size, setSize] = useState('M');
  const [inquirySlot, setInquirySlot] = useState('morning');
  const [inquirySent, setInquirySent] = useState(false);
  const [orderFilter, setOrderFilter] = useState('all');

  const isDe = lang === 'de';
  const activeService = SERVICE_CATEGORIES.find((s) => s.id === previewId) || null;

  useEffect(() => {
    if (!previewId) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewId]);

  const demoOrders = [
    { id: '#1042', client: 'M. Braun', total: '€184.00', status: 'paid' },
    { id: '#1041', client: 'K. Vogel', total: '€92.50', status: 'pending' },
    { id: '#1040', client: 'S. Richter', total: '€310.00', status: 'paid' },
  ].filter((o) => orderFilter === 'all' || o.status === orderFilter);

  const openPreview = (id) => {
    setInquirySent(false);
    setPreviewId(id);
  };

  return (
    <>
      <div className="services-editorial-grid">
        {SERVICE_CATEGORIES.map((service) => (
          <article key={service.id} className="service-editorial-item">
            <button
              type="button"
              className="service-media-btn"
              onClick={() => openPreview(service.id)}
              aria-label={`${service.title[lang]}: ${service.actionLabel[lang]}`}
            >
              <img
                src={service.desktopImg}
                alt={service.imgAlt[lang]}
                className="service-img-desktop"
                loading="lazy"
                decoding="async"
              />
              <img
                src={service.mobileImg}
                alt=""
                aria-hidden="true"
                className="service-img-mobile"
                loading="lazy"
                decoding="async"
              />
            </button>

            <div className="service-editorial-body">
              <div className="service-meta-line">
                <span className="tabular">{service.index}</span>
              </div>
              <h3>{service.title[lang]}</h3>
              <p>{service.desc[lang]}</p>

              <div className="service-editorial-links">
                <button
                  type="button"
                  className="service-link-btn"
                  onClick={() => openPreview(service.id)}
                >
                  {service.actionLabel[lang]}
                </button>
                <a href={service.demoHref} className="service-demo-link">
                  {service.demoLabel[lang]}
                  <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="shared-features-strip" aria-label={isDe ? 'In jedem Projekt enthalten' : 'Included across every build'}>
        <span className="features-strip-label">
          {isDe ? 'Standard in jedem Projekt' : 'Built into every project'}
        </span>
        <ul className="features-strip-list">
          {SHARED_FEATURES.map((feat) => (
            <li key={feat.en}>{feat[lang]}</li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {activeService && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="svc-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPreviewId(null)}
          >
            <motion.div
              className="svc-modal-shell"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-topbar">
                <span className="modal-meta">
                  {activeService.index} · {isDe ? 'Interaktive Demo-Vorschau' : 'Interactive demo preview'}
                </span>
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={() => setPreviewId(null)}
                  aria-label={isDe ? 'Vorschau schließen' : 'Close preview'}
                >
                  <X size={16} strokeWidth={1.8} />
                </button>
              </div>

              <div className="svc-modal-body">
                <h3 id="svc-modal-title">{activeService.title[lang]}</h3>
                <p className="svc-modal-desc">{activeService.desc[lang]}</p>

                {activeService.id === 'business' && (
                  <div className="svc-preview-panel">
                    <div className="svc-kv-row">
                      <span>{isDe ? 'Branchen-Demos live' : 'Industry demos live'}</span>
                      <strong className="tabular">{projectCount}</strong>
                    </div>
                    <div className="svc-kv-row">
                      <span>{isDe ? 'Sprachen' : 'Languages'}</span>
                      <strong>DE / EN</strong>
                    </div>
                    <div className="svc-kv-row">
                      <span>{isDe ? 'Beispiel-Öffnungsstatus' : 'Example hours status'}</span>
                      <strong>Mo–Sa 08:00–18:00</strong>
                    </div>
                    <p className="svc-note">
                      {isDe
                        ? 'Enthält verifizierte Kontaktangaben, Anfahrtslinks, klare Lesbarkeit auf Mobilgeräten und ein leicht pflegbares Layout.'
                        : 'Includes clear opening hours, directions links, mobile-first typography, and straightforward contact paths.'}
                    </p>
                  </div>
                )}

                {activeService.id === 'ecommerce' && (
                  <div className="svc-preview-panel">
                    <div className="svc-kv-row">
                      <span>Studio Canvas Tote</span>
                      <strong className="tabular">€48.00</strong>
                    </div>
                    <div className="svc-inline-controls">
                      <span className="mock-field-label">{isDe ? 'Größe' : 'Size'}</span>
                      <div className="mock-btn-group">
                        {['S', 'M', 'L'].map((s) => (
                          <button
                            key={s}
                            type="button"
                            className={size === s ? 'is-active' : ''}
                            onClick={() => setSize(s)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="svc-inline-controls">
                      <span className="mock-field-label">{isDe ? 'Menge' : 'Quantity'}</span>
                      <div className="mock-qty-row">
                        <button
                          type="button"
                          onClick={() => setCartQty((q) => Math.max(1, q - 1))}
                          aria-label={isDe ? 'Menge verringern' : 'Decrease quantity'}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="tabular">{cartQty}</span>
                        <button
                          type="button"
                          onClick={() => setCartQty((q) => Math.min(9, q + 1))}
                          aria-label={isDe ? 'Menge erhöhen' : 'Increase quantity'}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="svc-total-row">
                      <span>{isDe ? `Zwischensumme (${size})` : `Subtotal (${size})`}</span>
                      <strong className="tabular">€{(cartQty * 48).toFixed(2)}</strong>
                    </div>
                  </div>
                )}

                {activeService.id === 'booking' && (
                  <div className="svc-preview-panel">
                    <p className="svc-note">
                      {isDe
                        ? 'Lokale Simulation ohne Versand: Kunden wählen ein Zeitfenster und wechseln bei Bedarf direkt zu WhatsApp.'
                        : 'Local simulation (no data sent): customers pick a preferred window and can transition straight to WhatsApp.'}
                    </p>
                    <div className="mock-btn-group">
                      {[
                        ['morning', isDe ? 'Vormittags' : 'Morning'],
                        ['afternoon', isDe ? 'Nachmittags' : 'Afternoon'],
                        ['evening', isDe ? 'Abends' : 'Evening'],
                      ].map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          className={inquirySlot === key ? 'is-active' : ''}
                          onClick={() => {
                            setInquirySlot(key);
                            setInquirySent(false);
                          }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="mock-action-btn"
                      onClick={() => setInquirySent(true)}
                    >
                      {inquirySent ? (
                        <>
                          <Check size={14} strokeWidth={2} />
                          {isDe ? 'Demo-Nachricht vorbereitet' : 'Demo inquiry prepared'}
                        </>
                      ) : isDe ? 'Anfrage-Vorschau simulieren' : 'Simulate inquiry summary'}
                    </button>
                  </div>
                )}

                {activeService.id === 'webapps' && (
                  <div className="svc-preview-panel">
                    <div className="mock-vp-switch">
                      {[
                        ['all', isDe ? 'Alle' : 'All'],
                        ['paid', isDe ? 'Bezahlt' : 'Paid'],
                        ['pending', isDe ? 'Offen' : 'Pending'],
                      ].map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          className={orderFilter === key ? 'is-active' : ''}
                          onClick={() => setOrderFilter(key)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <div className="mock-table">
                      {demoOrders.map((o) => (
                        <div key={o.id} className="mock-table-row">
                          <span className="tabular">{o.id}</span>
                          <span>{o.client}</span>
                          <span className="tabular">{o.total}</span>
                          <span className={`mock-status st-${o.status}`}>
                            {o.status === 'paid' ? (isDe ? 'Bezahlt' : 'Paid') : isDe ? 'Offen' : 'Pending'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="svc-modal-footer">
                  <a href={activeService.demoHref} className="btn-primary-cine">
                    {activeService.demoLabel[lang]}
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
