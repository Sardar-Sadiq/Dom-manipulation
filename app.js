// ── STATE ────────────────────────────────────────────────────────
let cur = 0;
let attempts = 0;
const MAX_ATT = 3;
let done = JSON.parse(localStorage.getItem('dq_done') || '[]');

// ── REFS ─────────────────────────────────────────────────────────
const welcome      = document.getElementById('welcome');
const startBtn     = document.getElementById('start-btn');
const levelBtns    = document.querySelectorAll('.level-btn');
const panelHead    = document.getElementById('panel-head');
const panelBody    = document.getElementById('panel-body');
const tabBtns      = document.querySelectorAll('.code-tab');
const tabPanes     = document.querySelectorAll('.tab-pane');
const runBtn       = document.getElementById('run-btn');
const iframe       = document.getElementById('output-iframe');
const toast        = document.getElementById('toast');
const solOverlay   = document.getElementById('sol-overlay');
const solCode      = document.getElementById('sol-code');
const successBan   = document.getElementById('success-banner');
const nextBtn      = document.getElementById('next-btn');
const closeBan     = document.getElementById('close-banner');
const progressBar  = document.getElementById('progress-bar');

// ── WELCOME ───────────────────────────────────────────────────────
startBtn.addEventListener('click', () => {
  welcome.style.opacity = '0';
  welcome.style.transition = 'opacity .35s';
  setTimeout(() => { welcome.style.display = 'none'; }, 360);
  loadLevel(0);
});

// ── TABS ──────────────────────────────────────────────────────────
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanes.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('pane-' + btn.dataset.tab).classList.add('active');
  });
});

// ── LEVEL BUTTONS ─────────────────────────────────────────────────
levelBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('locked')) {
      showToast('Complete the previous level first!', 'err'); return;
    }
    loadLevel(i);
  });
});

// ── LOAD LEVEL ────────────────────────────────────────────────────
function loadLevel(idx) {
  cur = idx; attempts = 0;
  const lvl = LEVELS[idx];

  // Update level bar
  levelBtns.forEach((b, i) => {
    b.classList.toggle('active', i === idx);
    const isUnlocked = i === 0 || done.includes(i - 1) || done.includes(idx);
    b.classList.toggle('locked', !isUnlocked && i !== idx);
  });

  progressBar.style.width = ((done.length / LEVELS.length) * 100) + '%';
  successBan.classList.remove('open');
  renderInfo(lvl);
  renderHTML(lvl);
  renderCSS(lvl);
  renderJS(lvl);

  // Switch to JS tab
  tabBtns.forEach(b => b.classList.remove('active'));
  tabPanes.forEach(p => p.classList.remove('active'));
  document.querySelector('[data-tab="js"]').classList.add('active');
  document.getElementById('pane-js').classList.add('active');

  setTimeout(() => renderPreview(lvl, false), 60);
}

// ── RENDER INFO ───────────────────────────────────────────────────
function renderInfo(lvl) {
  panelHead.innerHTML = `
    <div class="level-badge">${lvl.badge}</div>
    <div class="level-title">${lvl.title}</div>
    <div class="level-subtitle">${lvl.subtitle}</div>`;

  const rulesHtml = lvl.rules.map((r, i) => `
    <div class="rule-item"><div class="rule-dot">${i+1}</div><span>${r}</span></div>`).join('');

  const hintsHtml = lvl.hints.map(h => `
    <div class="hint-label">${h.l}</div>
    <div class="hint-code">${esc(h.c)}</div>`).join('');

  panelBody.innerHTML = `
    <div class="info-section">
      <div class="info-sec-head">GOAL</div>
      <div class="info-sec-body"><p>${lvl.goal}</p></div>
    </div>
    <div class="info-section">
      <div class="info-sec-head">RULES</div>
      <div class="info-sec-body">${rulesHtml}</div>
    </div>
    <div class="info-section">
      <div class="info-sec-head">HINTS</div>
      <div class="info-sec-body">${hintsHtml}</div>
    </div>
    <div class="attempt-row">
      <span>Attempts</span>
      <div class="attempt-dots">
        <div class="adot" id="d0"></div>
        <div class="adot" id="d1"></div>
        <div class="adot" id="d2"></div>
      </div>
    </div>
    <button id="sol-btn" onclick="openSol()">View Solution</button>`;
  updateDots();
}

function updateDots() {
  for (let i = 0; i < 3; i++) {
    const d = document.getElementById('d' + i);
    if (d) d.classList.toggle('used', i < attempts);
  }
  const s = document.getElementById('sol-btn');
  if (s) { s.style.display = attempts >= MAX_ATT ? 'block' : 'none'; s.classList.toggle('show', attempts >= MAX_ATT); }
}

// ── RENDER TABS ───────────────────────────────────────────────────
function renderHTML(lvl) {
  document.getElementById('pane-html').innerHTML =
    `<div class="ro-code">${hlHTML(lvl.html)}</div>`;
}
function renderCSS(lvl) {
  document.getElementById('pane-css').innerHTML =
    `<div class="ro-code">${hlCSS(lvl.css)}</div>`;
}
function renderJS(lvl) {
  let out = '<div class="code-view">';
  lvl.blanks.forEach(b => {
    out += `<span>${hlJS(b.before)}</span>`;
    out += `<input class="blank ${b.size}" id="${b.id}" placeholder="${b.ph}" autocomplete="off" spellcheck="false">`;
    out += `<span>${hlJS(b.after)}</span>`;
  });
  out += '</div>';
  document.getElementById('pane-js').innerHTML = out;
}

