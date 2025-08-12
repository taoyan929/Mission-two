console.log("connected🌈")

// ========== DOM references ====== 
// Cache elements that will touch frequently 

const weatherControl = document.getElementById("weatherControl");
const nameInput = document.getElementById("nameInput");
const greetingText = document.getElementById("greetingText");
const encourageText = document.getElementById("encourageText");
const heroVisual = document.getElementById("heroVisual");

// Effect layers (sun / clouds / rain) 
const fxLayer = document.getElementById("fxLayer");
const fxSun = fxLayer ? fxLayer.querySelector (".fx-sun") : null;
const fxClouds = fxLayer ? fxLayer.querySelector('.fx-clouds') : null;
const fxRain   = fxLayer ? fxLayer.querySelector('.fx-rain')   : null;


//  ===========  State =========
// Keep current weather; dufault to what's on < body data-weather>
let currentWeather = document.body.dataset.weather || null;

// ============ Event bindings ==========
// Weather buttons : event delegation on the container 
weatherControl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-weather]");
    if(!btn) return; // Clicked outside buttons

    const weather = btn.dataset.weather;
    if(weather === currentWeather) return; // No-op if already selected

    currentWeather = weather;
    setWeatherButtonState(weather); // aria-pressed update

    // Apply theme + text + (later) visual effects
    applyWeather(weather);
    updateEncourage(weather);
    renderHeroVisual(weather);
    renderFx(weather);
});

//Greeting: update when user confirms iuput (change)
nameInput.addEventListener("input", () => {
    updateGreeting(nameInput.value);
});

// ================= Functions ================
//Toggle the site theme by changing <body data-weather="...">.
// CSS variables switch colors based on this attribute.

function applyWeather(weather){
    document.body.dataset.weather = weather;
}

//Update greeting with time-of-day logic and user's name.
//Demonstrates comparative operators (<) and string handling.

function updateGreeting(name) {
    const trimmed = (name || "").trim() || "friend";
    const hour = new Date().getHours(); 

// comparative operators to choose the time band
    let period = "evening";
    if(hour < 12)  period = "morning";
    else if (hour < 18)  period = "afternoon";

    greetingText.textContent = `Good ${period}, ${trimmed}!`;
}

// Update the encouragement line according to the current weather
// Simple mapping keeps the code tidy

function updateEncourage(weather) {
    const lines = {
        sunny:  'Sun is out — perfect time to build something small!',
        cloudy: 'Soft light, sharp focus. One step at a time.',
        rainy:  'Rainy vibes make great coding BGM. Keep going!'
    };
    encourageText.textContent = lines[weather] || "Have a great day!";
}

//  Visually reflect the selected weather in the hero area.
// Keep it minimal: CSS already styles #heroVisual via data-weather;
// here we can add extra classes if you want richer looks later.

function renderHeroVisual(weather) {
    // Example: ensure hero is reset to rely on CSS. Add hooks later if needed.
  // heroVisual.className = ''; // <- if you decide to toggle extra classes
}

// Keep the pressed state in sync for accessibility

function setWeatherButtonState(weather){
    weatherControl.querySelectorAll("button[data-weather]")
    .forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.weather === weather)));
}

// Master switch for visual effects layer (sun / clouds / rain).
// For now it's only a stub so you can verify the wiring; we will implement
// renderRain / renderClouds with loops next step.

function renderFx(weather) {
    // Hide all and clear previous nodes
    [fxSun, fxClouds, fxRain].forEach(el => {
        if(!el) return;
        el.hidden = true;
        el.innerHTML = ""; //clear any previously generated nodes
    });

// Show target layer; generation will be added later
    if (weather === 'rainy' && fxRain) {
        fxRain.hidden = false;
        renderRain({ count: 90 });     // keep your rain
    } else if (weather === 'cloudy' && fxClouds) {
        fxClouds.hidden = false;
        renderCloudEmojis({ count: 12 }); // emoji clouds
    } else if (weather === 'sunny' && fxSun) {
        fxSun.hidden = false;
        renderSunEmojis({ count: 10 });   // emoji suns
    }
}
//  * Generate N falling drops inside .fx-rain.
//  * Uses transform-only animation for smoothness.

function renderRain({ count = 80 } = {}) {
  const viewW = window.innerWidth;

  for (let i = 0; i < count; i++) {
    const drop = document.createElement('div');
    drop.className = 'drop';

    // Random horizontal position
    drop.style.left = `${Math.random() * viewW}px`;

    // Random length and timing
    const len   = 30 + Math.random() * 60;  // 30–90px
    const dur   = 1.4 + Math.random() * 1.6; // 1.4–3.0s
    const delay = Math.random() * 1.2;       // 0–1.2s

    drop.style.height = `${len}px`;
    drop.style.animationDuration = `${dur}s`;
    drop.style.animationDelay    = `${delay}s`;

    fxRain.appendChild(drop);
  }
}



//  * Render ☁️ sprites that drift across the sky.
//  * Slightly slower and larger than suns; no need to overanimate.

function renderCloudEmojis({ count = 10 } = {}) {
  for (let i = 0; i < count; i++) {
    const sprite = document.createElement('div');
    sprite.className = 'sprite';

    const emoji = document.createElement('span');
    emoji.className = 'emoji';
    emoji.textContent = '☁️';

    // Random cloud vibes
    const top    = 10 + Math.random() * 60;     // 10–70vh
    const size   = 28 + Math.random() * 40;     // 28–68px
    const dur    = 28 + Math.random() * 28;     // 28–56s drift
    const bobDur = 1.6 + Math.random() * 1.2;   // 1.6–2.8s bob (gentle)
    const opac   = 0.6 + Math.random() * 0.3;   // 0.6–0.9

    sprite.style.setProperty('--top', `${top}vh`);
    sprite.style.setProperty('--dur', `${dur}s`);
    sprite.style.animationDelay = `${-Math.random() * dur}s`;
    emoji.style.setProperty('--size', `${size}px`);
    emoji.style.setProperty('--bob', `${bobDur}s`);
    emoji.style.setProperty('--opac', String(opac));

    sprite.appendChild(emoji);
    fxClouds.appendChild(sprite);
  }
}
//   Render several ☀️ sprites that drift right and bob up/down.
//   Each sprite gets randomized top position, size, duration, and bob speed.

