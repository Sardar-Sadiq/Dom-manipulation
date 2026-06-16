// ── STATE ─────────────────────────────────────────────────────────
let cur = 0, attempts = 0;
const MAX_ATT = 3;
let done = JSON.parse(localStorage.getItem('pq_done') || '[]');

// ── REFS ──────────────────────────────────────────────────────────
const levelBtns   = document.querySelectorAll('.level-btn');
const panelHead   = document.getElementById('panel-head');
const panelBody   = document.getElementById('panel-body');
const runBtn      = document.getElementById('run-btn');
const outputIframe= document.getElementById('output-iframe');
const toastEl     = document.getElementById('toast');
const solOverlay  = document.getElementById('sol-overlay');
const solCode     = document.getElementById('sol-code');
const successBan  = document.getElementById('success-banner');
const nextBtn     = document.getElementById('next-btn');
const closeBan    = document.getElementById('close-banner');
const progressBar = document.getElementById('progress-bar');
const tabBtns      = document.querySelectorAll('.code-tab');
const tabPanes     = document.querySelectorAll('.tab-pane');

// ── INIT ──────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => loadLevel(0));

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
      showToast('Complete the previous level first!', 'err');
      return;
    }
    loadLevel(i);
  });
});

// ── LOAD LEVEL ────────────────────────────────────────────────────
function loadLevel(idx) {
  cur = idx;
  attempts = 0;
  const lvl = POKE_LEVELS[idx];

  // Update level buttons
  levelBtns.forEach((b, i) => {
    b.classList.toggle('active', i === idx);
    const unlocked = i === 0 || done.includes(i - 1) || i <= idx;
    b.classList.toggle('locked', !unlocked);
  });

  progressBar.style.width = ((done.length / POKE_LEVELS.length) * 100) + '%';
  successBan.classList.remove('open');

  renderInfo(lvl);
  renderHTML();
  renderCSS();
  renderJS(lvl);

  // Switch to JS tab
  tabBtns.forEach(b => b.classList.remove('active'));
  tabPanes.forEach(p => p.classList.remove('active'));
  document.querySelector('[data-tab="js"]').classList.add('active');
  document.getElementById('pane-js').classList.add('active');

  // Show base HTML/CSS preview (no JS yet)
  setTimeout(() => renderPreview(lvl, false), 80);
}

// ── RENDER INFO PANEL ─────────────────────────────────────────────
function renderInfo(lvl) {
  panelHead.innerHTML = `
    <div class="level-badge">${lvl.badge}</div>
    <div class="level-title">${lvl.title}</div>
    <div class="level-subtitle">${lvl.subtitle}</div>`;

  const rulesHtml = lvl.rules.map((r, i) => `
    <div class="rule-item">
      <div class="rule-dot">${i + 1}</div>
      <span>${r}</span>
    </div>`).join('');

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
      <span>Attempts used</span>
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
  if (s) s.style.display = attempts >= MAX_ATT ? 'block' : 'none';
}

// ── RENDER TABS ───────────────────────────────────────────────────
function renderHTML() {
  document.getElementById('pane-html').innerHTML =
    `<div class="ro-code">${hlHTML(POKE_HTML)}</div>`;
}
function renderCSS() {
  document.getElementById('pane-css').innerHTML =
    `<div class="ro-code">${hlCSS(POKE_CSS)}</div>`;
}
function renderJS(lvl) {
  let html = '<div class="code-view">';
  lvl.blanks.forEach(b => {
    html += `<span>${hlJS(b.before)}</span>`;
    html += `<input class="blank ${b.size || 'md'}" id="${b.id}" placeholder="${b.ph}" autocomplete="off" spellcheck="false">`;
    html += `<span>${hlJS(b.after)}</span>`;
  });
  html += '</div>';
  document.getElementById('pane-js').innerHTML = html;
}

// ── RUN CODE ──────────────────────────────────────────────────────
runBtn.addEventListener('click', () => {
  const lvl = POKE_LEVELS[cur];
  let allPass = true;
  let firstFail = null;

  lvl.blanks.forEach(b => {
    const el = document.getElementById(b.id);
    if (!el) return;
    const val = el.value.trim();
    const ok  = Array.isArray(b.ans) ? b.ans.includes(val) : val === b.ans;
    el.classList.remove('correct', 'wrong');
    el.classList.add(ok ? 'correct' : 'wrong');
    if (!ok && !firstFail) { allPass = false; firstFail = b; }
  });

  if (allPass) {
    renderPreview(lvl, true);
    markDone();
  } else {
    attempts++;
    updateDots();
    showToast(`"${firstFail.ph}" is wrong — check the hints!`, 'err');
    if (attempts >= MAX_ATT) showToast('3 attempts used — solution unlocked!', 'warn');
  }
});

// ── MARK COMPLETE ─────────────────────────────────────────────────
function markDone() {
  if (!done.includes(cur)) {
    done.push(cur);
    localStorage.setItem('pq_done', JSON.stringify(done));
  }
  progressBar.style.width = ((done.length / POKE_LEVELS.length) * 100) + '%';
  showToast('Correct! Try the output on the right!', 'ok');

  if (cur < POKE_LEVELS.length - 1) {
    successBan.classList.add('open');
    successBan.querySelector('span').textContent =
      `Level ${cur + 1} complete — ready for Level ${cur + 2}?`;
    levelBtns.forEach((b, i) => {
      if (i <= cur + 1) b.classList.remove('locked');
    });
  } else {
    successBan.classList.add('open');
    successBan.querySelector('span').textContent = 'All 6 levels complete! You are a Pokemon DOM Master!';
  }
}

