// SteadyPG Pro Upgrade Module v4 (Fixed 6-Tab Nav + Clean GT Card Placement)
(function () {
  if (!document.getElementById('spg-pro-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'spg-pro-styles';
    styleEl.textContent = `
  .spg-card {
    background: var(--surface, #0a0c10);
    border: 1px solid var(--border, #1e2330);
    border-radius: 14px;
    padding: 14px;
    margin: 12px 0;
  }
  .spg-card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
    flex-wrap: wrap;
  }
  .spg-title {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-2, #94a3b8);
  }
  .spg-sub {
    font-size: 12px;
    color: var(--text-3, #64748b);
  }
  .spg-row {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .spg-row-nowrap {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: nowrap;
    flex-shrink: 0;
  }
  .spg-btn {
    background: var(--surface-3, #181c27);
    color: var(--text, #f1f5f9);
    border: 1px solid var(--border-hi, #2d3548);
    border-radius: 8px;
    padding: 6px 10px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    touch-action: manipulation;
    white-space: nowrap;
  }
  .spg-btn:active { transform: scale(0.96); }
  .spg-btn-accent {
    background: var(--accent, #38bdf8);
    color: #000000;
    border-color: var(--accent, #38bdf8);
  }
  .spg-btn-green {
    background: rgba(16, 185, 129, 0.16);
    color: var(--green, #10b981);
    border-color: rgba(16, 185, 129, 0.4);
  }
  .spg-btn-danger {
    background: rgba(239, 68, 68, 0.14);
    color: #f87171;
    border-color: rgba(239, 68, 68, 0.35);
  }
  .spg-pill {
    background: var(--surface-2, #11141c);
    color: var(--text-2, #94a3b8);
    border: 1px solid var(--border, #1e2330);
    border-radius: 999px;
    padding: 4px 10px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
  }
  .spg-pill.active {
    background: var(--accent-dim, rgba(56, 189, 248, 0.14));
    color: var(--accent, #38bdf8);
    border-color: var(--accent, #38bdf8);
  }
  .spg-pill.has-data::after {
    content: " •";
    color: var(--green, #10b981);
  }
  .spg-input, .spg-select {
    background: var(--surface-2, #11141c);
    color: var(--text, #f1f5f9);
    border: 1px solid var(--border-hi, #2d3548);
    border-radius: 8px;
    padding: 7px 10px;
    font-size: 13px;
    outline: none;
    min-width: 0;
  }
  .spg-input:focus, .spg-select:focus {
    border-color: var(--accent, #38bdf8);
  }
  .spg-mcq-strip {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px dashed var(--border, #1e2330);
    width: 100%;
  }
  .spg-task-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 10px;
    border-radius: 10px;
    background: var(--surface-2, #11141c);
    border: 1px solid var(--border, #1e2330);
    margin-bottom: 6px;
  }
  .spg-task-item.done .spg-task-text {
    text-decoration: line-through;
    color: var(--text-3, #64748b);
  }
  .spg-badge {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 999px;
    background: var(--accent-dim, rgba(56, 189, 248, 0.14));
    color: var(--accent, #38bdf8);
    white-space: nowrap;
  }
  .spg-badge-green {
    background: rgba(16, 185, 129, 0.15);
    color: var(--green, #10b981);
  }
  .spg-badge-amber {
    background: rgba(245, 158, 11, 0.15);
    color: #f59e0b;
  }
  .spg-badge-purple {
    background: rgba(167, 139, 250, 0.15);
    color: #a78bfa;
  }
  .spg-cal-has-items { position: relative; }
  .spg-cal-has-items::after {
    content: "";
    position: absolute;
    bottom: 4px;
    right: 6px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--green, #10b981);
  }
  .spg-cal-selected {
    outline: 2px solid var(--accent, #38bdf8) !important;
    background: rgba(56, 189, 248, 0.12) !important;
  }
  .spg-bar-track {
    width: 100%;
    height: 6px;
    border-radius: 999px;
    background: var(--surface-3, #181c27);
    overflow: hidden;
    margin-top: 5px;
  }
  .spg-bar-fill {
    height: 100%;
    background: var(--accent, #38bdf8);
    border-radius: 999px;
    transition: width 0.2s ease;
  }
  .spg-subj-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));
    gap: 8px;
    margin-top: 10px;
  }
  .spg-mini-card {
    background: var(--surface-2, #11141c);
    border: 1px solid var(--border, #1e2330);
    border-radius: 10px;
    padding: 8px;
  }
  .spg-form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
  }
  .spg-custom-nn-slot {
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px dashed var(--border, #1e2330);
  }
  /* Force 6-tab single row on bottom nav bar */
  [data-spg-nav-bar="1"] {
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    justify-content: space-around !important;
    align-items: center !important;
    grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
  }
  [data-spg-nav-bar="1"] > * {
    flex: 1 1 0% !important;
    min-width: 0 !important;
    max-width: none !important;
  }
  #spg-anchor-nav-btn {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 3px !important;
    background: transparent !important;
    border: none !important;
    color: var(--text-3, #64748b);
    font-size: 11px !important;
    font-weight: 500 !important;
    padding: 6px 2px !important;
    cursor: pointer !important;
    font-family: inherit !important;
  }
  /* 6th Tab: Anchor View Overlay */
  #spg-anchor-view {
    display: none;
    position: fixed;
    left: 0;
    right: 0;
    top: 62px;
    bottom: 64px;
    background: var(--bg, #000000);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    padding: 12px 14px 28px;
    z-index: 25;
  }
  body.spg-anchor-open #spg-anchor-view {
    display: block;
  }
  body.spg-anchor-open [data-spg-nav-bar="1"] > *:not(#spg-anchor-nav-btn) {
    color: var(--text-3, #64748b) !important;
  }
  body.spg-anchor-open [data-spg-nav-bar="1"] > *:not(#spg-anchor-nav-btn) svg {
    stroke: var(--text-3, #64748b) !important;
  }
  #spg-anchor-nav-btn.spg-nav-active {
    color: var(--accent, #38bdf8) !important;
  }
  #spg-anchor-nav-btn.spg-nav-active svg {
    stroke: var(--accent, #38bdf8) !important;
  }
  .spg-7day-strip {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
    margin-top: 8px;
  }
  .spg-7day-cell {
    background: var(--surface-2, #11141c);
    border: 1px solid var(--border, #1e2330);
    border-radius: 8px;
    padding: 6px 4px;
    text-align: center;
  }
  .spg-breath-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(56, 189, 248, 0.06);
    border: 1px solid rgba(56, 189, 248, 0.25);
    margin-top: 8px;
  }
  @media (min-width: 768px) {
    body.spg-tablet-mode .spg-dual-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    body.spg-tablet-mode .spg-dual-grid > .spg-card {
      margin: 0;
    }
    body.spg-tablet-mode .spg-btn {
      padding: 7px 11px;
      font-size: 12px;
    }
  }
`;
    document.head.appendChild(styleEl);
  }

  if (window.__SPG_PRO_V4_LOADED__) return;
  window.__SPG_PRO_V4_LOADED__ = true;

  const EXT_KEY = 'steadypg_pro_ext_v1';
  const MONTHS = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];
  const SUBJECTS_19 = [
    'Anat','Physio','Biochem','Patho','Pharma','Micro','FMT','PSM',
    'Med','Surg','OBG','Peds','Ophthal','ENT','Ortho','Derm','Psych','Radio','Anesth'
  ];

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function dateToISO(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function todayISO() {
    return dateToISO(new Date());
  }

  function formatNiceDate(iso) {
    const [y, m, d] = (iso || todayISO()).split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
    });
  }

  const DEFAULT_ANCHOR_HABITS = {
    physical: [
      { id: 'ph1', text: '30+ min Exercise / Strength / Brisk Walk' },
      { id: 'ph2', text: 'Hydration (3L+) & Clean Protein-First Meals' },
      { id: 'ph3', text: 'Morning Sunlight & Posture Reset' }
    ],
    mental: [
      { id: 'mn1', text: 'Zero Doomscrolling First 60 Mins of Morning' },
      { id: 'mn2', text: '10-Min Stillness / Box Breathing Reset' },
      { id: 'mn3', text: 'Clean Shutdown (No Guilt After Closing Books)' }
    ],
    spiritual: [
      { id: 'sp1', text: 'Morning Prayer / Silence / Gratitude' },
      { id: 'sp2', text: 'Evening Surrender of Worry & Compassion Check' }
    ]
  };

  const AUTHORITY_DRILLS = [
    { id: 'au1', title: 'Slow the Tempo', desc: 'Speak 15% slower and lower when pressured or questioned.' },
    { id: 'au2', title: 'The 3-Second Pause', desc: 'Never react immediately to a bad GT score or tense moment.' },
    { id: 'au3', title: 'Competence Over Volume', desc: 'Let deep preparation speak—avoid over-explaining.' },
    { id: 'au4', title: 'Clean Decompression', desc: 'Release today’s tension deliberately instead of bottling it.' }
  ];

  const DEFAULT_EXT = {
    tabletMode: true,
    exams: [
      { id: 'inicet', name: 'INI-CET', date: '2027-05-22', targetScore: 145 },
      { id: 'neetpg', name: 'NEET-PG', date: '2027-08-15', targetScore: 620 }
    ],
    quickCounters: { flashcards: 0, rapidRev: 0, pyqModules: 0 },
    quickCounterDate: todayISO(),
    customNonNegotiables: [],
    customNnDate: todayISO(),
    selectedCalDate: todayISO(),
    calendarEvents: {},
    mistakeTags: [
      { id: 'm1', label: '50-50 Elimination Loss', count: 0 },
      { id: 'm2', label: 'Misread Question / Negation', count: 0 },
      { id: 'm3', label: 'Recall Lapse (Read Before)', count: 0 },
      { id: 'm4', label: 'Pure Concept Gap', count: 0 }
    ],
    extraGts: [],
    graphMetricInicet: 'score',
    graphMetricNeet: 'score',
    subjExamFilter: 'All',
    selectedSubject: 'Patho',
    subjViewMode: 'single',
    showGtForm: false,
    anchorTargetWake: '05:30',
    anchorHabits: DEFAULT_ANCHOR_HABITS,
    anchorLogs: {}
  };

  function loadExt() {
    try {
      const raw = JSON.parse(localStorage.getItem(EXT_KEY) || '{}');
      const merged = Object.assign({}, DEFAULT_EXT, raw);
      const today = todayISO();
      if (merged.quickCounterDate !== today) {
        merged.quickCounters = { flashcards: 0, rapidRev: 0, pyqModules: 0 };
        merged.quickCounterDate = today;
      }
      if (!Array.isArray(merged.customNonNegotiables)) merged.customNonNegotiables = [];
      if (merged.customNnDate !== today) {
        merged.customNonNegotiables = merged.customNonNegotiables.map(item => ({ ...item, done: false }));
        merged.customNnDate = today;
      }
      if (!merged.anchorHabits || !merged.anchorHabits.physical) {
        merged.anchorHabits = JSON.parse(JSON.stringify(DEFAULT_ANCHOR_HABITS));
      }
      if (!merged.anchorLogs || typeof merged.anchorLogs !== 'object') merged.anchorLogs = {};
      return merged;
    } catch (_) {
      return JSON.parse(JSON.stringify(DEFAULT_EXT));
    }
  }

  let ext = loadExt();
  let stateVersion = 1;
  let anchorOpen = false;
  let breathTimer = null;
  let lastTodaySig = '';
  let lastNnSig = '';
  let lastCalSig = '';
  let lastGtSig = '';
  let lastAnchorSig = '';

  function saveExt() {
    stateVersion++;
    localStorage.setItem(EXT_KEY, JSON.stringify(ext));
    applyTabletClass();
  }

  function applyTabletClass() {
    document.body.classList.toggle('spg-tablet-mode', !!ext.tabletMode);
  }

  function getTodayAnchorLog() {
    const t = todayISO();
    if (!ext.anchorLogs[t]) {
      ext.anchorLogs[t] = { wakeTime: '', sleepHours: '', doneIds: [], drills: [], reflection: '' };
    }
    return ext.anchorLogs[t];
  }

  // ROBUST 6-TAB BOTTOM NAV DETECTION (handles button, div, or a + overrides 5-col grid)
  function findBottomNavBar() {
    const candidates = Array.from(document.querySelectorAll('button, a, [role="tab"], nav > *, footer > *, [class*="nav"] > *, [class*="tab"] > *')).filter(el => {
      if (el.id === 'spg-anchor-nav-btn' || el.closest('#spg-anchor-view')) return false;
      const txt = el.textContent.trim().toLowerCase();
      if (txt !== 'gts') return false;
      const r = el.getBoundingClientRect();
      return r.height >= 24 && r.height <= 120 && r.bottom >= window.innerHeight - 130;
    });

    for (const el of candidates) {
      let item = el;
      let parent = el.parentElement;
      while (parent && parent !== document.body) {
        const pt = (parent.textContent || '').toLowerCase();
        if (pt.includes('today') && pt.includes('calendar') && pt.includes('focus') && pt.includes('gts')) {
          return { navEl: parent, templateBtn: item };
        }
        item = parent;
        parent = parent.parentElement;
      }
    }
    return null;
  }

  function ensureAnchorNavButton() {
    const found = findBottomNavBar();
    if (!found) return;
    const { navEl, templateBtn } = found;
    navEl.setAttribute('data-spg-nav-bar', '1');

    if (!navEl.getAttribute('data-spg-nav-hooked')) {
      navEl.setAttribute('data-spg-nav-hooked', '1');
      navEl.addEventListener('click', (e) => {
        const clicked = e.target.closest('#spg-anchor-nav-btn');
        if (clicked) return;
        if (anchorOpen) closeAnchorTab();
      }, true);
    }

    let btn = document.getElementById('spg-anchor-nav-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'spg-anchor-nav-btn';
      btn.type = 'button';
      btn.className = (templateBtn.className || '').replace(/\bactive\b/g, '').trim();
      btn.innerHTML = `
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block;">
          <circle cx="12" cy="12" r="9"></circle>
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
        </svg>
        <span>Anchor</span>
      `;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openAnchorTab();
      });
      navEl.appendChild(btn);
    } else if (btn.parentElement !== navEl) {
      navEl.appendChild(btn);
    }
    btn.classList.toggle('spg-nav-active', anchorOpen);
  }

  function positionAnchorOverlay() {
    const view = document.getElementById('spg-anchor-view');
    if (!view) return;
    const header = document.querySelector('header') || document.querySelector('[class*="header"], [class*="topbar"]');
    const navBar = document.querySelector('[data-spg-nav-bar="1"]');
    const topPx = header ? Math.max(48, Math.round(header.getBoundingClientRect().bottom)) : 62;
    const bottomPx = navBar ? Math.max(54, Math.round(navBar.getBoundingClientRect().height)) : 64;
    view.style.top = `${topPx}px`;
    view.style.bottom = `${bottomPx}px`;
  }

  function openAnchorTab() {
    anchorOpen = true;
    document.body.classList.add('spg-anchor-open');
    ensureAnchorNavButton();
    renderAnchorTab(true);
  }

  function closeAnchorTab() {
    anchorOpen = false;
    stopBreathTimer();
    document.body.classList.remove('spg-anchor-open');
    const btn = document.getElementById('spg-anchor-nav-btn');
    if (btn) btn.classList.remove('spg-nav-active');
    setTimeout(queueRefresh, 30);
  }

  function stopBreathTimer() {
    if (breathTimer) {
      clearInterval(breathTimer);
      breathTimer = null;
    }
  }

  function startBreathTimer() {
    stopBreathTimer();
    const phases = [
      { label: 'Inhale slowly...', sec: 4 },
      { label: 'Hold steady...', sec: 4 },
      { label: 'Exhale completely...', sec: 4 },
      { label: 'Hold empty...', sec: 4 }
    ];
    let totalLeft = 64;
    let phaseIdx = 0;
    let phaseSec = 4;

    const updateUI = () => {
      const pEl = document.getElementById('spg-breath-phase');
      const cEl = document.getElementById('spg-breath-count');
      const bEl = document.getElementById('spg-breath-btn');
      if (!pEl || !cEl) { stopBreathTimer(); return; }
      pEl.textContent = phases[phaseIdx].label;
      cEl.textContent = `${phaseSec}s  (${totalLeft}s left)`;
      if (bEl) bEl.textContent = 'Stop';
    };

    updateUI();
    breathTimer = setInterval(() => {
      totalLeft--;
      phaseSec--;
      if (totalLeft <= 0) {
        stopBreathTimer();
        const pEl = document.getElementById('spg-breath-phase');
        const cEl = document.getElementById('spg-breath-count');
        const bEl = document.getElementById('spg-breath-btn');
        if (pEl) pEl.textContent = 'Reset complete. Steady tempo.';
        if (cEl) cEl.textContent = '4 cycles done';
        if (bEl) bEl.textContent = 'Start 1-Min Reset';
        return;
      }
      if (phaseSec <= 0) {
        phaseIdx = (phaseIdx + 1) % phases.length;
        phaseSec = phases[phaseIdx].sec;
      }
      updateUI();
    }, 1000);
  }

  function computeAnchorPct(iso) {
    const log = ext.anchorLogs[iso];
    const allHabits = [
      ...(ext.anchorHabits.physical || []),
      ...(ext.anchorHabits.mental || []),
      ...(ext.anchorHabits.spiritual || [])
    ];
    const total = allHabits.length + AUTHORITY_DRILLS.length;
    if (!log || total === 0) return 0;
    const validIds = new Set(allHabits.map(h => h.id));
    const hDone = (log.doneIds || []).filter(id => validIds.has(id)).length;
    const dDone = (log.drills || []).length;
    return Math.round(((hDone + dDone) / total) * 100);
  }

  function wakeStatusBadge(actual, target) {
    if (!actual || !target) return '<span class="spg-badge">Not logged</span>';
    const [ah, am] = actual.split(':').map(Number);
    const [th, tm] = target.split(':').map(Number);
    const diff = (ah * 60 + am) - (th * 60 + tm);
    if (diff <= 5) return '<span class="spg-badge spg-badge-green">On Target</span>';
    return `<span class="spg-badge spg-badge-amber">+${diff}m late</span>`;
  }

  function renderAnchorTab(force) {
    let view = document.getElementById('spg-anchor-view');
    if (!view) {
      view = document.createElement('div');
      view.id = 'spg-anchor-view';
      document.body.appendChild(view);
    }
    if (!anchorOpen) return;
    positionAnchorOverlay();

    if (!force && view.contains(document.activeElement) && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return;

    const today = todayISO();
    const sig = `anchor_${today}_${stateVersion}`;
    if (!force && lastAnchorSig === sig && view.innerHTML) return;
    lastAnchorSig = sig;

    const log = getTodayAnchorLog();
    const todayPct = computeAnchorPct(today);

    const days7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = dateToISO(d);
      const lbl = d.toLocaleDateString('en-GB', { weekday: 'short' }).slice(0, 2);
      days7.push({ iso, lbl, pct: computeAnchorPct(iso), isToday: i === 0 });
    }

    const renderPillar = (key, title, badgeClass, placeholder) => {
      const items = ext.anchorHabits[key] || [];
      const doneSet = new Set(log.doneIds || []);
      const doneCnt = items.filter(x => doneSet.has(x.id)).length;
      return `
        <div class="spg-card">
          <div class="spg-card-head">
            <span class="spg-title">${title}</span>
            <span class="spg-badge ${badgeClass}">${doneCnt}/${items.length} Done</span>
          </div>
          ${items.map(it => {
            const checked = doneSet.has(it.id);
            const isDefault = /^(ph|mn|sp)[1-3]$/.test(it.id);
            return `
              <div class="spg-task-item ${checked ? 'done' : ''}">
                <label class="spg-row" style="flex:1;cursor:pointer;min-width:0;">
                  <input type="checkbox" data-an-hab="${esc(it.id)}" ${checked ? 'checked' : ''} style="accent-color:#10b981;width:16px;height:16px;flex-shrink:0;">
                  <span class="spg-task-text" style="font-size:13px;">${esc(it.text)}</span>
                </label>
                ${!isDefault ? `<button type="button" class="spg-btn spg-btn-danger" style="padding:3px 7px;font-size:11px;" data-an-del-hab="${key}:${esc(it.id)}">✕</button>` : ''}
              </div>
            `;
          }).join('')}
          ${key === 'mental' ? `
            <div class="spg-breath-box">
              <div>
                <div style="font-size:11px;font-weight:700;color:var(--accent);letter-spacing:0.06em;">BOX BREATHING (4-4-4-4)</div>
                <div id="spg-breath-phase" style="font-size:13px;font-weight:600;color:#f1f5f9;">Calm sympathetic overdrive in 60s</div>
                <div id="spg-breath-count" class="spg-sub">4s inhale • 4s hold • 4s exhale • 4s hold</div>
              </div>
              <button type="button" id="spg-breath-btn" class="spg-btn spg-btn-accent">${breathTimer ? 'Stop' : 'Start 1-Min Reset'}</button>
            </div>
          ` : ''}
          <div class="spg-row" style="margin-top:8px;">
            <input type="text" id="spg-an-inp-${key}" class="spg-input" style="flex:1;" placeholder="${placeholder}">
            <button type="button" class="spg-btn" data-an-add-hab="${key}">+ Add</button>
          </div>
        </div>
      `;
    };

    const recentNotes = Object.keys(ext.anchorLogs)
      .filter(k => ext.anchorLogs[k] && ext.anchorLogs[k].reflection)
      .sort()
      .reverse()
      .slice(0, 5);

    view.innerHTML = `
      <div class="spg-card">
        <div class="spg-card-head">
          <div>
            <div class="spg-title" style="color:var(--accent);">Physician's Anchor — Rhythm & Steadiness</div>
            <div class="spg-sub">${formatNiceDate(today)} • Quiet discipline before intensity</div>
          </div>
          <span class="spg-badge spg-badge-green" style="font-size:12px;padding:4px 10px;">${todayPct}% Anchored</span>
        </div>

        <div class="spg-row" style="gap:10px;margin-bottom:8px;">
          <div class="spg-task-item" style="flex:1;min-width:165px;margin:0;">
            <div>
              <div class="spg-sub" style="font-weight:700;">Wake Time (Target ${esc(ext.anchorTargetWake)})</div>
              <div class="spg-row" style="margin-top:4px;">
                <input type="time" id="spg-wake-actual" class="spg-input" style="padding:4px 8px;" value="${esc(log.wakeTime || '')}">
                ${wakeStatusBadge(log.wakeTime, ext.anchorTargetWake)}
              </div>
            </div>
          </div>
          <div class="spg-task-item" style="flex:1;min-width:165px;margin:0;">
            <div style="width:100%;">
              <div class="spg-row" style="justify-content:space-between;">
                <span class="spg-sub" style="font-weight:700;">Sleep Logged</span>
                <span class="spg-badge">${log.sleepHours ? esc(log.sleepHours) + 'h' : 'Tap hrs'}</span>
              </div>
              <div class="spg-row" style="margin-top:5px;">
                ${['6', '6.5', '7', '7.5', '8'].map(h => `
                  <button type="button" class="spg-pill ${log.sleepHours === h ? 'active' : ''}" data-sleep-h="${h}">${h}h</button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="spg-row" style="justify-content:space-between;margin-top:6px;">
          <span class="spg-sub">Target Wake-Up:</span>
          <input type="time" id="spg-wake-target" class="spg-input" style="padding:3px 8px;font-size:12px;" value="${esc(ext.anchorTargetWake)}">
        </div>

        <div class="spg-7day-strip">
          ${days7.map(d => `
            <div class="spg-7day-cell" style="${d.isToday ? 'border-color:var(--accent);' : ''}">
              <div class="spg-sub" style="font-size:10px;">${d.lbl}</div>
              <div style="font-size:12px;font-weight:800;color:${d.pct >= 70 ? '#10b981' : d.pct > 0 ? '#38bdf8' : '#64748b'};">${d.pct}%</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="spg-dual-grid">
        ${renderPillar('physical', 'Physical Stamina (Body)', 'spg-badge-green', 'Add physical habit (e.g., 20 push-ups)...')}
        ${renderPillar('mental', 'Mental Clarity & Nervous System', '', 'Add mental habit (e.g., 15m no phone)...')}
      </div>

      <div class="spg-dual-grid" style="margin-top:12px;">
        ${renderPillar('spiritual', 'Spiritual Grounding & Stillness', 'spg-badge-purple', 'Add prayer / reflection habit...')}

        <div class="spg-card">
          <div class="spg-card-head">
            <div>
              <div class="spg-title" style="color:#f59e0b;">Silent Authority — Daily Code</div>
              <div class="spg-sub">Command the room by commanding yourself</div>
            </div>
            <span class="spg-badge spg-badge-amber">${(log.drills || []).length}/${AUTHORITY_DRILLS.length}</span>
          </div>
          ${AUTHORITY_DRILLS.map(dr => {
            const done = (log.drills || []).includes(dr.id);
            return `
              <div class="spg-task-item ${done ? 'done' : ''}">
                <label class="spg-row" style="flex:1;cursor:pointer;align-items:flex-start;">
                  <input type="checkbox" data-an-drill="${dr.id}" ${done ? 'checked' : ''} style="accent-color:#f59e0b;width:16px;height:16px;margin-top:2px;flex-shrink:0;">
                  <div>
                    <div class="spg-task-text" style="font-size:13px;font-weight:700;">${dr.title}</div>
                    <div class="spg-sub">${dr.desc}</div>
                  </div>
                </label>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="spg-card">
        <div class="spg-card-head">
          <span class="spg-title">Nightly 1-Line Composure Debrief</span>
          <span class="spg-sub">Decompress cleanly before sleep</span>
        </div>
        <div class="spg-row">
          <input type="text" id="spg-reflection-inp" class="spg-input" style="flex:1;" value="${esc(log.reflection || '')}" placeholder="One moment I stayed steady today / one thing I'll handle calmer tomorrow...">
          <button type="button" id="spg-reflection-save" class="spg-btn spg-btn-accent">Save</button>
        </div>
        ${recentNotes.length > 0 ? `
          <div style="margin-top:10px;border-top:1px dashed var(--border);padding-top:8px;">
            ${recentNotes.map(k => `
              <div class="spg-sub" style="margin-bottom:4px;">
                <b style="color:var(--text-2);">${k.slice(5)}:</b> ${esc(ext.anchorLogs[k].reflection)}
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;

    view.onclick = (e) => {
      if (e.target.id === 'spg-breath-btn') {
        if (breathTimer) {
          stopBreathTimer();
          e.target.textContent = 'Start 1-Min Reset';
        } else {
          startBreathTimer();
        }
        return;
      }
      const sleepBtn = e.target.closest('button[data-sleep-h]');
      if (sleepBtn) {
        getTodayAnchorLog().sleepHours = sleepBtn.getAttribute('data-sleep-h');
        saveExt();
        renderAnchorTab(true);
        return;
      }
      const addBtn = e.target.closest('button[data-an-add-hab]');
      if (addBtn) {
        const key = addBtn.getAttribute('data-an-add-hab');
        const inp = document.getElementById(`spg-an-inp-${key}`);
        const txt = (inp && inp.value || '').trim();
        if (!txt) return;
        ext.anchorHabits[key].push({ id: `${key}_${Date.now()}`, text: txt });
        saveExt();
        renderAnchorTab(true);
        return;
      }
      const delBtn = e.target.closest('button[data-an-del-hab]');
      if (delBtn) {
        const [key, id] = delBtn.getAttribute('data-an-del-hab').split(':');
        ext.anchorHabits[key] = (ext.anchorHabits[key] || []).filter(x => x.id !== id);
        saveExt();
        renderAnchorTab(true);
        return;
      }
      if (e.target.id === 'spg-reflection-save') {
        const inp = document.getElementById('spg-reflection-inp');
        getTodayAnchorLog().reflection = (inp && inp.value || '').trim();
        saveExt();
        renderAnchorTab(true);
      }
    };

    view.onchange = (e) => {
      if (e.target.id === 'spg-wake-actual') {
        getTodayAnchorLog().wakeTime = e.target.value;
        saveExt();
        renderAnchorTab(true);
        return;
      }
      if (e.target.id === 'spg-wake-target' && e.target.value) {
        ext.anchorTargetWake = e.target.value;
        saveExt();
        renderAnchorTab(true);
        return;
      }
      const habCb = e.target.closest('input[data-an-hab]');
      if (habCb) {
        const id = habCb.getAttribute('data-an-hab');
        const curLog = getTodayAnchorLog();
        const set = new Set(curLog.doneIds || []);
        if (habCb.checked) set.add(id); else set.delete(id);
        curLog.doneIds = Array.from(set);
        saveExt();
        renderAnchorTab(true);
        return;
      }
      const drillCb = e.target.closest('input[data-an-drill]');
      if (drillCb) {
        const id = drillCb.getAttribute('data-an-drill');
        const curLog = getTodayAnchorLog();
        const set = new Set(curLog.drills || []);
        if (drillCb.checked) set.add(id); else set.delete(id);
        curLog.drills = Array.from(set);
        saveExt();
        renderAnchorTab(true);
      }
    };
  }

  function detectActiveTab() {
    if (anchorOpen) return 'anchor';
    const tabMap = { today: 'today', calendar: 'calendar', focus: 'focus', subjects: 'subjects', gts: 'gts' };
    const navBar = document.querySelector('[data-spg-nav-bar="1"]');
    const btns = navBar
      ? Array.from(navBar.children).filter(b => b.id !== 'spg-anchor-nav-btn')
      : Array.from(document.querySelectorAll('nav button, footer button, [role="tab"], button')).filter(b => {
          if (b.id === 'spg-anchor-nav-btn') return false;
          const txt = b.textContent.trim().toLowerCase();
          if (!tabMap[txt]) return false;
          const r = b.getBoundingClientRect();
          return r.height > 0 && r.bottom >= window.innerHeight - 130;
        });

    for (const b of btns) {
      const txt = b.textContent.trim().toLowerCase();
      if (!tabMap[txt]) continue;
      if (b.classList.contains('active') || b.getAttribute('aria-selected') === 'true' || b.getAttribute('aria-current')) {
        return tabMap[txt];
      }
      const col = getComputedStyle(b).color || '';
      const m = col.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (m) {
        const [r, g, bl] = [Number(m[1]), Number(m[2]), Number(m[3])];
        if (bl > 200 && g > 150 && r < 110) return tabMap[txt];
      }
    }

    const bodyText = document.body.innerText || '';
    if (/GT Log & Analytics|Next GT Plan|SCORE TREND LINE GRAPH/i.test(bodyText)) return 'gts';
    if (parseDisplayedMonthYear()) return 'calendar';
    if (/\b\d{1,3}:\d{2}\b/.test(bodyText) && /Start|Pause|Reset|Focus/i.test(bodyText)) return 'focus';
    if (/Anatomy/i.test(bodyText) && /Biochemistry/i.test(bodyText) && /Pathology/i.test(bodyText)) return 'subjects';
    return 'today';
  }

  function findCoreStore() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === EXT_KEY) continue;
      try {
        const val = JSON.parse(localStorage.getItem(k));
        if (val && typeof val === 'object' && (val.gts || val.gtLogs || val.grandTests || val.subjects || val.blocks || val.dailyLogs || val.mcqs !== undefined || val.pyqs !== undefined)) {
          return { key: k, data: val };
        }
      } catch (_) {}
    }
    return null;
  }

  function updateCoreQuestionCount(kind, delta) {
    const store = findCoreStore();
    if (!store) return false;
    const d = store.data;
    const today = todayISO();
    const keys = kind === 'pyq'
      ? ['pyqs', 'pyq', 'pyqCount', 'todayPyq', 'pyqsDone']
      : ['mcqs', 'mcq', 'mcqCount', 'todayMcq', 'customMcqs', 'mcqsDone'];

    let updated = false;
    if (d.dailyLogs && typeof d.dailyLogs === 'object') {
      if (!d.dailyLogs[today]) d.dailyLogs[today] = {};
      for (const k of keys) {
        if (typeof d.dailyLogs[today][k] === 'number') {
          d.dailyLogs[today][k] = Math.max(0, d.dailyLogs[today][k] + delta);
          updated = true;
          break;
        }
      }
    }
    if (!updated) {
      for (const k of keys) {
        if (typeof d[k] === 'number') {
          d[k] = Math.max(0, d[k] + delta);
          updated = true;
          break;
        }
      }
    }
    if (updated) localStorage.setItem(store.key, JSON.stringify(d));
    return updated;
  }

  // 1. FINE TUNING (-5, -1, +1, +5) IN BOTH PYQ AND CUSTOM MCQ SECTIONS
  function enhanceAllQuestionCounters() {
    const allButtons = Array.from(document.querySelectorAll('button')).filter(b =>
      !b.closest('#spg-today-addon, #spg-cal-planner-panel, #spg-dual-gt-graphs, #spg-settings-addon, #spg-anchor-view')
    );

    const quickAddBtns = allButtons.filter(b => /^\+(10|15|20|25|30|50)$/.test(b.textContent.trim()));
    const seenParents = new Set();

    quickAddBtns.forEach(anchorBtn => {
      const container = anchorBtn.parentElement;
      if (!container || seenParents.has(container) || container.querySelector('[data-spg-q-bar]')) return;
      seenParents.add(container);

      let card = container.parentElement;
      while (card && card !== document.body) {
        const txt = (card.textContent || '');
        if ((/\bMCQs\b|\bPYQs\b/i.test(txt)) && !(/MCQs[\s\S]*PYQs|PYQs[\s\S]*MCQs/i.test(txt))) break;
        if (card.parentElement && /MCQs[\s\S]*PYQs|PYQs[\s\S]*MCQs/i.test(card.parentElement.textContent || '')) break;
        card = card.parentElement;
      }
      const cardText = (card ? card.textContent : '').toLowerCase();
      const isPyq = /\bpyq\b|\bpyqs\b|previous year/.test(cardText);
      const kind = isPyq ? 'pyq' : 'mcq';
      const label = isPyq ? 'PYQ Fine-Tune:' : 'MCQ Fine-Tune:';

      const bar = document.createElement('div');
      bar.className = 'spg-mcq-strip';
      bar.setAttribute('data-spg-q-bar', kind);
      bar.innerHTML = `
        <span class="spg-sub" style="font-weight:600;">${label}</span>
        <button type="button" class="spg-btn spg-btn-danger" data-delta="-5">-5</button>
        <button type="button" class="spg-btn spg-btn-danger" data-delta="-1">-1</button>
        <button type="button" class="spg-btn spg-btn-green" data-delta="1">+1</button>
        <button type="button" class="spg-btn spg-btn-green" data-delta="5">+5</button>
      `;

      bar.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-delta]');
        if (!btn) return;
        const delta = Number(btn.getAttribute('data-delta'));
        const synced = updateCoreQuestionCount(kind, delta);

        if (card) {
          const candidates = Array.from(card.querySelectorAll('*')).filter(el => {
            if (el.children.length > 0 || el.closest('[data-spg-q-bar]') || el.tagName === 'BUTTON') return false;
            const t = el.textContent.trim();
            return /^\d+$/.test(t) || /^\d+\s*\/\s*\d+/.test(t);
          });
          if (candidates.length > 0) {
            const targetEl = candidates[0];
            const txt = targetEl.textContent.trim();
            const frac = txt.match(/^(\d+)(\s*\/\s*\d+.*)$/);
            if (frac) {
              targetEl.textContent = `${Math.max(0, Number(frac[1]) + delta)}${frac[2]}`;
            } else {
              targetEl.textContent = String(Math.max(0, Number(txt) + delta));
            }
          }
        }
        if (synced) window.dispatchEvent(new Event('storage'));
      });

      container.appendChild(bar);
    });
  }

  // 2A. CUSTOM NON-NEGOTIABLES AT THE BOTTOM OF THE ORIGINAL CARD (3 PERMANENT STAY INTACT)
  function enhanceNativeNonNegotiables(activeTab) {
    if (activeTab !== 'today') return;
    const heading = Array.from(document.querySelectorAll('*')).find(el =>
      el.children.length === 0 &&
      !el.closest('#spg-today-addon, #spg-anchor-view') &&
      /^DAILY NON-NEGOTIABLES$/i.test(el.textContent.trim())
    );
    if (!heading) return;

    // Walk up past card-header until we hold the full card (containing "Review mistakes")
    let card = heading.parentElement;
    while (card && card !== document.body) {
      const txt = card.textContent || '';
      if (/Review mistakes/i.test(txt) && !/DAILY MCQ/i.test(txt)) break;
      card = card.parentElement;
    }
    if (!card || card === document.body) return;

    let slot = card.querySelector('#spg-custom-nn-slot');
    if (!slot) {
      slot = document.createElement('div');
      slot.id = 'spg-custom-nn-slot';
      slot.className = 'spg-custom-nn-slot';
      card.appendChild(slot);
      lastNnSig = '';
    }

    if (slot.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
    const sig = `nn_${stateVersion}_${ext.customNonNegotiables.length}`;
    if (lastNnSig === sig && slot.innerHTML) return;
    lastNnSig = sig;

    const customList = ext.customNonNegotiables || [];
    slot.innerHTML = `
      ${customList.length > 0 ? `
        <div class="spg-row" style="justify-content:space-between;margin-bottom:6px;">
          <span class="spg-sub" style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;">Custom Non-Negotiables</span>
          <span class="spg-badge">${customList.filter(x => x.done).length}/${customList.length} Done</span>
        </div>
        ${customList.map(item => `
          <div class="spg-task-item ${item.done ? 'done' : ''}">
            <label class="spg-row" style="flex:1;cursor:pointer;min-width:0;">
              <input type="checkbox" data-cnn-toggle="${esc(item.id)}" ${item.done ? 'checked' : ''} style="accent-color:#10b981;width:16px;height:16px;flex-shrink:0;">
              <span class="spg-task-text" style="font-size:13px;">${esc(item.text)}</span>
            </label>
            <button type="button" class="spg-btn spg-btn-danger" style="padding:3px 7px;font-size:11px;" data-cnn-del="${esc(item.id)}">✕</button>
          </div>
        `).join('')}
      ` : ''}
      <div class="spg-row" style="margin-top:6px;">
        <input type="text" id="spg-cnn-input" class="spg-input" style="flex:1;" placeholder="+ Add extra daily non-negotiable (top 3 stay permanent)...">
        <button type="button" id="spg-cnn-add" class="spg-btn spg-btn-accent">+ Add</button>
      </div>
    `;

    slot.onclick = (e) => {
      const delBtn = e.target.closest('button[data-cnn-del]');
      if (delBtn) {
        ext.customNonNegotiables = ext.customNonNegotiables.filter(x => x.id !== delBtn.getAttribute('data-cnn-del'));
        saveExt();
        enhanceNativeNonNegotiables('today');
        return;
      }
      if (e.target.id === 'spg-cnn-add') {
        const inp = document.getElementById('spg-cnn-input');
        const txt = (inp && inp.value || '').trim();
        if (!txt) return;
        ext.customNonNegotiables.push({ id: 'cnn_' + Date.now(), text: txt, done: false });
        saveExt();
        enhanceNativeNonNegotiables('today');
      }
    };

    slot.onchange = (e) => {
      const cb = e.target.closest('input[data-cnn-toggle]');
      if (cb) {
        const item = ext.customNonNegotiables.find(x => x.id === cb.getAttribute('data-cnn-toggle'));
        if (item) item.done = cb.checked;
        saveExt();
        enhanceNativeNonNegotiables('today');
      }
    };
  }

  function syncTodayAddon(activeTab) {
    let wrap = document.getElementById('spg-today-addon');
    if (activeTab !== 'today') {
      if (wrap) wrap.style.display = 'none';
      return;
    }

    if (!wrap) {
      const mainHost = document.querySelector('main') || document.body;
      wrap = document.createElement('div');
      wrap.id = 'spg-today-addon';
      wrap.style.padding = '0 12px 92px';
      mainHost.appendChild(wrap);
    }
    wrap.style.display = 'block';

    const sig = `today_${stateVersion}`;
    if (lastTodaySig === sig && wrap.innerHTML) return;
    lastTodaySig = sig;

    const qc = ext.quickCounters;
    wrap.innerHTML = `
      <div class="spg-card">
        <div class="spg-card-head">
          <span class="spg-title">Today's Extra Study Counters</span>
          <span class="spg-badge-green spg-badge">Auto-resets daily</span>
        </div>
        ${[
          { key: 'flashcards', label: 'Flashcards Reviewed' },
          { key: 'rapidRev', label: 'Rapid Revision / BTR' },
          { key: 'pyqModules', label: 'PYQ Modules Done' }
        ].map(row => `
          <div class="spg-task-item">
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:600;">${row.label}</div>
              <div style="font-size:18px;font-weight:800;color:var(--accent);">${qc[row.key] || 0}</div>
            </div>
            <div class="spg-row-nowrap">
              <button type="button" class="spg-btn spg-btn-danger" data-qc="${row.key}" data-qcd="-1">-1</button>
              <button type="button" class="spg-btn spg-btn-green" data-qc="${row.key}" data-qcd="1">+1</button>
              <button type="button" class="spg-btn spg-btn-green" data-qc="${row.key}" data-qcd="5">+5</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    wrap.onclick = (e) => {
      const qcBtn = e.target.closest('button[data-qc]');
      if (qcBtn) {
        const k = qcBtn.getAttribute('data-qc');
        ext.quickCounters[k] = Math.max(0, (ext.quickCounters[k] || 0) + Number(qcBtn.getAttribute('data-qcd')));
        saveExt();
        syncTodayAddon('today');
      }
    };
  }

  function parseDisplayedMonthYear() {
    const allEls = Array.from(document.querySelectorAll('*'));
    for (const el of allEls) {
      if (el.children.length > 0 || el.closest('#spg-anchor-view')) continue;
      const m = el.textContent.trim().match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/);
      if (m) return { monthIndex: MONTHS.indexOf(m[1]), year: Number(m[2]), headerEl: el };
    }
    return null;
  }

  function getCoreCalendarTasks(isoDate) {
    const store = findCoreStore();
    if (!store) return [];
    const d = store.data;
    const tasks = [];
    if (Array.isArray(d.blocks)) {
      d.blocks.forEach(b => {
        if (b && (b.date === isoDate || b.day === isoDate)) {
          tasks.push({
            source: 'Schedule Block',
            title: b.title || b.subject || b.topic || 'Study Block',
            meta: b.time || (b.duration ? `${b.duration}m` : ''),
            done: !!b.done
          });
        }
      });
    }
    if (Array.isArray(d.gtTargets)) {
      d.gtTargets.forEach(gt => {
        if (gt && gt.date === isoDate) {
          tasks.push({
            source: 'GT Plan Target',
            title: gt.title || gt.task || gt.subject || 'GT Target',
            meta: gt.subject || '',
            done: !!gt.done
          });
        }
      });
    }
    return tasks;
  }

    const SUBJECT_COLORS = {
    Anat: '#f87171', Physio: '#fb923c', Biochem: '#fbbf24', Patho: '#a3e635',
    Pharma: '#34d399', Micro: '#2dd4bf', FMT: '#22d3ee', PSM: '#38bdf8',
    Med: '#60a5fa', Surg: '#818cf8', OBG: '#a78bfa', Peds: '#c084fc',
    Ophthal: '#e879f9', ENT: '#f472b6', Ortho: '#fb7185', Derm: '#f59e0b',
    Psych: '#10b981', Radio: '#06b6d4', Anesth: '#94a3b8'
  };

  function getSubjectColor(text) {
    const t = String(text || '').toLowerCase();
    const map = [
      ['anat', 'Anat'], ['physio', 'Physio'], ['biochem', 'Biochem'], ['patho', 'Patho'],
      ['pharma', 'Pharma'], ['micro', 'Micro'], ['fmt', 'FMT'], ['forensic', 'FMT'],
      ['psm', 'PSM'], ['community', 'PSM'], ['med', 'Med'], ['surg', 'Surg'],
      ['obg', 'OBG'], ['gynae', 'OBG'], ['obstet', 'OBG'], ['ped', 'Peds'],
      ['ophthal', 'Ophthal'], ['eye', 'Ophthal'], ['ent', 'ENT'], ['ortho', 'Ortho'],
      ['derm', 'Derm'], ['skin', 'Derm'], ['psych', 'Psych'], ['radio', 'Radio'],
      ['anesth', 'Anesth'], ['anaesth', 'Anesth']
    ];
    for (const [kw, key] of map) {
      if (t.includes(kw)) return { name: key, color: SUBJECT_COLORS[key] };
    }
    return null;
  }

  function enhanceCalendarTab(activeTab) {
    const existingPanel = document.getElementById('spg-cal-planner-panel');
    const calInfo = parseDisplayedMonthYear();
    if (activeTab !== 'calendar' || !calInfo) {
      if (existingPanel) existingPanel.style.display = 'none';
      return;
    }

    const { monthIndex, year, headerEl } = calInfo;
    let calContainer = headerEl.parentElement;
    while (calContainer && calContainer !== document.body) {
      if (/\b15\b/.test(calContainer.textContent || '') && /\b28\b/.test(calContainer.textContent || '')) break;
      calContainer = calContainer.parentElement;
    }
    if (!calContainer || calContainer === document.body) return;

    // Color-code any native calendar subject chips/labels
    Array.from(calContainer.querySelectorAll('span, div, button')).forEach(el => {
      if (el.children.length > 0 || el.closest('#spg-cal-planner-panel')) return;
      const hit = getSubjectColor(el.textContent);
      if (hit) {
        el.style.borderLeft = `3px solid ${hit.color}`;
        el.style.color = hit.color;
        el.style.background = `${hit.color}1f`;
        el.style.borderRadius = '6px';
        el.style.padding = '1px 5px';
      }
    });

    const cells = Array.from(calContainer.querySelectorAll('div, button, td')).filter(el => {
      if (el.children.length > 1 || el.closest('#spg-cal-planner-panel')) return false;
      const num = Number(el.textContent.trim());
      return Number.isInteger(num) && num >= 1 && num <= 31 && el.offsetHeight >= 28 && el.offsetWidth >= 28;
    });

    cells.forEach(cell => {
      const dayNum = Number(cell.textContent.trim());
      const iso = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      const evs = ext.calendarEvents[iso] || [];
      const core = getCoreCalendarTasks(iso);
      const hasPlanned = evs.length > 0 || core.length > 0;
      cell.classList.toggle('spg-cal-has-items', hasPlanned);
      cell.classList.toggle('spg-cal-selected', ext.selectedCalDate === iso);

      // Tint date cell border with the first subject color planned on that date
      const firstSubj = evs.map(e => getSubjectColor(e.subject || e.title)).find(Boolean)
        || core.map(t => getSubjectColor(t.title + ' ' + t.meta)).find(Boolean);
      cell.style.borderColor = firstSubj ? firstSubj.color : '';

      if (!cell.getAttribute('data-spg-cal-bound')) {
        cell.setAttribute('data-spg-cal-bound', '1');
        cell.style.cursor = 'pointer';
        cell.addEventListener('click', () => {
          const fresh = parseDisplayedMonthYear() || { monthIndex, year };
          ext.selectedCalDate = `${fresh.year}-${String(fresh.monthIndex + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
          saveExt();
          enhanceCalendarTab('calendar');
        });
      }
    });

    let panel = existingPanel;
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'spg-cal-planner-panel';
      panel.className = 'spg-card';
      calContainer.insertAdjacentElement('afterend', panel);
    }
    panel.style.display = 'block';

    if (panel.contains(document.activeElement) && /^(INPUT|SELECT)$/.test(document.activeElement.tagName)) return;

    const sel = ext.selectedCalDate || todayISO();
    const sig = `cal_${sel}_${year}_${monthIndex}_${stateVersion}`;
    if (lastCalSig === sig && panel.innerHTML) return;
    lastCalSig = sig;

    const customList = ext.calendarEvents[sel] || [];
    const coreList = getCoreCalendarTasks(sel);
    const totalCount = customList.length + coreList.length;

    const coreHtml = coreList.map(t => {
      const sc = getSubjectColor(t.title + ' ' + t.meta);
      const borderStyle = sc ? `border-left:3px solid ${sc.color};` : '';
      return `
      <div class="spg-task-item ${t.done ? 'done' : ''}" style="${borderStyle}">
        <div class="spg-row">
          <span class="spg-badge" style="${sc ? `background:${sc.color}22;color:${sc.color};` : ''}">${esc(sc ? sc.name : t.source)}</span>
          <span class="spg-task-text" style="font-size:13px;font-weight:600;">${esc(t.title)}</span>
        </div>
        <span class="spg-sub">${esc(t.meta)}</span>
      </div>
    `;
    }).join('');

    const customHtml = customList.map(ev => {
      const sc = getSubjectColor(ev.subject || ev.title);
      const borderStyle = sc ? `border-left:3px solid ${sc.color};` : '';
      return `
      <div class="spg-task-item ${ev.done ? 'done' : ''}" style="${borderStyle}">
        <label class="spg-row" style="flex:1;cursor:pointer;min-width:0;">
          <input type="checkbox" data-cal-toggle="${esc(ev.id)}" ${ev.done ? 'checked' : ''} style="accent-color:${sc ? sc.color : '#38bdf8'};width:16px;height:16px;">
          ${sc ? `<span class="spg-badge" style="background:${sc.color}22;color:${sc.color};">${esc(sc.name)}</span>` : ''}
          <span class="spg-badge spg-badge-green">${esc(ev.type)}</span>
          <span class="spg-task-text" style="font-size:13px;font-weight:600;">${esc(ev.title)}</span>
        </label>
        <div class="spg-row-nowrap">
          ${ev.time ? `<span class="spg-sub">${esc(ev.time)}</span>` : ''}
          <button type="button" class="spg-btn spg-btn-danger" style="padding:3px 7px;font-size:11px;" data-cal-del="${esc(ev.id)}">✕</button>
        </div>
      </div>
    `;
    }).join('');

    panel.innerHTML = `
      <div class="spg-card-head">
        <div>
          <div class="spg-title">Selected Date Tasks & Planner</div>
          <div style="font-size:15px;font-weight:700;color:var(--accent);margin-top:2px;">${formatNiceDate(sel)}</div>
        </div>
        <span class="spg-badge">${totalCount} Task${totalCount === 1 ? '' : 's'}</span>
      </div>
      <div style="margin-bottom:10px;">
        ${totalCount === 0
          ? '<div class="spg-sub" style="padding:8px 0;">No tasks or events planned for this date yet. Add one below.</div>'
          : coreHtml + customHtml}
      </div>
      <div class="spg-row" style="gap:8px;">
        <input type="text" id="spg-cal-title" class="spg-input" style="flex:2;min-width:140px;" placeholder="Plan task (e.g., Cardio + 50 PYQs)">
        <select id="spg-cal-subj" class="spg-select">
          <option value="">Subject (Color)</option>
          ${SUBJECTS_19.map(s => `<option value="${s}">${s}</option>`).join('')}
        </select>
        <select id="spg-cal-type" class="spg-select">
          <option value="Revision">Revision</option>
          <option value="MCQ / PYQ">MCQ / PYQ</option>
          <option value="Grand Test">Grand Test</option>
          <option value="Notes / Video">Notes / Video</option>
          <option value="Event">Event</option>
        </select>
        <input type="text" id="spg-cal-time" class="spg-input" style="width:85px;" placeholder="Time/Dur">
        <button type="button" id="spg-cal-add-btn" class="spg-btn spg-btn-accent">+ Plan</button>
      </div>
    `;

    panel.onclick = (e) => {
      if (e.target.id === 'spg-cal-add-btn') {
        const title = (document.getElementById('spg-cal-title')?.value || '').trim();
        if (!title) return;
        if (!ext.calendarEvents[sel]) ext.calendarEvents[sel] = [];
        ext.calendarEvents[sel].push({
          id: 'ev_' + Date.now(),
          title,
          subject: document.getElementById('spg-cal-subj')?.value || '',
          type: document.getElementById('spg-cal-type')?.value || 'Revision',
          time: (document.getElementById('spg-cal-time')?.value || '').trim(),
          done: false
        });
        saveExt();
        enhanceCalendarTab('calendar');
        return;
      }
      const delBtn = e.target.closest('button[data-cal-del]');
      if (delBtn) {
        ext.calendarEvents[sel] = (ext.calendarEvents[sel] || []).filter(x => x.id !== delBtn.getAttribute('data-cal-del'));
        saveExt();
        enhanceCalendarTab('calendar');
      }
    };

    panel.onchange = (e) => {
      const cb = e.target.closest('input[data-cal-toggle]');
      if (cb) {
        const ev = (ext.calendarEvents[sel] || []).find(x => x.id === cb.getAttribute('data-cal-toggle'));
        if (ev) ev.done = cb.checked;
        saveExt();
        enhanceCalendarTab('calendar');
      }
    };
  }


 function enhanceFocusTimer(activeTab) {
    if (activeTab !== 'focus') return;
    const startBtn = Array.from(document.querySelectorAll('button')).find(b =>
      !b.closest('#spg-anchor-view') && /^(Start|Resume|Start Focus|Start Timer)$/i.test(b.textContent.trim())
    );
    if (!startBtn) return;

    let host = startBtn.parentElement;
    while (host && host !== document.body && !/\d{1,3}:\d{2}/.test(host.textContent || '')) {
      host = host.parentElement;
    }
    if (!host || host === document.body || host.querySelector('[data-spg-timer-bar]')) return;

    const bar = document.createElement('div');
    bar.setAttribute('data-spg-timer-bar', '1');
    bar.className = 'spg-row';
    bar.style.justifyContent = 'center';
    bar.style.margin = '10px 0';
    bar.innerHTML = `
      <span class="spg-sub" style="font-weight:600;">Block Timer:</span>
      <button type="button" class="spg-btn spg-btn-danger" data-tmin="-5">-5 min</button>
      <button type="button" class="spg-btn spg-btn-green" data-tmin="5">+5 min</button>
    `;

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-tmin]');
      if (!btn) return;
      const deltaMin = Number(btn.getAttribute('data-tmin'));

      const numInputs = Array.from(host.querySelectorAll('input[type="number"], input[type="range"]'));
      if (numInputs.length > 0) {
        const inp = numInputs[0];
        const nextVal = Math.min(180, Math.max(5, (Number(inp.value) || 50) + deltaMin));
        inp.value = String(nextVal);
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      }

      const clockEl = Array.from(host.querySelectorAll('*')).find(el =>
        el.children.length === 0 && /^\d{1,3}:\d{2}$/.test(el.textContent.trim())
      );
      if (clockEl) {
        const [mm, ss] = clockEl.textContent.trim().split(':').map(Number);
        const newMm = Math.min(180, Math.max(5, mm + deltaMin));
        clockEl.textContent = `${String(newMm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
      }
    });

    startBtn.parentElement.insertAdjacentElement('afterend', bar);
  }

    function calcExamScore(exam, correct, wrong) {
    const c = Number(correct) || 0;
    const w = Number(wrong) || 0;
    if (exam === 'NEET-PG') return Number((c * 4 - w * 1).toFixed(2));
    return Number((c * 1 - w / 3).toFixed(2));
  }

  function normalizeSubjectMap(rawObj, exam) {
    const out = {};
    if (!rawObj || typeof rawObj !== 'object') return out;
    Object.keys(rawObj).forEach(k => {
      const clean = k.trim().toLowerCase();
      const match = SUBJECTS_19.find(s => clean.startsWith(s.toLowerCase()));
      if (!match || rawObj[k] === '' || rawObj[k] === null || rawObj[k] === undefined) return;
      if (typeof rawObj[k] === 'object') {
        const c = Number(rawObj[k].correct ?? rawObj[k].c ?? 0);
        const w = Number(rawObj[k].wrong ?? rawObj[k].w ?? 0);
        const s = Number(rawObj[k].skipped ?? rawObj[k].s ?? 0);
        const score = rawObj[k].score !== undefined ? Number(rawObj[k].score) : calcExamScore(exam, c, w);
        out[match] = { c, w, s, score };
      } else {
        const val = Number(rawObj[k]);
        if (!Number.isNaN(val)) out[match] = { c: val, w: 0, s: 0, score: val };
      }
    });
    return out;
  }

  function getAllGtsNormalized() {
    const store = findCoreStore();
    let coreGts = [];
    if (store && store.data) {
      const d = store.data;
      coreGts = Array.isArray(d.gts) ? d.gts : Array.isArray(d.gtLogs) ? d.gtLogs : Array.isArray(d.grandTests) ? d.grandTests : [];
    }

    const mappedCore = coreGts.map((gt, idx) => {
      const examStr = String(gt.exam || gt.type || '').toUpperCase();
      const rawScore = Number(gt.score ?? gt.marks ?? gt.totalScore ?? 0);
      const maxScore = Number(gt.maxScore ?? gt.total ?? (examStr.includes('NEET') || rawScore > 200 ? 800 : 200));
      const exam = (examStr.includes('NEET') || (!examStr.includes('INI') && maxScore > 200)) ? 'NEET-PG' : 'INI-CET';
      const correct = Number(gt.correct ?? 0);
      const wrong = Number(gt.wrong ?? gt.negatives ?? gt.negs ?? 0);
      const skipped = Number(gt.skipped ?? gt.unattempted ?? 0);
      const score = rawScore || calcExamScore(exam, correct, wrong);
      return {
        id: gt.id || `core_${idx}`,
        source: 'core',
        exam,
        label: gt.title || gt.name || `GT #${idx + 1}`,
        date: gt.date || '',
        score,
        correct,
        wrong,
        skipped,
        subjectScores: normalizeSubjectMap(gt.subjectScores || gt.subjects || {}, exam)
      };
    });

    const mappedExtra = (ext.extraGts || []).map(gt => {
      const correct = Number(gt.correct ?? 0);
      const wrong = Number(gt.wrong ?? gt.negs ?? 0);
      const skipped = Number(gt.skipped ?? 0);
      const score = gt.score !== undefined ? Number(gt.score) : calcExamScore(gt.exam, correct, wrong);
      return {
        ...gt,
        source: 'pro',
        score,
        correct,
        wrong,
        skipped,
        subjectScores: normalizeSubjectMap(gt.subjectScores || {}, gt.exam)
      };
    });

    return [...mappedCore, ...mappedExtra];
  }

  function buildSvgLineChart(points, targetValue, strokeColor, compact) {
    if (!points.length) {
      return `<div class="spg-sub" style="padding:${compact ? '12px 4px' : '24px 8px'};text-align:center;">
        ${compact ? 'No data' : 'No tests logged yet. Tap <b>+ Log GT</b> above to plot.'}
      </div>`;
    }

    const W = compact ? 220 : 440;
    const H = compact ? 92 : 170;
    const PAD_L = compact ? 26 : 36;
    const PAD_R = compact ? 10 : 18;
    const PAD_T = compact ? 14 : 22;
    const PAD_B = compact ? 18 : 26;

    const vals = points.map(p => Number(p.val || 0));
    const allRef = targetValue > 0 ? [...vals, targetValue] : vals;
    let minV = Math.min(...allRef);
    let maxV = Math.max(...allRef);
    if (minV === maxV) { minV = Math.max(0, minV - 10); maxV = maxV + 10; }
    const pad = (maxV - minV) * 0.15;
    minV = Math.max(0, minV - pad);
    maxV = maxV + pad;

    const plotW = W - PAD_L - PAD_R;
    const plotH = H - PAD_T - PAD_B;
    const getX = (i) => points.length === 1 ? PAD_L + plotW / 2 : PAD_L + (i / (points.length - 1)) * plotW;
    const getY = (v) => PAD_T + plotH - ((v - minV) / (maxV - minV)) * plotH;

    const coords = points.map((p, i) => ({ x: getX(i), y: getY(p.val), val: p.val, label: p.label }));
    const poly = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');

    let targetLine = '';
    if (!compact && targetValue > 0) {
      const ty = getY(targetValue).toFixed(1);
      targetLine = `
        <line x1="${PAD_L}" y1="${ty}" x2="${W - PAD_R}" y2="${ty}" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="4 4" />
        <text x="${W - PAD_R}" y="${Number(ty) - 4}" fill="#f59e0b" font-size="10" text-anchor="end">Target: ${targetValue}</text>
      `;
    }

    const dots = coords.map(c => `
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${compact ? 3 : 4.2}" fill="${strokeColor}" stroke="#000" stroke-width="1.3" />
      ${!compact ? `<text x="${c.x.toFixed(1)}" y="${(c.y - 8).toFixed(1)}" fill="#f1f5f9" font-size="10" font-weight="700" text-anchor="middle">${c.val}</text>` : ''}
      ${!compact ? `<text x="${c.x.toFixed(1)}" y="${H - 6}" fill="#64748b" font-size="9" text-anchor="middle">${esc(c.label.slice(0, 9))}</text>` : ''}
    `).join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
        <line x1="${PAD_L}" y1="${PAD_T}" x2="${PAD_L}" y2="${H - PAD_B}" stroke="#1e2330" stroke-width="1" />
        <line x1="${PAD_L}" y1="${H - PAD_B}" x2="${W - PAD_R}" y2="${H - PAD_B}" stroke="#1e2330" stroke-width="1" />
        <text x="${PAD_L - 4}" y="${PAD_T + 4}" fill="#64748b" font-size="${compact ? 8 : 9}" text-anchor="end">${Math.round(maxV)}</text>
        <text x="${PAD_L - 4}" y="${H - PAD_B}" fill="#64748b" font-size="${compact ? 8 : 9}" text-anchor="end">${Math.round(minV)}</text>
        ${targetLine}
        ${coords.length > 1 ? `<polyline fill="none" stroke="${strokeColor}" stroke-width="${compact ? 2 : 2.5}" stroke-linecap="round" stroke-linejoin="round" points="${poly}" />` : ''}
        ${dots}
      </svg>
    `;
  }

  function enhanceGtAnalytics(activeTab) {
    const existing = document.getElementById('spg-dual-gt-graphs');
    const graphHeading = Array.from(document.querySelectorAll('*')).find(el =>
      el.children.length === 0 && !el.closest('#spg-anchor-view, #spg-dual-gt-graphs') && /SCORE TREND LINE GRAPH/i.test(el.textContent.trim())
    );

    if (activeTab !== 'gts' || !graphHeading) {
      if (existing) existing.style.display = 'none';
      return;
    }

    let hostCard = graphHeading;
    while (hostCard.parentElement && hostCard.parentElement !== document.body) {
      const parentTxt = hostCard.parentElement.textContent || '';
      if (/MISTAKE AUDIT|GRAND TEST HISTORY/i.test(parentTxt)) break;
      hostCard = hostCard.parentElement;
    }
    if (!hostCard || hostCard === document.body) return;

    let wrap = existing;
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'spg-dual-gt-graphs';
      hostCard.insertAdjacentElement('afterend', wrap);
    } else if (wrap.previousElementSibling !== hostCard) {
      hostCard.insertAdjacentElement('afterend', wrap);
    }
    wrap.style.display = 'block';

    if (wrap.contains(document.activeElement) && /^(INPUT|SELECT)$/.test(document.activeElement.tagName)) return;

    const allGts = getAllGtsNormalized();
    const sig = `gt_${allGts.length}_${stateVersion}`;
    if (lastGtSig === sig && wrap.innerHTML) return;
    lastGtSig = sig;

    const validMetrics = ['score', 'correct', 'wrong', 'skipped'];
    if (!validMetrics.includes(ext.graphMetricInicet)) ext.graphMetricInicet = 'score';
    if (!validMetrics.includes(ext.graphMetricNeet)) ext.graphMetricNeet = 'score';

    const inicetGts = allGts.filter(g => g.exam === 'INI-CET');
    const neetGts = allGts.filter(g => g.exam === 'NEET-PG');
    const iniExam = ext.exams.find(e => e.id === 'inicet') || { targetScore: 145 };
    const neetExam = ext.exams.find(e => e.id === 'neetpg') || { targetScore: 620 };

    const iniPts = inicetGts.map(g => ({ label: g.label, val: g[ext.graphMetricInicet] || 0 }));
    const neetPts = neetGts.map(g => ({ label: g.label, val: g[ext.graphMetricNeet] || 0 }));

    const subjPool = ext.subjExamFilter === 'All' ? allGts : allGts.filter(g => g.exam === ext.subjExamFilter);
    const getSubjectEntries = (subj) => subjPool
      .filter(g => g.subjectScores && g.subjectScores[subj])
      .map(g => ({ label: g.label, val: g.subjectScores[subj].c, detail: g.subjectScores[subj] }));

    const selSubjPts = getSubjectEntries(ext.selectedSubject);
    const selLast = selSubjPts.length ? selSubjPts[selSubjPts.length - 1].detail : null;
    const selLastTxt = selLast ? `${selLast.c}C / ${selLast.w}W / ${selLast.s}S` : '—';
    const totalMistakes = ext.mistakeTags.reduce((s, m) => s + (m.count || 0), 0);

        const INICET_CORE = new Set([
      'Anat', 'Physio', 'Biochem',
      'Patho', 'Pharma', 'Micro', 'FMT',
      'PSM', 'Med', 'Surg', 'OBG', 'Peds'
    ]);

    const gtsWithSubj = subjPool.filter(g => g.subjectScores && Object.keys(g.subjectScores).length > 0);
    const latestSubjGt = gtsWithSubj.length ? gtsWithSubj[gtsWithSubj.length - 1] : null;
    let focusPlanHtml = '';

    if (latestSubjGt) {
      const isInicet = latestSubjGt.exam === 'INI-CET';
      const ranked = Object.entries(latestSubjGt.subjectScores)
        .map(([subj, d]) => {
          const c = Number(d.c || 0), w = Number(d.w || 0), s = Number(d.s || 0);
          const misses = w + s;
          const isCore = INICET_CORE.has(subj);
          const weight = (isInicet && isCore) ? 1.5 : 1.0;
          const priority = (w * 1.5 + s) * weight;
          return { subj, c, w, s, misses, isCore, priority };
        })
        .filter(x => x.misses > 0)
        .sort((a, b) => b.priority - a.priority)
        .slice(0, 5);

      focusPlanHtml = `
        <div class="spg-card">
          <div class="spg-card-head">
            <div>
              <div class="spg-title" style="color:#f59e0b;">Next GT Focus Plan — Based on ${esc(latestSubjGt.label)} (${latestSubjGt.exam})</div>
              <div class="spg-sub">${isInicet ? 'Prioritizing INI-CET Core 12 (Pre/Para + Med, Surg, OBG, PSM, Peds)' : 'Ranked by Wrong + Skipped count'}</div>
            </div>
            <span class="spg-badge spg-badge-amber">Top ${ranked.length} Targets</span>
          </div>
          ${ranked.length === 0 ? '<div class="spg-sub">Zero misses logged in your latest GT.</div>' : ranked.map(item => {
            const col = SUBJECT_COLORS[item.subj] || '#38bdf8';
            let tag = 'Mixed Leak & Gap';
            let action = 'Audit wrong Qs first, then revise missed high-yield topics.';
            if (item.w > item.s) {
              tag = 'Negative-Marking Leak';
              action = 'Review wrong Qs, 50-50 traps & PYQ explanations before next GT.';
            } else if (item.s > item.w) {
              tag = 'Coverage / Recall Gap';
              action = 'Do a Rapid Revision / BTR pass on high-yield chapters.';
            }
            return `
              <div class="spg-task-item" style="border-left:3px solid ${col};align-items:flex-start;">
                <div style="flex:1;min-width:0;">
                  <div class="spg-row" style="margin-bottom:3px;">
                    <span class="spg-badge" style="background:${col}22;color:${col};">${item.subj}</span>
                    ${isInicet && item.isCore ? '<span class="spg-badge spg-badge-amber">INI-CET Core</span>' : ''}
                    <span style="font-size:12px;font-weight:700;color:#f1f5f9;">${item.c}C / ${item.w}W / ${item.s}S</span>
                  </div>
                  <div style="font-size:12px;font-weight:600;color:var(--accent);">${tag}</div>
                  <div class="spg-sub">${action}</div>
                </div>
                <button type="button" class="spg-btn spg-btn-accent" style="padding:4px 8px;font-size:11px;" data-plan-subj="${item.subj}" data-plan-tag="${esc(tag)}">+ Plan</button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      focusPlanHtml = `
        <div class="spg-card">
          <div class="spg-card-head" style="margin-bottom:4px;">
            <span class="spg-title" style="color:#f59e0b;">Next GT Focus Plan</span>
            <span class="spg-badge spg-badge-amber">INI-CET Core Weighted</span>
          </div>
          <div class="spg-sub">Log a GT with subject-wise C / W / S above to auto-generate your weak-subject improvement plan.</div>
        </div>
      `;
    }

    const metricLabel = (m) => m === 'score' ? 'Score' : m === 'correct' ? 'Correct' : m === 'wrong' ? 'Wrong' : 'Skipped';

    wrap.innerHTML = `
      <div class="spg-card">
        <div class="spg-card-head" style="margin-bottom:${ext.showGtForm ? '10px' : '0'};">
          <div>
            <div class="spg-title">Dual Exam & 19-Subject Analytics</div>
            <div class="spg-sub">INI-CET (+1 / -1/3) • NEET-PG (+4 / -1) • Auto-calculates Total Score</div>
          </div>
          <button type="button" id="spg-toggle-gtform" class="spg-btn spg-btn-accent">
            ${ext.showGtForm ? 'Hide Logger' : '+ Log GT'}
          </button>
        </div>

        ${ext.showGtForm ? `
          <div style="border-top:1px solid var(--border);padding-top:10px;margin-top:8px;">
            <div class="spg-form-grid" style="margin-bottom:10px;">
              <input type="text" id="spg-gt-name" class="spg-input" placeholder="GT Name (e.g. GT 4)">
              <select id="spg-gt-exam" class="spg-select">
                <option value="INI-CET">INI-CET (+1 / -1/3)</option>
                <option value="NEET-PG">NEET-PG (+4 / -1)</option>
              </select>
              <input type="date" id="spg-gt-date" class="spg-input" value="${todayISO()}">
              <input type="number" id="spg-gt-correct" class="spg-input" placeholder="Total Correct">
              <input type="number" id="spg-gt-wrong" class="spg-input" placeholder="Total Wrong">
              <input type="number" id="spg-gt-skipped" class="spg-input" placeholder="Total Skipped">
              <input type="number" step="0.01" id="spg-gt-score" class="spg-input" placeholder="Total Score (Auto)" readonly style="font-weight:700;color:var(--accent);">
            </div>
            <div class="spg-row" style="justify-content:space-between;margin-bottom:6px;">
              <span class="spg-sub" style="font-weight:700;">Subject-Wise: Correct (C) • Wrong (W) • Skipped (S)</span>
              <button type="button" id="spg-sum-subjs" class="spg-btn" style="padding:4px 8px;font-size:11px;">Sum Subjects → Total</button>
            </div>
            <div class="spg-subj-grid" style="margin-bottom:10px;">
              ${SUBJECTS_19.map(s => `
                <div class="spg-mini-card" style="padding:6px;">
                  <div style="font-size:11px;font-weight:700;margin-bottom:4px;color:#f1f5f9;">${s}</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
                    <input type="number" class="spg-input" style="padding:4px;font-size:11px;" data-sc="${s}" placeholder="C">
                    <input type="number" class="spg-input" style="padding:4px;font-size:11px;" data-sw="${s}" placeholder="W">
                    <input type="number" class="spg-input" style="padding:4px;font-size:11px;" data-ss="${s}" placeholder="S">
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="spg-row">
              <button type="button" id="spg-save-gt" class="spg-btn spg-btn-green">Save GT & Plot Graphs</button>
            </div>
          </div>
        ` : ''}
      </div>

      <div class="spg-dual-grid" style="margin:12px 0;">
        <div class="spg-card">
          <div class="spg-card-head">
            <div>
              <div class="spg-title" style="color:var(--accent);">INI-CET Line Graph (${inicetGts.length})</div>
              <div class="spg-sub">Max 200 • Target ${iniExam.targetScore}</div>
            </div>
            <div class="spg-row">
              ${validMetrics.map(m => `
                <button type="button" class="spg-pill ${ext.graphMetricInicet === m ? 'active' : ''}" data-gm-ini="${m}">
                  ${metricLabel(m)}
                </button>
              `).join('')}
            </div>
          </div>
          ${buildSvgLineChart(iniPts, ext.graphMetricInicet === 'score' ? iniExam.targetScore : 0, '#38bdf8', false)}
        </div>

        <div class="spg-card">
          <div class="spg-card-head">
            <div>
              <div class="spg-title" style="color:var(--green);">NEET-PG Line Graph (${neetGts.length})</div>
              <div class="spg-sub">Max 800 • Target ${neetExam.targetScore}</div>
            </div>
            <div class="spg-row">
              ${validMetrics.map(m => `
                <button type="button" class="spg-pill ${ext.graphMetricNeet === m ? 'active' : ''}" data-gm-neet="${m}">
                  ${metricLabel(m)}
                </button>
              `).join('')}
            </div>
          </div>
          ${buildSvgLineChart(neetPts, ext.graphMetricNeet === 'score' ? neetExam.targetScore : 0, '#10b981', false)}
        </div>
      </div>
      ${focusPlanHtml}

      <div class="spg-card">
        <div class="spg-card-head">
          <div>
            <div class="spg-title" style="color:#a78bfa;">Subject-Wise GT Trend (Correct Count)</div>
            <div class="spg-sub">Tap a subject to see Correct / Wrong / Skipped history</div>
          </div>
          <div class="spg-row">
            ${['All', 'INI-CET', 'NEET-PG'].map(ex => `
              <button type="button" class="spg-pill ${ext.subjExamFilter === ex ? 'active' : ''}" data-sf-exam="${ex}">${ex}</button>
            `).join('')}
            <button type="button" class="spg-btn" id="spg-subj-mode-btn">
              ${ext.subjViewMode === 'single' ? 'Show All 19 Grid' : 'Single Subject View'}
            </button>
          </div>
        </div>

        ${ext.subjViewMode === 'single' ? `
          <div class="spg-row" style="margin-bottom:10px;">
            ${SUBJECTS_19.map(s => {
              const has = getSubjectEntries(s).length > 0;
              return `<button type="button" class="spg-pill ${ext.selectedSubject === s ? 'active' : ''} ${has ? 'has-data' : ''}" data-sel-subj="${s}">${s}</button>`;
            }).join('')}
          </div>
          <div class="spg-row" style="justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:14px;font-weight:700;color:#f1f5f9;">${esc(ext.selectedSubject)} (${selSubjPts.length} GTs)</span>
            <span class="spg-sub">Latest: <b style="color:var(--accent);">${selLastTxt}</b></span>
          </div>
          ${buildSvgLineChart(selSubjPts, 0, '#a78bfa', false)}
        ` : `
          <div class="spg-subj-grid">
            ${SUBJECTS_19.map(s => {
              const pts = getSubjectEntries(s);
              const last = pts.length ? pts[pts.length - 1].detail : null;
              const badgeTxt = last ? `${last.c}C/${last.w}W/${last.s}S` : '—';
              return `
                <div class="spg-mini-card">
                  <div class="spg-row" style="justify-content:space-between;margin-bottom:4px;">
                    <span style="font-size:12px;font-weight:700;color:#f1f5f9;">${s}</span>
                    <span class="spg-badge">${badgeTxt}</span>
                  </div>
                  ${buildSvgLineChart(pts, 0, '#a78bfa', true)}
                </div>
              `;
            }).join('')}
          </div>
        `}

        ${(ext.extraGts || []).length > 0 ? `
          <div style="margin-top:12px;border-top:1px solid var(--border);padding-top:8px;">
            <div class="spg-sub" style="font-weight:700;margin-bottom:6px;">Logged GTs (${ext.extraGts.length})</div>
            ${ext.extraGts.map(g => `
              <div class="spg-task-item">
                <div>
                  <span class="spg-badge ${g.exam === 'NEET-PG' ? 'spg-badge-green' : ''}">${g.exam}</span>
                  <b style="font-size:13px;margin-left:6px;">${esc(g.label)}</b>
                  <span class="spg-sub" style="margin-left:6px;">Score: <b style="color:var(--accent);">${g.score}</b> • C: ${g.correct ?? 0} • W: ${g.wrong ?? 0} • S: ${g.skipped ?? 0}</span>
                </div>
                <button type="button" class="spg-btn spg-btn-danger" style="padding:3px 7px;font-size:11px;" data-del-progt="${esc(g.id)}">✕</button>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="spg-card">
        <div class="spg-card-head">
          <span class="spg-title">Custom GT Mistake Audit Tags</span>
          <span class="spg-badge">${totalMistakes} Tagged Errors</span>
        </div>
        ${ext.mistakeTags.map(tag => `
          <div class="spg-task-item">
            <span style="font-size:13px;font-weight:600;">${esc(tag.label)}</span>
            <div class="spg-row-nowrap">
              <button type="button" class="spg-btn spg-btn-danger" style="padding:3px 8px;" data-mt-id="${esc(tag.id)}" data-mt-d="-1">-1</button>
              <span style="min-width:22px;text-align:center;font-weight:700;">${tag.count}</span>
              <button type="button" class="spg-btn spg-btn-green" style="padding:3px 8px;" data-mt-id="${esc(tag.id)}" data-mt-d="1">+1</button>
            </div>
          </div>
        `).join('')}
        <div class="spg-row" style="margin-top:8px;">
          <input type="text" id="spg-new-mtag" class="spg-input" style="flex:1;" placeholder="Add custom error tag (e.g., Drug Dose / Calculation)...">
          <button type="button" id="spg-add-mtag" class="spg-btn spg-btn-accent">+ Add Tag</button>
        </div>
      </div>
    `;

    const updateAutoScore = () => {
      const exam = document.getElementById('spg-gt-exam')?.value || 'INI-CET';
      const c = Number(document.getElementById('spg-gt-correct')?.value || 0);
      const w = Number(document.getElementById('spg-gt-wrong')?.value || 0);
      const scoreEl = document.getElementById('spg-gt-score');
      if (scoreEl) scoreEl.value = calcExamScore(exam, c, w);
    };

    wrap.oninput = (e) => {
      if (e.target.id === 'spg-gt-correct' || e.target.id === 'spg-gt-wrong') updateAutoScore();
    };
    wrap.onchange = (e) => {
      if (e.target.id === 'spg-gt-exam') updateAutoScore();
    };

    wrap.onclick = (e) => {      const planBtn = e.target.closest('button[data-plan-subj]');
      if (planBtn) {
        const subj = planBtn.getAttribute('data-plan-subj');
        const tag = planBtn.getAttribute('data-plan-tag');
        const tmrw = new Date();
        tmrw.setDate(tmrw.getDate() + 1);
        const iso = dateToISO(tmrw);
        if (!ext.calendarEvents[iso]) ext.calendarEvents[iso] = [];
        ext.calendarEvents[iso].push({
          id: 'ev_' + Date.now(),
          title: `GT Fix (${tag}): ${subj}`,
          subject: subj,
          type: 'Revision',
          time: '',
          done: false
        });
        saveExt();
        planBtn.textContent = 'Planned ✓';
        planBtn.disabled = true;
        return;
      }

      if (e.target.id === 'spg-toggle-gtform') {
        ext.showGtForm = !ext.showGtForm;
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      if (e.target.id === 'spg-sum-subjs') {
        let tc = 0, tw = 0, ts = 0;
        SUBJECTS_19.forEach(s => {
          tc += Number(wrap.querySelector(`input[data-sc="${s}"]`)?.value || 0);
          tw += Number(wrap.querySelector(`input[data-sw="${s}"]`)?.value || 0);
          ts += Number(wrap.querySelector(`input[data-ss="${s}"]`)?.value || 0);
        });
        document.getElementById('spg-gt-correct').value = tc;
        document.getElementById('spg-gt-wrong').value = tw;
        document.getElementById('spg-gt-skipped').value = ts;
        updateAutoScore();
        return;
      }
      if (e.target.id === 'spg-save-gt') {
        const exam = document.getElementById('spg-gt-exam')?.value || 'INI-CET';
        const label = (document.getElementById('spg-gt-name')?.value || '').trim() || `${exam} GT #${(ext.extraGts.length + 1)}`;
        const date = document.getElementById('spg-gt-date')?.value || todayISO();
        const correct = Number(document.getElementById('spg-gt-correct')?.value || 0);
        const wrong = Number(document.getElementById('spg-gt-wrong')?.value || 0);
        const skipped = Number(document.getElementById('spg-gt-skipped')?.value || 0);
        const score = calcExamScore(exam, correct, wrong);
        const subjectScores = {};
        SUBJECTS_19.forEach(s => {
          const cVal = wrap.querySelector(`input[data-sc="${s}"]`)?.value;
          const wVal = wrap.querySelector(`input[data-sw="${s}"]`)?.value;
          const sVal = wrap.querySelector(`input[data-ss="${s}"]`)?.value;
          if (cVal !== '' || wVal !== '' || sVal !== '') {
            const c = Number(cVal || 0), w = Number(wVal || 0), sk = Number(sVal || 0);
            subjectScores[s] = { c, w, s: sk, score: calcExamScore(exam, c, w) };
          }
        });
        ext.extraGts.push({ id: 'pgt_' + Date.now(), exam, label, date, score, correct, wrong, skipped, subjectScores });
        ext.showGtForm = false;
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      const delGt = e.target.closest('button[data-del-progt]');
      if (delGt) {
        ext.extraGts = ext.extraGts.filter(g => g.id !== delGt.getAttribute('data-del-progt'));
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      const iniPill = e.target.closest('button[data-gm-ini]');
      if (iniPill) {
        ext.graphMetricInicet = iniPill.getAttribute('data-gm-ini');
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      const neetPill = e.target.closest('button[data-gm-neet]');
      if (neetPill) {
        ext.graphMetricNeet = neetPill.getAttribute('data-gm-neet');
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      const sfExam = e.target.closest('button[data-sf-exam]');
      if (sfExam) {
        ext.subjExamFilter = sfExam.getAttribute('data-sf-exam');
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      if (e.target.id === 'spg-subj-mode-btn') {
        ext.subjViewMode = ext.subjViewMode === 'single' ? 'grid' : 'single';
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      const selSubj = e.target.closest('button[data-sel-subj]');
      if (selSubj) {
        ext.selectedSubject = selSubj.getAttribute('data-sel-subj');
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      const mtBtn = e.target.closest('button[data-mt-id]');
      if (mtBtn) {
        const item = ext.mistakeTags.find(x => x.id === mtBtn.getAttribute('data-mt-id'));
        if (item) item.count = Math.max(0, (item.count || 0) + Number(mtBtn.getAttribute('data-mt-d')));
        saveExt();
        enhanceGtAnalytics('gts');
        return;
      }
      if (e.target.id === 'spg-add-mtag') {
        const lbl = (document.getElementById('spg-new-mtag')?.value || '').trim();
        if (!lbl) return;
        ext.mistakeTags.push({ id: 'm_' + Date.now(), label: lbl, count: 0 });
        saveExt();
        enhanceGtAnalytics('gts');
      }
    };
  }


  function enhanceSettingsModal() {
    const closeBtn = document.getElementById('closeSettingsBtn');
    if (!closeBtn || document.getElementById('spg-settings-addon')) return;

    const box = document.createElement('div');
    box.id = 'spg-settings-addon';
    box.className = 'spg-card';
    box.style.marginTop = '12px';

    box.innerHTML = `
      <div class="spg-card-head">
        <span class="spg-title">SteadyPG Pro Controls</span>
        <label class="spg-row" style="cursor:pointer;font-size:12px;">
          <input type="checkbox" id="spg-tablet-chk" ${ext.tabletMode ? 'checked' : ''} style="accent-color:#38bdf8;">
          <span>Tablet 2-Column Mode</span>
        </label>
      </div>
      <div style="margin-bottom:12px;">
        <div class="spg-sub" style="font-weight:700;margin-bottom:6px;">GT Graph Target Score Lines</div>
        ${ext.exams.map(ex => `
          <div class="spg-row" style="margin-bottom:6px;">
            <span style="min-width:72px;font-size:12px;font-weight:700;">${esc(ex.name)}</span>
            <input type="number" class="spg-input" style="width:95px;" data-ex-target="${esc(ex.id)}" value="${ex.targetScore}" placeholder="Target">
          </div>
        `).join('')}
      </div>
      <div>
        <div class="spg-sub" style="font-weight:700;margin-bottom:6px;">Full JSON Backup & Restore (Includes Anchor Logs)</div>
        <div class="spg-row">
          <button type="button" id="spg-export-json" class="spg-btn spg-btn-accent">Download JSON</button>
          <button type="button" id="spg-copy-json" class="spg-btn">Copy JSON</button>
          <label class="spg-btn spg-btn-green" style="cursor:pointer;">
            Restore JSON
            <input type="file" id="spg-import-file" accept=".json,application/json" style="display:none;">
          </label>
        </div>
        <div id="spg-backup-status" class="spg-sub" style="margin-top:6px;"></div>
      </div>
    `;

    closeBtn.parentElement.insertAdjacentElement('beforebegin', box);

    box.onchange = (e) => {
      if (e.target.id === 'spg-tablet-chk') {
        ext.tabletMode = e.target.checked;
        saveExt();
      }
      const targetId = e.target.getAttribute('data-ex-target');
      if (targetId) {
        const ex = ext.exams.find(x => x.id === targetId);
        if (ex) ex.targetScore = Number(e.target.value) || ex.targetScore;
        saveExt();
      }
      if (e.target.id === 'spg-import-file' && e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const dump = JSON.parse(String(reader.result));
            Object.keys(dump).forEach(k => localStorage.setItem(k, dump[k]));
            document.getElementById('spg-backup-status').textContent = 'Backup restored! Reloading...';
            setTimeout(() => location.reload(), 600);
          } catch (_) {
            document.getElementById('spg-backup-status').textContent = 'Invalid JSON backup file.';
          }
        };
        reader.readAsText(e.target.files[0]);
      }
    };

    box.onclick = (e) => {
      if (e.target.id === 'spg-export-json' || e.target.id === 'spg-copy-json') {
        const dump = {};
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          dump[k] = localStorage.getItem(k);
        }
        const jsonStr = JSON.stringify(dump, null, 2);
        if (e.target.id === 'spg-copy-json' && navigator.clipboard) {
          navigator.clipboard.writeText(jsonStr).then(() => {
            document.getElementById('spg-backup-status').textContent = 'Full JSON backup copied to clipboard!';
          });
        } else {
          const blob = new Blob([jsonStr], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `steadypg-backup-${todayISO()}.json`;
          a.click();
          URL.revokeObjectURL(url);
          document.getElementById('spg-backup-status').textContent = `Downloaded steadypg-backup-${todayISO()}.json`;
        }
      }
    };
  }

  let scheduled = false;
  let isRendering = false;
  function runEnhancements() {
    scheduled = false;
    if (isRendering) return;
    isRendering = true;
    try {
      applyTabletClass();
      ensureAnchorNavButton();
      const tab = detectActiveTab();
      if (tab === 'today') {
        enhanceAllQuestionCounters();
        enhanceNativeNonNegotiables(tab);
      }
      syncTodayAddon(tab);
      enhanceCalendarTab(tab);
      enhanceFocusTimer(tab);
      enhanceGtAnalytics(tab);
      if (tab === 'anchor') renderAnchorTab(false);
      enhanceSettingsModal();
    } finally {
      isRendering = false;
    }
  }

  function queueRefresh() {
    if (!scheduled && !isRendering) {
      scheduled = true;
      requestAnimationFrame(runEnhancements);
    }
  }

  const observer = new MutationObserver(queueRefresh);
  document.addEventListener('click', () => setTimeout(queueRefresh, 30), true);
  window.addEventListener('resize', () => { if (anchorOpen) positionAnchorOverlay(); });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      runEnhancements();
      observer.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    runEnhancements();
    observer.observe(document.body, { childList: true, subtree: true });
  }

})();
