/*
  Pokemon Kiddy Ding — character map (download font from dafont.com/pokemon-kiddy-ding.font)
  Place "Pokemon Kiddy Ding.ttf" in the project folder.
  Each letter shows a different Pokemon icon (dingbat font).
  Charmander line: we use 'q' → Charmander, 'Q' → Charmeleon, 'Z' → Charizard
  Adjust these chars by opening the .ttf in Windows Font Viewer (Character Map) if needed.
*/

// ── SHARED GAME TEMPLATE ──────────────────────────────────────────
const POKE_HTML = `
<div class="poke-wrap">
  <div class="poke-card">
    <div id="poke-char" class="poke-char">q</div>
    <div id="poke-name">Charmander</div>
    <div id="poke-stage">Stage 1 of 3</div>
    <div class="bar-wrap"><div id="hp-bar"></div></div>
    <div id="hp-text">20 / 100 HP</div>
    <button id="feed-btn">Feed Pokemon</button>
    <div id="status-msg"></div>
  </div>
</div>`;

// NOTE: @font-face path is relative to the pokemon.html page (file:// base)
const POKE_CSS = `
@font-face {
  font-family: 'PokemonKiddyDing';
  src: url('Pokemon Kiddy Ding.ttf') format('truetype');
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Inter', sans-serif;
  background: #FFF1F2;
  display: flex; justify-content: center;
  padding: 20px; min-height: 100vh;
}
.poke-wrap { display: flex; justify-content: center; align-items: flex-start; width: 100%; }
.poke-card {
  background: #fff; border-radius: 20px;
  padding: 24px 28px; text-align: center; width: 240px;
  border: 2px solid #FECDD3;
  box-shadow: 0 4px 20px rgba(227,0,11,.1);
}
/* Pokeball stripe at top of card */
.poke-card::before {
  content: ''; display: block;
  height: 6px; margin: -24px -28px 20px;
  background: linear-gradient(#E3000B 50%, #fff 50%);
  border-radius: 18px 18px 0 0;
  border-bottom: 2px solid #111;
}

/* The Pokemon font character display */
.poke-char {
  font-family: 'PokemonKiddyDing', serif;
  font-size: 90px; line-height: 1;
  color: #E3000B;
  margin-bottom: 8px;
  transition: all .3s;
  display: block;
  min-height: 90px;
}

#poke-name { font-size: 20px; font-weight: 700; margin-bottom: 2px; color: #111; }
#poke-stage { font-size: 11px; color: #9CA3AF; margin-bottom: 10px; }
.bar-wrap { background: #F3F4F6; border-radius: 99px; height: 14px; overflow: hidden; margin-bottom: 6px; }
#hp-bar { width: 20%; height: 100%; background: #22C55E; transition: width .4s, background .4s; border-radius: 99px; }
#hp-text { font-size: 12px; color: #6B7280; margin-bottom: 14px; }
#feed-btn {
  padding: 10px 24px; background: #E3000B; color: #fff;
  border: none; border-radius: 8px; font-size: 14px; font-weight: 700;
  cursor: pointer; box-shadow: 0 3px 0 #9F0008;
  transition: all .1s; font-family: 'Inter', sans-serif;
}
#feed-btn:hover { background: #B0000A; }
#feed-btn:active { transform: translateY(2px); box-shadow: none; }
#status-msg { margin-top: 10px; font-size: 12px; font-weight: 600; color: #E3000B; min-height: 18px; }`;

