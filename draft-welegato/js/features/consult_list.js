// 상담 요청 목록: 앱 screens/consultations_screen.dart 와 같은 규칙과 모양.
// 문구는 앱 번역(app_*.arb)에서 가져왔다. 바꿀 때는 앱과 함께 바꾼다.
import { esc } from "../config.js?v=swiss188";

const T = {
  ko: {"received": "받은 요청", "sent": "보낸 요청", "noReceived": "받은 상담 요청이 없습니다", "noSent": "보낸 상담 요청이 없습니다", "note": "48시간 안에 답하지 않으면 요청이 자동으로 만료됩니다.", "accept": "수락", "decline": "거절", "cancel": "요청 취소", "open": "채팅 열기", "offer": "프로 사용자의 제안", "pending": "대기 중", "accepted": "수락됨", "declined": "거절됨", "expired": "기한 만료", "cancelled": "취소됨", "free": "거절은 포인트가 들지 않습니다.", "noArchived": "보관된 요청이 없습니다", "under6": "만 6세 미만 (유아)", "a6_10": "만 6~10세 (초등 · Grundschule)", "a10_15": "만 10~15세", "a15_18": "만 15~18세", "adult": "만 18세 이상 (성인)", "hobby": "취미 (비전공)", "major": "전공", "beginner": "초급", "intermediate": "중급", "advanced": "고급", "en": "영어", "it": "이탈리아어", "fr": "프랑스어", "conversation": "회화", "exam": "시험 준비", "music": "음악용 (딕션·가사)"},
  en: {"received": "Received", "sent": "Sent", "noReceived": "No requests received yet", "noSent": "You haven't sent any requests", "note": "Requests expire automatically if not answered within 48 hours.", "accept": "Accept", "decline": "Decline", "cancel": "Cancel request", "open": "Open chat", "offer": "Offer from a pro", "pending": "Pending", "accepted": "Accepted", "declined": "Declined", "expired": "Expired", "cancelled": "Cancelled", "free": "Declining costs no points.", "noArchived": "No archived requests", "under6": "Under 6 (preschool)", "a6_10": "6–10 (primary · Grundschule)", "a10_15": "10–15", "a15_18": "15–18", "adult": "18 and over (adult)", "hobby": "Hobby", "major": "Major", "beginner": "Beginner", "intermediate": "Intermediate", "advanced": "Advanced", "en": "English", "it": "Italian", "fr": "French", "conversation": "Conversation", "exam": "Exam preparation", "music": "For music (diction, lyrics)"},
  de: {"received": "Erhalten", "sent": "Gesendet", "noReceived": "Noch keine Anfragen erhalten", "noSent": "Sie haben noch keine Anfragen gesendet", "note": "Anfragen verfallen automatisch, wenn sie nicht innerhalb von 48 Stunden beantwortet werden.", "accept": "Annehmen", "decline": "Ablehnen", "cancel": "Anfrage zurückziehen", "open": "Chat öffnen", "offer": "Angebot eines Profis", "pending": "Offen", "accepted": "Angenommen", "declined": "Abgelehnt", "expired": "Abgelaufen", "cancelled": "Zurückgezogen", "free": "Ablehnen kostet keine Punkte.", "noArchived": "Keine archivierten Anfragen", "under6": "unter 6 Jahren", "a6_10": "6–10 Jahre (Grundschule)", "a10_15": "10–15 Jahre", "a15_18": "15–18 Jahre", "adult": "ab 18 Jahren", "hobby": "Hobby", "major": "Studium & Beruf (Hauptfach)", "beginner": "Anfänger", "intermediate": "Fortgeschritten", "advanced": "Sehr fortgeschritten", "en": "Englisch", "it": "Italienisch", "fr": "Französisch", "conversation": "Konversation", "exam": "Prüfungsvorbereitung", "music": "Für die Musik (Diktion, Texte)"},
  it: {"received": "Ricevute", "sent": "Inviate", "noReceived": "Nessuna richiesta ricevuta", "noSent": "Non hai ancora inviato richieste", "note": "Le richieste scadono automaticamente se non ricevono risposta entro 48 ore.", "accept": "Accetta", "decline": "Rifiuta", "cancel": "Annulla richiesta", "open": "Apri chat", "offer": "Proposta di un professionista", "pending": "In attesa", "accepted": "Accettata", "declined": "Rifiutata", "expired": "Scaduta", "cancelled": "Annullata", "free": "Rifiutare non costa punti.", "noArchived": "Nessuna richiesta archiviata", "under6": "Sotto i 6 anni (prescolare)", "a6_10": "6–10 anni (primaria · Grundschule)", "a10_15": "10–15 anni", "a15_18": "15–18 anni", "adult": "18 anni e oltre (adulti)", "hobby": "Hobby", "major": "Professionale", "beginner": "Principiante", "intermediate": "Intermedio", "advanced": "Avanzato", "en": "Inglese", "it": "Italiano", "fr": "Francese", "conversation": "Conversazione", "exam": "Preparazione esami", "music": "Per la musica (dizione, testi)"},
  fr: {"received": "Reçues", "sent": "Envoyées", "noReceived": "Aucune demande reçue pour le moment", "noSent": "Vous n'avez envoyé aucune demande", "note": "Les demandes expirent automatiquement sans réponse sous 48 heures.", "accept": "Accepter", "decline": "Refuser", "cancel": "Annuler la demande", "open": "Ouvrir la conversation", "offer": "Proposition d'un pro", "pending": "En attente", "accepted": "Acceptée", "declined": "Refusée", "expired": "Expirée", "cancelled": "Annulée", "free": "Refuser ne coûte aucun point.", "noArchived": "Aucune demande archivée", "under6": "Moins de 6 ans (maternelle)", "a6_10": "6–10 ans (primaire · Grundschule)", "a10_15": "10–15 ans", "a15_18": "15–18 ans", "adult": "18 ans et plus (adulte)", "hobby": "Loisir", "major": "Études & métier", "beginner": "Débutant", "intermediate": "Intermédiaire", "advanced": "Avancé", "en": "Anglais", "it": "Italien", "fr": "Français", "conversation": "Conversation", "exam": "Préparation aux examens", "music": "Pour la musique (diction, textes)"},
  zh: {"received": "收到的", "sent": "发出的", "noReceived": "还没有收到请求", "noSent": "你还没有发出请求", "note": "48 小时内未回复的请求会自动过期。", "accept": "接受", "decline": "拒绝", "cancel": "取消请求", "open": "打开聊天", "offer": "来自专业人士的邀请", "pending": "待处理", "accepted": "已接受", "declined": "已拒绝", "expired": "已过期", "cancelled": "已取消", "free": "拒绝不消耗积分。", "noArchived": "没有已归档的请求", "under6": "6岁以下（学龄前）", "a6_10": "6–10岁（小学 · Grundschule）", "a10_15": "10–15岁", "a15_18": "15–18岁", "adult": "18岁及以上（成人）", "hobby": "兴趣（非专业）", "major": "专业", "beginner": "初级", "intermediate": "中级", "advanced": "高级", "en": "英语", "it": "意大利语", "fr": "法语", "conversation": "会话", "exam": "备考", "music": "音乐用（咬字·歌词）"},
  es: {"received": "Recibidas", "sent": "Enviadas", "noReceived": "Aún no has recibido solicitudes", "noSent": "No has enviado ninguna solicitud", "note": "Las solicitudes caducan automáticamente si no se responden en 48 horas.", "accept": "Aceptar", "decline": "Rechazar", "cancel": "Cancelar solicitud", "open": "Abrir chat", "offer": "Oferta de un profesional", "pending": "Pendiente", "accepted": "Aceptada", "declined": "Rechazada", "expired": "Caducada", "cancelled": "Cancelada", "free": "Rechazar no cuesta puntos.", "noArchived": "No hay solicitudes archivadas", "under6": "Menos de 6 (preescolar)", "a6_10": "6–10 (primaria · Grundschule)", "a10_15": "10–15", "a15_18": "15–18", "adult": "18 o más (adulto)", "hobby": "Afición", "major": "Profesional", "beginner": "Principiante", "intermediate": "Intermedio", "advanced": "Avanzado", "en": "Inglés", "it": "Italiano", "fr": "Francés", "conversation": "Conversación", "exam": "Preparación de exámenes", "music": "Para la música (dicción, textos)"},
  ru: {"received": "Входящие", "sent": "Отправленные", "noReceived": "Запросов пока нет", "noSent": "Вы ещё не отправляли запросов", "note": "Запросы автоматически истекают, если на них не ответить за 48 часов.", "accept": "Принять", "decline": "Отклонить", "cancel": "Отменить запрос", "open": "Открыть чат", "offer": "Предложение от специалиста", "pending": "Ожидает", "accepted": "Принят", "declined": "Отклонён", "expired": "Истёк", "cancelled": "Отменён", "free": "Отказ не стоит баллов.", "noArchived": "В архиве нет запросов", "under6": "До 6 лет (дошкольники)", "a6_10": "6–10 (начальная школа)", "a10_15": "10–15", "a15_18": "15–18", "adult": "18 и старше (взрослые)", "hobby": "Для себя", "major": "Профессионально", "beginner": "Начальный", "intermediate": "Средний", "advanced": "Продвинутый", "en": "Английский", "it": "Итальянский", "fr": "Французский", "conversation": "Разговорная речь", "exam": "Подготовка к экзамену", "music": "Для музыки (дикция, тексты)"},
};
const textOf = (lang) => T[lang] || T.en;

