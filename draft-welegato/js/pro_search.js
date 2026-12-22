// 선생님 검색. 고른 악기·분야를 8개 언어 이름으로 찾고, 말할 때 쓰는 이름(Geige, Bratsche)도 알아듣는다.
import { PRO_TEXT, INSTRUMENT_IDS, COUNTRY_NAMES, KR_CITIES, KR_REGIONS } from "./features/pro_text.js?v=swiss187";

const ALSO = {
  violin: "geige fiddle", viola: "bratsche 비올라", cello: "cello violoncello", doubleBass: "bass kontrabass 더블베이스",
  piano: "flügel", flute: "flöte querflöte", percussion: "schlagzeug percussion drums 드럼", horn: "waldhorn"
};
const ALSO_CATEGORY = {
  "성악 레슨": "gesang singen stimmbildung canto voice", "반주·오페라 코칭": "korrepetition begleitung accompagn. repertorio концертм. coaching",
  "음악이론": "theorie harmonielehre gehörbildung", "연습실": "übungsraum proberaum practice room репетиц. studio"
};
// 도시를 다른 언어로 찾을 때("뒤셀도르프", "Cologne")
const CITY_ALSO = {"Dortmund": "도르트문트 多特蒙德", "Köln": "쾰른 Cologne 科隆", "Düsseldorf": "뒤셀도르프 杜塞尔多夫", "Essen": "에센 埃森", "Berlin": "베를린 柏林", "Hamburg": "함부르크 汉堡", "München": "뮌헨 Munich 慕尼黑", "Frankfurt": "프랑크푸르트 法兰克福", "Stuttgart": "슈투트가르트 斯图加特", "Wien": "빈 비엔나 Vienna 维也纳", "Leipzig": "라이프치히 莱比锡", "Dresden": "드레스덴 德累斯顿", "Detmold": "데트몰트 代特莫尔德", "Hannover": "하노버 Hanover 汉诺威", "Karlsruhe": "카를스루에 卡尔斯鲁厄", "Freiburg": "프라이부르크 弗莱堡", "Salzburg": "잘츠부르크 萨尔茨堡", "Graz": "그라츠 格拉茨", "Mannheim": "만하임 曼海姆", "Heidelberg": "하이델베르크 海德堡", "Mainz": "마인츠 美因茨", "Wiesbaden": "비스바덴 威斯巴登", "Saarbrücken": "자르브뤼켄 萨尔布吕肯", "Würzburg": "뷔르츠부르크 维尔茨堡", "Nürnberg": "뉘른베르크 Nuremberg 纽伦堡", "Münster": "뮌스터 明斯特", "Bremen": "브레멘 不来梅", "Oldenburg": "올덴부르크 奥尔登堡", "Braunschweig": "브라운슈바이크 Brunswick 不伦瑞克", "Elmshorn": "엘름스호른", "Paris": "파리 巴黎", "Amsterdam": "암스테르담 阿姆斯特丹", "Napoli": "나폴리 Neapel Naples 那不勒斯", "Parma": "파르마 帕尔马", "Milano": "밀라노 Mailand Milan 米兰", "Roma": "로마 Rom Rome 罗马", "Zürich": "취리히 Zurich 苏黎世", "Basel": "바젤 巴塞尔", "Bonn": "본 波恩", "Bochum": "보훔 波鸿", "Duisburg": "뒤스부르크 杜伊斯堡", "Passau": "파사우 帕绍", "Lübeck": "뤼베크 吕贝克", "Weimar": "바이마르 魏玛", "Trossingen": "트로싱엔", "Rostock": "로스토크 罗斯托克"};
// 한국 도시·도는 로마자로 저장돼 있어 한글 이름을 덧붙인다("서울 피아노").
const KR_ALSO = Object.fromEntries([...KR_REGIONS, ...KR_CITIES].map((c) => [c[0], c[1]]));
const countryWords = (code) => Object.values(COUNTRY_NAMES[code] || {}).join(" ");
const cityAlso = (n) => (KR_ALSO[n] || "") + " " + Object.keys(CITY_ALSO).filter((k) => String(n || "").startsWith(k)).map((k) => CITY_ALSO[k]).join(" ");
const plain = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
const all = Object.values(PRO_TEXT);
const instrumentWords = (id) => {
  const i = INSTRUMENT_IDS.indexOf(id);
  return i < 0 ? id : `${all.map((t) => t.instruments[i]).join(" ")} ${ALSO[id] || ""}`;
};
const categoryWords = (label) => {
  const i = PRO_TEXT.ko.categories.indexOf(label);
  return `${label} ${i < 0 ? "" : all.map((t) => t.categories[i]).join(" ")} ${ALSO_CATEGORY[label] || ""}`;
};
const cache = new WeakMap();
function words(p) {
  if (!cache.has(p)) {
    const places = Array.isArray(p.locations) ? p.locations.flatMap((l) => [l?.n, l?.r]) : [];
    cache.set(p, plain([p.display_name, p.display_name_latin, p.headline, p.bio, p.country, p.postal_code, ...places, ...[p.country, ...(Array.isArray(p.locations) ? p.locations.map((l) => l?.c) : [])].map(countryWords), ...[p.postal_code?.replace(/^\s*\d+\s*/, ""), ...places].map(cityAlso),
      ...(p.instrument_ids || []).map(instrumentWords), ...(p.category_labels || []).map(categoryWords)].join(" ")));
  }
  return cache.get(p);
}