// ── RENDER PREVIEW ────────────────────────────────────────────────
// The popup helper is injected so Level 6's showEvoPopup() works inside the iframe
function renderPreview(lvl, withJS) {

  const popupHelper = `
function showEvoPopup(pokeName, charKey, msg) {
  var overlay = document.getElementById('evo-overlay');
  document.getElementById('evo-pop-char').textContent = charKey;
  document.getElementById('evo-pop-name').textContent = pokeName;
  document.getElementById('evo-pop-msg').textContent  = msg;
  overlay.style.display = 'flex';
}
document.addEventListener('click', function(e) {
  if (e.target.id === 'evo-close-btn' || e.target.id === 'evo-overlay') {
    document.getElementById('evo-overlay').style.display = 'none';
  }
});`;

  // Get the absolute base path for the font so it loads correctly inside the iframe
  const fontUrl = window.location.href.replace('pokemon.html', 'Pokemon%20Kiddy%20Ding.ttf');

  const popupCSS = `
@font-face {
  font-family: 'PokemonKiddyDing';
  src: url('${fontUrl}') format('truetype');
}
#evo-overlay {
  display: none; position: fixed; inset: 0;
  background: rgba(0,0,0,.5); align-items: center;
  justify-content: center; z-index: 999;
}
#evo-box {
  background: #fff; border-radius: 18px; padding: 30px 36px;
  text-align: center; border: 3px solid #E3000B;
  max-width: 260px; width: 90%;
  animation: popIn .3s cubic-bezier(.16,1,.3,1);
  position: relative; overflow: hidden;
}
#evo-box::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 50%;
  background: #E3000B; z-index: -1;
}
#evo-box::after {
  content: ''; position: absolute; top: calc(50% - 1px); left: 0; right: 0;
  height: 2px; background: #111;
}
#evo-pop-char {
  font-family: 'PokemonKiddyDing', serif;
  font-size: 80px; line-height: 1; display: block;
  color: #fff; margin-bottom: 4px;
}
#evo-pop-name {
  font-size: 20px; font-weight: 800; color: #111;
  margin: 14px 0 4px; font-family: 'Inter', sans-serif;
}
#evo-pop-msg {
  font-size: 13px; color: #6B7280; margin-bottom: 16px;
  font-family: 'Inter', sans-serif;
}
#evo-close-btn {
  padding: 8px 22px; background: #E3000B; color: #fff;
  border: none; border-radius: 7px; cursor: pointer;
  font-size: 13px; font-weight: 700; font-family: 'Inter', sans-serif;
}
@keyframes popIn { from{transform:scale(.75);opacity:0} to{transform:scale(1);opacity:1} }`;

  const popupHTML = `
<div id="evo-overlay">
  <div id="evo-box">
    <span id="evo-pop-char"></span>
    <div id="evo-pop-name"></div>
    <div id="evo-pop-msg"></div>
    <button id="evo-close-btn">Awesome!</button>
  </div>
</div>`;

  const fullCSS = POKE_CSS.replace(
    "url('Pokemon Kiddy Ding.ttf')",
    `url('${fontUrl}')`
  ) + popupCSS;

  const doc = outputIframe.contentDocument || outputIframe.contentWindow.document;
  doc.open();
  doc.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
  <style>${fullCSS}</style>
</head>
<body>
  ${POKE_HTML}
  ${popupHTML}
  ${withJS ? `<script>\n${popupHelper}\n\n${lvl.solution}\n<\/script>` : ''}
</body>
</html>`);
  doc.close();
}

// ── SOLUTION ──────────────────────────────────────────────────────
function openSol() {
  solCode.textContent = POKE_LEVELS[cur].solution;
  solOverlay.classList.add('open');
}

document.getElementById('close-sol').addEventListener('click', () => {
  solOverlay.classList.remove('open');
});

solOverlay.addEventListener('click', e => {
  if (e.target === solOverlay) solOverlay.classList.remove('open');
});

// ── NEXT / CLOSE BANNER ───────────────────────────────────────────
nextBtn.addEventListener('click', () => {
  successBan.classList.remove('open');
  if (cur < POKE_LEVELS.length - 1) loadLevel(cur + 1);
});

closeBan.addEventListener('click', () => successBan.classList.remove('open'));

// ── TOAST ─────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg, type = '') {
  toastEl.textContent = msg;
  toastEl.className = 'show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.className = ''; }, 3400);
}

// ── SYNTAX HIGHLIGHT (minimal) ────────────────────────────────────
function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function hlJS(code) {
  let s = esc(code);
  s = s.replace(/('([^']*)'|"([^"]*)")/g, '___STR___$1___ENDSTR___');
  s = s.replace(/(\/\/[^\n]*)/g, '___CM___$1___ENDCM___');
  s = s.replace(/\b(const|let|var|function|if|else|return|forEach)\b/g, '___KW___$1___ENDKW___');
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
