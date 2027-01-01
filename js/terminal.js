/*
 * Small terminal on the home page. Commands print text from the page content.
 * Tab is left alone, so focus is never trapped in the input.
 */
(function () {
  "use strict";

  var log = document.getElementById("terminal-log");
  var form = document.getElementById("terminal-form");
  var input = document.getElementById("terminal-input");
  var chips = document.getElementById("terminal-chips");
  if (!log || !form || !input || !chips) return;

  var history = [];
  var histIndex = -1;
  var projects = (window.PROJECTS || []).filter(function (p) { return p && p.show !== false; });
  var cfg = window.SITE_CONFIG || {};

  var CHIP_COMMANDS = ["help", "about", "projects", "skills", "now", "contact", "clear"];

  function line(text, className) {
    var p = document.createElement("p");
    if (className) p.className = className;
    p.textContent = text;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }

  function linkLine(label, href) {
    var p = document.createElement("p");
    var a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    if (/^https?:/.test(href)) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    p.appendChild(a);
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }

  function help() {
    line("Commands:");
    line("  help       show this list");
    line("  about      who I am");
    line("  projects   selected work");
    line("  skills     tools from the projects");
    line("  now        what I am doing");
    line("  contact    how to reach me");
    line("  clear      clear this screen");
    line("  coffee     a short break");
    line("There is one more command. It starts with sudo.");
  }

  function about() {
    line("Samalani Maluwa, Germiston.");
    line("BSc Applied Mathematics and Computer Science at UNISA.");
    line("Second year in 2026, going into third year in 2027.");
    line("Founder of UniPeers. I learn by building.");
  }

  function listProjects() {
    projects.forEach(function (p) {
      var bit = p.title + " — " + (p.statusNote || p.status);
      if (p.caseStudy) linkLine(bit + " · case study", p.caseStudy);
      else line(bit);
    });
  }

  function skills() {
    line("Frontend: TypeScript, React, Next.js, Vite, Tailwind CSS");
    line("Backend: Python, FastAPI, Supabase, PostgreSQL, Neon Postgres");
    line("AI and messaging: Gemini, Groq, Grok, Twilio WhatsApp");
    line("Delivery: Docker, GitHub Actions, Vercel, Render, Vitest, Playwright");
  }

  function now() {
    line(cfg.status || "Open to internships · 2027");
    line("Studying, and building UniPeers.");
    line("Going into third year in 2027.");
  }

  function contact() {
    (cfg.emails || []).forEach(function (m) { linkLine(m, "mailto:" + m); });
    if (cfg.linkedin) linkLine("LinkedIn", cfg.linkedin);
    if (cfg.github) linkLine("GitHub", cfg.github);
    linkLine("Contact form on this page", "#contact");
  }

  function run(raw) {
    var cmd = String(raw || "").trim().replace(/\s+/g, " ").toLowerCase();
    if (!cmd) return;
    line("visitor@portfolio:~$ " + cmd, "term-cmd");
    history.push(cmd);
    histIndex = history.length;

    if (cmd === "help") help();
    else if (cmd === "about") about();
    else if (cmd === "projects") listProjects();
    else if (cmd === "skills") skills();
    else if (cmd === "now") now();
    else if (cmd === "contact") contact();
    else if (cmd === "clear") log.textContent = "";
    else if (cmd === "coffee") line("Coffee first. Then the next small step.");
    else if (cmd === "sudo hire samalani") {
      line("Permission granted, in this terminal only.");
      line("If you are hiring for 2027, the contact section is the real next step.");
      linkLine("Go to contact", "#contact");
    } else if (cmd === "sudo" || cmd.indexOf("sudo ") === 0) {
      line("This terminal only knows: sudo hire samalani");
    } else {
      line("Unknown command: " + cmd + ". Type help.");
    }
  }

  CHIP_COMMANDS.forEach(function (cmd) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = cmd;
    b.addEventListener("click", function () {
      run(cmd);
      input.focus();
    });
    chips.appendChild(b);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    run(input.value);
    input.value = "";
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") {
      if (!history.length) return;
      e.preventDefault();
      histIndex = Math.max(0, histIndex - 1);
      input.value = history[histIndex] || "";
    } else if (e.key === "ArrowDown") {
      if (!history.length) return;
      e.preventDefault();
      histIndex = Math.min(history.length, histIndex + 1);
      input.value = histIndex === history.length ? "" : history[histIndex];
    }
  });

  line("Samalani's portfolio terminal. Type help, or tap a command.");
})();
