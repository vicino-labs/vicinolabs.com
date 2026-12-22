// 신고·차단: 앱의 widgets/safety_actions.dart 와 같은 동작.
// 문구는 앱 번역(app_*.arb)에서 그대로 가져왔다. 바꿀 때는 앱과 함께 바꾼다.
import { esc } from "../config.js?v=swiss187";
import { getSession, sbGet, sbPost, sbDelete, sbRpc } from "../supabase.js?v=swiss187";

const T = {
  ko: {"menu": "더보기", "report": "신고하기", "block": "차단하기", "unblock": "차단 해제", "title": "신고하기", "sub": "{name}님을 신고하는 이유를 골라 주세요.", "spam": "스팸·광고", "harassment": "욕설·괴롭힘", "inappropriate": "부적절한 내용", "fraud": "사기·돈 요구", "illegal": "불법 서비스 (무자격 법률 상담·중개 등)", "impersonation": "사칭·거짓 경력", "other": "기타", "hint": "무슨 일이 있었는지 적어 주세요 (선택)", "evChat": "신고하면 검토를 위해 이 대화의 최근 메시지(최대 30개)가 운영팀에 함께 전달됩니다.", "evCons": "신고하면 검토를 위해 상담 요청 메시지가 운영팀에 함께 전달됩니다.", "send": "신고 보내기", "sent": "신고가 접수됐습니다. 검토한 뒤 필요한 조치를 하겠습니다.", "failed": "신고를 보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.", "limit": "오늘은 더 신고할 수 없습니다. 급한 일은 contact@welegato.com으로 알려 주세요.", "bTitle": "{name}님을 차단할까요?", "bBody": "차단하면 서로 메시지와 상담 요청을 보낼 수 없고, 검색에서도 보이지 않습니다. 상대에게는 알리지 않으며, 같은 메뉴에서 언제든 해제할 수 있습니다.", "bDone": "차단했습니다", "uDone": "차단을 해제했습니다", "byMe": "차단한 사용자입니다. 메시지를 보내려면 차단을 해제해 주세요.", "byOther": "지금은 이 사용자에게 메시지를 보낼 수 없습니다.", "cancel": "취소"},
  en: {"menu": "More", "report": "Report", "block": "Block", "unblock": "Unblock", "title": "Report", "sub": "Why are you reporting {name}?", "spam": "Spam or advertising", "harassment": "Insults or harassment", "inappropriate": "Inappropriate content", "fraud": "Scam or money requests", "illegal": "Illegal services (e.g. unlicensed legal advice or brokerage)", "impersonation": "Impersonation or false credentials", "other": "Other", "hint": "Tell us what happened (optional)", "evChat": "To review your report, the latest messages of this chat (up to 30) are shared with our team.", "evCons": "To review your report, the consultation message is shared with our team.", "send": "Send report", "sent": "Thanks, your report was received. We will review it and take action if needed.", "failed": "Could not send the report. Please try again later.", "limit": "You cannot send more reports today. For urgent matters, write to contact@welegato.com.", "bTitle": "Block {name}?", "bBody": "You will no longer be able to send each other messages or consultation requests, and they will be hidden from your search. They will not be notified. You can unblock anytime from the same menu.", "bDone": "Blocked", "uDone": "Unblocked", "byMe": "You blocked this user. Unblock them to send messages.", "byOther": "You cannot send messages to this user right now.", "cancel": "Cancel"},
  de: {"menu": "Mehr", "report": "Melden", "block": "Blockieren", "unblock": "Blockierung aufheben", "title": "Melden", "sub": "Warum melden Sie {name}?", "spam": "Spam oder Werbung", "harassment": "Beleidigung oder Belästigung", "inappropriate": "Unangemessene Inhalte", "fraud": "Betrug oder Geldforderungen", "illegal": "Illegale Leistungen (z. B. Rechtsberatung oder Vermittlung ohne Erlaubnis)", "impersonation": "Identitätsbetrug oder falsche Angaben zur Qualifikation", "other": "Sonstiges", "hint": "Beschreiben Sie kurz, was passiert ist (optional)", "evChat": "Zur Prüfung werden die letzten Nachrichten dieses Chats (bis zu 30) an unser Team übermittelt.", "evCons": "Zur Prüfung wird die Nachricht der Beratungsanfrage an unser Team übermittelt.", "send": "Meldung senden", "sent": "Danke, Ihre Meldung ist eingegangen. Wir prüfen sie und handeln, falls nötig.", "failed": "Die Meldung konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.", "limit": "Heute können Sie keine weiteren Meldungen senden. In dringenden Fällen schreiben Sie an contact@welegato.com.", "bTitle": "{name} blockieren?", "bBody": "Sie können sich dann keine Nachrichten oder Beratungsanfragen mehr schicken, und die Person wird in Ihrer Suche ausgeblendet. Sie wird nicht benachrichtigt. Sie können die Blockierung jederzeit im selben Menü aufheben.", "bDone": "Blockiert", "uDone": "Blockierung aufgehoben", "byMe": "Sie haben diese Person blockiert. Heben Sie die Blockierung auf, um Nachrichten zu senden.", "byOther": "Sie können dieser Person gerade keine Nachrichten senden.", "cancel": "Abbrechen"},
  it: {"menu": "Altro", "report": "Segnala", "block": "Blocca", "unblock": "Sblocca", "title": "Segnala", "sub": "Perché segnali {name}?", "spam": "Spam o pubblicità", "harassment": "Insulti o molestie", "inappropriate": "Contenuti inappropriati", "fraud": "Truffa o richieste di denaro", "illegal": "Servizi illegali (es. consulenza legale o intermediazione senza abilitazione)", "impersonation": "Furto d’identità o titoli falsi", "other": "Altro", "hint": "Racconta cosa è successo (facoltativo)", "evChat": "Per la verifica, gli ultimi messaggi di questa chat (fino a 30) vengono condivisi con il nostro team.", "evCons": "Per la verifica, il messaggio della richiesta viene condiviso con il nostro team.", "send": "Invia segnalazione", "sent": "Grazie, abbiamo ricevuto la segnalazione. La esamineremo e interverremo se necessario.", "failed": "Impossibile inviare la segnalazione. Riprova più tardi.", "limit": "Oggi non puoi inviare altre segnalazioni. Per urgenze scrivi a contact@welegato.com.", "bTitle": "Bloccare {name}?", "bBody": "Non potrete più inviarvi messaggi o richieste di consulenza e la persona sarà nascosta nella tua ricerca. Non riceverà alcuna notifica. Puoi sbloccarla in qualsiasi momento dallo stesso menu.", "bDone": "Bloccato", "uDone": "Sbloccato", "byMe": "Hai bloccato questo utente. Sbloccalo per inviare messaggi.", "byOther": "Al momento non puoi inviare messaggi a questo utente.", "cancel": "Annulla"},
  fr: {"menu": "Plus", "report": "Signaler", "block": "Bloquer", "unblock": "Débloquer", "title": "Signaler", "sub": "Pourquoi signalez-vous {name} ?", "spam": "Spam ou publicité", "harassment": "Insultes ou harcèlement", "inappropriate": "Contenu inapproprié", "fraud": "Arnaque ou demande d'argent", "illegal": "Services illégaux (ex. conseil juridique ou intermédiation sans habilitation)", "impersonation": "Usurpation d'identité ou faux diplômes", "other": "Autre", "hint": "Dites-nous ce qui s'est passé (facultatif)", "evChat": "Pour examiner votre signalement, les derniers messages de cette conversation (jusqu'à 30) sont transmis à notre équipe.", "evCons": "Pour examiner votre signalement, le message de la demande de consultation est transmis à notre équipe.", "send": "Envoyer le signalement", "sent": "Merci, votre signalement a été reçu. Nous l'examinerons et agirons si nécessaire.", "failed": "Impossible d'envoyer le signalement. Veuillez réessayer plus tard.", "limit": "Vous ne pouvez plus envoyer de signalement aujourd'hui. En cas d'urgence, écrivez à contact@welegato.com.", "bTitle": "Bloquer {name} ?", "bBody": "Vous ne pourrez plus vous envoyer de messages ni de demandes de consultation, et cette personne sera masquée dans votre recherche. Elle ne sera pas prévenue. Vous pouvez la débloquer à tout moment depuis le même menu.", "bDone": "Bloqué", "uDone": "Débloqué", "byMe": "Vous avez bloqué cet utilisateur. Débloquez-le pour envoyer des messages.", "byOther": "Vous ne pouvez pas envoyer de messages à cet utilisateur pour le moment.", "cancel": "Annuler"},
  zh: {"menu": "更多", "report": "举报", "block": "屏蔽", "unblock": "取消屏蔽", "title": "举报", "sub": "请选择举报 {name} 的原因。", "spam": "垃圾信息或广告", "harassment": "辱骂或骚扰", "inappropriate": "不当内容", "fraud": "诈骗或索要钱财", "illegal": "违法服务（如无资质的法律咨询或中介）", "impersonation": "冒充他人或虚假资历", "other": "其他", "hint": "请说明发生了什么（可选）", "evChat": "为审核举报，此聊天的最近消息（最多 30 条）会一并提供给运营团队。", "evCons": "为审核举报，咨询请求消息会一并提供给运营团队。", "send": "提交举报", "sent": "举报已收到。我们会审核并在必要时处理。", "failed": "举报发送失败，请稍后再试。", "limit": "今天无法再提交举报。如有紧急情况，请发送邮件至 contact@welegato.com。", "bTitle": "屏蔽 {name}？", "bBody": "屏蔽后，你们将无法互发消息和咨询请求，对方也不会出现在你的搜索中。对方不会收到通知。随时可以在同一菜单中取消屏蔽。", "bDone": "已屏蔽", "uDone": "已取消屏蔽", "byMe": "你已屏蔽该用户。取消屏蔽后才能发送消息。", "byOther": "目前无法向该用户发送消息。", "cancel": "取消"},
  es: {"menu": "Más", "report": "Denunciar", "block": "Bloquear", "unblock": "Desbloquear", "title": "Denunciar", "sub": "¿Por qué denuncias a {name}?", "spam": "Spam o publicidad", "harassment": "Insultos o acoso", "inappropriate": "Contenido inapropiado", "fraud": "Estafa o petición de dinero", "illegal": "Servicios ilegales (p. ej. asesoría legal o intermediación sin licencia)", "impersonation": "Suplantación o títulos falsos", "other": "Otro", "hint": "Cuéntanos qué pasó (opcional)", "evChat": "Para revisar tu denuncia, se comparten con nuestro equipo los últimos mensajes de este chat (hasta 30).", "evCons": "Para revisar tu denuncia, se comparte con nuestro equipo el mensaje de la consulta.", "send": "Enviar denuncia", "sent": "Gracias, hemos recibido tu denuncia. La revisaremos y actuaremos si es necesario.", "failed": "No se pudo enviar la denuncia. Inténtalo más tarde.", "limit": "Hoy no puedes enviar más denuncias. Para asuntos urgentes, escribe a contact@welegato.com.", "bTitle": "¿Bloquear a {name}?", "bBody": "Ya no podréis enviaros mensajes ni solicitudes de consulta, y dejará de aparecer en tu búsqueda. No recibirá ningún aviso. Puedes desbloquear cuando quieras desde el mismo menú.", "bDone": "Bloqueado", "uDone": "Desbloqueado", "byMe": "Has bloqueado a este usuario. Desbloquéalo para enviar mensajes.", "byOther": "Ahora mismo no puedes enviar mensajes a este usuario.", "cancel": "Cancelar"},
  ru: {"menu": "Ещё", "report": "Пожаловаться", "block": "Заблокировать", "unblock": "Разблокировать", "title": "Жалоба", "sub": "Почему вы жалуетесь на {name}?", "spam": "Спам или реклама", "harassment": "Оскорбления или преследование", "inappropriate": "Неприемлемый контент", "fraud": "Мошенничество или просьбы о деньгах", "illegal": "Незаконные услуги (например, юридические консультации или посредничество без лицензии)", "impersonation": "Выдача себя за другого или ложные дипломы", "other": "Другое", "hint": "Расскажите, что произошло (необязательно)", "evChat": "Для проверки жалобы нашей команде передаются последние сообщения этого чата (до 30).", "evCons": "Для проверки жалобы нашей команде передаётся сообщение консультации.", "send": "Отправить жалобу", "sent": "Спасибо, жалоба получена. Мы её рассмотрим и при необходимости примем меры.", "failed": "Не удалось отправить жалобу. Попробуйте позже.", "limit": "Сегодня больше нельзя отправлять жалобы. По срочным вопросам пишите на contact@welegato.com.", "bTitle": "Заблокировать {name}?", "bBody": "Вы больше не сможете отправлять друг другу сообщения и запросы консультаций, и пользователь пропадёт из вашего поиска. Уведомление ему не придёт. Разблокировать можно в любой момент в том же меню.", "bDone": "Заблокировано", "uDone": "Разблокировано", "byMe": "Вы заблокировали этого пользователя. Разблокируйте, чтобы писать.", "byOther": "Сейчас нельзя отправить сообщение этому пользователю.", "cancel": "Отмена"}
};
const REASONS = ["spam", "harassment", "inappropriate", "fraud", "illegal", "impersonation", "other"];
export const safetyText = (lang) => T[lang] || T.en;

