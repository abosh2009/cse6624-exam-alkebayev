// CSE6624 | Abilkhair Alkebayev | 93 | niche-2

const BOOKINGS_KEY = "cse6624-niche2-93-bookings";
const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const CLUB_CLASSES = [
  { id: "mon-1", day: "Monday",    time: "18:00", name: "Strength basics",    type: "strength", coach: "Aruzhan", spots: 12, place: "Sports hall" },
  { id: "mon-2", day: "Monday",    time: "19:30", name: "Core & abs",         type: "mobility", coach: "Madina",  spots: 15, place: "Sports hall" },
  { id: "tue-1", day: "Tuesday",   time: "18:30", name: "Indoor intervals",   type: "cardio",   coach: "Daniyar", spots: 10, place: "Sports hall" },
  { id: "wed-1", day: "Wednesday", time: "18:30", name: "Campus 5 km run",    type: "cardio",   coach: "Daniyar", spots: 25, place: "Main gate" },
  { id: "thu-1", day: "Thursday",  time: "18:00", name: "Upper body",         type: "strength", coach: "Aruzhan", spots: 12, place: "Sports hall" },
  { id: "thu-2", day: "Thursday",  time: "19:30", name: "Yoga for students",  type: "mobility", coach: "Madina",  spots: 15, place: "Sports hall" },
  { id: "fri-1", day: "Friday",    time: "18:00", name: "Deadlift technique", type: "strength", coach: "Aruzhan", spots: 8, place: "Sports hall" },
  { id: "fri-2", day: "Friday",    time: "19:30", name: "Mobility & stretch", type: "mobility", coach: "Madina",  spots: 20, place: "Sports hall" },
  { id: "sat-1", day: "Saturday",  time: "10:00", name: "Hill run (Kok-Tobe)", type: "cardio",  coach: "Daniyar", spots: 12, place: "Main gate → Kok-Tobe" }
];

let myBookings = readBookings();
let scheduleType = "all";

// load and save bookings
function readBookings() {
  try { return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "[]"); }
  catch (e) { return []; }
}

function writeBookings() {
  try { localStorage.setItem(BOOKINGS_KEY, JSON.stringify(myBookings)); }
  catch (e) { console.warn("Could not save bookings", e); }
}

function isBooked(id) { return myBookings.includes(id); }

function findClass(id) {
  return CLUB_CLASSES.find(function (c) { return c.id === id; });
}

function buildClassBlock(item) {
  const booked = isBooked(item.id);
  const free = item.spots - (booked ? 1 : 0);

  const block = document.createElement("article");
  block.className = "fc-class fc-class-" + item.type + (booked ? " is-booked" : "");
  block.dataset.type = item.type;
  block.innerHTML =
    '<span class="fc-time">' + item.time + " · " + item.coach + "</span>" +
    '<span class="fc-name">' + item.name + "</span>" +
    '<span class="fc-place">' + item.place + "</span>" +
    '<span class="fc-spots">' + free + " spots left</span>";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-sm " + (booked ? "btn-warning" : "btn-light");
  btn.textContent = booked ? "Cancel" : "Book";
  btn.dataset.classId = item.id;
  btn.setAttribute("aria-label", (booked ? "Cancel " : "Book ") + item.name + " on " + item.day);
  block.appendChild(btn);
  return block;
}

function renderWeek() {
  const week = document.getElementById("fcWeek");
  week.innerHTML = "";

  WEEK_DAYS.forEach(function (day) {
    const column = document.createElement("section");
    column.className = "fc-day";
    column.setAttribute("aria-label", day);

    const heading = document.createElement("h3");
    heading.textContent = day;
    column.appendChild(heading);

    let shown = 0;
    CLUB_CLASSES.filter(function (c) { return c.day === day; }).forEach(function (c) {
      const block = buildClassBlock(c);
      if (scheduleType !== "all" && c.type !== scheduleType) block.classList.add("is-hidden");
      else shown++;
      column.appendChild(block);
    });
    if (shown === 0) {
      const none = document.createElement("p");
      none.className = "small text-body-secondary mb-0";
      none.textContent = "No classes of this type";
      column.appendChild(none);
    }
    week.appendChild(column);
  });

  renderBookingList();
}

function renderBookingList() {
  const list = document.getElementById("fcBookingList");
  list.innerHTML = "";
  document.getElementById("fcBookingCount").textContent = myBookings.length;

  if (myBookings.length === 0) {
    const li = document.createElement("li");
    li.className = "list-group-item text-body-secondary";
    li.textContent = "No bookings yet. Press “Book” on a class.";
    list.appendChild(li);
    return;
  }

  myBookings.forEach(function (id) {
    const c = findClass(id);
    if (!c) return;
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center gap-2";
    li.innerHTML = "<span><strong>" + c.name + "</strong><br><small>" + c.day + " " + c.time + "</small></span>";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm btn-outline-danger";
    btn.textContent = "Cancel";
    btn.dataset.classId = id;
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function toggleBooking(id) {
  if (isBooked(id)) {
    myBookings = myBookings.filter(function (b) { return b !== id; });
  } else {
    myBookings.push(id);
  }
  writeBookings();
  renderWeek();
}

function setScheduleType(type) {
  scheduleType = type;
  document.querySelectorAll("#fcScheduleFilter button").forEach(function (b) {
    const on = b.dataset.type === type;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on);
  });
  renderWeek();
}

// one click listener for all Book / Cancel buttons
function setupSchedule() {
  if (!document.getElementById("fcWeek") || !document.getElementById("fcBookingList")) return;

  [document.getElementById("fcWeek"), document.getElementById("fcBookingList")].forEach(function (area) {
    area.addEventListener("click", function (e) {
      const id = e.target.dataset.classId;
      if (id) toggleBooking(id);
    });
  });

  document.getElementById("fcScheduleFilter").addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (btn) setScheduleType(btn.dataset.type);
  });

  const fromUrl = new URLSearchParams(window.location.search).get("type");
  setScheduleType(["strength", "cardio", "mobility"].includes(fromUrl) ? fromUrl : "all");
}

setupSchedule();