// ── RUN ───────────────────────────────────────────────────────────
runBtn.addEventListener('click', () => {
  const lvl = LEVELS[cur];
  let pass = true, firstFail = null;

  lvl.blanks.forEach(b => {
    const el = document.getElementById(b.id);
    if (!el) return;
    const val = el.value.trim();
    const ok = Array.isArray(b.ans) ? b.ans.includes(val) : val === b.ans;
    el.classList.remove('correct', 'wrong');
    el.classList.add(ok ? 'correct' : 'wrong');
    if (!ok && !firstFail) { pass = false; firstFail = b; }
  });

  if (pass) {
    renderPreview(lvl, true);
    markDone();
  } else {
    attempts++;
    updateDots();
    showToast(`"${firstFail.ph}" is wrong — try again!`, 'err');
    if (attempts >= MAX_ATT) showToast('Solution unlocked — click View Solution', 'warn');
  }
});

function markDone() {
  if (!done.includes(cur)) { done.push(cur); localStorage.setItem('dq_done', JSON.stringify(done)); }
  progressBar.style.width = ((done.length / LEVELS.length) * 100) + '%';
  showToast('Correct! Code works!', 'ok');
  if (cur < LEVELS.length - 1) {
    successBan.classList.add('open');
    successBan.querySelector('span').textContent =
      `Level ${cur + 1} complete — ready for Level ${cur + 2}?`;
    levelBtns.forEach((b, i) => { if (i <= cur + 1) b.classList.remove('locked'); });
  } else {
    showToast('All 15 levels complete! DOM Master!', 'ok');
  }
}

// ── PREVIEW ───────────────────────────────────────────────────────
function renderPreview(lvl, withJS) {
  const d = iframe.contentDocument || iframe.contentWindow.document;
  d.open();
  d.write(`<!DOCTYPE html><html><head><style>${lvl.css}</style></head><body>${lvl.html}${withJS ? `<script>${lvl.solution}<\/script>` : ''}</body></html>`);
  d.close();
}

// ── SOLUTION ──────────────────────────────────────────────────────
function openSol() {
  solCode.textContent = LEVELS[cur].solution;
  solOverlay.classList.add('open');
}
document.getElementById('close-sol').addEventListener('click', () => solOverlay.classList.remove('open'));
solOverlay.addEventListener('click', e => { if (e.target === solOverlay) solOverlay.classList.remove('open'); });

// ── NEXT / CLOSE BANNER ───────────────────────────────────────────
nextBtn.addEventListener('click', () => { successBan.classList.remove('open'); loadLevel(cur + 1); });
closeBan.addEventListener('click', () => successBan.classList.remove('open'));

// ── TOAST ─────────────────────────────────────────────────────────
let toastT;
function showToast(msg, type = '') {
  toast.textContent = msg;
  toast.className = 'show ' + type;
  clearTimeout(toastT);
  toastT = setTimeout(() => { toast.className = ''; }, 3200);
}

// ── SYNTAX HIGHLIGHT ──────────────────────────────────────────────
function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function hlJS(code) {
  let s = esc(code);
  s = s.replace(/('([^']*)'|"([^"]*)")/g, '___STR___$1___ENDSTR___');
  s = s.replace(/(\/\/[^\n]*)/g, '___CM___$1___ENDCM___');
  s = s.replace(/\b(const|let|var|function|if|else|return|forEach|new|this)\b/g, '___KW___$1___ENDKW___');
  s = s.replace(/\b(\d+)\b/g, '___NM___$1___ENDNM___');
  s = s.replace(/___STR___(.*?)___ENDSTR___/g, '<span class="str">$1</span>');
  s = s.replace(/___CM___(.*?)___ENDCM___/g, '<span class="cm">$1</span>');
  s = s.replace(/___KW___(.*?)___ENDKW___/g, '<span class="kw">$1</span>');
  s = s.replace(/___NM___(.*?)___ENDNM___/g, '<span class="nm">$1</span>');
  return s;
}
function hlHTML(code) {
  let s = esc(code);
  s = s.replace(/("([^"]*)")/g, '___VL___$1___ENDVL___');
  s = s.replace(/ ([\w-]+)=/g,' ___AT___$1___ENDAT___=');
  s = s.replace(/(&lt;\/?)([\w]+)/g,'$1___TG___$2___ENDTG___');
  s = s.replace(/___VL___(.*?)___ENDVL___/g, '<span class="vl">$1</span>');
  s = s.replace(/___AT___(.*?)___ENDAT___/g, '<span class="at">$1</span>');
  s = s.replace(/___TG___(.*?)___ENDTG___/g, '<span class="tg">$1</span>');
  return s;
}
function hlCSS(code) {
  let s = esc(code);
  s = s.replace(/([\w-]+)\s*:/g,'___AT___$1___ENDAT___:');
  s = s.replace(/#[\w]+/g, m => `___NM___${m}___ENDNM___`);
  s = s.replace(/___AT___(.*?)___ENDAT___/g, '<span class="at">$1</span>');
  s = s.replace(/___NM___(.*?)___ENDNM___/g, '<span class="nm">$1</span>');
  return s;
}
