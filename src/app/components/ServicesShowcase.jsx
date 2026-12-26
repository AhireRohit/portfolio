import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Globe,
  Cpu,
  Smartphone,
  ShieldCheck,
  LayoutDashboard,
  Check,
  Monitor,
  Tablet,
} from 'lucide-react';

const SERVICE_ITEMS = [
  {
    id: 'ecommerce',
    icon: ShoppingBag,
    title: { en: 'E-commerce websites', de: 'E-Commerce-Websites' },
    desc: {
      en: 'Fast online stores with variant pickers, clean cart drawers, and frictionless checkout paths',
      de: 'Schnelle Online-Shops mit Variantenauswahl, Warenkorb und klarer Kasse',
    },
  },
  {
    id: 'business',
    icon: Globe,
    title: { en: 'Business websites', de: 'Unternehmenswebsites' },
    desc: {
      en: 'Distinct visual identity, verified opening hours, directions, and clear calls to action',
      de: 'Eigenständige Gestaltung, verifizierte Zeiten, Route und klare Handlungsaufforderungen',
    },
  },
  {
    id: 'webapps',
    icon: Cpu,
    title: { en: 'Custom web applications', de: 'Web-Anwendungen' },
    desc: {
      en: 'Interactive calculators, quote builders, schedulers, and automated customer inquiry flows',
      de: 'Interaktive Rechner, Konfiguratoren, Planer und automatisierte Anfrageprozesse',
    },
  },
  {
    id: 'responsive',
    icon: Smartphone,
    title: { en: 'Responsive development', de: 'Responsive Umsetzung' },
    desc: {
      en: 'Built mobile-first so every grid, button, and form feels natural on phones, tablets, and desktops',
      de: 'Mobile-first umgesetzt für natürliche Bedienung auf Smartphone, Tablet und Desktop',
    },
  },
  {
    id: 'auth',
    icon: ShieldCheck,
    title: { en: 'Auth & payment flows', de: 'Login & Zahlungen' },
    desc: {
      en: 'Customer accounts, role-based access, and Stripe-ready checkout integration when your project needs it',
      de: 'Kundenkonten, geschützte Bereiche und vorbereitete Zahlungsabläufe nach Bedarf',
    },
  },
  {
    id: 'admin',
    icon: LayoutDashboard,
    title: { en: 'Admin dashboards', de: 'Admin-Dashboards' },
    desc: {
      en: 'Clean internal views to track orders, bookings, inquiries, and inventory without spreadsheet chaos',
      de: 'Übersichtliche Oberflächen für Bestellungen, Termine, Anfragen und Bestände',
    },
  },
];

