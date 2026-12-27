/* draft-gaeul-score · Swiss Urtext edition — 작은 상호작용만.
   · 모바일 메뉴: 바깥 클릭·링크 클릭에 닫기
   · Famiglia 탭 전환
   · 「An die Freude」 총보 두 번 눌러 확대 */
(function () {
  // 모바일 메뉴
  document.addEventListener("click", function (e) {
    document.querySelectorAll("details.mobmenu[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.open = false;
    });
    document.querySelectorAll("details.prodmenu[open], details.langmenu[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.open = false;
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll("details.mobmenu[open], details.prodmenu[open], details.langmenu[open]").forEach(function (d) {
      d.open = false;
      var s = d.querySelector("summary");
      if (s) s.focus();
    });
  });
  document.querySelectorAll(".mobmenu .mobpanel a").forEach(function (a) {
    a.addEventListener("click", function () {
      var d = a.closest("details");
      if (d) d.open = false;
    });
  });

  // 데스크톱 제품 메뉴: 마우스를 올리면 열고, 벗어나면 잠시 뒤 닫는다
  var hoverable = window.matchMedia && window.matchMedia("(min-width:861px) and (hover:hover)").matches;
  document.querySelectorAll("details.prodmenu").forEach(function (d) {
    var timer = null;
    if (hoverable) {
      d.addEventListener("mouseenter", function () {
        clearTimeout(timer);
        d.open = true;
      });
      d.addEventListener("mouseleave", function () {
        clearTimeout(timer);
        timer = setTimeout(function () { d.open = false; }, 180);
      });
    }
    d.querySelectorAll(".prodpanel a").forEach(function (a) {
      a.addEventListener("click", function () { d.open = false; });
    });
  });

  // Famiglia 탭
  var tabs = document.querySelectorAll(".tabs .tab-btn");
  if (tabs.length) {
    tabs.forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".tabs .tab-btn").forEach(function (x) {
          x.classList.remove("on");
          x.setAttribute("aria-selected", "false");
        });
        document.querySelectorAll(".panel").forEach(function (x) {
          x.classList.remove("on");
        });
        b.classList.add("on");
        b.setAttribute("aria-selected", "true");
        var p = document.querySelector('.panel[data-p="' + b.dataset.t + '"]');
        if (p) p.classList.add("on");
      });
    });
  }

  // 총보 확대 (두 번 누르기 / 두 번 탭)
  var score = document.querySelector(".fv2 .score");
  if (score) {
    var zoom = false;
    var apply = function () {
      score.style.width = zoom ? "185%" : "100%";
    };
    score.addEventListener("dblclick", function () {
      zoom = !zoom;
      apply();
    });
    score.addEventListener("touchend", (function () {
      var last = 0;
      return function (ev) {
        var now = Date.now();
        if (now - last < 320) {
          zoom = !zoom;
          apply();
          ev.preventDefault();
        }
        last = now;
      };
    })());
    apply();
  }

  // 랜딩 히어로 캐러셀 (Op. 01–08): 터치 스와이프 · 좌우 화살표 · 01..08 칸
  // 활성 슬라이드는 <a> 라서 누르면 그 앱 페이지로 간다.
  document.querySelectorAll("[data-hero-carousel]").forEach(function (root) {
    var stage = root.querySelector(".hero-stage");
    var track = root.querySelector(".hero-track");
    if (!stage || !track) return;
    var slides = Array.prototype.slice.call(root.querySelectorAll(".hero-slide"));
    var pills = Array.prototype.slice.call(root.querySelectorAll(".hero-pill"));
    var prevBtn = root.querySelector(".hero-arrow-prev");
    var nextBtn = root.querySelector(".hero-arrow-next");
    var capPl = root.querySelector(".hero-pl");
    var capName = root.querySelector(".hero-capname");
    var n = slides.length;
    if (!n) return;
    var cur = 0;

    function render(animate) {
      track.style.transition = animate === false ? "none" : "";
      track.style.transform = "translate3d(" + (-cur * 100) + "%,0,0)";
      slides.forEach(function (s, i) {
        var on = i === cur;
        s.classList.toggle("is-on", on);
        s.setAttribute("aria-hidden", on ? "false" : "true");
        s.tabIndex = on ? 0 : -1;
        if (on) {
          var im = s.querySelector("img");
          if (im && im.getAttribute("loading") === "lazy") im.setAttribute("loading", "eager");
        }
      });
      pills.forEach(function (p, i) {
        var on = i === cur;
        p.classList.toggle("is-on", on);
        p.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var op = slides[cur].getAttribute("data-op") || "";
      var name = slides[cur].getAttribute("data-name") || "";
      if (capPl) capPl.textContent = "PL. " + op;
      if (capName) capName.textContent = name;
      if (prevBtn) { prevBtn.disabled = cur === 0; prevBtn.setAttribute("aria-disabled", cur === 0 ? "true" : "false"); }
      if (nextBtn) { nextBtn.disabled = cur === n - 1; nextBtn.setAttribute("aria-disabled", cur === n - 1 ? "true" : "false"); }
    }

    function go(i) {
      i = Math.max(0, Math.min(n - 1, i));
      if (i === cur) { render(true); return; }
      cur = i;
      render(true);
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { go(cur - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(cur + 1); });
    pills.forEach(function (p) {
      p.addEventListener("click", function () { go(parseInt(p.getAttribute("data-i"), 10) || 0); });
    });

    // 포인터 스와이프 (터치·마우스 드래그·펜). 세로 스크롤은 pan-y 로 양보한다.
    var drag = null;
    var moved = false;

    function onDown(e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest && e.target.closest("button")) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, axis: null };
      moved = false;
    }

    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      var dy = e.clientY - drag.y;
      if (!drag.axis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (drag.axis === "x") {
          root.classList.add("is-dragging");
          try { stage.setPointerCapture(drag.id); } catch (err) {}
        }
      }
      if (drag.axis !== "x") return;
      if (e.cancelable) e.preventDefault();
      var px = dx;
      if ((cur === 0 && px > 0) || (cur === n - 1 && px < 0)) px *= 0.3;
      drag.dx = px;
      if (Math.abs(dx) > 6) moved = true;
      track.style.transition = "none";
      track.style.transform = "translate3d(calc(" + (-cur * 100) + "% + " + px + "px),0,0)";
    }

    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag;
      drag = null;
      root.classList.remove("is-dragging");
      try { if (stage.hasPointerCapture && stage.hasPointerCapture(d.id)) stage.releasePointerCapture(d.id); } catch (err) {}
      if (d.axis !== "x") return;
      var w = stage.getBoundingClientRect().width || 1;
      if (d.dx < -w * 0.16 && cur < n - 1) cur += 1;
      else if (d.dx > w * 0.16 && cur > 0) cur -= 1;
      render(true);
      if (moved) setTimeout(function () { moved = false; }, 80);
    }

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });

    // 스와이프 뒤에 따라오는 클릭은 무시하고, 활성 슬라이드만 링크로 연다.
    root.addEventListener("click", function (e) {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
        return;
      }
      var slide = e.target.closest ? e.target.closest(".hero-slide") : null;
      if (slide && !slide.classList.contains("is-on")) e.preventDefault();
    }, true);

    // 좌우 방향키
    root.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var dir = e.key === "ArrowRight" ? 1 : -1;
      if (i_blocked(dir)) return;
      e.preventDefault();
      go(cur + dir);
      var f = document.activeElement;
      if (f && f.classList && f.classList.contains("hero-pill")) pills[cur].focus();
      else if (f && f.classList && f.classList.contains("hero-slide")) slides[cur].focus();
    });

    function i_blocked(dir) {
      return (dir < 0 && cur === 0) || (dir > 0 && cur === n - 1);
    }

    render(false);
    requestAnimationFrame(function () { track.style.transition = ""; });
    // 화면이 앉은 뒤 나머지 앱 화면도 미리 받아 두어 스와이프할 때 빈칸이 스치지 않게 한다
    setTimeout(function () {
      slides.forEach(function (s) {
        var im = s.querySelector(":scope > img") || s.querySelector("img");
        if (im && im.getAttribute("loading") === "lazy") im.setAttribute("loading", "eager");
      });
    }, 500);
  });
})();
