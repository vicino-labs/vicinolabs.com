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
    document.querySelectorAll("details.prodmenu[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.open = false;
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll("details.mobmenu[open], details.prodmenu[open]").forEach(function (d) {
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
})();