function renderSunEmojis({ count = 10 } = {}) {
  for (let i = 0; i < count; i++) {
    // Outer container that drifts horizontally
    const sprite = document.createElement('div');
    sprite.className = 'sprite';

    // Inner emoji that bobs
    const emoji = document.createElement('span');
    emoji.className = 'emoji';
    emoji.textContent = '☀️';

    // Randomize parameters for a lively feel
    const top    = 20 + Math.random() * 60;     // 20–80vh
    const size   = 36 + Math.random() * 28;     // 36–64px
    const dur    = 16 + Math.random() * 16;     // 16–32s drift
    const bobDur = 1.2 + Math.random() * 1.2;   // 1.2–2.4s bob

    // Apply as CSS custom properties
    sprite.style.setProperty('--top', `${top}vh`);
    sprite.style.setProperty('--dur', `${dur}s`);
    sprite.style.animationDelay = `${-Math.random() * dur}s`;
    emoji.style.setProperty('--size', `${size}px`);
    emoji.style.setProperty('--bob', `${bobDur}s`);

    sprite.appendChild(emoji);
    fxSun.appendChild(sprite);
  }
}
/** Helper for effect density */
function isMobile() {
  return window.matchMedia('(max-width: 600px)').matches;
}

//  Initialize the page on first load:
//  - Sync texts with default weather
//  - Sync aria-pressed state
//  - Apply greeting with current input (or "friend")

function init() {
  setWeatherButtonState(currentWeather);
  applyWeather(currentWeather);
  updateEncourage(currentWeather);
  updateGreeting(nameInput.value);
  renderFx(currentWeather); // currently a no-op visual
}

// Run once the DOM is ready (script is deferred, but safe to call)
init();


// ======= To-Do (right card) — Shopping-list style =======

// 1) Select elements
const todoForm  = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList  = document.getElementById('todoList');
const todoStats = document.getElementById('todoStats');

// 2) Data store (array of objects)
const todos = [];       // [{ id:number, text:string, done:boolean }, ...]
let nextId = 1;         // simple incremental id

// 3) Add handler (similar to addItem in shopping list)
todoForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const text = (todoInput.value || '').trim();
  if (!text) return;                      // ignore empty input

  addTodo(text);
  todoForm.reset();                       // clear the input
  todoInput.focus();                      // keep typing fast
});

/**
 * Push a new todo into the array, then re-render.
 */
function addTodo(text){
  const item = { id: nextId++, text, done: false };
  todos.push(item);
  renderTodos();
}

/**
 * Toggle a todo's 'done' state by id, then re-render.
 */
function toggleTodo(id, checked){
  const idx = todos.findIndex(t => t.id === id);
  if (idx !== -1) {
    todos[idx].done = !!checked;
    renderTodos();
  }
}

/**
 * Remove a todo by id, then re-render.
 */
function deleteTodo(id){
  const idx = todos.findIndex(t => t.id === id);
  if (idx !== -1) {
    todos.splice(idx, 1);   // splice
    renderTodos();
  }
}

/**
 * Render the list into <ul>. Uses a loop like your displayListItems().
 * Also updates stats (remaining count) to demonstrate arithmetic/comparative ops.
 */
function renderTodos(){
  // Build HTML using a loop (could also use map/join)
  let html = '';
  for (let i = 0; i < todos.length; i++){
    const t = todos[i];
    html += `
      <li class="todo-item ${t.done ? 'done' : ''}" data-id="${t.id}">
        <label class="todo-row" style="display:flex;align-items:center;gap:10px;flex:1;">
          <input class="todo-check" type="checkbox" ${t.done ? 'checked' : ''} />
          <span class="todo-text">${escapeHtml(t.text)}</span>
        </label>
        <button class="todo-del" aria-label="Delete">✕</button>
      </li>`;
  }
  todoList.innerHTML = html;

  // Update stats (comparative operators demo)
  const remaining = todos.filter(t => !t.done).length;
  todoStats.textContent = remaining === 0
    ? 'All done 🎉'
    : `${remaining} task${remaining > 1 ? 's' : ''} left`;

  // Attach a single delegated listener (so we don't bind per item)
  // If we've already attached it, the presence check prevents duplicates.
  if (!todoList.dataset.bound) {
    todoList.addEventListener('click', onTodoListClick);
    todoList.addEventListener('change', onTodoListChange);
    todoList.dataset.bound = 'true';
  }
}

/**
 * Delegated click handler for delete buttons.
 */
function onTodoListClick(e){
  const li = e.target.closest('li[data-id]');
  if (!li) return;

  if (e.target.matches('.todo-del')) {
    deleteTodo(Number(li.dataset.id));
  }
}

/**
 * Delegated change handler for checkboxes.
 */
function onTodoListChange(e){
  const li = e.target.closest('li[data-id]');
  if (!li) return;

  if (e.target.matches('.todo-check')) {
    toggleTodo(Number(li.dataset.id), e.target.checked);
  }
}

/**
 * Minimal HTML escape to avoid accidental HTML injection via text.
 */
function escapeHtml(str){
  return str.replace(/[&<>"']/g, (ch) =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])
  );
}

// Optionally call once so stats show "0 tasks left" at start.
renderTodos();