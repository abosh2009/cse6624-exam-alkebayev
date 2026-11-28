// CSE6624 | Abilkhair Alkebayev | 93 | niche-2

const PLANNER_KEY = "cse6624-niche2-93-sessions";

const starterSessions = [
  { id: 1, workout: "Squat + bench (5x5)", day: "Monday", type: "strength", done: false },
  { id: 2, workout: "Campus 5 km run", day: "Wednesday", type: "cardio", done: false },
  { id: 3, workout: "Hip and back stretch", day: "Friday", type: "mobility", done: true }
];

let sessions = loadSessions();
let activeType = "all";
let searchText = "";

// load and save the list
function loadSessions() {
  try {
    const saved = localStorage.getItem(PLANNER_KEY);
    return saved ? JSON.parse(saved) : starterSessions.slice();
  } catch (err) {
    console.warn("Could not read localStorage, using starter list", err);
    return starterSessions.slice();
  }
}

function saveSessions() {
  try {
    localStorage.setItem(PLANNER_KEY, JSON.stringify(sessions));
  } catch (err) {
    console.warn("Could not save to localStorage", err);
  }
}

function buildSessionItem(session) {
  const li = document.createElement("li");
  li.className = "list-group-item fc-session" + (session.done ? " is-done" : "");
  li.dataset.id = session.id;

  const check = document.createElement("input");
  check.type = "checkbox";
  check.className = "form-check-input mt-0";
  check.checked = session.done;
  check.id = "fcDone" + session.id;
  check.dataset.action = "toggle";

  const label = document.createElement("label");
  label.className = "flex-grow-1 fc-session-title";
  label.htmlFor = check.id;
  label.textContent = session.workout + " (" + session.day + ")";

  const badge = document.createElement("span");
  badge.className = "badge fc-badge-" + session.type;
  badge.textContent = session.type;

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn btn-sm btn-outline-danger";
  removeBtn.textContent = "Remove";
  removeBtn.setAttribute("aria-label", "Remove " + session.workout);
  removeBtn.dataset.action = "remove";

  li.append(check, label, badge, removeBtn);
  return li;
}

function matchesFilter(session) {
  const typeOk = activeType === "all" || session.type === activeType;
  const textOk = session.workout.toLowerCase().includes(searchText);
  return typeOk && textOk;
}

// draw the list again
function renderSessions() {
  const list = document.getElementById("fcSessionList");
  list.innerHTML = "";

  const visible = sessions.filter(matchesFilter);
  visible.forEach(function (s) {
    list.appendChild(buildSessionItem(s));
  });

  document.getElementById("fcEmpty").classList.toggle("d-none", visible.length > 0);

  const doneCount = sessions.filter(function (s) { return s.done; }).length;
  const percent = sessions.length ? Math.round(doneCount / sessions.length * 100) : 0;
  document.getElementById("fcProgress").textContent =
    "Done this week: " + doneCount + " of " + sessions.length + " sessions (" + percent + "%)";
  document.getElementById("fcProgressBar").style.width = percent + "%";
  document.getElementById("fcProgressWrap").setAttribute("aria-valuenow", percent);
}

function addSession(workout, day, type) {
  sessions.push({ id: Date.now(), workout: workout, day: day, type: type, done: false });
  saveSessions();
  renderSessions();
}

function toggleSession(id) {
  const session = sessions.find(function (s) { return s.id === id; });
  if (session) session.done = !session.done;
  saveSessions();
  renderSessions();
}

function removeSession(id) {
  sessions = sessions.filter(function (s) { return s.id !== id; });
  saveSessions();
  renderSessions();
}

function clearFinished() {
  sessions = sessions.filter(function (s) { return !s.done; });
  saveSessions();
  renderSessions();
}

function setupPlanner() {
  const form = document.getElementById("fcSessionForm");
  const workoutInput = document.getElementById("fcWorkout");
  if (!form || !workoutInput || !document.getElementById("fcSessionList")) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const workout = workoutInput.value.trim();
    if (workout === "") {
      workoutInput.classList.add("is-invalid");
      workoutInput.focus();
      return;
    }
    workoutInput.classList.remove("is-invalid");
    addSession(workout, document.getElementById("fcDay").value, document.getElementById("fcType").value);
    form.reset();
    workoutInput.focus();
  });

  document.getElementById("fcSessionList").addEventListener("click", function (e) {
    const action = e.target.dataset.action;
    if (!action) return;
    const id = Number(e.target.closest("li").dataset.id);
    if (action === "toggle") toggleSession(id);
    if (action === "remove") removeSession(id);
  });

  document.getElementById("fcSearch").addEventListener("input", function (e) {
    searchText = e.target.value.trim().toLowerCase();
    renderSessions();
  });

  document.getElementById("fcTypeFilter").addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;
    activeType = btn.dataset.type;
    this.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });
    renderSessions();
  });

  document.getElementById("fcClearDone").addEventListener("click", clearFinished);

  renderSessions();
}

setupPlanner();
