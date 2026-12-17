/* Vicino Labs — 가을이판 (draft-gaeul) 공용 스크립트
   결제 창은 assets/checkout.js 가 따로 맡는다. 여기서는 화면 동작만. */
(function () {
  "use strict";

  /* ── 언어 선택 기억 ─────────────────────────────────────────────── */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[hreflang]");
    if (a) {
      try { localStorage.setItem("vicinolabs-lang", a.getAttribute("hreflang")); } catch (_) { }
    }
  });

  /* ── 머리줄: 스크롤 상태 ────────────────────────────────────────── */
  var lastY = -1;
  function onScroll() {
    var y = window.scrollY || 0;
    if ((y > 8) !== (lastY > 8)) document.body.classList.toggle("scrolled", y > 8);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── details 메뉴: 바깥 클릭·Esc 로 닫기, 하나만 열기 ───────────── */
  var menus = Array.prototype.slice.call(document.querySelectorAll(".langmenu, .mobmenu"));
  document.addEventListener("click", function (e) {
    menus.forEach(function (d) {
      if (d.open && !d.contains(e.target)) d.open = false;
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") menus.forEach(function (d) { d.open = false; });
  });
  menus.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      menus.forEach(function (o) { if (o !== d) o.open = false; });
    });
    d.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { d.open = false; });
    });
  });

  /* ── 스크롤 장면(앱 페이지) ─────────────────────────────────────── */
  Array.prototype.forEach.call(document.querySelectorAll(".pinwrap"), function (w) {
    var scenes = Array.prototype.slice.call(w.querySelectorAll(".scene"));
    var img = w.querySelector(".pinimg");
    var dots = w.querySelector(".dots");
    if (!scenes.length || !dots) return;
    scenes.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      var t = s.querySelector("h2, h3");
      b.setAttribute("aria-label", (t ? t.textContent : "Scene " + (i + 1)).trim());
      b.addEventListener("click", function () {
        var r = w.getBoundingClientRect();
        var top = window.scrollY + r.top;
        var span = w.offsetHeight - window.innerHeight;
        window.scrollTo({ top: top + span * i / Math.max(1, scenes.length - 1), behavior: "smooth" });
      });
      dots.appendChild(b);
    });
    var db = Array.prototype.slice.call(dots.children);
    function upd() {
      var r = w.getBoundingClientRect();
      var span = Math.max(1, w.offsetHeight - window.innerHeight);
      var p = Math.min(1, Math.max(0, -r.top / span));
      var i = Math.round(p * (scenes.length - 1));
      scenes.forEach(function (s, j) { s.classList.toggle("on", j === i); });
      db.forEach(function (b, j) { b.classList.toggle("on", j === i); });
      if (img && scenes[i].dataset.img) img.src = scenes[i].dataset.img;
    }
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
  });

  /* ── 앱 쇼케이스 필터 ───────────────────────────────────────────── */
  var filter = document.querySelector(".dex-filter");
  if (filter) {
    var chips = Array.prototype.slice.call(filter.querySelectorAll(".chip"));
    var cards = Array.prototype.slice.call(document.querySelectorAll(".dexgrid .card"));
    filter.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      var want = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("on", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      cards.forEach(function (card) {
        var show = want === "all" || card.getAttribute("data-cat") === want;
        card.hidden = !show;
      });
    });
  }

  /* ── 나타나기 ───────────────────────────────────────────────────── */
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      "main section > h2, main .sub, .story li, .dexgrid .card, .core > div, .detail > div, " +
      ".plans .plan, .device-shots figure, .fam, .honest, .core-strip");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    Array.prototype.forEach.call(targets, function (el, i) {
      if (el.closest(".pinwrap") || el.closest(".scene")) return;
      el.classList.add("rv");
      el.style.transitionDelay = (Math.min(i, 5) * 40) + "ms";
      io.observe(el);
    });
  }

  /* ── 언어 선택 페이지: 지난번 선택으로 ──────────────────────────── */
  if (document.body.classList.contains("page-chooser")) {
    var saved = null;
    try { saved = localStorage.getItem("vicinolabs-lang"); } catch (_) { }
    if (saved) {
      var card = document.querySelector('.langcard[href="' + saved + '/"]');
      if (card) {
        card.classList.add("on");
        var note = document.querySelector(".ch-note");
        if (note) note.textContent = note.textContent + " · " + saved.toUpperCase();
      }
    }
  }
})();