let blockedIds = new Set();
export const isBlocked = (id) => blockedIds.has(id);
export function clearBlocked() { blockedIds = new Set(); }
export async function loadBlocked() {
  const uid = getSession()?.user?.id;
  if (!uid) { clearBlocked(); return; }
  try {
    const rows = await sbGet(`user_blocks?select=blocked_id&blocker_id=eq.${encodeURIComponent(uid)}`);
    blockedIds = new Set((rows || []).map((r) => r.blocked_id));
  } catch (_) { /* 못 읽으면 전에 읽은 목록을 그대로 쓴다. 막는 일은 서버가 한다. */ }
}

export async function unblockUser(id) {
  const uid = getSession()?.user?.id;
  await sbDelete(`user_blocks?blocker_id=eq.${encodeURIComponent(uid)}&blocked_id=eq.${encodeURIComponent(id)}`);
  blockedIds.delete(id);
}
async function blockUser(id) {
  const uid = getSession()?.user?.id;
  try { await sbPost("user_blocks", { blocker_id: uid, blocked_id: id }); }
  catch (e) { if (!/409/.test(e.message)) throw e; } // 이미 차단한 사람
  blockedIds.add(id);
}

export function toast(msg) {
  document.getElementById("wlToast")?.remove();
  const el = document.createElement("div");
  el.id = "wlToast"; el.className = "wl-toast"; el.setAttribute("role", "status"); el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 5000);
}

