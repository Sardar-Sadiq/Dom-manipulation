// ── POKEMON GAME HTML & CSS (shared across all levels) ──────────────
const POKE_HTML = `
<div class="poke-wrap">
  <div class="poke-card">
    <img id="poke-img" src="https://img.pokemondb.net/sprites/home/normal/charmander.png" alt="Pokemon">
    <div id="poke-name">Charmander</div>
    <div id="poke-stage">Stage 1 of 3</div>
    <div class="bar-wrap">
      <div id="hp-bar"></div>
    </div>
    <div id="hp-text">20 / 100 HP</div>
    <button id="feed-btn">Feed Pokemon</button>
    <div id="status-msg"></div>
  </div>
</div>`;

const POKE_CSS = `
body{font-family:sans-serif;margin:0;padding:20px;background:#FFF1F2;display:flex;justify-content:center;align-items:flex-start;min-height:100%;box-sizing:border-box}
.poke-wrap{display:flex;justify-content:center;width:100%}
.poke-card{background:#fff;border-radius:20px;padding:24px 28px;text-align:center;width:240px;border:2px solid #FECDD3;box-shadow:0 4px 20px rgba(225,29,72,.08)}
img{width:100px;height:100px;object-fit:contain;transition:all .3s}
#poke-name{font-size:20px;font-weight:700;margin:8px 0 2px;color:#111}
#poke-stage{font-size:11px;color:#9CA3AF;margin-bottom:10px}
.bar-wrap{background:#F3F4F6;border-radius:99px;height:14px;overflow:hidden;margin-bottom:6px}
#hp-bar{width:20%;height:100%;background:#22C55E;transition:width .4s,background .4s;border-radius:99px}
#hp-text{font-size:12px;color:#6B7280;margin-bottom:14px}
#feed-btn{padding:10px 24px;background:#E11D48;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 3px 0 #9F1239;transition:all .1s;font-family:sans-serif}
#feed-btn:active{transform:translateY(2px);box-shadow:none}
#status-msg{margin-top:10px;font-size:12px;font-weight:600;color:#E11D48;min-height:18px}`;

