/* Theme toggle for the case-study pages. */
(function () {
  "use strict";
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function apply(theme, save) {
    root.setAttribute("data-theme", theme);
    btn.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " theme");
    if (save) { try { localStorage.setItem("theme", theme); } catch (e) {} }
  }

  apply(root.getAttribute("data-theme") === "light" ? "light" : "dark", false);
  btn.addEventListener("click", function () {
    apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });
})();