export function dialog(html) {
  const dlg = document.createElement("dialog");
  dlg.className = "wl-dialog";
  dlg.innerHTML = html;
  document.body.appendChild(dlg);
  dlg.addEventListener("close", () => dlg.remove());
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-x]")) dlg.close(); });
  dlg.showModal();
  return dlg;
}

// context: "profile" | "chat" | "consultation". chat·consultation 이면 contextId 필수.
export function openReport({ userId, name, context, contextId = null, lang }) {
  const t = safetyText(lang);
  const ev = context === "chat" ? t.evChat : context === "consultation" ? t.evCons : "";
  const dlg = dialog(`<form>
    <h3>${esc(t.title)}</h3>
    <p>${esc(t.sub.replace("{name}", name))}</p>
    <div class="wl-reasons">${REASONS.map((r) => `<label><input type="radio" name="reason" value="${r}" required /> <span>${esc(t[r])}</span></label>`).join("")}</div>
    <textarea name="details" rows="3" maxlength="2000" placeholder="${esc(t.hint)}" aria-label="${esc(t.hint)}"></textarea>
    ${ev ? `<p class="wl-note">${esc(ev)}</p>` : ""}
    <div class="wl-dialog-foot"><button type="button" class="btn btn-outline press" data-x>${esc(t.cancel)}</button><button type="submit" class="btn btn-wine press">${esc(t.send)}</button></div>
  </form>`);
  dlg.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const btn = e.target.querySelector("[type=submit]");
    btn.disabled = true;
    try {
      await sbRpc("submit_report", { reported: userId, context, context_id: contextId, reason: f.get("reason"), details: (f.get("details") || "").trim() || null });
      dlg.close();
      toast(t.sent);
    } catch (err) {
      btn.disabled = false; // 쓴 글을 잃지 않게 창은 열어 둔다
      let p = dlg.querySelector(".wl-err");
      if (!p) { p = document.createElement("p"); p.className = "wl-err"; p.setAttribute("role", "alert"); e.target.querySelector(".wl-dialog-foot").before(p); }
      p.textContent = /daily_limit/.test(err.message) ? t.limit : t.failed;
    }
  });
}

