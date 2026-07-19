try {
  const theme = window.localStorage.getItem("portfolio-theme");
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  }
} catch {
  // The CSS system preference remains the fallback when storage is unavailable.
}
