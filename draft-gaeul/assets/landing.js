/* Vicino Labs — 가을이판 3+2+1 합체판 랜딩 상호작용
   진짜 Web Audio 로 조율·건반·메트로놈을 울리고, 악보를 3D 로 넘긴다.
   외부 음원 파일 없음. 앱 페이지에서는 이 파일을 불러오지 않는다. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 공용 AudioContext — 첫 사용자 동작에서 만든다 ─────────────────── */
  var ac = null;
  function audio() {
    if (!ac) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
    }
    if (ac.state === "suspended") { try { ac.resume(); } catch (_) { } }
    return ac;
  }

  /* ── 스크롤 등장 ───────────────────────────────────────────────────── */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".rail-head, .rail-stop, .studio-head, .console, .eco-head, .eco .dex-filter, " +
      ".finale-copy, .finale-device, .finale-identity, .stage-door, .dock-wrap");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add("rv");
      el.style.transitionDelay = (Math.min(i % 4, 3) * 50) + "ms";
      io.observe(el);
    });
  }

  /* ── 조율: A4 415–466 Hz 다이얼과 기준음 ───────────────────────────── */
  var tuning = 442;
  var tuningRange = document.querySelector("[data-tuner-range]");
  var tuningOut = document.querySelector("[data-tuner-out]");
  var tuningKnob = document.querySelector("[data-tuner-knob]");
  var toneBtn = document.querySelector("[data-tone-toggle]");
  var toneOsc = null, toneGain = null, toneOn = false;

  function renderTuning() {
    if (tuningOut) tuningOut.textContent = tuning.toFixed(1);
    if (tuningRange) {
      tuningRange.value = String(tuning);
      tuningRange.setAttribute("aria-valuetext", tuning.toFixed(1) + " Hz");
    }
    if (tuningKnob) {
      var t = (tuning - 415) / (466 - 415);
      tuningKnob.style.setProperty("--ang", (-135 + t * 270).toFixed(1) + "deg");
    }
    if (toneOn && toneOsc && ac) {
      try { toneOsc.frequency.setTargetAtTime(tuning, ac.currentTime, 0.02); }
      catch (_) { toneOsc.frequency.value = tuning; }
    }
  }
  function setTuning(v) {
    v = Math.max(415, Math.min(466, v));
    tuning = Math.round(v * 2) / 2;
    renderTuning();
  }
  if (tuningRange) {
    tuningRange.addEventListener("input", function () { setTuning(parseFloat(tuningRange.value) || 442); });
  }
  if (tuningKnob) {
    var drag = null;
    tuningKnob.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      drag = { x: e.clientX, y: e.clientY, v: tuning, id: e.pointerId };
      try { tuningKnob.setPointerCapture(e.pointerId); } catch (_) { }
    });
    tuningKnob.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var delta = (drag.x - e.clientX) + (drag.y - e.clientY);
      setTuning(drag.v + delta * 0.25);
    });
    function endDrag(e) {
      if (drag && e.pointerId === drag.id) drag = null;
    }
    tuningKnob.addEventListener("pointerup", endDrag);
    tuningKnob.addEventListener("pointercancel", endDrag);
  }
  function toneStart() {
    var c = audio(); if (!c) return;
    toneOsc = c.createOscillator();
    toneGain = c.createGain();
    toneOsc.type = "sine";
    toneOsc.frequency.value = tuning;
    toneGain.gain.setValueAtTime(0.0001, c.currentTime);
    toneGain.gain.exponentialRampToValueAtTime(0.2, c.currentTime + 0.04);
    toneOsc.connect(toneGain);
    toneGain.connect(c.destination);
    toneOsc.start();
    toneOn = true;
    if (toneBtn) {
      toneBtn.setAttribute("aria-pressed", "true");
      toneBtn.textContent = toneBtn.getAttribute("data-off-label") || "Stop";
    }
  }
  function toneStop() {
    if (toneOsc && ac) {
      var now = ac.currentTime, osc = toneOsc, g = toneGain;
      try {
        g.gain.cancelScheduledValues(now);
        g.gain.setTargetAtTime(0.0001, now, 0.02);
        osc.stop(now + 0.09);
      } catch (_) { }
    }
    toneOsc = null; toneGain = null; toneOn = false;
    if (toneBtn) {
      toneBtn.setAttribute("aria-pressed", "false");
      toneBtn.textContent = toneBtn.getAttribute("data-on-label") || "Play";
    }
  }
  if (toneBtn) toneBtn.addEventListener("click", function () { if (toneOn) toneStop(); else toneStart(); });

  /* ── 건반: 한 옥타브, 현재 조율(A4)에 맞춰 울린다 ──────────────────── */
  var kb = document.querySelector("[data-kb]");
  if (kb) {
    var keyMap = {};
    Array.prototype.forEach.call(kb.querySelectorAll(".key"), function (k) {
      var semi = parseInt(k.getAttribute("data-semi"), 10) || 0;
      var code = (k.getAttribute("data-key") || "").toLowerCase();
      if (code) keyMap[code] = { el: k, semi: semi };
      function press(e) {
        if (e.type === "pointerdown") {
          e.preventDefault();
          try { k.setPointerCapture(e.pointerId); } catch (_) { }
        }
        if (k.classList.contains("down")) return;
        k.classList.add("down");
        playKey(semi);
      }
      function release() { k.classList.remove("down"); }
      k.addEventListener("pointerdown", press);
      k.addEventListener("pointerup", release);
      k.addEventListener("pointercancel", release);
      k.addEventListener("pointerleave", release);
      k.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    });

    function playKey(semi) {
      var c = audio(); if (!c) return;
      var freq = tuning * Math.pow(2, semi / 12);
      var now = c.currentTime;
      var out = c.createGain();
      out.gain.setValueAtTime(0.0001, now);
      out.gain.exponentialRampToValueAtTime(0.26, now + 0.012);
      out.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
      out.connect(c.destination);
      [["triangle", 1, 1], ["sine", 2, 0.2], ["sine", 3, 0.07]].forEach(function (p) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = p[0];
        o.frequency.value = freq * p[1];
        g.gain.value = p[2];
        o.connect(g);
        g.connect(out);
        o.start(now);
        o.stop(now + 1.2);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      var tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      var m = keyMap[(e.key || "").toLowerCase()];
      if (!m) return;
      e.preventDefault();
      if (!m.el.classList.contains("down")) {
        m.el.classList.add("down");
        playKey(m.semi);
      }
    });
    document.addEventListener("keyup", function (e) {
      var m = keyMap[(e.key || "").toLowerCase()];
      if (m) m.el.classList.remove("down");
    });
    window.addEventListener("blur", function () {
      Array.prototype.forEach.call(kb.querySelectorAll(".key.down"), function (k) { k.classList.remove("down"); });
    });
  }

  /* ── 메트로놈: 120 BPM, 탭 템포, 박자등 ────────────────────────────── */
  var metroRange = document.querySelector("[data-metro-range]");
  var metroOut = document.querySelector("[data-metro-out]");
  var metroToggle = document.querySelector("[data-metro-toggle]");
  var metroTap = document.querySelector("[data-metro-tap]");
  var metroMinus = document.querySelector("[data-metro-minus]");
  var metroPlus = document.querySelector("[data-metro-plus]");
  var beatEls = Array.prototype.slice.call(document.querySelectorAll(".beat-lights i"));
  var bpm = 120, metroPlaying = false, metroNext = 0, metroBeat = 0;
  var metroTimer = null, metroRAF = null, beatQueue = [];

  function renderBpm() {
    if (metroOut) metroOut.textContent = String(Math.round(bpm));
    if (metroRange) {
      metroRange.value = String(Math.round(bpm));
      metroRange.setAttribute("aria-valuetext", Math.round(bpm) + " BPM");
    }
  }
  function setBpm(v) {
    bpm = Math.max(40, Math.min(200, Math.round(v)));
    renderBpm();
  }
  if (metroRange) metroRange.addEventListener("input", function () { setBpm(parseFloat(metroRange.value) || 120); });
  if (metroMinus) metroMinus.addEventListener("click", function () { setBpm(bpm - 1); });
  if (metroPlus) metroPlus.addEventListener("click", function () { setBpm(bpm + 1); });

  function metroClick(t, accent) {
    if (!ac) return;
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = "square";
    o.frequency.setValueAtTime(accent ? 1568 : 1046, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(accent ? 0.26 : 0.16, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t);
    o.stop(t + 0.05);
  }
  function metroTick() {
    if (!metroPlaying || !ac) return;
    var horizon = ac.currentTime + 0.14;
    while (metroNext < horizon) {
      var idx = metroBeat % 4;
      metroClick(metroNext, idx === 0);
      beatQueue.push({ t: metroNext, b: idx });
      metroNext += 60 / bpm;
      metroBeat++;
    }
    metroTimer = window.setTimeout(metroTick, 25);
  }
  function metroPaint() {
    if (!metroPlaying || !ac) return;
    var now = ac.currentTime;
    while (beatQueue.length && beatQueue[0].t <= now) {
      var item = beatQueue.shift();
      beatEls.forEach(function (el, i) {
        el.classList.toggle("on", i === item.b);
        el.classList.toggle("acc", i === 0 && item.b === 0);
      });
      (function (b) {
        window.setTimeout(function () {
          if (!metroPlaying) return;
          beatEls.forEach(function (el, i) {
            if (i === b) el.classList.remove("on", "acc");
          });
        }, Math.min(170, (60 / bpm) * 1000 * 0.45));
      })(item.b);
    }
    metroRAF = window.requestAnimationFrame(metroPaint);
  }
  function metroStart() {
    var c = audio(); if (!c) return;
    metroPlaying = true;
    metroBeat = 0;
    beatQueue = [];
    metroNext = c.currentTime + 0.06;
    if (metroToggle) {
      metroToggle.setAttribute("aria-pressed", "true");
      metroToggle.textContent = metroToggle.getAttribute("data-off-label") || "Stop";
    }
    metroTick();
    metroPaint();
  }
  function metroStop() {
    metroPlaying = false;
    if (metroTimer) { window.clearTimeout(metroTimer); metroTimer = null; }
    if (metroRAF) { window.cancelAnimationFrame(metroRAF); metroRAF = null; }
    beatQueue = [];
    beatEls.forEach(function (el) { el.classList.remove("on", "acc"); });
    if (metroToggle) {
      metroToggle.setAttribute("aria-pressed", "false");
      metroToggle.textContent = metroToggle.getAttribute("data-on-label") || "Start";
    }
  }
  if (metroToggle) metroToggle.addEventListener("click", function () { if (metroPlaying) metroStop(); else metroStart(); });

  var taps = [];
  if (metroTap) metroTap.addEventListener("click", function () {
    var now = (window.performance && performance.now) ? performance.now() : Date.now();
    if (taps.length && now - taps[taps.length - 1] > 2000) taps = [];
    taps.push(now);
    if (taps.length > 6) taps.shift();
    if (taps.length >= 2) {
      var avg = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
      setBpm(60000 / avg);
    }
  });

  /* ── 악보 넘기기: 3D 회전 ──────────────────────────────────────────── */
  var book = document.querySelector("[data-sheetbook]");
  var sheetBtn = document.querySelector("[data-sheet-toggle]");
  var sheetNum = document.querySelector("[data-sheet-num]");
  var sheetTurned = false;

  function renderSheet() {
    var turnLabel = sheetBtn ? sheetBtn.getAttribute("data-turn-label") : "Turn";
    var backLabel = sheetBtn ? sheetBtn.getAttribute("data-back-label") : "Back";
    if (book) {
      book.setAttribute("data-turned", sheetTurned ? "1" : "0");
      book.setAttribute("aria-pressed", sheetTurned ? "true" : "false");
      book.setAttribute("aria-label", sheetTurned ? backLabel : turnLabel);
    }
    if (sheetBtn) {
      sheetBtn.setAttribute("aria-pressed", sheetTurned ? "true" : "false");
      sheetBtn.textContent = sheetTurned ? backLabel : turnLabel;
    }
    if (sheetNum) sheetNum.textContent = sheetTurned ? "2" : "1";
  }
  function toggleSheet() { sheetTurned = !sheetTurned; renderSheet(); }
  if (book) {
    book.addEventListener("click", toggleSheet);
    book.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleSheet(); }
    });
  }
  if (sheetBtn) sheetBtn.addEventListener("click", toggleSheet);
  renderSheet();

  renderTuning();
  renderBpm();
})();
