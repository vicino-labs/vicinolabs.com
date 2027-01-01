import { countryLabel } from "./pro_text.js?v=swiss234";
import { cityName } from "../config.js?v=swiss234";
import { webUrl } from "../links.js?v=swiss234";
import { getSession } from "../supabase.js?v=swiss234";
import { my, calText, loadMine, toggleSave, personalOn, timeRange, personalKind, openPersonalEditor } from "./my_calendar.js?v=swiss234";
import { sortState, byNewest, newMark, postedLine, sortButtons, bindSort } from "./newest.js?v=swiss234";
import { openReading, bindReading } from "./reading.js?v=swiss234";
const OFFICIAL = { ko: "공식 안내 보기 ↗", de: "Offizielle Seite ↗", en: "Official page ↗", it: "Pagina ufficiale ↗", fr: "Page officielle ↗", es: "Página oficial ↗", zh: "查看官方页面 ↗", ru: "Официальная страница ↗" };
// Music Calendar 2-column view (matches original app's MusicCalendarScreen)
const calState = {
  year: new Date().getFullYear(),
  month: new Date().getMonth(), // 0-indexed
  selectedDay: null, // YYYY-MM-DD or null
  kind: "ALL",
  country: "ALL",
  savedOnly: false,
  mode: "calendar", // "calendar" | "list"
};

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseDay(s) {
  if (!s) return null;
  const m = String(s).match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : null;
}

function dDayBadge(applyUntil, lang) {
  const p = parseDay(applyUntil);
  if (!p) return "";
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const tgt = new Date(p + "T00:00:00");
  const diff = Math.round((tgt - now) / 86400000);
  if (diff < 0) return `<span style="display:inline-block;padding:2px 8px;border-radius:6px;background:#EFEAE2;color:#6E6259;font-size:0.72rem;font-weight:600;">${calText(lang).musicClosed}</span>`;
  if (diff === 0) return `<span style="display:inline-block;padding:2px 8px;border-radius:6px;background:#6B1D2A;color:#FFFFFF;font-size:0.72rem;font-weight:700;">${calText(lang).musicClosesToday}</span>`;
  return `<span style="display:inline-block;padding:2px 8px;border-radius:6px;background:#F3ECE2;color:#5A4331;font-size:0.72rem;font-weight:600;">D-${diff}</span>`;
}

// 불러오기가 늦게 끝나도 마지막에 그린 언어·목록으로 다시 그린다.
let lastArgs = null;
function redrawLast() {
  if (lastArgs && lastArgs[0].isConnected && lastArgs[0].querySelector("#calPrev")) renderMusicCalendar(...lastArgs);
}

// 분야 버튼 줄과 휴대폰 메뉴의 「마스터클래스」: 일정을 마스터클래스만 고른 목록으로 연다.
export const masterclassLabel = (lang) => calText(lang).musicKindMasterclass;
export function pickMasterclasses() {
  Object.assign(calState, { kind: "masterclass", country: "ALL", savedOnly: false, selectedDay: null, mode: "list" });
}

