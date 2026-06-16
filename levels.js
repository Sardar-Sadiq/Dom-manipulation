const LEVELS = [
{
  id:1, title:"getElementById", subtitle:"Your first DOM selector",
  badge:"Level 1 · Beginner", goal:"Select an element by ID and show its text in an alert.",
  rules:["Fill in the blank method name","Click Run Code","Then click the button in the output"],
  hints:[{l:"Select by ID",c:"document.getElementById('theId')"},{l:"Read its text",c:"element.innerText"}],
  html:`<p id="msg">Hello DOM!</p>\n<button id="btn">Show Text</button>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}p{font-size:22px;margin-bottom:16px}button{padding:10px 22px;background:#2563EB;color:#fff;border:none;border-radius:6px;font-size:14px;cursor:pointer}`,
  blanks:[
    {id:"b1",before:"const para = document.",after:"('msg');\nconst btn = document.getElementById('btn');\n\nbtn.addEventListener('click',()=>{\n  alert(para.innerText);\n});",ans:"getElementById",size:"md",ph:"method name"}
  ],
  solution:`const para = document.getElementById('msg');\nconst btn = document.getElementById('btn');\n\nbtn.addEventListener('click', () => {\n  alert(para.innerText);\n});`
},
{
  id:2, title:"innerText & innerHTML", subtitle:"Read and write element content",
  badge:"Level 2 · Beginner", goal:"Click the button to change the heading text.",
  rules:["Type the correct property name","Click Run Code","Click 'Change!' in output"],
  hints:[{l:"Change visible text",c:"element.innerText = 'New text';"},{l:"Change HTML content",c:"element.innerHTML = '<b>Bold</b>';"}],
  html:`<h2 id="title">Original Title</h2>\n<button id="btn">Change!</button>`,
  css:`body{font-family:sans-serif;padding:24px;text-align:center;background:#f8fafc}h2{font-size:28px;margin-bottom:20px;color:#111;transition:all .3s}button{padding:10px 22px;background:#7C3AED;color:#fff;border:none;border-radius:6px;font-size:14px;cursor:pointer}`,
  blanks:[
    {id:"b1",before:"const h = document.getElementById('title');\nconst btn = document.getElementById('btn');\n\nbtn.addEventListener('click',()=>{\n  h.",after:" = 'DOM is Powerful!';\n});",ans:"innerText",size:"md",ph:"property"}
  ],
  solution:`const h = document.getElementById('title');\nconst btn = document.getElementById('btn');\n\nbtn.addEventListener('click', () => {\n  h.innerText = 'DOM is Powerful!';\n});`
},
{
  id:3, title:"style property", subtitle:"Change CSS styles with JavaScript",
  badge:"Level 3 · Beginner", goal:"Click the button to turn the box red and make text white.",
  rules:["Two blanks to fill","style.X sets a CSS property","Use camelCase for CSS props"],
  hints:[{l:"Set a color",c:"el.style.color = 'red';"},{l:"Set background",c:"el.style.backgroundColor = '#fff';"}],
  html:`<div id="box">Click to style me!</div>\n<button id="btn">Style It</button>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}#box{padding:30px;font-size:18px;border:2px solid #e5e7eb;border-radius:10px;margin-bottom:16px;text-align:center;transition:all .4s}button{padding:10px 22px;background:#111;color:#fff;border:none;border-radius:6px;cursor:pointer}`,
  blanks:[
    {id:"b1",before:"const box = document.getElementById('box');\nconst btn = document.getElementById('btn');\n\nbtn.addEventListener('click',()=>{\n  box.style.",after:" = '#DC2626';",ans:"backgroundColor",size:"md",ph:"CSS property"},
    {id:"b2",before:"\n  box.style.",after:" = '#fff';\n});",ans:"color",size:"sm",ph:"CSS prop"}
  ],
  solution:`const box = document.getElementById('box');\nconst btn = document.getElementById('btn');\n\nbtn.addEventListener('click', () => {\n  box.style.backgroundColor = '#DC2626';\n  box.style.color = '#fff';\n});`
},
{
  id:4, title:"classList.add & remove", subtitle:"Add and remove CSS classes",
  badge:"Level 4 · Beginner", goal:"Add the 'active' class to the card on click, remove on second click.",
  rules:["Use classList.add() to add","Use classList.remove() to remove","Check the CSS for .active styles"],
  hints:[{l:"Add a class",c:"el.classList.add('active');"},{l:"Remove a class",c:"el.classList.remove('active');"}],
  html:`<div id="card">I am a card</div>\n<button id="add-btn">Add Active</button>\n<button id="rem-btn">Remove Active</button>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc;text-align:center}#card{padding:28px;border:2px solid #e5e7eb;border-radius:10px;margin-bottom:14px;font-size:17px;transition:all .3s}#card.active{background:#ECFDF5;border-color:#10B981;color:#065F46;font-weight:600}button{padding:9px 18px;border:none;border-radius:6px;cursor:pointer;font-size:13px;margin:4px}#add-btn{background:#10B981;color:#fff}#rem-btn{background:#EF4444;color:#fff}`,
  blanks:[
    {id:"b1",before:"const card = document.getElementById('card');\ndocument.getElementById('add-btn').addEventListener('click',()=>{\n  card.classList.",after:"('active');\n});",ans:"add",size:"sm",ph:"method"},
    {id:"b2",before:"\ndocument.getElementById('rem-btn').addEventListener('click',()=>{\n  card.classList.",after:"('active');\n});",ans:"remove",size:"sm",ph:"method"}
  ],
  solution:`const card = document.getElementById('card');\ndocument.getElementById('add-btn').addEventListener('click', () => {\n  card.classList.add('active');\n});\ndocument.getElementById('rem-btn').addEventListener('click', () => {\n  card.classList.remove('active');\n});`
},
{
  id:5, title:"classList.toggle", subtitle:"Toggle classes on and off",
  badge:"Level 5 · Beginner", goal:"One button should toggle the 'dark' class on the box each click.",
  rules:["toggle() adds if missing, removes if present","One method does both add and remove","Check it switches back and forth"],
  hints:[{l:"Toggle a class",c:"el.classList.toggle('dark');"},{l:"Check if has class",c:"el.classList.contains('dark');"}],
  html:`<div id="box">Click button to toggle dark mode</div>\n<button id="btn">Toggle Dark</button>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc;text-align:center}#box{padding:30px;border:2px solid #e5e7eb;border-radius:10px;margin-bottom:14px;font-size:16px;transition:all .3s}#box.dark{background:#111;color:#fff;border-color:#333}button{padding:10px 20px;background:#374151;color:#fff;border:none;border-radius:6px;cursor:pointer}`,
  blanks:[
    {id:"b1",before:"const box = document.getElementById('box');\nconst btn = document.getElementById('btn');\n\nbtn.addEventListener('click',()=>{\n  box.classList.",after:"('dark');\n});",ans:"toggle",size:"sm",ph:"method"}
  ],
  solution:`const box = document.getElementById('box');\nconst btn = document.getElementById('btn');\n\nbtn.addEventListener('click', () => {\n  box.classList.toggle('dark');\n});`
},
{
  id:6, title:"createElement", subtitle:"Build new DOM nodes from scratch",
  badge:"Level 6 · Intermediate", goal:"Each click adds a new list item to the list.",
  rules:["Use document.createElement to make an element","Set its text with innerText","Append it to the list"],
  hints:[{l:"Create element",c:"document.createElement('li')"},{l:"Set text",c:"el.innerText = 'text';"},{l:"Add to parent",c:"parent.appendChild(el);"}],
  html:`<ul id="list"><li>Item 1</li></ul>\n<button id="btn">+ Add Item</button>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}ul{list-style:none;padding:0;margin-bottom:14px}li{padding:10px 14px;background:#fff;border:1px solid #e5e7eb;border-radius:6px;margin-bottom:6px;font-size:14px}button{padding:9px 20px;background:#10B981;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px}`,
  blanks:[
    {id:"b1",before:"const list = document.getElementById('list');\nconst btn = document.getElementById('btn');\nlet n = 2;\nbtn.addEventListener('click',()=>{\n  const li = document.",after:"('li');",ans:"createElement",size:"md",ph:"method"},
    {id:"b2",before:"\n  li.innerText = 'Item ' + n++;\n  list.",after:"(li);\n});",ans:"appendChild",size:"md",ph:"method"}
  ],
  solution:`const list = document.getElementById('list');\nconst btn = document.getElementById('btn');\nlet n = 2;\nbtn.addEventListener('click', () => {\n  const li = document.createElement('li');\n  li.innerText = 'Item ' + n++;\n  list.appendChild(li);\n});`
},
{
  id:7, title:"removeChild & remove", subtitle:"Delete elements from the DOM",
  badge:"Level 7 · Intermediate", goal:"Click a list item to remove it from the list.",
  rules:["Add a click listener to each item","Use .remove() to delete the clicked element","The item should disappear from the page"],
  hints:[{l:"Remove an element",c:"element.remove();"},{l:"Or use parent",c:"parent.removeChild(child);"}],
  html:`<ul id="list">\n  <li>Click to remove me</li>\n  <li>Click to remove me</li>\n  <li>Click to remove me</li>\n</ul>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}ul{list-style:none;padding:0}li{padding:12px 16px;background:#fff;border:1px solid #e5e7eb;border-radius:6px;margin-bottom:6px;cursor:pointer;font-size:14px;transition:all .2s}li:hover{background:#FEF2F2;border-color:#FECACA;color:#DC2626}`,
  blanks:[
    {id:"b1",before:"document.querySelectorAll('#list li').forEach(li=>{\n  li.addEventListener('click',()=>{\n    li.",after:"();\n  });\n});",ans:"remove",size:"sm",ph:"method"}
  ],
  solution:`document.querySelectorAll('#list li').forEach(li => {\n  li.addEventListener('click', () => {\n    li.remove();\n  });\n});`
},
{
  id:8, title:"querySelector", subtitle:"Powerful CSS-style selectors",
  badge:"Level 8 · Intermediate", goal:"Select elements using querySelector and querySelectorAll.",
  rules:["querySelector gets the first match","querySelectorAll gets all matches","Use CSS selector syntax: '#id', '.class', 'tag'"],
  hints:[{l:"First match",c:"document.querySelector('.card')"},{l:"All matches",c:"document.querySelectorAll('li')"}],
  html:`<ul>\n  <li class="item">Apple</li>\n  <li class="item">Banana</li>\n  <li class="item">Cherry</li>\n</ul>\n<button id="btn">Highlight All</button>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}ul{list-style:none;padding:0;margin-bottom:14px}li{padding:10px 14px;border:1px solid #e5e7eb;border-radius:6px;margin-bottom:6px;transition:all .3s}li.lit{background:#FEF9C3;border-color:#FDE047;font-weight:600}button{padding:9px 20px;background:#CA8A04;color:#fff;border:none;border-radius:6px;cursor:pointer}`,
  blanks:[
    {id:"b1",before:"const btn = document.getElementById('btn');\nbtn.addEventListener('click',()=>{\n  const items = document.",after:"('.item');",ans:"querySelectorAll",size:"md",ph:"method"},
    {id:"b2",before:"\n  items.forEach(el=>el.classList.",after:"('lit'));\n});",ans:"add",size:"sm",ph:"method"}
  ],
  solution:`const btn = document.getElementById('btn');\nbtn.addEventListener('click', () => {\n  const items = document.querySelectorAll('.item');\n  items.forEach(el => el.classList.add('lit'));\n});`
},
{
  id:9, title:"input .value", subtitle:"Read what users type",
  badge:"Level 9 · Intermediate", goal:"Show the input's text inside the paragraph when the button is clicked.",
  rules:["input.value gives you the typed text","Use innerText to display it","Try typing something and clicking"],
  hints:[{l:"Get input value",c:"input.value"},{l:"Display it",c:"el.innerText = input.value;"}],
  html:`<input id="field" type="text" placeholder="Type something...">\n<button id="btn">Show</button>\n<p id="output">Your text appears here</p>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}input{padding:9px 14px;border:1px solid #e5e7eb;border-radius:6px;font-size:14px;width:220px;margin-right:8px}button{padding:9px 16px;background:#2563EB;color:#fff;border:none;border-radius:6px;cursor:pointer}p{margin-top:16px;font-size:18px;font-weight:600;color:#111}`,
  blanks:[
    {id:"b1",before:"const field = document.getElementById('field');\nconst btn = document.getElementById('btn');\nconst out = document.getElementById('output');\n\nbtn.addEventListener('click',()=>{\n  out.innerText = field.",after:";\n});",ans:"value",size:"sm",ph:"property"}
  ],
  solution:`const field = document.getElementById('field');\nconst btn = document.getElementById('btn');\nconst out = document.getElementById('output');\n\nbtn.addEventListener('click', () => {\n  out.innerText = field.value;\n});`
},
{
  id:10, title:"addEventListener — input event", subtitle:"React as the user types",
  badge:"Level 10 · Intermediate", goal:"Update the preview live as the user types in the input.",
  rules:["Use the 'input' event (not 'click')","It fires on every keystroke","Show the value in the preview instantly"],
  hints:[{l:"Input event",c:"el.addEventListener('input', fn)"},{l:"Live update",c:"preview.innerText = field.value;"}],
  html:`<input id="field" type="text" placeholder="Start typing...">\n<h2 id="preview">Your preview</h2>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}input{padding:10px 14px;border:1px solid #e5e7eb;border-radius:6px;font-size:15px;width:100%;margin-bottom:16px}h2{font-size:28px;color:#111;min-height:40px;transition:all .2s}`,
  blanks:[
    {id:"b1",before:"const field = document.getElementById('field');\nconst preview = document.getElementById('preview');\n\nfield.addEventListener('",after:"',()=>{\n  preview.innerText = field.value;\n});",ans:"input",size:"sm",ph:"event name"}
  ],
  solution:`const field = document.getElementById('field');\nconst preview = document.getElementById('preview');\n\nfield.addEventListener('input', () => {\n  preview.innerText = field.value;\n});`
},
{
  id:11, title:"setAttribute & getAttribute", subtitle:"Read and write HTML attributes",
  badge:"Level 11 · Intermediate", goal:"Click the button to change the link's href and display its new URL.",
  rules:["setAttribute sets any attribute","getAttribute reads an attribute","Check the anchor tag changes its destination"],
  hints:[{l:"Set attribute",c:"el.setAttribute('href','https://...')"},{l:"Get attribute",c:"el.getAttribute('href')"}],
  html:`<a id="link" href="https://google.com" target="_blank">Open Link</a>\n<button id="btn">Change Link</button>\n<p id="info"></p>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}a{display:inline-block;padding:10px 20px;background:#2563EB;color:#fff;text-decoration:none;border-radius:6px;margin-bottom:14px}button{padding:9px 16px;background:#111;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:8px}p{margin-top:12px;font-size:13px;color:#6B7280}`,
  blanks:[
    {id:"b1",before:"const link = document.getElementById('link');\nconst btn  = document.getElementById('btn');\nconst info = document.getElementById('info');\n\nbtn.addEventListener('click',()=>{\n  link.",after:"('href','https://github.com');",ans:"setAttribute",size:"md",ph:"method"},
    {id:"b2",before:"\n  info.innerText = 'Now points to: ' + link.",after:"('href');\n});",ans:"getAttribute",size:"md",ph:"method"}
  ],
  solution:`const link = document.getElementById('link');\nconst btn  = document.getElementById('btn');\nconst info = document.getElementById('info');\n\nbtn.addEventListener('click', () => {\n  link.setAttribute('href', 'https://github.com');\n  info.innerText = 'Now points to: ' + link.getAttribute('href');\n});`
},
{
  id:12, title:"parentElement & children", subtitle:"Navigate the DOM tree",
  badge:"Level 12 · Advanced", goal:"Click a child to highlight its parent container.",
  rules:["parentElement goes up one level","children gives child elements","Traverse up the tree with .parentElement"],
  hints:[{l:"Go to parent",c:"el.parentElement"},{l:"Get all children",c:"parent.children"}],
  html:`<div id="container">\n  <p class="child">Child One</p>\n  <p class="child">Child Two</p>\n  <p class="child">Child Three</p>\n</div>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}#container{padding:16px;border:2px solid #e5e7eb;border-radius:10px;transition:all .3s}#container.lit{border-color:#F59E0B;background:#FFFBEB}.child{padding:10px;margin:6px 0;border:1px solid #e5e7eb;border-radius:6px;cursor:pointer;transition:all .2s}.child:hover{background:#f3f4f6}`,
  blanks:[
    {id:"b1",before:"document.querySelectorAll('.child').forEach(p=>{\n  p.addEventListener('click',()=>{\n    p.",after:".classList.toggle('lit');\n  });\n});",ans:"parentElement",size:"md",ph:"property"}
  ],
  solution:`document.querySelectorAll('.child').forEach(p => {\n  p.addEventListener('click', () => {\n    p.parentElement.classList.toggle('lit');\n  });\n});`
},
{
  id:13, title:"mouseover & mouseout", subtitle:"Hover events and interaction",
  badge:"Level 13 · Advanced", goal:"Change the card background on hover, restore it on mouse out.",
  rules:["mouseover fires when mouse enters","mouseout fires when mouse leaves","These work without clicking"],
  hints:[{l:"Mouse enter",c:"el.addEventListener('mouseover', fn)"},{l:"Mouse leave",c:"el.addEventListener('mouseout', fn)"}],
  html:`<div id="card">Hover over me!</div>`,
  css:`body{font-family:sans-serif;padding:40px;background:#f8fafc;display:flex;justify-content:center}#card{padding:40px 60px;border:2px solid #e5e7eb;border-radius:12px;font-size:18px;font-weight:500;cursor:default;transition:all .25s;background:#fff;text-align:center}`,
  blanks:[
    {id:"b1",before:"const card = document.getElementById('card');\n\ncard.addEventListener('",after:"',()=>{\n  card.style.background='#EEF2FF';\n  card.style.borderColor='#6366F1';\n  card.innerText='You are hovering!';\n});",ans:"mouseover",size:"md",ph:"event"},
    {id:"b2",before:"\ncard.addEventListener('",after:"',()=>{\n  card.style.background='#fff';\n  card.style.borderColor='#e5e7eb';\n  card.innerText='Hover over me!';\n});",ans:"mouseout",size:"md",ph:"event"}
  ],
  solution:`const card = document.getElementById('card');\n\ncard.addEventListener('mouseover', () => {\n  card.style.background = '#EEF2FF';\n  card.style.borderColor = '#6366F1';\n  card.innerText = 'You are hovering!';\n});\n\ncard.addEventListener('mouseout', () => {\n  card.style.background = '#fff';\n  card.style.borderColor = '#e5e7eb';\n  card.innerText = 'Hover over me!';\n});`
},
{
  id:14, title:"cloneNode", subtitle:"Duplicate existing elements",
  badge:"Level 14 · Advanced", goal:"Clone the template card and append copies to the list on each click.",
  rules:["cloneNode(true) copies element AND its children","Append the clone to a parent","Each click should add a new copy"],
  hints:[{l:"Clone with children",c:"el.cloneNode(true)"},{l:"Append clone",c:"parent.appendChild(clone);"}],
  html:`<div id="template" class="card">I am a card template</div>\n<div id="list"></div>\n<button id="btn">Clone Card</button>`,
  css:`body{font-family:sans-serif;padding:24px;background:#f8fafc}.card{padding:16px 20px;border:1px solid #e5e7eb;border-radius:8px;margin-bottom:8px;background:#fff;font-size:14px}button{padding:9px 18px;background:#7C3AED;color:#fff;border:none;border-radius:6px;cursor:pointer}`,
  blanks:[
    {id:"b1",before:"const tmpl = document.getElementById('template');\nconst list = document.getElementById('list');\nconst btn  = document.getElementById('btn');\n\nbtn.addEventListener('click',()=>{\n  const clone = tmpl.",after:"(true);",ans:"cloneNode",size:"md",ph:"method"},
    {id:"b2",before:"\n  list.",after:"(clone);\n});",ans:"appendChild",size:"sm",ph:"method"}
  ],
  solution:`const tmpl = document.getElementById('template');\nconst list = document.getElementById('list');\nconst btn  = document.getElementById('btn');\n\nbtn.addEventListener('click', () => {\n  const clone = tmpl.cloneNode(true);\n  list.appendChild(clone);\n});`
},
{
  id:15, title:"Todo List — Capstone", subtitle:"Build a full mini-app with DOM",
  badge:"Level 15 · Capstone", goal:"Build a working todo list — add items and remove them by clicking.",
  rules:["Type in the input, click Add","A new todo item appears in the list","Click any item to mark/delete it"],
  hints:[{l:"Create & append",c:"parent.appendChild(createElement('li'))"},{l:"Get input text",c:"input.value"},{l:"Remove on click",c:"li.addEventListener('click', ()=>li.remove())"}],
  html:`<div class="app">\n  <h3>My Todos</h3>\n  <div class="row">\n    <input id="field" placeholder="Add a todo...">\n    <button id="btn">Add</button>\n  </div>\n  <ul id="list"></ul>\n</div>`,
  css:`body{font-family:sans-serif;padding:30px;background:#f8fafc;display:flex;justify-content:center}.app{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:24px;width:320px}h3{font-size:18px;font-weight:600;margin-bottom:16px}.row{display:flex;gap:8px;margin-bottom:14px}input{flex:1;padding:8px 12px;border:1px solid #e5e7eb;border-radius:6px;font-size:13px}button{padding:8px 14px;background:#111;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px}ul{list-style:none;padding:0}li{padding:9px 12px;border:1px solid #e5e7eb;border-radius:6px;margin-bottom:6px;font-size:13px;cursor:pointer;transition:all .2s}li:hover{background:#FEF2F2;border-color:#FECACA;text-decoration:line-through;color:#9CA3AF}`,
  blanks:[
    {id:"b1",before:"const field = document.getElementById('field');\nconst btn   = document.getElementById('btn');\nconst list  = document.getElementById('list');\n\nbtn.addEventListener('click',()=>{\n  if(!field.value.trim()) return;\n  const li = document.",after:"('li');",ans:"createElement",size:"md",ph:"method"},
    {id:"b2",before:"\n  li.innerText = field.",after:";",ans:"value",size:"sm",ph:"property"},
    {id:"b3",before:"\n  li.addEventListener('click',()=>li.",after:"());",ans:"remove",size:"sm",ph:"method"},
    {id:"b4",before:"\n  list.",after:"(li);\n  field.value='';\n});",ans:"appendChild",size:"sm",ph:"method"}
  ],
  solution:`const field = document.getElementById('field');\nconst btn   = document.getElementById('btn');\nconst list  = document.getElementById('list');\n\nbtn.addEventListener('click', () => {\n  if (!field.value.trim()) return;\n  const li = document.createElement('li');\n  li.innerText = field.value;\n  li.addEventListener('click', () => li.remove());\n  list.appendChild(li);\n  field.value = '';\n});`
}
];