// 분야 이름으로 찾으면 그 분야를 등록한 사람만 나온다(소개 글에 그 낱말이 있기만 한 사람은 빼고).
// 이름은 8개 언어 전부와, 검색칸 아래 버튼이 쓰는 짧은 말. 긴 이름부터 맞춰 본다.
const SHORT = [["gesang", 0], ["성악", 0], ["声乐", 0], ["theorie", 2], ["이론", 2], ["korrepet", 3], ["korrepetition", 3], ["반주", 3], ["伴奏", 3], ["앙상블", 4],
  ["독일어", 5], ["이탈리아어", 6], ["영어", 7], ["übungsraum", 8], ["통역", 9]];
const NAMES = [...all.flatMap((t) => t.categories.map((n, i) => [n, i])), ...SHORT].map(([n, i]) => [plain(n), i]).sort((a, b) => b[0].length - a[0].length);
const FILLER = new Set("unterricht lehrer lehrerin in lesson lessons teacher teachers cours professeur lezioni lezione insegnante clases clase profesor уроки 레슨 과외 선생님 선생 老师 课".split(" ").map(plain));
// 붙여 쓴 「성악레슨」「피아노선생님」도 띄어 쓴 것과 같게.
const GLUED = new RegExp(`(\\S)(${["레슨", "과외", "선생님"].map(plain).join("|")})(?=\\s|$)`, "g");
function split(query) {
  const q = plain(query).trim().replace(/\s+/g, " ").replace(GLUED, "$1 $2");
  const hit = NAMES.find(([n]) => q === n || q.startsWith(`${n} `) || q.endsWith(` ${n}`));
  if (!hit) return { cat: -1, rest: q };
  return { cat: hit[1], rest: (q.startsWith(hit[0]) ? q.slice(hit[0].length) : q.slice(0, -hit[0].length)).trim() };
}
/** 검색어가 분야 이름 하나뿐이면 그 번호, 아니면 -1 */
export const categoryOf = (query) => { const s = split(query); return s.rest ? -1 : s.cat; };

/** 띄어 쓴 낱말이 모두 맞아야 한다: "Geige Dortmund" */
export function matchesPro(p, query) {
  const { cat, rest } = split(query);
  if (cat >= 0 && !(p.category_labels || []).includes(PRO_TEXT.ko.categories[cat])) return false;
  // "Klavierunterricht", "피아노 레슨"처럼 악기 이름에 붙는 말은 빼고 본다.
  return rest.split(/\s+/).map((w) => w.replace(/(.{3})n?(unterricht|lehrerin|lehrer|stunden)$/, "$1"))
    .filter((w) => w && !FILLER.has(w)).every((w) => words(p).includes(w));
}
