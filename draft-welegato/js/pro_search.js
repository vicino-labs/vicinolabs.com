// 선생님 검색. 고른 악기·분야를 8개 언어 이름으로 찾고, 말할 때 쓰는 이름(Geige, Bratsche)도 알아듣는다.
import { PRO_TEXT, INSTRUMENT_IDS } from "./features/pro_text.js?v=swiss146";

const ALSO = {
  violin: "geige fiddle", viola: "bratsche 비올라", cello: "cello violoncello", doubleBass: "bass kontrabass 더블베이스",
  piano: "flügel", flute: "flöte querflöte", percussion: "schlagzeug percussion drums 드럼", horn: "waldhorn"
};
const ALSO_CATEGORY = {
  "성악 레슨": "gesang singen stimmbildung canto voice", "반주·오페라 코칭": "korrepetition begleitung accompagn. repertorio концертм. coaching",
  "음악이론": "theorie harmonielehre gehörbildung", "연습실": "übungsraum proberaum practice room репетиц. studio"
};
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
    cache.set(p, plain([p.display_name, p.display_name_latin, p.headline, p.bio, p.country, p.postal_code, ...places,
      ...(p.instrument_ids || []).map(instrumentWords), ...(p.category_labels || []).map(categoryWords)].join(" ")));
  }
  return cache.get(p);
}

/** 띄어 쓴 낱말이 모두 맞아야 한다: "Geige Dortmund" */
export const matchesPro = (p, query) => plain(query).split(/\s+/).filter(Boolean).every((w) => words(p).includes(w));
