const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeStorageKey = "dikairos-theme";

try {
  const savedTheme = localStorage.getItem(themeStorageKey);

  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }
} catch (error) {
  console.warn("Could not load the saved color theme; using the system preference.", error);
}

function updateThemeToggle() {
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : systemTheme.matches;

  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeColor.setAttribute("content", isDark ? "#111111" : "#ffffff");
}

themeToggle.addEventListener("click", () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : systemTheme.matches;

  root.dataset.theme = isDark ? "light" : "dark";

  try {
    localStorage.setItem(themeStorageKey, root.dataset.theme);
  } catch (error) {
    console.warn("Could not save the color theme preference.", error);
  }

  updateThemeToggle();
});

systemTheme.addEventListener("change", () => {
  if (!root.dataset.theme) {
    updateThemeToggle();
  }
});

updateThemeToggle();
