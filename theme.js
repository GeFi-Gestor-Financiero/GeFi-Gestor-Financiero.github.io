(() => {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "gefi-presentation-theme";
  let choice;
  try { choice = localStorage.getItem(key); } catch {}

  function apply() {
    const dark = choice === "dark" || (choice !== "light" && system.matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    const label = dark ? "Activar modo claro" : "Activar modo oscuro";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.firstElementChild.textContent = dark ? "☀" : "☾";
  }

  apply();
  system.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    apply();
    button.hidden = false;
    button.addEventListener("click", () => {
      choice = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(key, choice); } catch {}
      apply();
    });
  });
})();
