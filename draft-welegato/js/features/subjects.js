// 전공(무엇)과 하는 일(레슨·반주·연주)을 나누어 묻고 보여 준다. 저장 모양은 예전 그대로다:
// category_labels(한국어 분야 이름) + instrument_ids. 앱의 lib/util/pro_subjects.dart 와 같은 규칙.
// 「성악 레슨」 없이 반주·연주만 하는 성악가는 instrument_ids 에 "voice" 를 넣어 성악임을 남긴다.
import { esc } from "../config.js?v=swiss177";
import { PRO_TEXT, INSTRUMENT_IDS } from "./pro_text.js?v=swiss177";

const LANGS = ["ko", "de", "en", "it", "fr", "zh", "es", "ru"];
const T = {
  voice: ["성악", "Gesang", "Singing", "Canto", "Chant", "声乐", "Canto", "Вокал"],
  inst: ["악기", "Instrument", "Instrument", "Strumento", "Instrument", "乐器", "Instrumento", "Инструмент"],
  other: ["목록에 없는 악기", "Anderes Instrument", "Another instrument", "Altro strumento", "Autre instrument", "其他乐器", "Otro instrumento", "Другой инструмент"],
  majorsTitle: ["전공이 무엇인가요?", "Was sind Ihre Fächer?", "What are your subjects?", "Quali sono le tue materie?", "Quelles sont vos disciplines ?", "你的专业是什么？", "¿Cuáles son tus especialidades?", "Какие у вас специальности?"],
  majorsHelp: ["여러 개 고를 수 있습니다. 학생은 여기서 고른 이름으로 선생님을 찾습니다.", "Mehrfachauswahl möglich. Unter diesen Fächern werden Sie in der Suche gefunden.", "Choose as many as apply. Students find you by these subjects.", "Puoi sceglierne più di una. Gli studenti ti trovano cercando queste materie.", "Plusieurs choix possibles. Les élèves vous trouvent grâce à ces disciplines.", "可以选择多项。学生会按你选择的专业来找老师。", "Puedes elegir varias. Los alumnos te encuentran por estas especialidades.", "Можно выбрать несколько. Ученики найдут вас по этим специальностям."],
  majorsNeed: ["전공을 하나 이상 골라 주세요.", "Bitte wählen Sie mindestens ein Fach.", "Please choose at least one subject.", "Scegli almeno una materia.", "Veuillez choisir au moins une discipline.", "请至少选择一个专业。", "Elige al menos una especialidad.", "Выберите хотя бы одну специальность."],
  worksTitle: ["어떤 일을 하시나요?", "Was bieten Sie an?", "What do you offer?", "Che cosa offri?", "Que proposez-vous ?", "你提供哪些服务？", "¿Qué ofreces?", "Что вы предлагаете?"],
  worksHelp: ["해당하는 것을 모두 골라 주세요.", "Bitte wählen Sie alles aus, was zutrifft.", "Choose everything that applies.", "Scegli tutto ciò che fa per te.", "Choisissez tout ce qui vous correspond.", "请选择所有符合的选项。", "Elige todo lo que corresponda.", "Выберите всё, что подходит."],
  worksNeed: ["하는 일을 하나 이상 골라 주세요.", "Bitte wählen Sie mindestens ein Angebot.", "Please choose at least one.", "Scegli almeno una voce.", "Veuillez faire au moins un choix.", "请至少选择一项。", "Elige al menos una opción.", "Выберите хотя бы один вариант."],
  lesson: ["레슨", "Unterricht", "Lessons", "Lezioni", "Cours", "授课", "Clases", "Уроки"],
  accomp: ["반주·코칭", "Begleitung & Korrepetition", "Accompaniment & coaching", "Accompagnamento", "Accompagnement", "伴奏与指导", "Acompañamiento", "Аккомпанемент"],
  perform: ["연주", "Auftritte & Ensemble", "Performance & ensemble", "Concerti ed ensemble", "Concerts et ensembles", "演出与合奏", "Conciertos y conjuntos", "Концерты и ансамбли"],
  locked: ["인증 배지는 심사한 분야를 기준으로 드립니다. 바꾸려면 문의해 주세요.", "Das Abzeichen gilt für die geprüften Fächer. Für Änderungen schreiben Sie uns bitte.", "Your badge is based on the subjects we reviewed. Please contact us to change them.", "Il badge si basa sulle materie verificate. Per cambiarle, contattaci.", "Votre badge porte sur les disciplines vérifiées. Pour les modifier, contactez-nous.", "认证徽章以审核过的专业为准。如需修改，请联系我们。", "Tu insignia se basa en las especialidades revisadas. Para cambiarlas, contáctanos.", "Значок относится к проверенным специальностям. Чтобы изменить их, напишите нам."],
  lockedAdd: ["인증 배지가 있어 분야는 잠겨 있습니다. 악기는 지금 한 번 넣을 수 있으니 빠짐없이 골라 주세요.", "Ihre Fächer sind durch das Abzeichen festgelegt. Instrumente können Sie jetzt einmalig ergänzen, bitte wählen Sie alle aus.", "Your subjects are locked by the badge. You can add your instruments once now, so please choose them all.", "Le materie sono bloccate dal badge. Ora puoi aggiungere gli strumenti una sola volta: sceglili tutti.", "Vos disciplines sont verrouillées par le badge. Vous pouvez ajouter vos instruments une seule fois : choisissez-les tous.", "因已获认证，专业已锁定。乐器现在可以补充一次，请全部选好。", "Tus especialidades están bloqueadas por la insignia. Puedes añadir tus instrumentos una sola vez: elígelos todos.", "Специальности закреплены значком. Инструменты можно добавить один раз, выберите сразу все."]
};
export const subjectText = (lang, key) => T[key][LANGS.indexOf(lang)] ?? T[key][2];

