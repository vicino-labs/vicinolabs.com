// 서버가 거절한 까닭을 사람이 읽을 말로 바꾼다. 앱과 같은 문장이다.
import { ui } from "./ui_text.js?v=swiss202";

const TEXT = [
  [/insufficient_points/, "포인트가 부족합니다."],
  [/already_pending/, "이미 답을 기다리는 상담이 있습니다."],
  [/daily_limit/, "오늘 보낼 수 있는 상담 요청을 모두 사용했습니다."],
  [/recipient_unavailable|invalid_recipient|blocked/, "지금은 이 사용자에게 상담을 보낼 수 없습니다."],
  [/conversation_exists|not_pending|expired/, "이미 처리됐거나 기한이 지난 요청입니다."],
  [/target_mismatch/, "이 선생님은 고른 대상의 레슨 요청을 받지 않습니다. 레슨 받을 사람 정보를 확인해 주세요."],
  [/contact_info_not_allowed/, "이메일, 전화번호, 카톡 같은 메신저 아이디, 홈페이지·유튜브 등의 링크는 적을 수 없습니다. 상담이 수락되면 채팅에서 주고받아 주세요."],
  [/phone_not_verified/, "휴대폰 인증을 해야 레슨 요청을 올릴 수 있습니다."],
  [/too_many_open_requests/, "열린 찾아요 글은 5개까지 올릴 수 있습니다. 다른 글을 마감한 뒤 올려 주세요."]
];

export function errText(lang, err) {
  const raw = `${err?.detail || ""} ${err?.message || err || ""}`;
  const hit = TEXT.find(([re]) => re.test(raw));
  if (!hit) console.warn("[welegato]", raw);
  return ui(lang, hit ? hit[1] : "요청을 처리하지 못했습니다. 잠시 후 다시 시도해주세요.");
}
