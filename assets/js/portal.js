(() => {
  const root = document.documentElement;
  const btn = document.getElementById("theme");
  const year = document.getElementById("y");

  if (year) year.textContent = String(new Date().getFullYear());

  const stored = (() => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null;
    }
  })();

  const prefersLight =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;

  const initial = stored || (prefersLight ? "light" : "dark");
  root.dataset.theme = initial;

  const setTheme = (next) => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore
    }
  };

  btn?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    setTheme(next);
  });
})();