// ── POKEMON LEVELS ────────────────────────────────────────────────
const POKE_LEVELS = [
{
  id:1, title:"Select & Listen", subtitle:"Wire up the Feed button",
  badge:"Poke Level 1", goal:"Select the button and make it show an alert when clicked.",
  rules:["Select feed-btn by ID","Add a click event listener","Alert 'Yum!' when clicked"],
  hints:[{l:"Select button",c:"document.getElementById('feed-btn')"},{l:"Add click",c:"el.addEventListener('click', fn)"}],
  blanks:[
    {id:"b1",before:"const btn = document.",after:"('feed-btn');",ans:"getElementById",size:"md",ph:"method"},
    {id:"b2",before:"\nbtn.addEventListener('",after:"', () => {\n  alert('Yum!');\n});",ans:"click",size:"sm",ph:"event"}
  ],
  solution:`const btn = document.getElementById('feed-btn');\nbtn.addEventListener('click', () => {\n  alert('Yum!');\n});`
},
{
  id:2, title:"Update HP Text", subtitle:"Show the current health points",
  badge:"Poke Level 2", goal:"Each click adds 10 HP and updates the text display.",
  rules:["hp starts at 20","Add 10 each click","Update #hp-text with new hp"],
  hints:[{l:"Add to variable",c:"hp += 10;"},{l:"Update text",c:"el.innerText = hp + ' / 100 HP';"}],
  blanks:[
    {id:"b1",before:"let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp +=",after:";",ans:"10",size:"sm",ph:"number"},
    {id:"b2",before:"\n    hpText.",after:" = hp + ' / 100 HP';\n  }\n});",ans:"innerText",size:"sm",ph:"property"}
  ],
  solution:`let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    hpText.innerText = hp + ' / 100 HP';\n  }\n});`
},
{
  id:3, title:"Health Bar Width", subtitle:"Animate the HP bar visually",
  badge:"Poke Level 3", goal:"Update the health bar width so it grows with each feed.",
  rules:["hp / 100 gives the percentage","Set bar width as hp + '%'","Watch the green bar grow"],
  hints:[{l:"Set width",c:"el.style.width = hp + '%';"},{l:"Percentage",c:"(hp / 100 * 100) + '%'"}],
  blanks:[
    {id:"b1",before:"let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\nconst hpBar  = document.getElementById('hp-bar');\n\nhpBar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    hpText.innerText = hp + ' / 100 HP';\n    hpBar.style.",after:" = hp + '%';\n  }\n});",ans:"width",size:"sm",ph:"style prop"}
  ],
  solution:`let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\nconst hpBar  = document.getElementById('hp-bar');\n\nhpBar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    hpText.innerText = hp + ' / 100 HP';\n    hpBar.style.width = hp + '%';\n  }\n});`
},
{
  id:4, title:"Evolution Check", subtitle:"Detect the evolution threshold",
  badge:"Poke Level 4", goal:"When HP hits 60, change the name to Charmeleon.",
  rules:["Use an if statement to check hp === 60","Change #poke-name innerText","Show a status message too"],
  hints:[{l:"Check hp",c:"if (hp === 60) { ... }"},{l:"Change name",c:"name.innerText = 'Charmeleon';"}],
  blanks:[
    {id:"b1",before:"let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\nconst hpBar  = document.getElementById('hp-bar');\nconst name   = document.getElementById('poke-name');\nconst stage  = document.getElementById('poke-stage');\nconst status = document.getElementById('status-msg');\n\nhpBar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    hpText.innerText = hp + ' / 100 HP';\n    hpBar.style.width = hp + '%';\n\n    if (hp ===",after:") {",ans:"60",size:"sm",ph:"number"},
    {id:"b2",before:"\n      name.",after:" = 'Charmeleon';",ans:"innerText",size:"sm",ph:"property"},
    {id:"b3",before:"\n      stage.innerText = 'Stage 2 of 3';\n      status.",after:" = 'Evolving...';\n    }\n  }\n});",ans:"innerText",size:"sm",ph:"property"}
  ],
  solution:`let hp = 20;\nconst btn    = document.getElementById('feed-btn');\nconst hpText = document.getElementById('hp-text');\nconst hpBar  = document.getElementById('hp-bar');\nconst name   = document.getElementById('poke-name');\nconst stage  = document.getElementById('poke-stage');\nconst status = document.getElementById('status-msg');\n\nhpBar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    hpText.innerText = hp + ' / 100 HP';\n    hpBar.style.width = hp + '%';\n    if (hp === 60) {\n      name.innerText = 'Charmeleon';\n      stage.innerText = 'Stage 2 of 3';\n      status.innerText = 'Evolving...';\n    }\n  }\n});`
},
{
  id:5, title:"Change the Image", subtitle:"Swap the Pokemon sprite on evolution",
  badge:"Poke Level 5", goal:"Change the image src when the Pokemon evolves.",
  rules:["img.src sets the image URL","Change at hp===60 to Charmeleon","Change at hp===100 to Charizard"],
  hints:[{l:"Change image",c:"img.src = 'url';"},{l:"Pokemon DB URL pattern",c:"pokemondb.net/sprites/home/normal/NAME.png"}],
  blanks:[
    {id:"b1",before:"let hp = 20;\nconst btn  = document.getElementById('feed-btn');\nconst txt  = document.getElementById('hp-text');\nconst bar  = document.getElementById('hp-bar');\nconst name = document.getElementById('poke-name');\nconst img  = document.getElementById('poke-img');\nbar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    txt.innerText = hp + ' / 100 HP';\n    bar.style.width = hp + '%';\n    if (hp === 60) {\n      name.innerText = 'Charmeleon';\n      img.",after:" = 'https://img.pokemondb.net/sprites/home/normal/charmeleon.png';",ans:"src",size:"sm",ph:"attribute"},
    {id:"b2",before:"\n    } else if (hp === 100) {\n      name.innerText = 'Charizard';\n      img.src = 'https://img.pokemondb.net/sprites/home/normal/charizard.png';\n      bar.style.",after:" = '#F97316';\n    }\n  }\n});",ans:"background",size:"md",ph:"style prop"}
  ],
  solution:`let hp = 20;\nconst btn  = document.getElementById('feed-btn');\nconst txt  = document.getElementById('hp-text');\nconst bar  = document.getElementById('hp-bar');\nconst name = document.getElementById('poke-name');\nconst img  = document.getElementById('poke-img');\nbar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    txt.innerText = hp + ' / 100 HP';\n    bar.style.width = hp + '%';\n    if (hp === 60) {\n      name.innerText = 'Charmeleon';\n      img.src = 'https://img.pokemondb.net/sprites/home/normal/charmeleon.png';\n    } else if (hp === 100) {\n      name.innerText = 'Charizard';\n      img.src = 'https://img.pokemondb.net/sprites/home/normal/charizard.png';\n      bar.style.background = '#F97316';\n    }\n  }\n});`
},
{
  id:6, title:"Full Game + Popup", subtitle:"Add the evolution popup notification",
  badge:"Poke Level 6 · Master", goal:"Trigger the evolution popup with image, name, and message on evolution.",
  rules:["Call showEvoPopup(name, img, msg) on evolution","showEvoPopup is already defined in the page","Build the full game combining all previous steps"],
  hints:[{l:"Call popup at 60 HP",c:"showEvoPopup('Charmeleon', charmeleon_url, 'msg')"},{l:"Call popup at 100 HP",c:"showEvoPopup('Charizard', charizard_url, 'msg')"}],
  blanks:[
    {id:"b1",before:"let hp = 20;\nconst IMGS = {\n  charmander: 'https://img.pokemondb.net/sprites/home/normal/charmander.png',\n  charmeleon: 'https://img.pokemondb.net/sprites/home/normal/charmeleon.png',\n  charizard:  'https://img.pokemondb.net/sprites/home/normal/charizard.png'\n};\nconst btn  = document.getElementById('feed-btn');\nconst txt  = document.getElementById('hp-text');\nconst bar  = document.getElementById('hp-bar');\nconst name = document.getElementById('poke-name');\nconst img  = document.getElementById('poke-img');\nconst stg  = document.getElementById('poke-stage');\nbar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    txt.innerText = hp + ' / 100 HP';\n    bar.style.width = hp + '%';\n    if (hp === 60) {\n      name.innerText = 'Charmeleon'; stg.innerText = 'Stage 2 of 3';\n      img.src = IMGS.charmeleon;\n      ",after:"('Charmeleon', IMGS.charmeleon, 'Charmeleon appeared!');",ans:"showEvoPopup",size:"lg",ph:"function name"},
    {id:"b2",before:"\n    } else if (hp === 100) {\n      name.innerText = 'Charizard'; stg.innerText = 'Stage 3 of 3';\n      img.src = IMGS.charizard; bar.style.background = '#F97316';\n      ",after:"('Charizard', IMGS.charizard, 'Fully evolved! Maximum power!');\n    }\n  }\n});",ans:"showEvoPopup",size:"lg",ph:"function name"}
  ],
  solution:`let hp = 20;\nconst IMGS = {\n  charmander: 'https://img.pokemondb.net/sprites/home/normal/charmander.png',\n  charmeleon: 'https://img.pokemondb.net/sprites/home/normal/charmeleon.png',\n  charizard:  'https://img.pokemondb.net/sprites/home/normal/charizard.png'\n};\nconst btn  = document.getElementById('feed-btn');\nconst txt  = document.getElementById('hp-text');\nconst bar  = document.getElementById('hp-bar');\nconst name = document.getElementById('poke-name');\nconst img  = document.getElementById('poke-img');\nconst stg  = document.getElementById('poke-stage');\nbar.style.width = '20%';\n\nbtn.addEventListener('click', () => {\n  if (hp < 100) {\n    hp += 10;\n    txt.innerText = hp + ' / 100 HP';\n    bar.style.width = hp + '%';\n    if (hp === 60) {\n      name.innerText = 'Charmeleon'; stg.innerText = 'Stage 2 of 3';\n      img.src = IMGS.charmeleon;\n      showEvoPopup('Charmeleon', IMGS.charmeleon, 'Charmeleon appeared!');\n    } else if (hp === 100) {\n      name.innerText = 'Charizard'; stg.innerText = 'Stage 3 of 3';\n      img.src = IMGS.charizard; bar.style.background = '#F97316';\n      showEvoPopup('Charizard', IMGS.charizard, 'Fully evolved! Maximum power!');\n    }\n  }\n});`
}
];