export function renderMusicCalendar(box, events, opts) {
  const { lang, esc, pickI18n, openAuth, linkText, head } = opts;
  // 최신순은 달과 상관없이 전체 목록에서 본다. 달력으로 돌아가거나 날을 고르면 마감순.
  if (sortState.events === "new") Object.assign(calState, { mode: "list", selectedDay: null });
  lastArgs = [box, events, opts];
  loadMine(redrawLast);
  const t = calText(lang);
  const signedIn = Boolean(getSession());
  if (!signedIn) { calState.savedOnly = false; if (calState.kind === "personal") calState.kind = "ALL"; }
  const loc = { ko: "ko-KR", de: "de-DE", en: "en-GB", it: "it-IT", fr: "fr-FR", es: "es-ES", zh: "zh-CN", ru: "ru-RU" }[lang] || "en-GB";
  const todayStr = isoDate(new Date());
  const allCountries = [...new Set((events || []).map((e) => e.country).filter(Boolean))].sort();

  const filtered = (events || []).filter((e) => {
    if (calState.savedOnly && !my.saves.has(e.id)) return false;
    if (calState.kind !== "ALL" && (e.kind || "") !== calState.kind) return false;
    if (calState.country !== "ALL" && (e.country || "") !== calState.country) return false;
    return true;
  });

  // Build dot map: date -> Set<"deadline"|"start"|"event">
  const dots = new Map();
  const addDot = (ds, type) => {
    if (!ds) return;
    if (!dots.has(ds)) dots.set(ds, new Set());
    dots.get(ds).add(type);
  };
  filtered.forEach((e) => {
    addDot(parseDay(e.apply_until), "deadline");
    addDot(parseDay(e.starts_on), "event");
  });

  const y = calState.year;
  const m = calState.month;
  const weekStart = lang === "ko" ? 0 : 1; // 한국은 일요일, 유럽은 월요일부터
  const firstDow = (new Date(y, m, 1).getDay() - weekStart + 7) % 7;
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const monthPrefix = `${y}-${String(m + 1).padStart(2, "0")}`;
  const monthLabel = new Date(y, m, 1).toLocaleDateString(loc, { year: "numeric", month: "long" });
  const wdays = [...Array(7)].map((_, i) => new Date(2023, 0, 1 + weekStart + i).toLocaleDateString(loc, { weekday: lang === "de" || lang === "ru" ? "short" : "narrow" }));

  // 내 일정: 나라를 고르거나 관심 일정만 볼 때는 뺀다(앱과 같음).
  const showPersonal = signedIn && !calState.savedOnly && calState.country === "ALL" && (calState.kind === "ALL" || calState.kind === "personal");
  const monthDays = [...Array(daysInMonth)].map((_, i) => `${monthPrefix}-${String(i + 1).padStart(2, "0")}`);
  if (showPersonal) personalOn(monthDays).forEach((x) => addDot(x.ds, "personal"));
  const now = new Date();
  const personalItems = !showPersonal ? [] : personalOn(calState.selectedDay ? [calState.selectedDay]
    : calState.mode === "list" ? [...Array(56)].map((_, i) => isoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)))
    : monthDays);

  let cells = "";
  for (let i = 0; i < firstDow; i++) cells += `<div></div>`;
  for (let day = 1; day <= daysInMonth; day++) {
    const ds = `${monthPrefix}-${String(day).padStart(2, "0")}`;
    const isToday = ds === todayStr;
    const isSel = ds === calState.selectedDay;
    const set = dots.get(ds);
    let dotHtml = "";
    if (set) {
      const items = [];
      if (set.has("deadline")) items.push(`<span style="width:6px;height:6px;border-radius:50%;background:#6B1D2A;display:inline-block;"></span>`);
      if (set.has("event")) items.push(`<span style="width:6px;height:6px;border-radius:50%;background:#C9A66B;display:inline-block;"></span>`);
      if (set.has("personal")) items.push(`<span class="cal-dot-my"></span>`);
      dotHtml = `<div style="display:flex;gap:3px;justify-content:center;margin-top:3px;height:7px;">${items.join("")}</div>`;
    } else {
      dotHtml = `<div style="height:10px;"></div>`;
    }
    const border = isSel ? "1.5px solid #6B1D2A" : isToday ? "1.5px solid #B08A90" : "1px solid transparent";
    const bg = isSel ? "#F7ECEE" : "transparent";
    cells += `<button type="button" data-cal-day="${ds}" class="press" style="border:${border};background:${bg};border-radius:12px;padding:7px 2px 5px;cursor:pointer;font-family:inherit;color:var(--ink);display:flex;flex-direction:column;align-items:center;">
      <span style="font-size:0.9rem;font-weight:${isToday || isSel ? "700" : "500"};line-height:1.2;">${day}</span>
      ${dotHtml}
    </button>`;
  }

  const todayIso = isoDate(new Date());
  const byDate = (a, b) => String(a.apply_until || a.starts_on || "9999").localeCompare(String(b.apply_until || b.starts_on || "9999"));
  const matched = filtered.filter((e) => {
    const d1 = parseDay(e.apply_until);
    const d2 = parseDay(e.starts_on);
    if (calState.selectedDay) return d1 === calState.selectedDay || d2 === calState.selectedDay;
    if (calState.mode === "calendar") return (d1 && d1.startsWith(monthPrefix)) || (d2 && d2.startsWith(monthPrefix));
    return true;
  });
  const isClosed = (e) => { const p = parseDay(e.apply_until); return Boolean(p && p < todayIso); };
  const openEvents = matched.filter((e) => !isClosed(e)).sort(sortState.events === "new" ? byNewest : byDate);
  const closedEvents = matched.filter(isClosed).sort(byDate).reverse();
  const needUpcoming = !calState.selectedDay && calState.mode === "calendar" && openEvents.length < 5;
  const openIds = new Set(openEvents.map((e) => e.id));
  const upcomingExtra = needUpcoming
    ? filtered
        .filter((e) => !isClosed(e) && !openIds.has(e.id) && (parseDay(e.apply_until) || parseDay(e.starts_on) || "") > `${monthPrefix}-31`)
        .sort(byDate)
        .slice(0, Math.max(0, 5 - openEvents.length))
    : [];

  const chipStyle = (active) => `padding:6px 13px;border-radius:999px;border:1px solid ${active ? "#6B1D2A" : "#E5DCCE"};background:${active ? "#F4E7E9" : "#FFFFFF"};color:${active ? "#6B1D2A" : "var(--ink)"};font-size:0.8rem;font-weight:${active ? "700" : "500"};cursor:pointer;white-space:nowrap;font-family:inherit;`;
  const kindLbl = (k) => t["musicKind" + String(k || "").replace(/^./, (c) => c.toUpperCase())] || k || "";
  const personalHtml = personalItems.map(({ p, at }) => `<button type="button" class="cal-my press" data-my="${esc(p.id)}">
      <span class="cal-my-meta">${esc([t.musicLegendPersonal, personalKind(t, p.kind)].join(" · "))}</span>
      <strong>${esc(p.title)}</strong>
      <span class="cal-my-time">${esc(at.toLocaleDateString(loc, { month: "short", day: "numeric", weekday: "short" }))} · ${esc(timeRange(p, at))}${p.repeat_weekly ? ` · ${esc(t.personalRepeat)}` : ""}</span>
      ${p.note ? `<span class="cal-my-note">${esc(p.note)}</span>` : ""}
    </button>`).join("");
  const renderCard = (e, muted = false) => {
    const title = lang === "de" && e.name ? e.name : pickI18n(e.name_i18n, lang, e.name || "");
    const place = [cityName(e.city, lang), countryLabel(e.country, lang)].filter(Boolean).join(", ");
    const meta = [kindLbl(e.kind), place].filter(Boolean).join(" · ");
    const dead = parseDay(e.apply_until);
    const start = parseDay(e.starts_on);
    const dateLine = [
      dead ? `${t.musicLegendDeadline} ${dead}` : "",
      start ? `${t.musicEventDates} ${start}` : "",
      postedLine(e, lang, sortState.events)
    ].filter(Boolean).join("  ·  ");
    const tag = webUrl(e.url) ? "a" : "button";
    const href = webUrl(e.url) ? `href="${esc(webUrl(e.url))}"` : "";
    const on = my.saves.has(e.id);
    return `<div class="cal-item"><${tag} ${href} data-read="${esc(e.id)}" class="press cal-open" style="display:block;width:100%;text-align:left;font:inherit;border:1px solid #E9E0D1;border-radius:14px;background:${muted ? "#F7F3EC" : "#FFFFFF"};padding:15px 18px;text-decoration:none;color:var(--ink);opacity:${muted ? 0.8 : 1};box-shadow:0 2px 8px rgba(0,0,0,0.02);">
      <div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;">${esc(meta)}</div>
      <strong style="display:block;font-size:0.95rem;line-height:1.38;margin-bottom:7px;padding-right:38px;">${newMark(e, lang)}${esc(title)}</strong>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <span style="font-size:0.78rem;color:var(--ink-soft);">${esc(dateLine)}</span>
        ${dDayBadge(e.apply_until, lang)}
      </div>
    </${tag}><button type="button" class="cal-save${on ? " is-on" : ""}" data-save="${esc(e.id)}" aria-pressed="${on}" aria-label="${esc(on ? t.musicSavedLabel : t.musicSave)}" title="${esc(on ? t.musicSavedLabel : t.musicSave)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.6L5 21V4.5a1 1 0 0 1 1-1z"/></svg></button></div>`;
  };

  const listHtml = calState.kind === "personal" || (personalItems.length && !matched.length && !upcomingExtra.length)
    ? (personalHtml ? "" : `<div class="cal-empty">${esc(calState.selectedDay ? t.musicEmptyDay : t.musicEmptyMonth)}</div>`)
    : (openEvents.length || upcomingExtra.length || closedEvents.length)
    ? (openEvents.length
        ? openEvents.map((e) => renderCard(e, false)).join("")
        : (upcomingExtra.length ? "" : `<div style="border:1px dashed #DFD5C6;border-radius:14px;padding:22px 16px;text-align:center;color:var(--muted);font-size:0.84rem;">${esc(t.webNoOpen)}</div>`))
      + (upcomingExtra.length
        ? `<div style="font-size:0.78rem;font-weight:700;color:var(--muted);padding:10px 4px 2px;letter-spacing:0.01em;">${esc(t.webUpcoming)}</div>` + upcomingExtra.map((e) => renderCard(e, false)).join("")
        : "")
      + (closedEvents.length
        ? `<details style="margin-top:6px;"><summary style="cursor:pointer;font-size:0.82rem;font-weight:600;color:var(--muted);padding:8px 4px;list-style:none;">${esc(`${t.webClosedList} (${closedEvents.length}) ▾`)}</summary><div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">${closedEvents.map((e) => renderCard(e, true)).join("")}</div></details>`
        : "")
    : `<div style="border:1px dashed #DFD5C6;border-radius:14px;padding:34px 18px;text-align:center;color:var(--muted);font-size:0.86rem;">${esc(calState.selectedDay ? t.musicEmptyDay : t.musicEmptyMonth)}</div>`;

  box.className = "mcal-wrap";
  box.style.cssText = "";
  box.innerHTML = `
    <div class="mcal-grid-wrap">
      <div style="border:1px solid #E9E0D1;border-radius:18px;background:#FFFFFF;padding:20px 18px;box-shadow:0 2px 12px rgba(0,0,0,0.025);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <button type="button" id="calPrev" class="press" aria-label="Previous" style="border:0;background:transparent;font-size:1.2rem;cursor:pointer;padding:4px 10px;color:var(--ink);">‹</button>
          <strong style="font-size:1.05rem;font-weight:700;">${esc(monthLabel)}</strong>
          <div style="display:flex;align-items:center;gap:4px;">
            <button type="button" id="calNext" class="press" aria-label="Next" style="border:0;background:transparent;font-size:1.2rem;cursor:pointer;padding:4px 10px;color:var(--ink);">›</button>
            <button type="button" id="calToday" class="press" style="border:0;background:transparent;font-size:0.82rem;font-weight:700;color:#6B1D2A;cursor:pointer;padding:4px 8px;">${t.musicToday}</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:0.74rem;color:var(--muted);margin-bottom:6px;">
          ${wdays.map((w) => `<div>${w}</div>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;">
          ${cells}
        </div>
        <div style="display:flex;gap:14px;justify-content:center;align-items:center;font-size:0.74rem;color:var(--muted);margin-top:14px;padding-top:10px;border-top:1px solid #F2ECE2;">
          <span><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#6B1D2A;margin-right:4px;"></i>${t.musicLegendDeadline}</span>
          <span><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#C9A66B;margin-right:4px;"></i>${t.musicLegendEvent}</span>
          ${signedIn ? `<span><i class="cal-dot-my" style="margin-right:4px;"></i>${t.musicLegendPersonal}</span>` : ""}
        </div>
      </div>

      <button type="button" id="calAddMy" class="btn btn-wine press" style="width:100%;margin-top:12px;">+ ${esc(t.personalAdd)}</button>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" data-cal-kind="ALL" style="${chipStyle(calState.kind === "ALL")}">${t.musicKindAll}</button>
        <button type="button" data-cal-kind="competition" style="${chipStyle(calState.kind === "competition")}">${kindLbl("competition")}</button>
        <button type="button" data-cal-kind="admission" style="${chipStyle(calState.kind === "admission")}">${kindLbl("admission")}</button>
        <button type="button" data-cal-kind="masterclass" style="${chipStyle(calState.kind === "masterclass")}">${kindLbl("masterclass")}</button>
        ${signedIn ? `<button type="button" data-cal-kind="personal" style="${chipStyle(calState.kind === "personal")}">${t.personalChip}</button>
        <button type="button" id="calSaved" aria-pressed="${calState.savedOnly}" style="${chipStyle(calState.savedOnly)}">${t.musicSavedOnly}</button>` : ""}
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;padding:8px 0 4px;">
        <button type="button" data-cal-c="ALL" style="${chipStyle(calState.country === "ALL")}">${t.musicCountryAll}</button>
        ${allCountries.map((c) => `<button type="button" data-cal-c="${esc(c)}" style="${chipStyle(calState.country === c)}">${esc(countryLabel(c, lang))}</button>`).join("")}
      </div>

      <div style="display:inline-flex;border:1px solid #D9CEC0;border-radius:10px;overflow:hidden;margin-top:8px;">
        <button type="button" data-cal-mode="calendar" style="padding:7px 14px;border:0;background:${calState.mode === "calendar" ? "#EDE3D5" : "#FFFFFF"};font-size:0.8rem;font-weight:${calState.mode === "calendar" ? "700" : "500"};cursor:pointer;font-family:inherit;color:var(--ink);">${t.musicViewCalendar}</button>
        <button type="button" data-cal-mode="list" style="padding:7px 14px;border:0;border-left:1px solid #D9CEC0;background:${calState.mode === "list" ? "#EDE3D5" : "#FFFFFF"};font-size:0.8rem;font-weight:${calState.mode === "list" ? "700" : "500"};cursor:pointer;font-family:inherit;color:var(--ink);">${t.musicViewList}</button>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;min-width:0;">
      ${calState.selectedDay ? `<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;color:#6B1D2A;font-weight:700;padding:0 2px;"><span>${esc(calState.selectedDay)}</span><button type="button" id="calClearDay" style="border:0;background:transparent;color:var(--muted);font-size:0.78rem;cursor:pointer;text-decoration:underline;">${t.webFullMonth}</button></div>` : ""}
      ${calState.kind === "personal" ? "" : sortButtons(lang, sortState.events)}
      ${sortState.events === "new" && calState.kind !== "personal" ? "" : personalHtml}
      ${listHtml}
    </div>
  `;

  const redraw = () => renderMusicCalendar(box, events, opts);
  const toDeadline = () => { sortState.events = "deadline"; };
  bindSort(box, "events", sortState.events, redraw);
  const edited = (day) => {
    if (day) { calState.selectedDay = day; calState.year = +day.slice(0, 4); calState.month = +day.slice(5, 7) - 1; }
    redrawLast();
  };
  document.getElementById("calAddMy").addEventListener("click", () => {
    if (!signedIn) { openAuth(); return; }
    openPersonalEditor({ day: calState.selectedDay, lang, esc, onDone: edited });
  });
  box.querySelectorAll("[data-my]").forEach((b) => b.addEventListener("click", () => {
    openPersonalEditor({ item: my.personal.find((x) => x.id === b.dataset.my), lang, esc, onDone: () => edited(null) });
  }));
  bindReading(box, (id) => {
    const e = events.find((x) => String(x.id) === id);
    if (!e) return;
    const span = (a, b) => [parseDay(a), parseDay(b)].filter((x, i, all) => x && all.indexOf(x) === i).join(" – ");
    const until = parseDay(e.apply_until), from = parseDay(e.apply_from);
    openReading({
      head: head || "", title: lang === "de" && e.name ? e.name : pickI18n(e.name_i18n, lang, e.name || ""),
      meta: [kindLbl(e.kind), e.organizer, [cityName(e.city, lang), countryLabel(e.country, lang)].filter(Boolean).join(", ")].filter(Boolean).join(" · "),
      lines: [from && until ? `${t.musicApply} ${span(from, until)}` : until && `${t.musicLegendDeadline} ${until}`, e.starts_on && `${t.musicEventDates} ${span(e.starts_on, e.ends_on)}`],
      html: linkText(pickI18n(e.details_i18n, lang, "") || ""), url: webUrl(e.url), button: OFFICIAL[lang] || OFFICIAL.en,
    }, esc);
  });
  box.querySelectorAll("[data-save]").forEach((b) => b.addEventListener("click", async () => {
    if (!signedIn) { openAuth(); return; }
    b.disabled = true;
    await toggleSave(b.dataset.save, lang);
    redrawLast();
  }));
  document.getElementById("calSaved")?.addEventListener("click", () => {
    calState.savedOnly = !calState.savedOnly;
    if (calState.kind === "personal") calState.kind = "ALL";
    redraw();
  });
  document.getElementById("calPrev").addEventListener("click", () => {
    toDeadline(); calState.month--; if (calState.month < 0) { calState.month = 11; calState.year--; }
    calState.selectedDay = null; redraw();
  });
  document.getElementById("calNext").addEventListener("click", () => {
    toDeadline(); calState.month++; if (calState.month > 11) { calState.month = 0; calState.year++; }
    calState.selectedDay = null; redraw();
  });
  document.getElementById("calToday").addEventListener("click", () => {
    toDeadline(); const n = new Date(); calState.year = n.getFullYear(); calState.month = n.getMonth();
    calState.selectedDay = isoDate(n); redraw();
  });
  const clr = document.getElementById("calClearDay");
  if (clr) clr.addEventListener("click", () => { calState.selectedDay = null; redraw(); });
  box.querySelectorAll("[data-cal-day]").forEach((b) => b.addEventListener("click", () => {
    toDeadline(); const d = b.dataset.calDay;
    calState.selectedDay = calState.selectedDay === d ? null : d;
    redraw();
  }));
  box.querySelectorAll("[data-cal-kind]").forEach((b) => b.addEventListener("click", () => { calState.kind = b.dataset.calKind; if (calState.kind === "personal") { calState.savedOnly = false; calState.country = "ALL"; } redraw(); }));
  box.querySelectorAll("[data-cal-c]").forEach((b) => b.addEventListener("click", () => { calState.country = b.dataset.calC; redraw(); }));
  box.querySelectorAll("[data-cal-mode]").forEach((b) => b.addEventListener("click", () => { calState.mode = b.dataset.calMode; if (calState.mode === "calendar") toDeadline(); calState.selectedDay = null; redraw(); }));
}
