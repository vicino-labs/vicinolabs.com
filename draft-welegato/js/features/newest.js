// 채용과 음악 일정: 마감순·최신순과 NEW 표시 (2026-12-30 대표님). 앱 lib/util/newest.dart 와 같게.
export const NEW_DAYS = 7;
export const NEW_PRO_DAYS = 30;
const TEXT = {
  ko: ["마감순", "최신순", "올린 날", "차례"],
  en: ["By deadline", "Newest", "Posted", "Sort by"],
  de: ["Nach Frist", "Neueste", "Eingestellt am", "Sortieren"],
  it: ["Per scadenza", "Più recenti", "Pubblicato il", "Ordina"],
  fr: ["Par date limite", "Plus récents", "Publié le", "Trier"],
  es: ["Por plazo", "Más recientes", "Publicado el", "Ordenar"],
  zh: ["按截止日期", "最新发布", "发布日期", "排序"],
  ru: ["По сроку", "Сначала новые", "Добавлено", "Сортировка"],
};
const text = (lang) => TEXT[lang] || TEXT.en;
// 처음 차례: 일정은 마감순, 채용은 회원 마감순·방문자 최신순(방문자는 몇 건만 보여서 오늘내일 끝나는 공고만 나오지 않게).
export const sortState = { jobs: null, events: "deadline" };
export const jobSort = (signedIn) => sortState.jobs || (signedIn ? "deadline" : "new");
const added = (x) => (x.created_at ? new Date(x.created_at).getTime() : 0);
export const isNew = (x, days = NEW_DAYS) => added(x) > Date.now() - days * 86400000;
export const byNewest = (a, b) => added(b) - added(a) || String(a.id).localeCompare(String(b.id));
// 마감 없는 공고(상시 모집)는 맨 아래, 같은 날이면 새로 올린 것 먼저.
export const byDeadline = (a, b) => String(a.deadline || "9999").localeCompare(String(b.deadline || "9999")) || byNewest(a, b);
// 독일어만 NEU, 나머지는 NEW(대표님).
export const newMark = (x, lang, days, cls = "") => (isNew(x, days) ? `<span class="new-mark${cls}">${lang === "de" ? "NEU" : "NEW"}</span>` : "");
export function postedLine(x, lang, by) {
  if (by !== "new" || !x.created_at) return "";
  const loc = { en: "en-GB", zh: "zh-CN" }[lang] || lang;
  return `${text(lang)[2]} ${new Date(x.created_at).toLocaleDateString(loc, { month: "short", day: "numeric" })}`;
}
export function sortButtons(lang, by) {
  const t = text(lang);
  const b = (id, label) => `<button type="button" data-sort="${id}" aria-pressed="${by === id}" class="${by === id ? "is-on" : ""}">${label}</button>`;
  return `<div class="sort-row" role="group" aria-label="${t[3]}">${b("deadline", t[0])}${b("new", t[1])}</div>`;
}
export function bindSort(root, view, by, redraw) {
  root.querySelectorAll("[data-sort]").forEach((el) => el.addEventListener("click", () => {
    const next = el.dataset.sort;
    if (by === next) return;
    sortState[view] = next;
    redraw();
    document.querySelector(`[data-sort="${next}"]`)?.focus({ preventScroll: true });
  }));
}