const isIncoming = (c, uid) => c.recipient_id === uid;
const mine = (c, uid, what) => c[`${isIncoming(c, uid) ? "recipient" : "requester"}_${what}_at`];
// 내 목록에서 지운 요청은 앱처럼 숨긴다.
export const visibleConsults = (rows, uid) => rows.filter((c) => !mine(c, uid, "hidden"));

// 서버가 정리하기 전이라도 기한이 지났으면 만료로 보인다.
const statusOf = (c) => {
  const st = c.status || "pending";
  return st === "pending" && c.expires_at && Date.parse(c.expires_at) <= Date.now() ? "expired" : st;
};

const learnerLine = (c, t) => [
  c.learner_age_group && (t[c.learner_age_group] || t[`a${c.learner_age_group}`]),
  t[c.learner_track], t[c.learner_skill_level], t[c.language], c.cefr_level, t[c.language_goal]
].filter(Boolean).join(" · ");

let view = "received";

/** 목록을 그린다. person(c) 은 { id, name, photo } 를 준다. */
export function consultsHtml({ rows, uid, lang, archivedLabel, moreLabel, time, person, translations }) {
  const t = textOf(lang);
  const all = visibleConsults(rows, uid);
  const groups = {
    received: all.filter((c) => isIncoming(c, uid) && !mine(c, uid, "archived")),
    sent: all.filter((c) => !isIncoming(c, uid) && !mine(c, uid, "archived")),
    archived: all.filter((c) => mine(c, uid, "archived"))
  };
  if (view === "archived" && !groups.archived.length) view = "received";
  const waiting = groups.received.filter((c) => statusOf(c) === "pending").length;
  const seg = (key, label, badge) => `<button type="button" role="tab" aria-selected="${view === key}" class="cq-seg-btn${view === key ? " is-active" : ""}" data-cq-view="${key}">${esc(label)}${badge ? ` <span class="conv-unread">${badge}</span>` : ""}</button>`;
  const list = groups[view];
  const empty = { received: t.noReceived, sent: t.noSent, archived: t.noArchived }[view];

  const item = (c) => {
    const incoming = isIncoming(c, uid);
    const st = statusOf(c);
    const who = person(c);
    const orig = c.message || "";
    const tr = incoming ? translations[c.id] : "";
    const learner = learnerLine(c, t);
    let actions = "";
    if (st === "pending" && incoming) {
      actions = `${c.requester_is_pro ? "" : `<p class="cq-hint">${esc(t.free)}</p>`}<div class="cq-actions">
        <button class="btn btn-outline press" type="button" data-resp-id="${esc(c.id)}" data-accept="false">${esc(t.decline)}</button>
        <button class="btn btn-wine press" type="button" data-resp-id="${esc(c.id)}" data-accept="true">${esc(t.accept)}</button></div>`;
    } else if (st === "pending") {
      actions = `<div class="cq-actions"><button class="btn btn-outline press" type="button" data-cancel-id="${esc(c.id)}">${esc(t.cancel)}</button></div>`;
    } else if (st === "accepted" && c.conversation_id) {
      actions = `<div class="cq-actions"><button class="btn btn-outline press" type="button" data-open-conv="${esc(c.conversation_id)}">${esc(t.open)}</button></div>`;
    }
    const initial = `<span class="conv-avatar">${esc((who.name || "?").trim().slice(0, 1).toUpperCase())}</span>`;
    return `<article class="cq-item">
      ${who.photo ? `<img class="conv-avatar" src="${esc(who.photo)}" alt="" loading="lazy" />` : initial}
      <div class="cq-main">
        <div class="cq-head"><strong>${esc(who.name)}</strong><time>${esc(time(c.created_at))}</time>${incoming && who.id ? `<button type="button" class="cq-more" data-safety-id="${esc(c.id)}" data-safety-user="${esc(who.id)}" data-safety-name="${esc(who.name)}" aria-label="${esc(moreLabel)}">⋯</button>` : ""}</div>
        <div class="cq-status is-${esc(st)}">${esc(t[st] || st)}${incoming && c.requester_is_pro ? ` · ${esc(t.offer)}` : ""}</div>
        <p class="cq-text">${esc(tr || orig)}</p>
        ${tr && tr !== orig ? `<p class="cq-orig">${esc(orig)}</p>` : ""}
        ${learner ? `<p class="cq-learner">${esc(learner)}</p>` : ""}
        ${actions}
      </div>
    </article>`;
  };

  return `<div class="cq">
    <div class="cq-seg" role="tablist">${seg("received", t.received, waiting)}${seg("sent", t.sent)}${groups.archived.length ? seg("archived", archivedLabel) : ""}</div>
    ${view === "received" && waiting ? `<p class="cq-hint">${esc(t.note)}</p>` : ""}
    ${list.length ? list.map(item).join("") : `<div class="empty">${esc(empty)}</div>`}
  </div>`;
}
export function bindConsultViews(box, repaint) {
  box.querySelectorAll("[data-cq-view]").forEach((b) => b.addEventListener("click", () => { view = b.dataset.cqView; repaint(); }));
}
