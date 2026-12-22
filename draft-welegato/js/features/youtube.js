// 프로필 유튜브 영상. 위레가토 안에서만 재생되고 유튜브로 나가는 단추(링크 복사, 유튜브에서 보기)는 쓸 수 없다.
// 유튜브 화면은 누를 수 없게 하고(inert) 우리 단추로 움직인다. 재생 중이 아닐 때는 우리 그림으로 덮는다.
// 미리보기 그림은 우리 저장소의 사본이라, 재생을 누르기 전에는 구글에 접속하지 않는다(처리방침과 같음).
import { SUPABASE_URL, esc } from "../config.js?v=swiss156";

const HOST = "https://www.youtube-nocookie.com";
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export const youtubeHtml = (id) => `<div id="ytWrap" class="yt" data-yt-id="${esc(id)}">
  <div class="yt-frame"></div><i class="yt-shade is-top"></i><i class="yt-shade is-bottom"></i>
  <div class="yt-cover"><img src="${SUPABASE_URL}/storage/v1/object/public/avatars/youtube/${esc(id)}.jpg" alt="" draggable="false" onerror="this.remove()" /></div>
  <button type="button" class="yt-play" aria-label="Play">▶</button>
  <div class="yt-bar"><button type="button" data-yt="play" aria-label="Pause">❚❚</button><input type="range" min="0" max="1000" value="0" aria-label="Position" /><span class="yt-time"></span>
  <button type="button" data-yt="mute" aria-label="Mute">🔊</button><button type="button" data-yt="full" aria-label="Fullscreen">⛶</button></div></div>`;

export function stopYoutube() {
  const w = document.getElementById("ytWrap");
  if (w?.ytStop) w.ytStop();
}

export function mountYoutube() {
  const wrap = document.getElementById("ytWrap");
  if (!wrap) return;
  const $ = (s) => wrap.querySelector(s);
  const seek = $("input"), time = $(".yt-time"), playBtn = $('[data-yt="play"]'), muteBtn = $('[data-yt="mute"]');
  let userPaused = false, frame = null, playing = false, muted = false, duration = 0, dragging = false, waitTimer = 0, hello = 0, startedAt = 0, retried = false;

  const send = (func, args = []) => frame?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args, id: 1, channel: "widget" }), HOST);
  const mode = (m) => { // idle(그림+우리 단추) | wait | tap(가운데 구멍) | play
    wrap.dataset.mode = m;
    if (frame) frame.inert = m !== "tap";
  };
  // 브라우저가 소리 나는 자동 재생을 막으면 유튜브의 재생 단추를 직접 눌러야 한다. 그때는 가운데만 뚫어 준다.
  const waitForPlay = () => { clearTimeout(waitTimer); mode("wait"); waitTimer = setTimeout(() => { if (!playing) mode("tap"); }, 3500); };

  function onMessage(e) {
    if (e.origin !== HOST || e.source !== frame?.contentWindow) return;
    if (!wrap.isConnected) { stop(); return; }
    let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch { return; }
    clearInterval(hello);
    const i = d.event === "onStateChange" ? { playerState: d.info } : (d.event === "infoDelivery" || d.event === "initialDelivery") ? d.info : null;
    if (!i) return;
    if (i.duration) duration = i.duration;
    if (typeof i.muted === "boolean") { muted = i.muted; muteBtn.textContent = muted ? "🔇" : "🔊"; }
    if (typeof i.currentTime === "number" && duration && !dragging) {
      seek.value = String(Math.round(i.currentTime / duration * 1000));
      time.textContent = `${clock(i.currentTime)} / ${clock(duration)}`;
    }
    if (typeof i.playerState === "number") {
      if (i.playerState === 1) {
        clearTimeout(waitTimer);
        if (!playing) { playing = true; wrap.classList.add("is-fresh"); setTimeout(() => wrap.classList.remove("is-fresh"), 4500); }
        mode("play");
      } else if (i.playerState === 2 && !userPaused && Date.now() - startedAt < 6000) {
        // 브라우저가 자동 재생을 바로 멈춘 것이다. 한 번 더 해 보고, 그래도 안 되면 가운데를 뚫어 준다.
        playing = false;
        if (retried) { clearTimeout(waitTimer); mode("tap"); }
        else { retried = true; setTimeout(() => send("playVideo"), 250); }
      } else if (i.playerState === 2 || i.playerState === 0) { playing = false; clearTimeout(waitTimer); mode("idle"); }
    }
  }
  function stop() {
    clearTimeout(waitTimer); clearInterval(hello);
    window.removeEventListener("message", onMessage);
    frame?.remove(); frame = null; playing = false;
    mode("idle");
  }
  function start() {
    userPaused = false; retried = false; startedAt = Date.now();
    if (frame) { waitForPlay(); send("playVideo"); return; }
    frame = document.createElement("iframe");
    frame.src = `${HOST}/embed/${encodeURIComponent(wrap.dataset.ytId)}?autoplay=1&controls=0&disablekb=1&fs=0&rel=0&iv_load_policy=3&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    frame.title = "Video";
    frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-presentation"); // 새 창 없음
    frame.allow = "autoplay; encrypted-media";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    window.addEventListener("message", onMessage);
    frame.addEventListener("load", () => {
      const hi = () => frame?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), HOST);
      hi(); clearInterval(hello); hello = setInterval(hi, 300);
    });
    $(".yt-frame").append(frame);
    waitForPlay();
  }

  wrap.ytStop = stop;
  mode("idle");
  $(".yt-play").addEventListener("click", start);
  $(".yt-cover").addEventListener("click", () => { if (wrap.dataset.mode === "idle") start(); });
  playBtn.addEventListener("click", () => { userPaused = true; send("pauseVideo"); });
  muteBtn.addEventListener("click", () => send(muted ? "unMute" : "mute"));
  seek.addEventListener("input", () => { dragging = true; if (duration) time.textContent = `${clock(seek.value / 1000 * duration)} / ${clock(duration)}`; });
  seek.addEventListener("change", () => { dragging = false; send("seekTo", [seek.value / 1000 * duration, true]); });
  const full = $('[data-yt="full"]');
  if (!wrap.requestFullscreen) full.remove();
  else full.addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen(); else wrap.requestFullscreen().catch(() => {}); });
}
