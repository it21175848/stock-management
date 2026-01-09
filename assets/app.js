// Theme (day/night) with persistence
(function initTheme() {
  const saved = localStorage.getItem("theme");
  const theme = saved || "light";
  document.documentElement.setAttribute("data-theme", theme);
})();

function toggleTheme() {
  const current =
    document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
}

// Active link highlight (based on current file)
(function activeNav() {
  const file = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.getAttribute("href") === file) a.classList.add("active");
  });
})();

// Small helper to render dummy tables (optional reuse)
function money(n) {
  return "LKR " + n.toLocaleString("en-LK");
}
