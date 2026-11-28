// CSE6624 | Abilkhair Alkebayev | 93 | niche-2

const PLAN_KEY = "cse6624-niche2-93-sessions";

function readPlan() {
  try {
    const saved = localStorage.getItem(PLAN_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    return [];
  }
}

function isPlanned(sessions, workout) {
  return sessions.some(function (s) { return s.workout === workout; });
}

function markAdded(btn) {
  btn.textContent = "In planner ✓ · open";
  btn.classList.add("is-added");
}

// "Plan it" adds the program to the planner list
function addToPlanner(btn) {
  const sessions = readPlan();
  const workout = btn.dataset.workout;

  if (isPlanned(sessions, workout)) {
    window.location.href = "planner.html";
    return;
  }

  sessions.push({ id: Date.now(), workout: workout, day: btn.dataset.day, type: btn.dataset.type, done: false });
  try {
    localStorage.setItem(PLAN_KEY, JSON.stringify(sessions));
    markAdded(btn);
    document.getElementById("fcPlanStatus").textContent = workout + " was added to your planner.";
  } catch (err) {
    btn.textContent = "Could not save";
  }
}

function setupPlanButtons() {
  const sessions = readPlan();
  document.querySelectorAll(".fc-plan-btn").forEach(function (btn) {
    if (isPlanned(sessions, btn.dataset.workout)) markAdded(btn);
    btn.addEventListener("click", function () { addToPlanner(btn); });
  });
}

setupPlanButtons();
