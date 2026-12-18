/* Vicino Labs — 가을이판 3번 (draft-gaeul-stage) 공용 스크립트 · Concept 3 Editorial Stage-Prep Timeline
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

  /* ── Famiglia: 누구에게나 쓰이는 모습 탭 ─────────────────────────── */
  Array.prototype.forEach.call(document.querySelectorAll(".tabs"), function (tabs) {
    var btns = Array.prototype.slice.call(tabs.querySelectorAll("button[data-t]"));
    if (!btns.length) return;
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var key = b.getAttribute("data-t");
        btns.forEach(function (x) {
          var on = x === b;
          x.classList.toggle("on", on);
          x.setAttribute("aria-selected", on ? "true" : "false");
        });
        Array.prototype.forEach.call(document.querySelectorAll(".panel[data-p]"), function (p) {
          p.classList.toggle("on", p.getAttribute("data-p") === key);
        });
      });
    });
  });

  /* ── 나타나기 ───────────────────────────────────────────────────── */
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      "main .sec-head, .tl-head, .story-head, .apps-head, .stage, .story-plate, .story-grid li, .acard, " +
      ".family-main, .identity-card, .band-main, .band-side, .dock-app, .conv .cta, " +
      ".core-strip, .statline, .fcard, .showcase, .gal, .plan, .faq-list details, " +
      ".fam-panel, .ens-app, .move, .rowapp, .fam-cards .fcard, .fv2 .sheet"
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.05 });
    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add("rv");
      el.style.transitionDelay = (Math.min(i, 4) * 45) + "ms";
      io.observe(el);
    });
  }

  /* ── 언어 선택 페이지: 지난번 선택 강조 ──────────────────────────── */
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
