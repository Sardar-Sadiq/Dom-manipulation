// ── STATE ─────────────────────────────────────────────────────────
let cur = 0, attempts = 0;
const MAX_ATT = 3;
let done = JSON.parse(localStorage.getItem('pq_done') || '[]');

// ── REFS ──────────────────────────────────────────────────────────
const levelBtns  = document.querySelectorAll('.level-btn');
const panelHead  = document.getElementById('panel-head');
const panelBody  = document.getElementById('panel-body');
const runBtn     = document.getElementById('run-btn');
const iframe     = document.getElementById('output-iframe');
const toast      = document.getElementById('toast');
const solOverlay = document.getElementById('sol-overlay');
const solCode    = document.getElementById('sol-code');
const successBan = document.getElementById('success-banner');
const nextBtn    = document.getElementById('next-btn');
const closeBan   = document.getElementById('close-banner');
const progressBar= document.getElementById('progress-bar');
const evoPopup   = document.getElementById('evo-popup');

// ── INIT ──────────────────────────────────────────────────────────
loadLevel(0);

// ── LEVEL BUTTONS ─────────────────────────────────────────────────
levelBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('locked')) { showToast('Finish the previous level!', 'err'); return; }
    loadLevel(i);
  });
});

// ── LOAD LEVEL ────────────────────────────────────────────────────
function loadLevel(idx) {
  cur = idx; attempts = 0;
  const lvl = POKE_LEVELS[idx];

  levelBtns.forEach((b, i) => {
    b.classList.toggle('active', i === idx);
    const unlocked = i === 0 || done.includes(i - 1);
    b.classList.toggle('locked', !unlocked && i !== idx);
  });

  progressBar.style.width = ((done.length / POKE_LEVELS.length) * 100) + '%';
  successBan.classList.remove('open');
  renderInfo(lvl);
  renderJS(lvl);
  setTimeout(() => renderPreview(lvl, false), 60);
}

// ── RENDER INFO ───────────────────────────────────────────────────
function renderInfo(lvl) {
  panelHead.innerHTML = `
    <div class="level-badge">${lvl.badge}</div>
    <div class="level-title">${lvl.title}</div>
    <div class="level-subtitle">${lvl.subtitle}</div>`;

  const rulesHtml = lvl.rules.map((r,i) => `
    <div class="rule-item"><div class="rule-dot">${i+1}</div><span>${r}</span></div>`).join('');
  const hintsHtml = lvl.hints.map(h => `
    <div class="hint-label">${h.l}</div><div class="hint-code">${esc(h.c)}</div>`).join('');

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
  if (s) s.style.display = attempts >= MAX_ATT ? 'block' : 'none';
}

// ── RENDER JS ─────────────────────────────────────────────────────
function renderJS(lvl) {
  let out = '<div class="code-view">';
  lvl.blanks.forEach(b => {
    out += `<span>${hlJS(b.before)}</span>`;
    out += `<input class="blank ${b.size||'md'}" id="${b.id}" placeholder="${b.ph}" autocomplete="off" spellcheck="false">`;
    out += `<span>${hlJS(b.after)}</span>`;
  });
  out += '</div>';
  document.getElementById('pane-js').innerHTML = out;
}

// ── RUN ───────────────────────────────────────────────────────────
runBtn.addEventListener('click', () => {
  const lvl = POKE_LEVELS[cur];
  let pass = true, firstFail = null;
  lvl.blanks.forEach(b => {
    const el = document.getElementById(b.id);
    if (!el) return;
    const ok = Array.isArray(b.ans) ? b.ans.includes(el.value.trim()) : el.value.trim() === b.ans;
    el.classList.remove('correct','wrong');
    el.classList.add(ok ? 'correct' : 'wrong');
    if (!ok && !firstFail) { pass = false; firstFail = b; }
  });
  if (pass) { renderPreview(lvl, true); markDone(); }
  else {
    attempts++; updateDots();
    showToast(`"${firstFail.ph}" is wrong — try again!`, 'err');
    if (attempts >= MAX_ATT) showToast('Solution unlocked!', 'warn');
  }
});

