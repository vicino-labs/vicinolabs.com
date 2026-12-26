// 다른 곳에서 건너온 주소: ?lang= ?cat= ?instrument= ?city= ?pro= ?open= ?checkout= ?from=
// 안내 페이지, 메일, 결제 뒤 돌아오는 길이 모두 이 값을 붙인다. 앱의 웹판과 같은 이름이다.
import { PRO_TEXT, INSTRUMENT_IDS } from "./features/pro_text.js?v=swiss220";

export const CATS = ["voice", "instrument", "theory", "accompanist", "ensemble", "german", "italian", "english", "practice-room", "interpretation"];
const OPEN_KEY = "wl_open_after_login";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** 주소 값을 읽고 주소창에서는 지운다. gclid 같은 다른 값은 남긴다. */
export function readLink(langs) {
  const url = new URL(location.href), q = url.searchParams, link = {};
  if (langs.includes(q.get("lang"))) link.lang = q.get("lang");
  const cat = CATS.indexOf(q.get("cat")), inst = INSTRUMENT_IDS.indexOf(q.get("instrument"));
  const city = (q.get("city") || "").trim();
  if (cat >= 0) link.cat = cat;
  if (inst >= 0) link.inst = inst;
  if (city && city.length <= 60) link.city = city;
  if (UUID.test(q.get("pro") || "")) link.pro = q.get("pro");
  if (["points", "pro-plus", "consultations", "login", "teach", "consult", "team", "account"].includes(q.get("open"))) link.open = q.get("open");
  if (q.get("checkout")) link.checkout = q.get("checkout");
  if (q.get("from")) link.from = true;
  // 안내 페이지(유학·입시, 일정…)의 메뉴에서 온 사람: 그 탭을 바로 연다.
  if (["pros", "students", "jobs", "events", "news"].includes(q.get("tab"))) link.tab = q.get("tab");
  const names = ["lang", "cat", "instrument", "city", "pro", "open", "checkout", "from", "tab"];
  if (names.some((n) => q.has(n))) {
    names.forEach((n) => q.delete(n));
    history.replaceState(history.state, "", url);
  }
  return link;
}

/** 검색 칸에 넣을 말. 검색은 8개 언어 이름을 모두 알아듣는다. */
export function searchText(link, lang) {
  const t = PRO_TEXT[lang] || PRO_TEXT.en;
  const what = link.inst >= 0 ? t.instruments[link.inst] : link.cat >= 0 ? t.categories[link.cat] : "";
  return [what, link.city].filter(Boolean).join(" ");
}

// 로그인해야 열 수 있는 것은 로그인하고 나서 연다(구글·카카오로 다녀와도 같은 탭에 남는다).
export const keepForLogin = (v) => { try { sessionStorage.setItem(OPEN_KEY, JSON.stringify(v)); } catch {} };
export function takeKept() {
  try { const v = JSON.parse(sessionStorage.getItem(OPEN_KEY)); sessionStorage.removeItem(OPEN_KEY); return v; } catch { return null; }
}

/** 웹 주소만 통과시킨다(javascript: 같은 주소를 막는다). */
export const webUrl = (u) => (/^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : "");