export default function ServicesShowcase({ lang, projectCount = 10 }) {
  const [active, setActive] = useState('ecommerce');
  const [cartQty, setCartQty] = useState(1);
  const [size, setSize] = useState('M');
  const [viewport, setViewport] = useState('desktop');
  const [authMode, setAuthMode] = useState('login');
  const [paidStep, setPaidStep] = useState(false);
  const [orderFilter, setOrderFilter] = useState('all');

  const isDe = lang === 'de';
  const current = SERVICE_ITEMS.find((s) => s.id === active) || SERVICE_ITEMS[0];

  const demoOrders = [
    { id: '#1042', client: 'M. Braun', total: '€184.00', status: 'paid' },
    { id: '#1041', client: 'K. Vogel', total: '€92.50', status: 'pending' },
    { id: '#1040', client: 'S. Richter', total: '€310.00', status: 'paid' },
  ].filter((o) => orderFilter === 'all' || o.status === orderFilter);

  return (
    <div className="services-showcase">
      <div className="services-list" role="tablist" aria-label={isDe ? 'Leistungen' : 'Services'}>
        {SERVICE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`service-row-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => setActive(item.id)}
            >
              <span className="service-row-icon">
                <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="service-row-text">
                <strong>{item.title[lang]}</strong>
                <span>{item.desc[lang]}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="service-stage" role="tabpanel">
        <div className="service-stage-top">
          <span className="stage-label">{current.title[lang]}</span>
          <span className="stage-tag">{isDe ? 'Interaktive Vorschau (Demo)' : 'Interactive preview (demo)'}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${active}-${lang}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="stage-canvas"
          >
            {active === 'ecommerce' && (
              <div className="mock-ecom">
                <div className="mock-product-photo">
                  <div className="mock-swatch-label">Studio Canvas Tote</div>
                  <div className="mock-price">€48.00</div>
                </div>
                <div className="mock-ecom-controls">
                  <div className="mock-field-label">{isDe ? 'Größe' : 'Size'}</div>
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
                  <div className="mock-field-label">{isDe ? 'Menge' : 'Quantity'}</div>
                  <div className="mock-qty-row">
                    <button type="button" onClick={() => setCartQty((q) => Math.max(1, q - 1))}>−</button>
                    <span className="tabular">{cartQty}</span>
                    <button type="button" onClick={() => setCartQty((q) => Math.min(9, q + 1))}>+</button>
                  </div>
                  <div className="mock-total-bar">
                    <span>{isDe ? `Zwischensumme (${size})` : `Subtotal (${size})`}</span>
                    <strong className="tabular">€{(cartQty * 48).toFixed(2)}</strong>
                  </div>
                </div>
              </div>
            )}

            {active === 'business' && (
              <div className="mock-business">
                <div className="mock-biz-hero">
                  <strong>Express Waschcenter</strong>
                  <span>Hamburg · Zimmerpforte 4–6</span>
                </div>
                <div className="mock-biz-grid">
                  <div>
                    <span className="mock-muted">{isDe ? 'Öffnungszeiten' : 'Opening hours'}</span>
                    <strong>Mo–Sa 08:00–18:00</strong>
                  </div>
                  <div>
                    <span className="mock-muted">{isDe ? 'Konzept-Demos' : 'Concept demos'}</span>
                    <strong>{projectCount} {isDe ? 'Branchen live' : 'industries live'}</strong>
                  </div>
                </div>
                <a href="./express-waschcenter/" className="mock-inline-link">
                  {isDe ? 'Echtes Demo-Konzept ansehen' : 'Open live business concept'}
                </a>
              </div>
            )}

            {active === 'webapps' && (
              <div className="mock-webapp">
                <div className="mock-app-header">
                  <strong>Copy now!</strong>
                  <span className="mock-muted">{isDe ? 'Lokale Kalkulation' : 'Client-side calculator'}</span>
                </div>
                <div className="mock-app-rows">
                  <div><span>DIN A4 · 120 g/m²</span><span className="tabular">25 Stk.</span></div>
                  <div><span>{isDe ? 'Staffelrabatt' : 'Volume discount'}</span><span className="tabular">−5%</span></div>
                  <div className="is-total"><span>{isDe ? 'Richtpreis' : 'Illustrative total'}</span><strong className="tabular">€14.25</strong></div>
                </div>
                <a href="./copy-now/" className="mock-inline-link">
                  {isDe ? 'Vollständigen Rechner testen' : 'Try full quote builder'}
                </a>
              </div>
            )}

            {active === 'responsive' && (
              <div className="mock-responsive">
                <div className="mock-vp-switch">
                  {[
                    ['desktop', Monitor, 'Desktop'],
                    ['tablet', Tablet, 'Tablet'],
                    ['mobile', Smartphone, 'Mobile'],
                  ].map(([key, Icon, label]) => (
                    <button
                      key={key}
                      type="button"
                      className={viewport === key ? 'is-active' : ''}
                      onClick={() => setViewport(key)}
                    >
                      <Icon size={14} strokeWidth={1.6} aria-hidden="true" />
                      {label}
                    </button>
                  ))}
                </div>
                <div className={`mock-vp-frame vp-${viewport}`}>
                  <div className="vp-bar" />
                  <div className="vp-grid">
                    <div className="vp-block is-main" />
                    <div className="vp-block" />
                    <div className="vp-block" />
                  </div>
                </div>
              </div>
            )}

            {active === 'auth' && (
              <div className="mock-auth">
                <div className="mock-vp-switch">
                  <button type="button" className={authMode === 'login' ? 'is-active' : ''} onClick={() => { setAuthMode('login'); setPaidStep(false); }}>
                    {isDe ? 'Anmeldung' : 'Sign in'}
                  </button>
                  <button type="button" className={authMode === 'checkout' ? 'is-active' : ''} onClick={() => { setAuthMode('checkout'); setPaidStep(false); }}>
                    {isDe ? 'Checkout' : 'Checkout'}
                  </button>
                </div>
                {authMode === 'login' ? (
                  <div className="mock-auth-box">
                    <span className="mock-muted">{isDe ? 'Demo-Login-Oberfläche (keine echten Daten)' : 'Demo auth UI (no real credentials stored)'}</span>
                    <div className="mock-fake-input">name@company.com</div>
                    <div className="mock-fake-input">••••••••••••</div>
                    <button type="button" className="mock-action-btn" onClick={() => setAuthMode('checkout')}>
                      {isDe ? 'Weiter zum Checkout' : 'Continue to checkout'}
                    </button>
                  </div>
                ) : (
                  <div className="mock-auth-box">
                    <div className="mock-total-bar">
                      <span>{isDe ? 'Projekt-Anzahlung (Beispiel)' : 'Deposit preview (sample)'}</span>
                      <strong className="tabular">€450.00</strong>
                    </div>
                    <button type="button" className="mock-action-btn" onClick={() => setPaidStep(true)}>
                      {paidStep ? (
                        <>
                          <Check size={14} strokeWidth={2} /> {isDe ? 'Demo-Flow simuliert' : 'Demo flow simulated'}
                        </>
                      ) : isDe ? 'Zahlungsfluss testen' : 'Simulate checkout step'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {active === 'admin' && (
              <div className="mock-admin">
                <div className="mock-vp-switch">
                  {[['all', isDe ? 'Alle' : 'All'], ['paid', isDe ? 'Bezahlt' : 'Paid'], ['pending', isDe ? 'Offen' : 'Pending']].map(([k, lbl]) => (
                    <button key={k} type="button" className={orderFilter === k ? 'is-active' : ''} onClick={() => setOrderFilter(k)}>
                      {lbl}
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
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
