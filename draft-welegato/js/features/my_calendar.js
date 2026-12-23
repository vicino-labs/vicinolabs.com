// 달력의 '내 일정'(personal_events, 나만 봄)과 '관심 일정'(music_event_saves).
// 규칙은 앱의 personal_event.dart, personal_event_sheet.dart 와 같다.
import { sbGet, sbChange, sbDelete, getSession } from "../supabase.js?v=swiss203";
import { dialog, toast, safetyText } from "./safety.js?v=swiss203";
import { CAL_TEXT } from "./calendar_text.js?v=swiss203";

export const calText = (lang) => CAL_TEXT[lang] || CAL_TEXT.en;
export const my = { uid: null, saves: new Set(), personal: [], state: "idle" };
export const PERSONAL_KINDS = ["lesson", "practice", "concert", "other"];
export const personalKind = (t, k) => t["personalKind" + k[0].toUpperCase() + k.slice(1)] || t.personalKindOther;

const pad = (n) => String(n).padStart(2, "0");
export const dayOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const timeOf = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

// 로그인한 사람이 바뀌면 앞사람 것을 바로 비운다.
export async function loadMine(onReady) {
  const uid = getSession()?.user?.id || null;
  if (my.uid !== uid) Object.assign(my, { uid, saves: new Set(), personal: [], state: "idle" });
  if (!uid || my.state !== "idle") return;
  my.state = "loading";
  try {
    const [saves, personal] = await Promise.all([
      sbGet(`music_event_saves?user_id=eq.${uid}&select=event_id`),
      sbGet("personal_events?order=starts_at&limit=2000&select=*")
    ]);
    if (my.uid !== uid) return;
    my.saves = new Set((saves || []).map((r) => r.event_id));
    my.personal = personal || [];
    my.state = "ready";
  } catch (_) {
    if (my.uid === uid) my.state = "failed";
  }
  onReady();
}

export async function toggleSave(eventId, lang) {
  const t = calText(lang);
  const on = !my.saves.has(eventId);
  try {
    if (on) {
      await sbChange("POST", "music_event_saves", { user_id: my.uid, event_id: eventId })
        .catch((e) => { if (!/duplicate/i.test(e.message)) throw e; });
      my.saves.add(eventId);
      toast(t.musicSavedSnack);
    } else {
      await sbDelete(`music_event_saves?user_id=eq.${my.uid}&event_id=eq.${encodeURIComponent(eventId)}`);
      my.saves.delete(eventId);
    }
  } catch (_) { toast(t.musicSaveFailed); }
}

// 그날(YYYY-MM-DD) 이 일정이 있으면 시작 시각, 없으면 null. 날짜 차이는 UTC 자정끼리(서머타임).
export function occurrenceOn(p, ds) {
  const s = new Date(p.starts_at);
  const first = dayOf(s);
  if (ds < first) return null;
  if (ds === first) return s;
  if (!p.repeat_weekly || !p.repeat_until || ds > p.repeat_until) return null;
  if (Math.round((Date.parse(ds) - Date.parse(first)) / 86400000) % 7) return null;
  return new Date(`${ds}T${timeOf(s)}:00`);
}

// days(YYYY-MM-DD 목록)에 있는 내 일정, 시각 순.
export function personalOn(days) {
  return days.flatMap((ds) => my.personal.map((p) => ({ p, ds, at: occurrenceOn(p, ds) })).filter((x) => x.at))
    .sort((a, b) => a.at - b.at);
}

export function timeRange(p, at) {
  if (!p.ends_at) return timeOf(at);
  return `${timeOf(at)} – ${timeOf(new Date(p.ends_at))}`;
}

function plusMonths(ds, n) {
  const [y, m, d] = ds.split("-").map(Number);
  const last = new Date(y, m - 1 + n + 1, 0).getDate();
  return dayOf(new Date(y, m - 1 + n, Math.min(d, last)));
}

