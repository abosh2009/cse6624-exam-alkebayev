// CSE6624 | Abilkhair Alkebayev | 93 | niche-2

const THEME_KEY = "cse6624-niche2-93-theme";

function readTheme() {
  try { return localStorage.getItem(THEME_KEY) || "dark"; } catch (e) { return "dark"; }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  document.querySelectorAll(".fc-theme-btn").forEach(function (btn) {
    btn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    btn.setAttribute("aria-pressed", theme === "dark");
  });
}

// dark / light mode, saved in localStorage
function setupThemeToggle() {
  let theme = readTheme();
  applyTheme(theme);
  document.querySelectorAll(".fc-theme-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      applyTheme(theme);
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    });
  });
}

console.log("CSE6624 | Abilkhair Alkebayev | 93 | niche-2");
setupThemeToggle();
