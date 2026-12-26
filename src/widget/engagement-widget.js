import './engagement-widget.css';

const WA_NUMBER = '4915510482913';
const WA_BASE = `https://wa.me/${WA_NUMBER}`;

const CHAT_SVG = `
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>`;

const CLOSE_SVG = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12"></path>
  </svg>`;

const SEND_SVG = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"></path>
  </svg>`;

const WA_SVG = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"></path>
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"></path>
  </svg>`;

function getActiveLang() {
  const htmlLang = document.documentElement.lang;
  if (htmlLang === 'en' || htmlLang === 'de') return htmlLang;
  try {
    const saved = localStorage.getItem('portfolio-lang');
    if (saved === 'en' || saved === 'de') return saved;
  } catch {
    // ignore
  }
  return 'de';
}

function normalize(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9äöüß\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchFaq(query, faqs, lang) {
  const qNorm = normalize(query);
  const tokens = qNorm.split(' ').filter((w) => w.length > 1);
  let best = null;
  let bestScore = 0;

  for (const faq of faqs) {
    let score = 0;
    const keywords = [...(faq.keywords?.de || []), ...(faq.keywords?.en || [])];
    for (const kw of keywords) {
      const kNorm = normalize(kw);
      if (!kNorm) continue;
      if (qNorm.includes(kNorm)) {
        score += kNorm.includes(' ') ? 4 : 2;
      } else if (tokens.some((t) => kNorm.includes(t) || t.includes(kNorm))) {
        score += 1;
      }
    }
    const qText = normalize(faq.question?.[lang] || '');
    if (qText && qNorm && (qText.includes(qNorm) || qNorm.includes(qText))) {
      score += 3;
    }
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }

  return bestScore >= 2 ? best : null;
}

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildThemeStyle(kb) {
  const t = kb.theme || {};
  const map = {
    '--ew-bg': t.bg || 'var(--surface, #14151a)',
    '--ew-surface': t.surface || 'var(--bg, #1c1e26)',
    '--ew-ink': t.ink || 'var(--ink, #f4f3ef)',
    '--ew-muted': t.muted || 'var(--ink-soft, #a0a4b0)',
    '--ew-border': t.border || 'var(--line, rgba(255,255,255,0.16))',
    '--ew-accent': t.accent || 'var(--accent, #25d366)',
    '--ew-accent-ink': t.accentInk || '#0a0a0c',
    '--ew-radius': t.radius || '16px',
    '--ew-font': t.font || 'inherit',
  };
  return Object.entries(map)
    .map(([k, v]) => `${k}:${v}`)
    .join(';');
}

const UI = {
  de: {
    openLabel: 'Chat & WhatsApp öffnen',
    closeLabel: 'Chat schließen',
    tabChat: 'Assistent',
    tabWa: 'WhatsApp',
    disclosure: 'Demo-Hinweis: Anfragen werden an den Portfolio-Entwickler (+49 15510482913) geleitet — nicht an den realen Betrieb.',
    placeholder: 'Frage eingeben …',
    sendLabel: 'Frage senden',
    handoff: 'Direkt per WhatsApp anfragen',
    nameLabel: 'Ihr Name',
    namePlaceholder: 'z. B. Anna Weber',
    serviceLabel: 'Anliegen / Auswahl',
    dateLabel: 'Wunschdatum',
    timeLabel: 'Wunschzeit',
    notesLabel: 'Weitere Hinweise',
    notesPlaceholder: 'Optionale Details zu Ihrer Anfrage',
    waButton: 'In WhatsApp öffnen',
    previewPrefix: 'Nachrichtenvorschau:',
    fallback: (name) =>
      `Dazu liegen in dieser Demo-Wissensbasis von ${name} keine verifizierten Angaben vor. Nutzen Sie gern den Tab „WhatsApp“, um Ihre Frage als Demo-Anfrage vorzubereiten.`,
    msgHeader: (name, action) => `Hallo! Demo-Anfrage aus dem Portfolio-Konzept „${name}“ (${action})`,
    msgName: 'Name',
    msgService: 'Auswahl',
    msgDate: 'Wunschdatum',
    msgTime: 'Wunschzeit',
    msgNotes: 'Hinweise',
    msgFooter: '(Hinweis: Weitergeleitet an den Portfolio-Entwickler zu Demonstrationszwecken.)',
  },
  en: {
    openLabel: 'Open chat & WhatsApp',
    closeLabel: 'Close chat',
    tabChat: 'Assistant',
    tabWa: 'WhatsApp',
    disclosure: 'Demo notice: Inquiries route to the portfolio developer (+49 15510482913), not the actual business.',
    placeholder: 'Ask a question …',
    sendLabel: 'Send question',
    handoff: 'Continue on WhatsApp',
    nameLabel: 'Your name',
    namePlaceholder: 'e.g. Alex Miller',
    serviceLabel: 'Service / Topic',
    dateLabel: 'Preferred date',
    timeLabel: 'Preferred time',
    notesLabel: 'Additional notes',
    notesPlaceholder: 'Optional details for your inquiry',
    waButton: 'Open in WhatsApp',
    previewPrefix: 'Message preview:',
    fallback: (name) =>
      `This demo knowledge base for ${name} does not contain verified info on that. Switch to the WhatsApp tab to prepare a demo inquiry directly.`,
    msgHeader: (name, action) => `Hello! Demo inquiry from the "${name}" portfolio concept (${action})`,
    msgName: 'Name',
    msgService: 'Selection',
    msgDate: 'Preferred date',
    msgTime: 'Preferred time',
    msgNotes: 'Notes',
    msgFooter: '(Note: Routed to the portfolio developer for demonstration purposes.)',
  },
};

export function initEngagementWidget(kb) {
  if (document.getElementById('ew-widget-root')) return;

  let isOpen = false;
  let activeTab = 'chat';
  let lang = getActiveLang();
  const messages = [];

  const root = document.createElement('div');
  root.id = 'ew-widget-root';
  root.className = 'ew-root';
  root.setAttribute('style', buildThemeStyle(kb));

  root.innerHTML = `
    <div class="ew-panel" id="ew-panel" role="dialog" aria-modal="false" aria-hidden="true" aria-label="${escapeHtml(kb.businessName)}">
      <div class="ew-header">
        <div class="ew-brand">
          <strong>${escapeHtml(kb.businessName)}</strong>
          <span id="ew-subtitle"></span>
        </div>
        <button type="button" class="ew-close" id="ew-close-btn">${CLOSE_SVG}</button>
      </div>
      <div class="ew-tabs" role="tablist">
        <button type="button" class="ew-tab is-active" role="tab" data-ew-tab="chat" aria-selected="true" id="ew-tab-chat"></button>
        <button type="button" class="ew-tab" role="tab" data-ew-tab="wa" aria-selected="false" id="ew-tab-wa"></button>
      </div>
      <div class="ew-disclosure" id="ew-disclosure"></div>

      <div class="ew-view is-active" id="ew-view-chat" role="tabpanel" aria-labelledby="ew-tab-chat">
        <div class="ew-messages" id="ew-messages" aria-live="polite"></div>
        <div class="ew-suggestions" id="ew-suggestions"></div>
        <form class="ew-chat-input" id="ew-chat-form">
          <input type="text" id="ew-question-input" autocomplete="off" />
          <button type="submit" class="ew-send-btn" id="ew-send-btn">${SEND_SVG}</button>
        </form>
        <div class="ew-handoff-row">
          <button type="button" class="ew-handoff-btn" id="ew-handoff-btn"></button>
        </div>
      </div>

      <div class="ew-view" id="ew-view-wa" role="tabpanel" aria-labelledby="ew-tab-wa">
        <div class="ew-form">
          <div class="ew-field">
            <label for="ew-name" id="ew-lbl-name"></label>
            <input type="text" id="ew-name" autocomplete="name" />
          </div>
          <div class="ew-field">
            <label for="ew-service" id="ew-lbl-service"></label>
            <select id="ew-service"></select>
          </div>
          <div class="ew-row-2" id="ew-datetime-row">
            <div class="ew-field">
              <label for="ew-date" id="ew-lbl-date"></label>
              <input type="date" id="ew-date" />
            </div>
            <div class="ew-field">
              <label for="ew-time" id="ew-lbl-time"></label>
              <input type="time" id="ew-time" />
            </div>
          </div>
          <div class="ew-field">
            <label for="ew-notes" id="ew-lbl-notes"></label>
            <textarea id="ew-notes"></textarea>
          </div>
          <div class="ew-wa-preview" id="ew-wa-preview"></div>
          <a class="ew-wa-link" id="ew-wa-link" href="${WA_BASE}" target="_blank" rel="noopener noreferrer">
            ${WA_SVG}
            <span id="ew-wa-btn-text"></span>
          </a>
        </div>
      </div>
    </div>

    <button type="button" class="ew-fab" id="ew-fab" aria-expanded="false" aria-controls="ew-panel">
      <span class="ew-fab-icon" id="ew-fab-icon">${CHAT_SVG}</span>
    </button>
  `;

  document.body.appendChild(root);

  const fab = root.querySelector('#ew-fab');
  const fabIcon = root.querySelector('#ew-fab-icon');
  const panel = root.querySelector('#ew-panel');
  const closeBtn = root.querySelector('#ew-close-btn');
  const msgsEl = root.querySelector('#ew-messages');
  const suggEl = root.querySelector('#ew-suggestions');
  const chatForm = root.querySelector('#ew-chat-form');
  const qInput = root.querySelector('#ew-question-input');
  const handoffBtn = root.querySelector('#ew-handoff-btn');

  const nameInput = root.querySelector('#ew-name');
  const serviceSelect = root.querySelector('#ew-service');
  const dateRow = root.querySelector('#ew-datetime-row');
  const dateInput = root.querySelector('#ew-date');
  const timeInput = root.querySelector('#ew-time');
  const notesInput = root.querySelector('#ew-notes');
  const previewEl = root.querySelector('#ew-wa-preview');
  const waLink = root.querySelector('#ew-wa-link');

  if (!kb.showDateTime) {
    dateRow.style.display = 'none';
  }

  function renderMessages() {
    msgsEl.innerHTML = messages
      .map((m) => `<div class="ew-msg is-${m.role}">${escapeHtml(m.text)}</div>`)
      .join('');
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function addBotReply(text) {
    const typing = document.createElement('div');
    typing.className = 'ew-msg is-bot ew-typing';
    typing.innerHTML = '<i></i><i></i><i></i>';
    msgsEl.appendChild(typing);
    msgsEl.scrollTop = msgsEl.scrollHeight;

    setTimeout(() => {
      typing.remove();
      messages.push({ role: 'bot', text });
      renderMessages();
    }, 360);
  }

  function handleUserQuestion(text) {
    const clean = text.trim();
    if (!clean) return;
    messages.push({ role: 'user', text: clean });
    renderMessages();
    qInput.value = '';

    const hit = matchFaq(clean, kb.faqs || [], lang);
    const reply = hit ? hit.answer[lang] : UI[lang].fallback(kb.businessName);
    addBotReply(reply);
  }

  function updateWhatsAppLink() {
    const u = UI[lang];
    const actionLabel = kb.actionLabel?.[lang] || kb.industry?.[lang] || 'Inquiry';
    const lines = [u.msgHeader(kb.businessName, actionLabel)];
    if (nameInput.value.trim()) lines.push(`${u.msgName}: ${nameInput.value.trim()}`);
    if (serviceSelect.value) lines.push(`${u.msgService}: ${serviceSelect.value}`);
    if (kb.showDateTime && dateInput.value) lines.push(`${u.msgDate}: ${dateInput.value}`);
    if (kb.showDateTime && timeInput.value) lines.push(`${u.msgTime}: ${timeInput.value}`);
    if (notesInput.value.trim()) lines.push(`${u.msgNotes}: ${notesInput.value.trim()}`);
    lines.push('', u.msgFooter);

    const fullMsg = lines.join('\n');
    previewEl.textContent = `${u.previewPrefix}\n${fullMsg}`;
    waLink.href = `${WA_BASE}?text=${encodeURIComponent(fullMsg)}`;
  }

  function syncLanguage(nextLang) {
    lang = nextLang;
    const u = UI[lang];

    root.querySelector('#ew-subtitle').textContent = kb.industry?.[lang] || '';
    root.querySelector('#ew-tab-chat').textContent = u.tabChat;
    root.querySelector('#ew-tab-wa').textContent = u.tabWa;
    root.querySelector('#ew-disclosure').textContent = u.disclosure;
    qInput.placeholder = u.placeholder;
    root.querySelector('#ew-send-btn').setAttribute('aria-label', u.sendLabel);
    handoffBtn.textContent = u.handoff;

    root.querySelector('#ew-lbl-name').textContent = u.nameLabel;
    nameInput.placeholder = u.namePlaceholder;
    root.querySelector('#ew-lbl-service').textContent = u.serviceLabel;
    root.querySelector('#ew-lbl-date').textContent = u.dateLabel;
    root.querySelector('#ew-lbl-time').textContent = u.timeLabel;
    root.querySelector('#ew-lbl-notes').textContent = u.notesLabel;
    notesInput.placeholder = u.notesPlaceholder;
    root.querySelector('#ew-wa-btn-text').textContent = u.waButton;

    fab.setAttribute('aria-label', isOpen ? u.closeLabel : u.openLabel);
    closeBtn.setAttribute('aria-label', u.closeLabel);

    const prevSelected = serviceSelect.selectedIndex >= 0 ? serviceSelect.selectedIndex : 0;
    serviceSelect.innerHTML = (kb.services || [])
      .map((s) => `<option value="${escapeHtml(s[lang])}">${escapeHtml(s[lang])}</option>`)
      .join('');
    if (serviceSelect.options[prevSelected]) {
      serviceSelect.selectedIndex = prevSelected;
    }

    suggEl.innerHTML = (kb.faqs || [])
      .slice(0, 4)
      .map(
        (faq, idx) =>
          `<button type="button" class="ew-chip" data-faq-idx="${idx}">${escapeHtml(faq.question[lang])}</button>`
      )
      .join('');
    suggEl.querySelectorAll('.ew-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const faq = kb.faqs[Number(btn.dataset.faqIdx)];
        if (faq) handleUserQuestion(faq.question[lang]);
      });
    });

    if (messages.length === 0) {
      messages.push({ role: 'bot', text: kb.greeting?.[lang] || u.fallback(kb.businessName) });
      renderMessages();
    } else if (messages.length === 1 && messages[0].role === 'bot') {
      messages[0].text = kb.greeting?.[lang] || messages[0].text;
      renderMessages();
    }

    updateWhatsAppLink();
  }

  function setOpen(next) {
    isOpen = next;
    root.classList.toggle('is-open', isOpen);
    fab.setAttribute('aria-expanded', String(isOpen));
    fab.setAttribute('aria-label', isOpen ? UI[lang].closeLabel : UI[lang].openLabel);
    fabIcon.innerHTML = isOpen ? CLOSE_SVG : CHAT_SVG;
    panel.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) {
      setTimeout(() => {
        if (activeTab === 'chat') qInput.focus();
        else nameInput.focus();
      }, 120);
    }
  }

  function setTab(tabName) {
    activeTab = tabName;
    root.querySelectorAll('.ew-tab').forEach((btn) => {
      const act = btn.dataset.ewTab === tabName;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });
    root.querySelector('#ew-view-chat').classList.toggle('is-active', tabName === 'chat');
    root.querySelector('#ew-view-wa').classList.toggle('is-active', tabName === 'wa');
    if (tabName === 'wa') updateWhatsAppLink();
  }

  fab.addEventListener('click', () => setOpen(!isOpen));
  closeBtn.addEventListener('click', () => {
    setOpen(false);
    fab.focus();
  });

  root.querySelectorAll('.ew-tab').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.ewTab));
  });

  handoffBtn.addEventListener('click', () => setTab('wa'));

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserQuestion(qInput.value);
  });

  [nameInput, serviceSelect, dateInput, timeInput, notesInput].forEach((el) => {
    el.addEventListener('input', updateWhatsAppLink);
    el.addEventListener('change', updateWhatsAppLink);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      setOpen(false);
      fab.focus();
    }
  });

  // React automatically whenever the page switches DE | EN
  const langObserver = new MutationObserver(() => {
    const next = getActiveLang();
    if (next !== lang) syncLanguage(next);
  });
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  syncLanguage(lang);
}
