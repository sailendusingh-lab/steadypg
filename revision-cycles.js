// SteadyPG Dynamic Revision Cycles, Budgets, Countdowns, Custom Order & Live Calendar Sync (v5)
(function () {
  'use strict';

  if (window.__SPG_REV_CYCLES_LOADED__) return;
  window.__SPG_REV_CYCLES_LOADED__ = true;

  const CORE_KEY = 'steadypg_v1_state';
  const META_KEY = 'steadypg_revision_meta_v2';

  const SUBJECTS = [
    { id: 'anat', name: 'Anatomy',       def: { r0: 6, r1: 3, r2: 2, r3: 1 } },
    { id: 'phys', name: 'Physiology',    def: { r0: 5, r1: 3, r2: 1, r3: 1 } },
    { id: 'bioc', name: 'Biochemistry',  def: { r0: 4, r1: 2, r2: 1, r3: 1 } },
    { id: 'path', name: 'Pathology',     def: { r0: 7, r1: 4, r2: 2, r3: 1 } },
    { id: 'phar', name: 'Pharmacology',  def: { r0: 7, r1: 4, r2: 2, r3: 1 } },
    { id: 'micr', name: 'Microbiology',  def: { r0: 5, r1: 3, r2: 2, r3: 1 } },
    { id: 'fmt',  name: 'Forensic Med',  def: { r0: 2, r1: 1, r2: 1, r3: 1 } },
    { id: 'psm',  name: 'PSM',           def: { r0: 6, r1: 3, r2: 2, r3: 1 } },
    { id: 'med',  name: 'Medicine',      def: { r0: 10, r1: 5, r2: 3, r3: 1 } },
    { id: 'surg', name: 'Surgery',       def: { r0: 8, r1: 4, r2: 2, r3: 1 } },
    { id: 'obg',  name: 'OBG',           def: { r0: 7, r1: 4, r2: 2, r3: 1 } },
    { id: 'peds', name: 'Pediatrics',    def: { r0: 4, r1: 2, r2: 1, r3: 1 } },
    { id: 'opht', name: 'Ophthalmology', def: { r0: 3, r1: 2, r2: 1, r3: 1 } },
    { id: 'ent',  name: 'ENT',           def: { r0: 3, r1: 2, r2: 1, r3: 1 } },
    { id: 'orth', name: 'Orthopedics',   def: { r0: 3, r1: 2, r2: 1, r3: 1 } },
    { id: 'derm', name: 'Dermatology',   def: { r0: 2, r1: 1, r2: 1, r3: 1 } },
    { id: 'psyc', name: 'Psychiatry',    def: { r0: 2, r1: 1, r2: 1, r3: 1 } },
    { id: 'rad',  name: 'Radiology',     def: { r0: 2, r1: 1, r2: 1, r3: 1 } },
    { id: 'anes', name: 'Anesthesia',    def: { r0: 2, r1: 1, r2: 1, r3: 1 } }
  ];

  const SUBJECT_MAP = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));
  const DEFAULT_ORDER = SUBJECTS.map(s => s.id);

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function uid() {
    return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  function toDateKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function todayKey() { return toDateKey(new Date()); }

  function parseKey(key) {
    if (!key) return null;
    const [y, m, d] = key.split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  function addDays(key, n) {
    const d = parseKey(key) || new Date();
    d.setDate(d.getDate() + Math.floor(Number(n) || 0));
    return toDateKey(d);
  }

  function diffDays(fromKey, toKey) {
    const a = parseKey(fromKey);
    const b = parseKey(toKey);
    if (!a || !b) return null;
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }

  function fmtShortDate(key) {
    const d = parseKey(key);
    if (!d) return 'Set date';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  function roundHalf(n) {
    const num = Number(n);
    if (!Number.isFinite(num) || num <= 0) return 0.5;
    return Math.round(num * 2) / 2;
  }

  function formatDays(n) {
    const val = roundHalf(n);
    return Number.isInteger(val) ? `${val}d` : `${val.toFixed(1)}d`;
  }

  function showBannerToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showBannerToast._t);
    showBannerToast._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function readCoreState() {
    try {
      return JSON.parse(localStorage.getItem(CORE_KEY) || 'null');
    } catch (_) {
      return null;
    }
  }

  function writeCoreState(nextCore) {
    localStorage.setItem(CORE_KEY, JSON.stringify(nextCore));
    window.dispatchEvent(new Event('storage'));
  }

  function buildInitialMeta() {
    const core = readCoreState();
    const baseCycles = [
      { key: 'r0', label: '1st Read',   short: '1st', budgetDays: 88, startDate: todayKey() },
      { key: 'r1', label: 'Revision 1', short: 'R1',  budgetDays: 48, startDate: '' },
      { key: 'r2', label: 'Revision 2', short: 'R2',  budgetDays: 28, startDate: '' },
      { key: 'r3', label: 'Revision 3', short: 'R3',  budgetDays: 19, startDate: '' }
    ];
    let cursor = todayKey();
    const cycles = baseCycles.map((c, idx) => {
      const startDate = idx === 0 ? todayKey() : cursor;
      const endDate = addDays(cursor, Math.ceil(c.budgetDays));
      cursor = endDate;
      return { ...c, startDate, targetDate: endDate };
    });

    const subjects = {};
    SUBJECTS.forEach(s => {
      const cs = core?.subjects?.[s.id];
      subjects[s.id] = {
        days: { ...s.def, ...(cs?.days || {}) },
        cycles: { r0: false, r1: false, r2: false, r3: false, ...(cs?.cycles || {}) }
      };
    });

    return { cycles, subjects, subjectOrder: [...DEFAULT_ORDER], autoShrinkPct: 50 };
  }

  function loadMeta() {
    try {
      const raw = JSON.parse(localStorage.getItem(META_KEY) || 'null');
      if (raw && Array.isArray(raw.cycles) && raw.cycles.length && raw.subjects) {
        if (!Array.isArray(raw.subjectOrder) || raw.subjectOrder.length !== SUBJECTS.length) {
          raw.subjectOrder = [...DEFAULT_ORDER];
        }
        raw.cycles.forEach((c, i) => {
          if (!c.startDate) {
            const prev = i > 0 ? raw.cycles[i - 1].targetDate : todayKey();
            c.startDate = prev || todayKey();
          }
        });
        return raw;
      }
    } catch (_) {}
    const fresh = buildInitialMeta();
    localStorage.setItem(META_KEY, JSON.stringify(fresh));
    return fresh;
  }

  let meta = loadMeta();

  function saveMeta() {
    localStorage.setItem(META_KEY, JSON.stringify(meta));
    const core = readCoreState();
    if (core && core.subjects) {
      SUBJECTS.forEach(s => {
        if (!core.subjects[s.id]) return;
        const ms = meta.subjects[s.id];
        if (!ms) return;
        ['r0', 'r1', 'r2', 'r3'].forEach(k => {
          if (ms.days[k] != null) core.subjects[s.id].days[k] = ms.days[k];
          if (typeof ms.cycles[k] === 'boolean') core.subjects[s.id].cycles[k] = ms.cycles[k];
        });
      });
      writeCoreState(core);
    }
  }

  // Synchronizes a cycle's ordered subject blocks into core.blocks so Calendar Month View & Schedule Builder reflect changes
  function syncCycleBlocksToCalendar(cycleKey, notify) {
    const cyc = meta.cycles.find(c => c.key === cycleKey);
    if (!cyc) return;
    const core = readCoreState();
    if (!core) return;

    const startStr = cyc.startDate || todayKey();
    const existing = Array.isArray(core.blocks) ? core.blocks : [];
    const kept = existing.filter(b => b.phase !== cycleKey);

    let offsetDays = 0;
    const built = [];
    (meta.subjectOrder || DEFAULT_ORDER).forEach(sid => {
      const rawDays = roundHalf(meta.subjects?.[sid]?.days?.[cycleKey] ?? 1);
      const bStart = addDays(startStr, Math.floor(offsetDays));
      const span = Math.max(1, Math.ceil(rawDays));
      built.push({
        id: uid(),
        subjectId: sid,
        phase: cycleKey,
        startDate: bStart,
        days: span
      });
      offsetDays += rawDays;
    });

    cyc.targetDate = addDays(startStr, Math.max(1, Math.ceil(offsetDays) - 1));
    core.blocks = [...kept, ...built];
    localStorage.setItem(META_KEY, JSON.stringify(meta));
    writeCoreState(core);
    if (notify) showBannerToast(`Synced ${cyc.short} (${formatDays(offsetDays)}) to Calendar`);
  }

  function hasBlocksForCycle(cycleKey) {
    const core = readCoreState();
    return Array.isArray(core?.blocks) && core.blocks.some(b => b.phase === cycleKey);
  }

  function moveSubject(sid, dir) {
    const idx = meta.subjectOrder.indexOf(sid);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= meta.subjectOrder.length) return;
    const arr = meta.subjectOrder;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
    saveMeta();
    const activeCycKey = document.getElementById('spg-dynamic-revisions-panel')?.getAttribute('data-active-cyc');
    if (activeCycKey && hasBlocksForCycle(activeCycKey)) {
      syncCycleBlocksToCalendar(activeCycKey, false);
    }
    renderPanel(true);
  }

  function sumCycleDays(key) {
    let total = 0;
    SUBJECTS.forEach(s => {
      total += Number(meta.subjects?.[s.id]?.days?.[key]) || 0;
    });
    return roundHalf(total);
  }

  function countCycleDone(key) {
    let done = 0;
    SUBJECTS.forEach(s => {
      if (meta.subjects?.[s.id]?.cycles?.[key]) done++;
    });
    return done;
  }

  function makeCleanCycleKey(label, nextNum) {
    const clean = label.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 10);
    const base = clean || `R${nextNum}`;
    const existing = new Set(meta.cycles.map(c => c.key));
    if (!existing.has(base)) return base;
    let n = nextNum;
    while (existing.has(`R${n}`)) n++;
    return `R${n}`;
  }

  function addRevisionCycle(customLabel, shrinkPct) {
    const pct = Math.min(95, Math.max(10, Number(shrinkPct) || meta.autoShrinkPct || 50));
    meta.autoShrinkPct = pct;

    const nextNum = meta.cycles.length;
    const label = (customLabel || '').trim() || `Revision ${nextNum}`;
    const shortMatch = label.match(/\b(R\d+|1st|Sprint|Final)\b/i);
    const short = shortMatch ? shortMatch[0] : (label.length <= 6 ? label : `R${nextNum}`);
    const key = makeCleanCycleKey(short, nextNum);

    const prevCyc = meta.cycles[meta.cycles.length - 1];
    SUBJECTS.forEach(s => {
      const sub = meta.subjects[s.id];
      const baseDays = prevCyc ? (Number(sub.days[prevCyc.key]) || 1) : 2;
      sub.days[key] = roundHalf(baseDays * (pct / 100));
      sub.cycles[key] = false;
    });

    const newBudget = prevCyc && Number(prevCyc.budgetDays) > 0
      ? roundHalf(Number(prevCyc.budgetDays) * (pct / 100))
      : sumCycleDays(key);

    const startDate = (prevCyc && prevCyc.targetDate) ? addDays(prevCyc.targetDate, 1) : todayKey();
    const targetDate = addDays(startDate, Math.max(1, Math.ceil(newBudget) - 1));

    meta.cycles.push({ key, label, short, budgetDays: newBudget, startDate, targetDate });
    saveMeta();
    syncCycleBlocksToCalendar(key, true);
    renderPanel(true, key);
  }

  function removeRevisionCycle(key) {
    if (['r0', 'r1', 'r2', 'r3'].includes(key)) return;
    meta.cycles = meta.cycles.filter(c => c.key !== key);
    const core = readCoreState();
    if (core && Array.isArray(core.blocks)) {
      core.blocks = core.blocks.filter(b => b.phase !== key);
      writeCoreState(core);
    }
    saveMeta();
    renderPanel(true, meta.cycles[0]?.key || 'r0');
  }

  function scaleSubjectDaysToBudget(cycleKey, newBudget) {
    const budget = Math.max(0.5, Number(newBudget) || 0);
    const cycObj = meta.cycles.find(c => c.key === cycleKey);
    if (cycObj) cycObj.budgetDays = roundHalf(budget);

    const currentSum = sumCycleDays(cycleKey);
    if (currentSum > 0) {
      const ratio = budget / currentSum;
      SUBJECTS.forEach(s => {
        const cur = Number(meta.subjects[s.id].days[cycleKey]) || 0.5;
        meta.subjects[s.id].days[cycleKey] = roundHalf(cur * ratio);
      });
    }
    saveMeta();
    if (hasBlocksForCycle(cycleKey)) syncCycleBlocksToCalendar(cycleKey, true);
    renderPanel(true, cycleKey);
  }

  // ==================== SUBJECTS TAB PANEL ====================
  function findSubjectsTabContainer() {
    if (document.body.classList.contains('spg-anchor-open')) return null;
    const subjTab = document.getElementById('tab-subjects');
    if (subjTab && subjTab.classList.contains('active')) return subjTab;
    return null;
  }

  function renderPanel(force, forceSelectKey) {
    const host = findSubjectsTabContainer();
    let panel = document.getElementById('spg-dynamic-revisions-panel');

    if (!host) {
      if (panel) panel.style.display = 'none';
      return;
    }

    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'spg-dynamic-revisions-panel';
      panel.className = 'spg-card';
      panel.style.margin = '0 0 12px 0';
      host.prepend(panel);
    } else if (panel.parentElement !== host) {
      host.prepend(panel);
    }
    panel.style.display = 'block';

    if (!force && panel.contains(document.activeElement) && /^(INPUT|SELECT)$/.test(document.activeElement.tagName)) {
      return;
    }

    if (forceSelectKey) panel.setAttribute('data-active-cyc', forceSelectKey);
    const activeCycKey = panel.getAttribute('data-active-cyc') || (meta.cycles[0] && meta.cycles[0].key) || 'r0';
    const selectedCyc = meta.cycles.find(c => c.key === activeCycKey) || meta.cycles[0];
    const tk = todayKey();
    const orderedIds = meta.subjectOrder || DEFAULT_ORDER;

    panel.innerHTML = `
      <div class="spg-card-head">
        <div>
          <div class="spg-title" style="color:var(--accent, #38bdf8);">Revision Cycles, Countdowns &amp; Calendar Sync</div>
          <div class="spg-sub">Tap a cycle to edit dates, budget, subject days, or reading order</div>
        </div>
        <div class="spg-row">
          <input type="text" id="spg-new-rev-label" class="spg-input" style="width:92px;padding:5px 8px;font-size:12px;" placeholder="e.g. R4">
          <input type="number" id="spg-new-rev-shrink" class="spg-input" style="width:56px;padding:5px 6px;font-size:12px;" min="10" max="95" step="5" value="${meta.autoShrinkPct}" title="Auto-shorten % of previous round">
          <span class="spg-sub" style="font-size:11px;">%</span>
          <button type="button" id="spg-add-rev-btn" class="spg-btn spg-btn-accent">+ Add Revision</button>
        </div>
      </div>

      <div class="spg-subj-grid" style="margin-top:0;margin-bottom:12px;">
        ${meta.cycles.map(c => {
          const planned = sumCycleDays(c.key);
          const done = countCycleDone(c.key);
          const left = diffDays(tk, c.targetDate);
          const isSel = selectedCyc && selectedCyc.key === c.key;
          const synced = hasBlocksForCycle(c.key);
          let cdText = 'Set date';
          let cdColor = '#94a3b8';
          if (done === 19) {
            cdText = 'Done ✓';
            cdColor = '#10b981';
          } else if (left !== null) {
            if (left > 0) { cdText = `${left}d left`; cdColor = '#38bdf8'; }
            else if (left === 0) { cdText = 'Due today'; cdColor = '#f59e0b'; }
            else { cdText = `${Math.abs(left)}d over`; cdColor = '#fb7185'; }
          }
          return `
            <div class="spg-mini-card" data-pick-cyc="${esc(c.key)}" style="cursor:pointer;border-color:${isSel ? 'var(--accent, #38bdf8)' : 'var(--border, #1e2330)'};background:${isSel ? 'rgba(56,189,248,0.08)' : 'var(--surface-2, #11141c)'};">
              <div class="spg-row" style="justify-content:space-between;margin-bottom:2px;">
                <span style="font-size:12px;font-weight:700;color:#f1f5f9;">${esc(c.short)} ${synced ? '<span style="color:#10b981;font-size:10px;">● Cal</span>' : ''}</span>
                <span class="spg-badge" style="font-size:10px;">${done}/19</span>
              </div>
              <div style="font-size:17px;font-weight:800;color:${cdColor};margin:2px 0;">${cdText}</div>
              <div class="spg-sub" style="font-size:10.5px;">By ${fmtShortDate(c.targetDate)} • ${formatDays(planned)}</div>
            </div>
          `;
        }).join('')}
      </div>

      ${selectedCyc ? (() => {
        const plannedSum = sumCycleDays(selectedCyc.key);
        const budgetVal = selectedCyc.budgetDays != null ? Number(selectedCyc.budgetDays) : plannedSum;
        const diff = roundHalf(budgetVal - plannedSum);
        const isCustom = !['r0', 'r1', 'r2', 'r3'].includes(selectedCyc.key);
        return `
          <div class="spg-task-item" style="flex-wrap:wrap;margin-bottom:10px;">
            <div style="min-width:170px;">
              <div style="font-size:13px;font-weight:700;">${esc(selectedCyc.label)} Settings</div>
              <div class="spg-sub">
                Subjects sum: <b style="color:#f1f5f9;">${formatDays(plannedSum)}</b>
                ${diff > 0 ? ` • <span style="color:#10b981;">${formatDays(diff)} buffer</span>` : diff < 0 ? ` • <span style="color:#f59e0b;">${formatDays(Math.abs(diff))} over</span>` : ' • <span style="color:#38bdf8;">Exact fit</span>'}
              </div>
            </div>
            <div class="spg-row">
              <label class="spg-sub" style="font-size:11px;">Start:</label>
              <input type="date" id="spg-cyc-start-inp" class="spg-input" style="width:128px;padding:4px 6px;font-size:12px;" value="${esc(selectedCyc.startDate || todayKey())}">
              <label class="spg-sub" style="font-size:11px;">End:</label>
              <input type="date" id="spg-cyc-date-inp" class="spg-input" style="width:128px;padding:4px 6px;font-size:12px;" value="${esc(selectedCyc.targetDate || '')}">
              <label class="spg-sub" style="font-size:11px;">Budget:</label>
              <input type="number" id="spg-cyc-budget-inp" class="spg-input" style="width:64px;padding:4px 6px;font-size:12px;" min="0.5" max="365" step="0.5" value="${budgetVal}">
              <button type="button" id="spg-save-budget-btn" class="spg-btn">Save</button>
              <button type="button" id="spg-sync-cal-btn" class="spg-btn spg-btn-accent">Sync to Calendar</button>
              <button type="button" id="spg-fit-budget-btn" class="spg-btn spg-btn-green">Auto-Fit 19</button>
              <button type="button" id="spg-reset-order-btn" class="spg-btn" title="Restore default MBBS subject order">Reset Order</button>
              ${isCustom ? `<button type="button" id="spg-del-cyc-btn" class="spg-btn spg-btn-danger">Delete</button>` : ''}
            </div>
          </div>

          <div class="spg-subj-grid">
            ${orderedIds.map((sid, idx) => {
              const sObj = SUBJECT_MAP[sid];
              if (!sObj) return '';
              const sub = meta.subjects[sid] || { cycles: {}, days: {} };
              const isDone = !!sub.cycles[selectedCyc.key];
              const dVal = sub.days[selectedCyc.key] ?? 1;
              return `
                <div class="spg-mini-card">
                  <div class="spg-row" style="justify-content:space-between;margin-bottom:6px;gap:4px;">
                    <span style="font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                      <span class="spg-sub" style="font-size:10.5px;">#${idx + 1}</span> ${esc(sObj.name)}
                    </span>
                    <button type="button" class="spg-pill ${isDone ? 'active' : ''}" style="padding:2px 7px;font-size:10px;" data-toggle-scyc="${sid}:${esc(selectedCyc.key)}">
                      ${isDone ? 'Done ✓' : 'Mark'}
                    </button>
                  </div>
                  <div class="spg-row" style="justify-content:space-between;">
                    <div class="spg-row-nowrap" style="gap:3px;">
                      <button type="button" class="spg-btn" style="padding:2px 6px;font-size:11px;${idx === 0 ? 'opacity:0.35;' : ''}" data-move-sub="${sid}:-1" ${idx === 0 ? 'disabled' : ''}>↑</button>
                      <button type="button" class="spg-btn" style="padding:2px 6px;font-size:11px;${idx === orderedIds.length - 1 ? 'opacity:0.35;' : ''}" data-move-sub="${sid}:1" ${idx === orderedIds.length - 1 ? 'disabled' : ''}>↓</button>
                    </div>
                    <input type="number" class="spg-input" style="width:64px;padding:4px 6px;font-size:12px;text-align:right;" min="0.5" max="90" step="0.5" value="${dVal}" data-set-sday="${sid}:${esc(selectedCyc.key)}">
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      })() : ''}
    `;

    panel.onclick = (e) => {
      if (e.target.id === 'spg-add-rev-btn') {
        const lbl = document.getElementById('spg-new-rev-label')?.value || '';
        const pct = document.getElementById('spg-new-rev-shrink')?.value || meta.autoShrinkPct;
        addRevisionCycle(lbl, pct);
        return;
      }

      const pickCard = e.target.closest('[data-pick-cyc]');
      if (pickCard) {
        renderPanel(true, pickCard.getAttribute('data-pick-cyc'));
        return;
      }

      const moveBtn = e.target.closest('button[data-move-sub]');
      if (moveBtn) {
        const [sid, dir] = moveBtn.getAttribute('data-move-sub').split(':');
        moveSubject(sid, Number(dir));
        return;
      }

      if (e.target.id === 'spg-reset-order-btn') {
        meta.subjectOrder = [...DEFAULT_ORDER];
        saveMeta();
        if (selectedCyc && hasBlocksForCycle(selectedCyc.key)) syncCycleBlocksToCalendar(selectedCyc.key, false);
        renderPanel(true);
        return;
      }

      if (e.target.id === 'spg-save-budget-btn' && selectedCyc) {
        const bVal = Number(document.getElementById('spg-cyc-budget-inp')?.value);
        const sVal = document.getElementById('spg-cyc-start-inp')?.value;
        const dVal = document.getElementById('spg-cyc-date-inp')?.value;
        if (bVal > 0) selectedCyc.budgetDays = roundHalf(bVal);
        if (sVal) selectedCyc.startDate = sVal;
        if (dVal) selectedCyc.targetDate = dVal;
        saveMeta();
        if (hasBlocksForCycle(selectedCyc.key)) syncCycleBlocksToCalendar(selectedCyc.key, true);
        renderPanel(true);
        return;
      }

      if (e.target.id === 'spg-sync-cal-btn' && selectedCyc) {
        const sVal = document.getElementById('spg-cyc-start-inp')?.value;
        if (sVal) selectedCyc.startDate = sVal;
        syncCycleBlocksToCalendar(selectedCyc.key, true);
        renderPanel(true);
        return;
      }

      if (e.target.id === 'spg-fit-budget-btn' && selectedCyc) {
        const bVal = Number(document.getElementById('spg-cyc-budget-inp')?.value);
        const sVal = document.getElementById('spg-cyc-start-inp')?.value;
        const dVal = document.getElementById('spg-cyc-date-inp')?.value;
        if (sVal) selectedCyc.startDate = sVal;
        if (dVal) selectedCyc.targetDate = dVal;
        if (bVal > 0) scaleSubjectDaysToBudget(selectedCyc.key, bVal);
        return;
      }

      if (e.target.id === 'spg-del-cyc-btn' && selectedCyc) {
        if (confirm(`Delete ${selectedCyc.label}?`)) removeRevisionCycle(selectedCyc.key);
        return;
      }

      const togBtn = e.target.closest('button[data-toggle-scyc]');
      if (togBtn) {
        const [sid, cKey] = togBtn.getAttribute('data-toggle-scyc').split(':');
        meta.subjects[sid].cycles[cKey] = !meta.subjects[sid].cycles[cKey];
        saveMeta();
        renderPanel(true);
      }
    };

    panel.onchange = (e) => {
      if (e.target.id === 'spg-cyc-start-inp' && selectedCyc && e.target.value) {
        selectedCyc.startDate = e.target.value;
        saveMeta();
        if (hasBlocksForCycle(selectedCyc.key)) syncCycleBlocksToCalendar(selectedCyc.key, false);
        renderPanel(true);
        return;
      }
      if (e.target.id === 'spg-cyc-date-inp' && selectedCyc && e.target.value) {
        selectedCyc.targetDate = e.target.value;
        saveMeta();
        renderPanel(true);
        return;
      }
      const dayInp = e.target.closest('input[data-set-sday]');
      if (dayInp) {
        const [sid, cKey] = dayInp.getAttribute('data-set-sday').split(':');
        meta.subjects[sid].days[cKey] = roundHalf(dayInp.value);
        saveMeta();
        if (hasBlocksForCycle(cKey)) syncCycleBlocksToCalendar(cKey, false);
        renderPanel(false);
      }
    };
  }

  // ==================== CALENDAR MONTH VIEW & SCHEDULE BUILDER SYNC ====================
  function getCycleShortLabel(phaseKey) {
    const found = meta.cycles.find(c => c.key === phaseKey);
    return found ? found.short : phaseKey;
  }

  function getBlocksCoveringDate(isoDate) {
    const core = readCoreState();
    const blocks = Array.isArray(core?.blocks) ? core.blocks : [];
    return blocks.filter(b => {
      if (!b || !b.startDate) return false;
      const span = Math.max(1, Number(b.days) || 1);
      const endDate = addDays(b.startDate, span - 1);
      return isoDate >= b.startDate && isoDate <= endDate;
    });
  }

  function enhanceCalendarSync() {
    const calTab = document.getElementById('tab-calendar');
    if (!calTab || !calTab.classList.contains('active')) return;

    // 1. Sync cycle dropdowns in Schedule Builder
    const autoPhase = document.getElementById('autoPhase');
    const blkPhase = document.getElementById('blkPhase');
    [autoPhase, blkPhase].forEach(sel => {
      if (!sel) return;
      const existing = new Set(Array.from(sel.options).map(o => o.value));
      meta.cycles.forEach(c => {
        if (!existing.has(c.key)) {
          const opt = document.createElement('option');
          opt.value = c.key;
          opt.textContent = c.label;
          sel.appendChild(opt);
        }
      });
    });

    // 2. Highlight calendar cells that have revision cycle blocks
    const monthMatch = (calTab.textContent || '').match(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})\b/);
    if (!monthMatch) return;
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const mIdx = months.indexOf(monthMatch[1]);
    const yr = Number(monthMatch[2]);

    const dayCells = Array.from(calTab.querySelectorAll('div, button, td')).filter(el => {
      if (el.children.length > 2 || el.closest('#spg-cal-planner-panel, #spg-cal-blocks-strip')) return false;
      const txt = el.textContent.trim().split(/\s+/)[0];
      const n = Number(txt);
      return Number.isInteger(n) && n >= 1 && n <= 31 && el.offsetHeight >= 28 && el.offsetWidth >= 28;
    });

    dayCells.forEach(cell => {
      const n = Number(cell.textContent.trim().split(/\s+/)[0]);
      const iso = `${yr}-${String(mIdx + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
      const blocks = getBlocksCoveringDate(iso);
      if (blocks.length > 0) {
        cell.style.borderColor = cell.style.borderColor || 'rgba(56, 189, 248, 0.45)';
        if (!cell.querySelector('.spg-cal-blk-tag')) {
          const tag = document.createElement('span');
          tag.className = 'spg-cal-blk-tag';
          const firstSub = SUBJECT_MAP[blocks[0].subjectId]?.name.slice(0, 4) || 'Sub';
          tag.textContent = `${firstSub}·${getCycleShortLabel(blocks[0].phase)}`;
          tag.style.cssText = 'font-size:8.5px;line-height:1.1;color:#38bdf8;font-weight:700;display:block;margin-top:2px;white-space:nowrap;overflow:hidden;max-width:100%;';
          cell.appendChild(tag);
        }
      } else {
        const oldTag = cell.querySelector('.spg-cal-blk-tag');
        if (oldTag) oldTag.remove();
      }
    });

    // 3. Show active revision blocks for the selected date inside the Calendar planner panel
    const plannerPanel = document.getElementById('spg-cal-planner-panel');
    if (plannerPanel && plannerPanel.style.display !== 'none') {
      const headingText = plannerPanel.textContent || '';
      const dateMatch = headingText.match(/\b(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})\b/i);
      let selIso = todayKey();
      if (dateMatch) {
        const mShort = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
        const mi = mShort.indexOf(dateMatch[2].toLowerCase());
        if (mi >= 0) selIso = `${dateMatch[3]}-${String(mi + 1).padStart(2, '0')}-${String(Number(dateMatch[1])).padStart(2, '0')}`;
      }

      const activeBlocks = getBlocksCoveringDate(selIso);
      let strip = document.getElementById('spg-cal-blocks-strip');
      if (!strip) {
        strip = document.createElement('div');
        strip.id = 'spg-cal-blocks-strip';
        strip.style.marginBottom = '10px';
        plannerPanel.insertBefore(strip, plannerPanel.children[1] || null);
      }

      if (activeBlocks.length > 0) {
        strip.innerHTML = activeBlocks.map(b => {
          const sName = SUBJECT_MAP[b.subjectId]?.name || b.subjectId;
          const pLbl = getCycleShortLabel(b.phase);
          const dayIdx = Math.max(1, (diffDays(b.startDate, selIso) || 0) + 1);
          return `<span class="spg-badge" style="margin-right:6px;margin-bottom:4px;">${esc(sName)} • ${esc(pLbl)} (Day ${dayIdx}/${b.days})</span>`;
        }).join('');
      } else {
        strip.innerHTML = '';
      }
    }
  }

  let queued = false;
  function queueRender() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      renderPanel(false);
      enhanceCalendarSync();
    });
  }

  const obs = new MutationObserver(queueRender);
  document.addEventListener('click', () => setTimeout(queueRender, 40), true);
  window.addEventListener('storage', queueRender);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      renderPanel(true);
      enhanceCalendarSync();
      obs.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    renderPanel(true);
    enhanceCalendarSync();
    obs.observe(document.body, { childList: true, subtree: true });
  }
})();
// SteadyPG Consistency Heatmap (Today Tab)
(function () {
  'use strict';
  if (window.__SPG_HEATMAP_LOADED__) return;
  window.__SPG_HEATMAP_LOADED__ = true;

  const CORE_KEY = 'steadypg_v1_state';
  const HM_KEY = 'steadypg_heatmap_v1';
  const DAYS_BACK = 84; // 12 weeks

  function toKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadMap() {
    try { return JSON.parse(localStorage.getItem(HM_KEY) || '{}'); } catch (_) { return {}; }
  }

  function saveMap(m) {
    localStorage.setItem(HM_KEY, JSON.stringify(m));
  }

  function getLevel(iso, manualMap, core) {
    if (manualMap[iso] != null) return manualMap[iso];
    const log = core?.days?.[iso] || core?.logs?.[iso] || core?.history?.[iso];
    if (!log) return 0;
    if (typeof log === 'boolean') return log ? 2 : 0;
    if (log.consistent || log.completed || log.done) return 3;
    const score = Number(log.mcqs || 0) + Number(log.hours || 0) * 10 + Number(log.tasksDone || 0) * 5;
    if (score >= 50) return 3;
    if (score >= 20) return 2;
    if (score > 0) return 1;
    return 0;
  }

  function renderHeatmap() {
    if (document.body.classList.contains('spg-anchor-open')) return;
    const todayTab = document.getElementById('tab-today');
    if (!todayTab || !todayTab.classList.contains('active')) return;

    let card = document.getElementById('spg-consistency-heatmap');
    if (!card) {
      card = document.createElement('div');
      card.id = 'spg-consistency-heatmap';
      card.className = 'spg-card';
      card.style.margin = '12px 0';
      todayTab.appendChild(card);
    }

    let core = null;
    try { core = JSON.parse(localStorage.getItem(CORE_KEY) || 'null'); } catch (_) {}
    const manual = loadMap();

    const today = new Date();
    const cells = [];
    let activeDays = 0;
    let streak = 0;
    let streakBroken = false;

    for (let i = 0; i < DAYS_BACK; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const iso = toKey(d);
      const lvl = getLevel(iso, manual, core);
      if (lvl > 0) activeDays++;
      if (!streakBroken) {
        if (lvl > 0) streak++;
        else if (i > 0) streakBroken = true;
      }
      cells.unshift({ iso, lvl });
    }

    const colors = ['#161b26', '#064e3b', '#059669', '#34d399'];

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
        <div>
          <div style="font-size:13px;font-weight:700;color:#f1f5f9;">Consistency Heatmap (12 Weeks)</div>
          <div style="font-size:11px;color:#94a3b8;">Tap any square to log or adjust intensity</div>
        </div>
        <div style="display:flex;gap:8px;font-size:11px;">
          <span style="padding:3px 8px;border-radius:999px;background:#11141c;border:1px solid #1e2330;color:#34d399;font-weight:700;">Streak: ${streak}d</span>
          <span style="padding:3px 8px;border-radius:999px;background:#11141c;border:1px solid #1e2330;color:#38bdf8;font-weight:700;">${activeDays}/${DAYS_BACK}d</span>
        </div>
      </div>
      <div style="display:grid;grid-template-rows:repeat(7,12px);grid-auto-flow:column;gap:4px;overflow-x:auto;padding-bottom:4px;">
        ${cells.map(c => `
          <div data-hm-date="${c.iso}" title="${c.iso}" style="width:12px;height:12px;border-radius:3px;background:${colors[c.lvl] || colors[0]};cursor:pointer;border:1px solid rgba(255,255,255,0.04);"></div>
        `).join('')}
      </div>
    `;

    card.onclick = (e) => {
      const sq = e.target.closest('[data-hm-date]');
      if (!sq) return;
      const iso = sq.getAttribute('data-hm-date');
      const cur = getLevel(iso, manual, core);
      manual[iso] = (cur + 1) % 4;
      saveMap(manual);
      renderHeatmap();
    };
  }

  const obs = new MutationObserver(() => requestAnimationFrame(renderHeatmap));
  document.addEventListener('click', () => setTimeout(renderHeatmap, 40), true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      renderHeatmap();
      obs.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    renderHeatmap();
    obs.observe(document.body, { childList: true, subtree: true });
  }
})();
// SteadyPG Automatic Cloud Sync via Private GitHub Gist
(function () {
  'use strict';
  if (window.__SPG_CLOUD_SYNC_LOADED__) return;
  window.__SPG_CLOUD_SYNC_LOADED__ = true;

  const CFG_KEY = 'steadypg_sync_cfg_v1';
  const SYNC_KEYS = ['steadypg_v1_state', 'steadypg_revision_meta_v2', 'steadypg_heatmap_v1'];
  const FILE_NAME = 'steadypg-sync.json';

  let isPulling = false;
  let pushTimer = null;

  function loadCfg() {
    try { return JSON.parse(localStorage.getItem(CFG_KEY) || '{}'); } catch (_) { return {}; }
  }

  function saveCfg(c) {
    localStorage.setItem(CFG_KEY, JSON.stringify(c));
  }

  function setStatus(text, color) {
    const el = document.getElementById('spg-sync-status');
    if (el) {
      el.textContent = text;
      el.style.color = color || '#94a3b8';
    }
  }

  function buildPayload() {
    const data = {};
    SYNC_KEYS.forEach(k => {
      const val = localStorage.getItem(k);
      if (val !== null) data[k] = val;
    });
    return JSON.stringify({ updatedAt: Date.now(), data }, null, 2);
  }

  async function apiFetch(url, method, token, body) {
    const res = await fetch(url, {
      method,
      cache: 'no-store',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': `Bearer ${token}`,
        'X-GitHub-Api-Version': '2026-03-10',
        ...(body ? { 'Content-Type': 'application/json' } : {})
      },
      ...(body ? { body: JSON.stringify(body) } : {})
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    return res.json();
  }

  async function pushToCloud() {
    const cfg = loadCfg();
    if (!cfg.token) return;
    setStatus('Syncing ↑', '#38bdf8');
    try {
      const content = buildPayload();
      if (!cfg.gistId) {
        const created = await apiFetch('https://api.github.com/gists', 'POST', cfg.token, {
          description: 'SteadyPG Private Cloud Sync',
          public: false,
          files: { [FILE_NAME]: { content } }
        });
        cfg.gistId = created.id;
      } else {
        await apiFetch(`https://api.github.com/gists/${cfg.gistId}`, 'PATCH', cfg.token, {
          files: { [FILE_NAME]: { content } }
        });
      }
      cfg.lastSync = Date.now();
      saveCfg(cfg);
      setStatus('Synced ✓', '#34d399');
    } catch (err) {
      setStatus('Sync failed', '#fb7185');
    }
  }

  async function pullFromCloud(force) {
    const cfg = loadCfg();
    if (!cfg.token || !cfg.gistId) return;
    setStatus('Checking ↓', '#38bdf8');
    try {
      const gist = await apiFetch(`https://api.github.com/gists/${cfg.gistId}`, 'GET', cfg.token);
      const raw = gist?.files?.[FILE_NAME]?.content;
      if (!raw) { setStatus('Synced ✓', '#34d399'); return; }
      const parsed = JSON.parse(raw);
      const remoteTs = Number(parsed.updatedAt || 0);

      if (force || remoteTs > (cfg.lastSync || 0)) {
        isPulling = true;
        Object.entries(parsed.data || {}).forEach(([k, v]) => {
          if (SYNC_KEYS.includes(k) && typeof v === 'string') {
            localStorage.setItem(k, v);
          }
        });
        isPulling = false;
        cfg.lastSync = remoteTs || Date.now();
        saveCfg(cfg);
        setStatus('Updated ✓', '#34d399');
        window.dispatchEvent(new Event('storage'));
        setTimeout(() => location.reload(), 300);
      } else {
        setStatus('Synced ✓', '#34d399');
      }
    } catch (err) {
      isPulling = false;
      setStatus('Offline', '#94a3b8');
    }
  }

  function schedulePush() {
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushToCloud, 3500);
  }

  // Auto-push whenever any of the 3 SteadyPG keys change
  const origSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    origSetItem.apply(this, arguments);
    if (!isPulling && SYNC_KEYS.includes(k)) {
      schedulePush();
    }
  };

  function openSyncModal() {
    const cfg = loadCfg();
    const token = prompt('1) Paste your GitHub Token (github_pat_... or ghp_...):', cfg.token || '');
    if (token === null) return;
    const cleanToken = token.trim();
    if (!cleanToken) {
      localStorage.removeItem(CFG_KEY);
      setStatus('Sync off', '#94a3b8');
      return;
    }
    const gistId = prompt(
      '2) Paste your Gist ID (leave BLANK on your first device to auto-create one):',
      cfg.gistId || ''
    );
    if (gistId === null) return;

    saveCfg({ token: cleanToken, gistId: gistId.trim(), lastSync: 0 });
    if (gistId.trim()) {
      pullFromCloud(true);
    } else {
      pushToCloud().then(() => {
        const updated = loadCfg();
        if (updated.gistId) {
          prompt('Cloud Sync Ready! Copy this Gist ID to paste on your other device:', updated.gistId);
        }
      });
    }
  }

    function findSettingsAnchor() {
    const nodes = document.querySelectorAll('h1,h2,h3,h4,h5,div,p,span,strong');
    for (const el of nodes) {
      const txt = (el.textContent || '').trim();
      if (el.children.length <= 2 && txt.includes('Settings & Backup') && txt.length < 40) {
        const row = el.children.length === 0 ? el.parentElement : el;
        if (row && row.parentElement && row.parentElement !== document.body) {
          return { parent: row.parentElement, before: row };
        }
      }
    }
    const btns = document.querySelectorAll('button');
    for (const b of btns) {
      if ((b.textContent || '').trim() === 'Restore JSON') {
        const box = b.closest('div')?.parentElement;
        if (box && box.parentElement && box.parentElement !== document.body) {
          return { parent: box.parentElement, before: box.nextSibling };
        }
      }
    }
    return null;
  }

  function renderSyncBar() {
    const existing = document.getElementById('spg-cloud-sync-card');
    if (existing && existing.isConnected) return;

    const anchor = findSettingsAnchor();
    if (!anchor) return;

    const cfg = loadCfg();
    const card = document.createElement('div');
    card.id = 'spg-cloud-sync-card';
    card.className = 'spg-card';
    card.style.cssText = 'margin:12px 0;padding:12px;border-radius:12px;background:rgba(15,23,42,0.85);border:1px solid rgba(148,163,184,0.2);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;';
    card.innerHTML = `
      <div>
        <div style="font-size:13px;font-weight:700;color:#f1f5f9;">Cloud Sync (Phone ↔ Tab)</div>
        <div id="spg-sync-status" style="font-size:11px;color:${cfg.token ? '#34d399' : '#94a3b8'};">
          ${cfg.token ? (cfg.gistId ? 'Connected ✓' : 'Token saved') : 'Not connected'}
        </div>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" id="spg-sync-now-btn" class="spg-btn">Sync Now</button>
        <button type="button" id="spg-sync-cfg-btn" class="spg-btn spg-btn-accent">Setup</button>
      </div>
    `;
    anchor.parent.insertBefore(card, anchor.before);

    card.querySelector('#spg-sync-cfg-btn').onclick = openSyncModal;
    card.querySelector('#spg-sync-now-btn').onclick = () => {
      const c = loadCfg();
      if (!c.token) return openSyncModal();
      pullFromCloud(false).then(() => pushToCloud());
    };
  }

  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest('#settingsBtn')) {
      setTimeout(renderSyncBar, 80);
      setTimeout(renderSyncBar, 300);
    }
  });

  // Pull automatically when opening or returning to the app
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') pullFromCloud(false);
  });

  const obs = new MutationObserver(() => requestAnimationFrame(renderSyncBar));
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      renderSyncBar();
      pullFromCloud(false);
      obs.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    renderSyncBar();
    pullFromCloud(false);
    obs.observe(document.body, { childList: true, subtree: true });
  }
})();