// ── POKEMON LEVELS ────────────────────────────────────────────────
const POKE_LEVELS = [
{
  id: 1,
  title: "Select & Listen",
  subtitle: "Wire up the Feed button",
  badge: "Poke · Level 1",
  goal: "Select the feed button by ID and make it alert 'Yum!' when clicked.",
  rules: [
    "Use getElementById to grab #feed-btn",
    "Add a 'click' event listener to it",
    "Inside the listener, call alert('Yum!')"
  ],
  hints: [
    { l: "Select by ID", c: "document.getElementById('feed-btn')" },
    { l: "Add click listener", c: "btn.addEventListener('click', () => { ... });" }
  ],
  blanks: [
    { id:"b1", before:"const btn = document.", after:"('feed-btn');", ans:"getElementById", size:"md", ph:"method name" },
    { id:"b2", before:"\nbtn.addEventListener('", after:"', () => {\n  alert('Yum!');\n});", ans:"click", size:"sm", ph:"event type" }
  ],
  solution:
`const btn = document.getElementById('feed-btn');
btn.addEventListener('click', () => {
  alert('Yum!');
});`
},
{
  id: 2,
  title: "Update HP Text",
  subtitle: "Show current health points as text",
  badge: "Poke · Level 2",
  goal: "Each Feed click adds 10 HP and updates the #hp-text display.",
  rules: [
    "hp starts at 20, max is 100",
    "Add 10 to hp on each click",
    "Set hp-text innerText to show new HP"
  ],
  hints: [
    { l: "Increment variable", c: "hp += 10;" },
    { l: "Update display text", c: "el.innerText = hp + ' / 100 HP';" }
  ],
  blanks: [
    { id:"b1", before:"let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp +=", after:";", ans:"10", size:"sm", ph:"amount" },
    { id:"b2", before:"\n    hpText.", after:" = hp + ' / 100 HP';\n  }\n});", ans:"innerText", size:"sm", ph:"property" }
  ],
  solution:
`let hp = 20;
const btn    = document.getElementById('feed-btn');
const hpText = document.getElementById('hp-text');

btn.addEventListener('click', () => {
  if (hp < 100) {
    hp += 10;
    hpText.innerText = hp + ' / 100 HP';
  }
});`
},
{
  id: 3,
  title: "Animate the HP Bar",
  subtitle: "Make the health bar grow visually",
  badge: "Poke · Level 3",
  goal: "Update the #hp-bar width so it grows to match the current HP percentage.",
  rules: [
    "hp is a percentage (20 = 20%)",
    "Set bar width with style.width = hp + '%'",
    "Watch the red bar fill up as you feed"
  ],
  hints: [
    { l: "Set element width", c: "el.style.width = hp + '%';" },
    { l: "Style property name", c: "element.style.width" }
  ],
  blanks: [
    { id:"b1", before:"let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\nconst hpBar  = document.getElementById('hp-bar');\nhpBar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    hpText.innerText = hp + ' / 100 HP';\n    hpBar.style.", after:" = hp + '%';\n  }\n});", ans:"width", size:"sm", ph:"style property" }
  ],
  solution:
`let hp = 20;
const btn    = document.getElementById('feed-btn');
const hpText = document.getElementById('hp-text');
const hpBar  = document.getElementById('hp-bar');
hpBar.style.width = '20%';

btn.addEventListener('click', () => {
  if (hp < 100) {
    hp += 10;
    hpText.innerText = hp + ' / 100 HP';
    hpBar.style.width = hp + '%';
  }
});`
},
{
  id: 4,
  title: "Detect Evolution",
  subtitle: "Check HP threshold with if/else",
  badge: "Poke · Level 4",
  goal: "When HP reaches 60, change the Pokemon name to Charmeleon.",
  rules: [
    "Use if (hp === 60) to detect the threshold",
    "Set #poke-name innerText to 'Charmeleon'",
    "Also update #poke-stage to 'Stage 2 of 3'"
  ],
  hints: [
    { l: "Check a value", c: "if (hp === 60) { ... }" },
    { l: "Change name text", c: "name.innerText = 'Charmeleon';" }
  ],
  blanks: [
    { id:"b1", before:"let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\nconst hpBar  = document.getElementById('hp-bar');\nconst name   = document.getElementById('poke-name');\nconst stage  = document.getElementById('poke-stage');\nhpBar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    hpText.innerText = hp + ' / 100 HP';\n    hpBar.style.width = hp + '%';\n    if (hp ===", after:") {", ans:"60", size:"sm", ph:"HP value" },
    { id:"b2", before:"\n      name.", after:" = 'Charmeleon';\n      stage.innerText = 'Stage 2 of 3';\n    }\n  }\n});", ans:"innerText", size:"sm", ph:"property" }
  ],
  solution:
`let hp = 20;
const btn    = document.getElementById('feed-btn');
const hpText = document.getElementById('hp-text');
const hpBar  = document.getElementById('hp-bar');
const name   = document.getElementById('poke-name');
const stage  = document.getElementById('poke-stage');
hpBar.style.width = '20%';

btn.addEventListener('click', () => {
  if (hp < 100) {
    hp += 10;
    hpText.innerText = hp + ' / 100 HP';
    hpBar.style.width = hp + '%';
    if (hp === 60) {
      name.innerText = 'Charmeleon';
      stage.innerText = 'Stage 2 of 3';
    }
  }
});`
},
{
  id: 5,
  title: "Swap the Character",
  subtitle: "Change the font character on evolution",
  badge: "Poke · Level 5",
  goal: "Change the Pokemon Kiddy Ding character at 60 HP (Charmeleon) and 100 HP (Charizard).",
  rules: [
    "#poke-char uses the Pokemon Kiddy Ding font",
    "Changing its innerText swaps the Pokemon sprite",
    "At 60 HP → 'Q', at 100 HP → 'Z' (check font map)"
  ],
  hints: [
    { l: "Change font character", c: "char.innerText = 'Q';" },
    { l: "Charizard character", c: "char.innerText = 'Z';" }
  ],
  blanks: [
    { id:"b1", before:"let hp = 20;\nconst btn   = document.getElementById('feed-btn');\nconst txt   = document.getElementById('hp-text');\nconst bar   = document.getElementById('hp-bar');\nconst name  = document.getElementById('poke-name');\nconst stage = document.getElementById('poke-stage');\nconst char  = document.getElementById('poke-char');\nbar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    txt.innerText = hp + ' / 100 HP';\n    bar.style.width = hp + '%';\n    if (hp === 60) {\n      name.innerText = 'Charmeleon';\n      stage.innerText = 'Stage 2 of 3';\n      char.", after:" = 'Q';", ans:"innerText", size:"sm", ph:"property" },
    { id:"b2", before:"\n    } else if (hp === 100) {\n      name.innerText = 'Charizard';\n      stage.innerText = 'Stage 3 of 3';\n      char.innerText = 'Z';\n      bar.style.", after:" = '#F97316';\n    }\n  }\n});", ans:"background", size:"md", ph:"style property" }
  ],
  solution:
`let hp = 20;
const btn   = document.getElementById('feed-btn');
const txt   = document.getElementById('hp-text');
const bar   = document.getElementById('hp-bar');
const name  = document.getElementById('poke-name');
const stage = document.getElementById('poke-stage');
const char  = document.getElementById('poke-char');
bar.style.width = '20%';

btn.addEventListener('click', () => {
  if (hp < 100) {
    hp += 10;
    txt.innerText = hp + ' / 100 HP';
    bar.style.width = hp + '%';
    if (hp === 60) {
      name.innerText = 'Charmeleon';
      stage.innerText = 'Stage 2 of 3';
      char.innerText = 'Q';
    } else if (hp === 100) {
      name.innerText = 'Charizard';
      stage.innerText = 'Stage 3 of 3';
      char.innerText = 'Z';
      bar.style.background = '#F97316';
    }
  }
});`
},
{
  id: 6,
  title: "Full Game + Evolution Popup",
  subtitle: "Call showEvoPopup() on each evolution",
  badge: "Poke · Level 6 · Master",
  goal: "Complete the full game and trigger the evolution popup at 60 HP and 100 HP.",
  rules: [
    "showEvoPopup(name, char, msg) is already defined",
    "Call it when hp === 60 with Charmeleon data",
    "Call it when hp === 100 with Charizard data"
  ],
  hints: [
    { l: "Trigger evolution popup", c: "showEvoPopup('Charmeleon', 'Q', 'message');" },
    { l: "Charizard popup", c: "showEvoPopup('Charizard', 'Z', 'message');" }
  ],
  blanks: [
    { id:"b1", before:"let hp = 20;\nconst btn   = document.getElementById('feed-btn');\nconst txt   = document.getElementById('hp-text');\nconst bar   = document.getElementById('hp-bar');\nconst name  = document.getElementById('poke-name');\nconst stage = document.getElementById('poke-stage');\nconst char  = document.getElementById('poke-char');\nbar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    txt.innerText = hp + ' / 100 HP';\n    bar.style.width = hp + '%';\n    if (hp === 60) {\n      name.innerText = 'Charmeleon'; stage.innerText = 'Stage 2 of 3';\n      char.innerText = 'Q';\n      ", after:"('Charmeleon', 'Q', 'Charmeleon appeared!');", ans:"showEvoPopup", size:"lg", ph:"function name" },
    { id:"b2", before:"\n    } else if (hp === 100) {\n      name.innerText = 'Charizard'; stage.innerText = 'Stage 3 of 3';\n      char.innerText = 'Z'; bar.style.background = '#F97316';\n      ", after:"('Charizard', 'Z', 'Maximum power! Charizard!!');\n    }\n  }\n});", ans:"showEvoPopup", size:"lg", ph:"function name" }
  ],
  solution:
`let hp = 20;
const btn   = document.getElementById('feed-btn');
const txt   = document.getElementById('hp-text');
const bar   = document.getElementById('hp-bar');
const name  = document.getElementById('poke-name');
const stage = document.getElementById('poke-stage');
const char  = document.getElementById('poke-char');
bar.style.width = '20%';

btn.addEventListener('click', () => {
  if (hp < 100) {
    hp += 10;
    txt.innerText = hp + ' / 100 HP';
    bar.style.width = hp + '%';
    if (hp === 60) {
      name.innerText = 'Charmeleon'; stage.innerText = 'Stage 2 of 3';
      char.innerText = 'Q';
      showEvoPopup('Charmeleon', 'Q', 'Charmeleon appeared!');
    } else if (hp === 100) {
      name.innerText = 'Charizard'; stage.innerText = 'Stage 3 of 3';
      char.innerText = 'Z'; bar.style.background = '#F97316';
      showEvoPopup('Charizard', 'Z', 'Maximum power! Charizard!!');
    }
  }
});`
}
];