export function openSafetyMenu({ userId, name, context, contextId = null, lang, onChange }) {
  const t = safetyText(lang);
  const blocked = isBlocked(userId);
  const dlg = dialog(`<h3>${esc(name)}</h3>
    <div class="wl-menu"><button type="button" data-a="report">${esc(t.report)}</button><button type="button" data-a="block">${esc(blocked ? t.unblock : t.block)}</button></div>
    <div class="wl-dialog-foot"><button type="button" class="btn btn-outline press" data-x>${esc(t.cancel)}</button></div>`);
  dlg.querySelector('[data-a="report"]').addEventListener("click", () => { dlg.close(); openReport({ userId, name, context, contextId, lang }); });
  dlg.querySelector('[data-a="block"]').addEventListener("click", async () => {
    dlg.close();
    if (blocked) {
      try { await unblockUser(userId); toast(t.uDone); onChange?.(false); } catch (_) { toast(t.failed); }
      return;
    }
    const c = dialog(`<h3>${esc(t.bTitle.replace("{name}", name))}</h3><p>${esc(t.bBody)}</p>
      <div class="wl-dialog-foot"><button type="button" class="btn btn-outline press" data-x>${esc(t.cancel)}</button><button type="button" class="btn btn-wine press" data-ok>${esc(t.block)}</button></div>`);
    c.querySelector("[data-ok]").addEventListener("click", async () => {
      c.close();
      try { await blockUser(userId); toast(t.bDone); onChange?.(true); } catch (_) { toast(t.failed); }
    });
  });
}
