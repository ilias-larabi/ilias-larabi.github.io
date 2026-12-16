/* Runs before first paint so a saved theme does not flash. */
(function () {
  try {
    var t = localStorage.getItem("il_theme");
    if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
  } catch (e) { /* storage can be blocked */ }
})();