function markDone() {
  if (!done.includes(cur)) { done.push(cur); localStorage.setItem('pq_done', JSON.stringify(done)); }
  progressBar.style.width = ((done.length / POKE_LEVELS.length) * 100) + '%';
  showToast('Correct! Try it in the output!', 'ok');
  if (cur < POKE_LEVELS.length - 1) {
    successBan.classList.add('open');
    successBan.querySelector('span').textContent =
      `Pokemon Level ${cur + 1} done — ready for Level ${cur + 2}?`;
    levelBtns.forEach((b, i) => { if (i <= cur + 1) b.classList.remove('locked'); });
  } else {
    showToast('All 6 Pokemon levels complete! Master Trainer!', 'ok');
  }
}

// ── PREVIEW ───────────────────────────────────────────────────────
function renderPreview(lvl, withJS) {
  const popupScript = `
    function showEvoPopup(name, imgSrc, msg) {
      const overlay = document.getElementById('evo-overlay');
      document.getElementById('evo-pop-img').src = imgSrc;
      document.getElementById('evo-pop-name').textContent = name;
      document.getElementById('evo-pop-msg').textContent = msg;
      overlay.style.display = 'flex';
    }
    document.addEventListener('click', e => {
      if (e.target.id === 'evo-close-btn' || e.target.id === 'evo-overlay') {
        document.getElementById('evo-overlay').style.display = 'none';
      }
    });`;

  const popupHTML = `
    <div id="evo-overlay" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.4);align-items:center;justify-content:center;z-index:999">
      <div style="background:#fff;border-radius:16px;padding:28px 36px;text-align:center;border:2px solid #FCD34D;max-width:260px;width:90%;animation:popIn .3s ease">
        <img id="evo-pop-img" src="" alt="" style="width:90px;height:90px;object-fit:contain;animation:bounce .5s infinite alternate">
        <div id="evo-pop-name" style="font-size:20px;font-weight:700;margin:10px 0 4px;color:#111"></div>
        <div id="evo-pop-msg" style="font-size:13px;color:#6B7280;margin-bottom:14px"></div>
        <button id="evo-close-btn" style="padding:8px 20px;background:#111;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px;font-weight:600">Awesome!</button>
      </div>
    </div>
    <style>
      @keyframes popIn{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
      @keyframes bounce{from{transform:translateY(0)}to{transform:translateY(-8px)}}
    </style>`;

  const d = iframe.contentDocument || iframe.contentWindow.document;
  d.open();
  d.write(`<!DOCTYPE html><html><head><style>${POKE_CSS}</style></head><body>
    ${POKE_HTML}
    ${popupHTML}
    ${withJS ? `<script>${popupScript}\n${lvl.solution}<\/script>` : ''}
  </body></html>`);
  d.close();
}

// ── SOLUTION ─────────────────────────────────────────────────────
function openSol() {
  solCode.textContent = POKE_LEVELS[cur].solution;
  solOverlay.classList.add('open');
}
document.getElementById('close-sol').addEventListener('click', () => solOverlay.classList.remove('open'));
solOverlay.addEventListener('click', e => { if (e.target === solOverlay) solOverlay.classList.remove('open'); });
nextBtn.addEventListener('click', () => { successBan.classList.remove('open'); loadLevel(cur + 1); });
closeBan.addEventListener('click', () => successBan.classList.remove('open'));

// ── TOAST ─────────────────────────────────────────────────────────
let toastT;
function showToast(msg, type = '') {
  toast.textContent = msg; toast.className = 'show ' + type;
  clearTimeout(toastT); toastT = setTimeout(() => { toast.className = ''; }, 3200);
}

// ── SYNTAX HIGHLIGHT ─────────────────────────────────────────────
function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function hlJS(code) {
  let s = esc(code);
  s = s.replace(/(\/\/[^\n]*)/g,'<span class="cm">$1</span>');
  s = s.replace(/\b(const|let|var|function|if|else|return|forEach)\b/g,'<span class="kw">$1</span>');
  s = s.replace(/('([^']*)'|"([^"]*)")/g,'<span class="str">$1</span>');
  s = s.replace(/\b(\d+)\b/g,'<span class="nm">$1</span>');
  return s;
}