export function openPersonalEditor({ item = null, day = null, lang, esc, onDone }) {
  const t = calText(lang);
  const s = item ? new Date(item.starts_at) : null;
  const date = s ? dayOf(s) : (day || dayOf(new Date()));
  const until = item?.repeat_until || plusMonths(date, 3);
  const dlg = dialog(`<form class="pe-form" novalidate>
    <h3>${esc(item ? t.personalEditTitle : t.personalNewTitle)}</h3>
    <p>${esc(t.personalPrivacyNote)}</p>
    <div class="pe-kinds">${PERSONAL_KINDS.map((k) => `<label><input type="radio" name="kind" value="${k}"${(item?.kind || "lesson") === k ? " checked" : ""}><span>${esc(personalKind(t, k))}</span></label>`).join("")}</div>
    <label class="pe-f">${esc(t.personalTitleLabel)}<input name="title" maxlength="120" placeholder="${esc(t.personalTitleHint)}" value="${esc(item?.title || "")}"></label>
    <label class="pe-f">${esc(t.personalDate)}<input name="date" type="date" required value="${date}"></label>
    <div class="pe-two">
      <label class="pe-f">${esc(t.personalStart)}<input name="start" type="time" required value="${s ? timeOf(s) : "15:00"}"></label>
      <label class="pe-f">${esc(t.personalEnd)}<input name="end" type="time" value="${item?.ends_at ? timeOf(new Date(item.ends_at)) : ""}"></label>
    </div>
    <label class="pe-check"><input name="repeat" type="checkbox"${item?.repeat_weekly ? " checked" : ""}> ${esc(t.personalRepeat)}</label>
    <label class="pe-f" data-until${item?.repeat_weekly ? "" : " hidden"}>${esc(t.personalRepeatUntil)}<input name="until" type="date" value="${until}"></label>
    <label class="pe-f">${esc(t.personalNote)}<textarea name="note" rows="2" maxlength="1000">${esc(item?.note || "")}</textarea></label>
    <p class="wl-err" role="alert" hidden></p>
    <div class="wl-dialog-foot">
      ${item ? `<button type="button" class="btn btn-outline press" data-del style="margin-right:auto;color:#B42318;">${esc(t.personalDelete)}</button>` : ""}
      <button type="button" class="btn btn-outline press" data-x>${esc(safetyText(lang).cancel)}</button>
      <button type="submit" class="btn btn-wine press">${esc(t.personalSave)}</button>
    </div>
  </form>`);
  const f = dlg.querySelector("form");
  const el = f.elements;
  const err = f.querySelector(".wl-err");
  const fail = (msg) => { err.textContent = msg; err.hidden = false; };
  const busy = (on) => f.querySelectorAll("button").forEach((b) => { b.disabled = on; });
  el.repeat.addEventListener("change", () => { f.querySelector("[data-until]").hidden = !el.repeat.checked; });
  f.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const title = el.title.value.trim();
    if (!title) { fail(t.personalTitleRequired); el.title.focus(); return; }
    if (!el.date.value || !el.start.value) { (el.date.value ? el.start : el.date).focus(); return; }
    const starts = new Date(`${el.date.value}T${el.start.value}:00`);
    let ends = el.end.value ? new Date(`${el.date.value}T${el.end.value}:00`) : null;
    if (ends && ends < starts) ends.setDate(ends.getDate() + 1); // 밤 공연 등은 다음 날로
    const rep = el.repeat.checked;
    const row = {
      kind: el.kind.value, title, starts_at: starts.toISOString(), ends_at: ends ? ends.toISOString() : null,
      note: el.note.value.trim() || null, repeat_weekly: rep,
      repeat_until: rep ? (el.until.value > el.date.value ? el.until.value : el.date.value) : null
    };
    busy(true);
    try {
      const [saved] = await (item
        ? sbChange("PATCH", `personal_events?id=eq.${encodeURIComponent(item.id)}`, row)
        : sbChange("POST", "personal_events", row));
      my.personal = my.personal.filter((x) => x.id !== saved.id).concat(saved);
      dlg.close(); onDone(el.date.value);
    } catch (_) { fail(t.personalSaveFailed); busy(false); }
  });
  f.querySelector("[data-del]")?.addEventListener("click", async () => {
    if (!confirm(t.personalDeleteConfirm)) return;
    busy(true);
    try {
      await sbChange("DELETE", `personal_events?id=eq.${encodeURIComponent(item.id)}`);
      my.personal = my.personal.filter((x) => x.id !== item.id);
      dlg.close(); onDone(null);
    } catch (_) { fail(t.personalSaveFailed); busy(false); }
  });
}
