// 공개 글에 연락처가 있는지. 앱의 util/contact_info.dart 와 같은 규칙(서버도 한 번 더 막는다).
const EMAIL = /[A-Za-z0-9._%+\-]+\s*(@|\(at\)|\[at\])\s*[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/;
const MESSENGER = /(kakao|카톡|카카오\s*톡|카카오\s*아이디|오픈\s*채팅|whats\s*app|왓츠\s*앱|telegram|텔레그램|wa\.me|t\.me\/|line\s*id|라인\s*아이디|signal\s*:|wechat|위챗|微信)/i;
const LINK = /(https?:\/\/|www\.|youtu\.be|\b[a-z0-9\-]+\.(com|de|at|ch|net|org|io|kr|it|fr|eu|info|me|tv|co|be|nl|pl|cz|uk|app|page|site)\b)/i;
const phoneLike = (run) => run.replace(/\D/g, "").length >= 9 && !run.split(/\D+/).filter(Boolean).every((g) => /^(19|20)\d\d$/.test(g));
export const hasContactInfo = (text) => EMAIL.test(text) || MESSENGER.test(text) || LINK.test(text) || (text.match(/\+?\d[\d\s\-./()]{6,}\d/g) || []).some(phoneLike);