const FIRST = ["piano", "violin", "cello", "flute", "guitar"];
const INSTRUMENTS = [...FIRST, ...INSTRUMENT_IDS.filter((id) => !FIRST.includes(id))];
const PLAIN = [2, 5, 6, 7, 8, 9]; // 음악이론·독일어·이탈리아어·영어·연습실·통역: 분야 이름이 곧 전공
export const WORKS = ["lesson", "accomp", "perform"];
const isMusic = (m) => !/^c\d$/.test(m);

const nameOf = (m, lang) => {
  const t = PRO_TEXT[lang] || PRO_TEXT.en;
  if (m === "voice" || m === "other" || m === "inst") return subjectText(lang, m);
  if (!isMusic(m)) return t.categories[Number(m.slice(1))];
  return t.instruments[INSTRUMENT_IDS.indexOf(m)];
};

/** 저장된 값 → { majors, works } */
export function readSubjects(p) {
  const cats = (Array.isArray(p?.category_labels) ? p.category_labels : []).map((l) => PRO_TEXT.ko.categories.indexOf(l));
  const ids = Array.isArray(p?.instrument_ids) ? p.instrument_ids : [];
  const ins = INSTRUMENTS.filter((id) => ids.includes(id));
  const majors = [...(cats.includes(0) || ids.includes("voice") ? ["voice"] : []), ...ins,
    ...(cats.includes(1) && !ins.length ? ["other"] : []), ...PLAIN.filter((i) => cats.includes(i)).map((i) => `c${i}`)];
  const works = [cats.includes(0) || cats.includes(1), cats.includes(3), cats.includes(4)];
  return { majors, works: WORKS.filter((_, i) => works[i]) };
}

/** { majors, works } → 저장할 값 */
export function writeSubjects({ majors, works }) {
  const music = majors.filter(isMusic), voice = music.includes("voice");
  const ins = music.filter((m) => INSTRUMENT_IDS.includes(m));
  const on = (w) => music.length > 0 && works.includes(w);
  const cats = [on("lesson") && voice && 0, on("lesson") && music.some((m) => m !== "voice") && 1,
    on("accomp") && 3, on("perform") && 4, ...PLAIN.filter((i) => majors.includes(`c${i}`))].filter((x) => x !== false).sort((a, b) => a - b);
  return { category_labels: cats.map((i) => PRO_TEXT.ko.categories[i]), instrument_ids: [...(voice && !cats.includes(0) ? ["voice"] : []), ...ins] };
}

/** 화면에 보일 이름. 악기를 안 고른 옛 프로필은 「악기」로 나온다. */
export function subjectNames(p, lang) {
  const s = readSubjects(p);
  return { majors: s.majors.map((m) => nameOf(m === "other" ? "inst" : m, lang)), works: s.works.map((w) => subjectText(lang, w)) };
}
/** 카드 한 줄: 전공 둘까지, 전공이 없으면 하는 일. */
export function subjectLine(p, lang, max = 2) {
  const { majors, works } = subjectNames(p, lang);
  return (majors.length ? majors : works).slice(0, max).join(" · ");
}

/** 가입과 수정이 함께 쓰는 고르는 칸. lock: "" | "all" | "add"(악기만 한 번 넣을 수 있음) */
export function subjectFields(lang, value, lock = "") {
  const chip = (name, v, label, on, off) => `<label><input type="checkbox" name="${name}" value="${v}"${on ? " checked" : ""}${off ? " disabled" : ""} /><span>${esc(label)}</span></label>`;
  const keys = ["voice", ...INSTRUMENTS, "other", ...PLAIN.filter((i) => i !== 9 || lang === "ko" || lang === "zh" || value.majors.includes("c9")).map((i) => `c${i}`)];
  const sec = (id, key, inner, hint) => `<section class="pr-sec" id="${id}"><h4 class="serif">${esc(subjectText(lang, `${key}Title`))}</h4><p class="auth-hint">${esc(hint)}</p><div class="pe-kinds">${inner}</div><p class="pr-err" role="alert" hidden></p></section>`;
  return sec("sjMajors", "majors", keys.map((m) => chip("sjMajor", m, nameOf(m, lang), value.majors.includes(m), lock === "all" || (lock === "add" && !INSTRUMENTS.includes(m)))).join(""), subjectText(lang, lock === "all" ? "locked" : lock === "add" ? "lockedAdd" : "majorsHelp"))
    + sec("sjWorks", "works", WORKS.map((w) => chip("sjWork", w, subjectText(lang, w), value.works.includes(w), Boolean(lock))).join(""), subjectText(lang, "worksHelp"));
}
/** 고를 때마다 change 를 부른다. */
export function bindSubjects(root, value, change = () => {}) {
  const works = root.querySelector("#sjWorks");
  const paint = () => { works.hidden = value.majors.length ? !value.majors.some(isMusic) : !value.works.length; };
  const got = (name) => [...root.querySelectorAll(`[name="${name}"]:checked`)].map((x) => x.value);
  root.querySelectorAll('[name="sjMajor"], [name="sjWork"]').forEach((x) => x.addEventListener("change", () => {
    value.majors = got("sjMajor"); value.works = got("sjWork");
    paint(); change();
  }));
  paint();
}
/** 빠진 것: [칸 id, 안내] 쌍. 다 골랐으면 빈 배열. */
export function missingSubjects(lang, value) {
  if (!value.majors.length) return [["sjMajors", subjectText(lang, "majorsNeed")]];
  return value.majors.some(isMusic) && !value.works.length ? [["sjWorks", subjectText(lang, "worksNeed")]] : [];
}
