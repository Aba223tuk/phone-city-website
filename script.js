/* Phone City — interactions */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Header shadow on scroll ----- */
  var header = document.querySelector(".site-header");
  function onScrollHeader() {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ----- Mobile drawer ----- */
  var toggle = document.querySelector(".nav-toggle");
  var drawer = document.querySelector(".drawer");
  var backdrop = document.querySelector(".drawer-backdrop");

  function setDrawer(open) {
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    if (open) {
      backdrop.hidden = false;
      requestAnimationFrame(function () { backdrop.classList.add("show"); });
      document.body.style.overflow = "hidden";
    } else {
      backdrop.classList.remove("show");
      setTimeout(function () { backdrop.hidden = true; }, 300);
      document.body.style.overflow = "";
    }
  }

  toggle.addEventListener("click", function () {
    setDrawer(!drawer.classList.contains("open"));
  });
  backdrop.addEventListener("click", function () { setDrawer(false); });
  drawer.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setDrawer(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false);
  });

  /* ----- Scroll reveal ----- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ----- Animated counters ----- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (prefersReduced) { el.textContent = target + suffix; return; }
    var start = null;
    var dur = 1200;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ----- Card hover glow follows the pointer ----- */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ----- Open/closed status (store hours: daily 10:00–20:00, NY time) ----- */
  var statusEl = document.querySelector("[data-open-status]");
  var heroOpen = document.querySelector(".hero-open");
  try {
    var nyNow = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
    var mins = nyNow.getHours() * 60 + nyNow.getMinutes();
    var open = mins >= 600 && mins < 1200; // 10:00–20:00
    if (statusEl) {
      statusEl.textContent = open
        ? "Open now · until 8 PM today"
        : "Opens 10 AM · every day 10 AM – 8 PM";
    }
    if (heroOpen && !open) heroOpen.classList.add("closed");
  } catch (e) { /* keep static fallback text */ }

  /* ----- Phone mock clock (desktop hero) ----- */
  var clock = document.querySelector("[data-clock]");
  if (clock) {
    function setClock() {
      var d = new Date();
      var h = d.getHours() % 12 || 12;
      var m = String(d.getMinutes()).padStart(2, "0");
      clock.textContent = h + ":" + m;
    }
    setClock();
    setInterval(setClock, 30000);
  }

  /* ----- Mobile action bar appears after the hero ----- */
  var actionBar = document.querySelector(".action-bar");
  var hero = document.querySelector(".hero");
  if (actionBar && hero && "IntersectionObserver" in window) {
    var aio = new IntersectionObserver(function (entries) {
      actionBar.classList.toggle("show", !entries[0].isIntersecting);
    }, { threshold: 0.25 });
    aio.observe(hero);
  } else if (actionBar) {
    actionBar.classList.add("show");
  }

  /* ----- Active nav link highlight (desktop) ----- */
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-links a");
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    var current = null;
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) current = entry.target.id;
      });
      navLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { nio.observe(s); });
  }

  /* ----- Footer year ----- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
