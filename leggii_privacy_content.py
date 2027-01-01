"""Leggii(렛지 악보) 개인정보처리방침 본문 (ko/en/de/it) — leggii_legal.py가 HTML로 만든다.

2026-10-22 버전 1.0 (앱 1.0.0). 회원가입·서버 없음. 악보·필기는 기기 안에만.
인터넷: IMSLP 검색·다운로드(사용자가 할 때만), Google Play 결제, 링크.
글자 인식은 기기 안(Google ML Kit / Apple Vision) — ML Kit가 Google에 익명 진단 정보를 보낼 수 있어 적어 둔다.
안드로이드 자동 백업은 설정만(악보 제외) 사용자의 Google 계정에.
2026-11-05 버전 1.1 (앱 1.2.0~1.4.0): 레슨·리허설 녹음(기기 안에만), 녹음 재생 알림, AI 레슨 분석(Gemini, 요청 시),
구매·구독·AI 시간 서버 확인(가명 해시), 선택 로그인(위레가토 통합 아이디), 렛지에게 물어보기, 수탁자 목록.
2026-11-06 버전 1.2 (앱 1.5.0): 렛지 클라우드(Plus, Cloudflare R2), 아이디 삭제 시 클라우드 삭제, Plus 종료 후 90일.
2026-11-09 버전 1.3: 위레가토 채팅으로 클라우드 파일 7일 공유(링크만, 위레가토가 공유 기록 저장).
  (2026-11-05 시행 전 추가: AI 답 신고 — 사용자가 신고할 때만 AI 글·의견 180일 보관, Play AI 생성 콘텐츠 정책.)
2026-11-10 버전 1.4 (아이폰 출시 준비, 사장님 승인): App Store 구매 확인(Apple 서명 거래 정보, appAccountToken=가명 계정 번호,
원 거래 번호 해시), Apple 개인정보처리방침 링크, Apple로 로그인(이메일 가리기), 수탁자 Apple 줄, 외부 링크 App Store.
"""

from appoggio_privacy_content import EMAIL, _id_card


# Like welegato (the user's wish, 2026-11-07): the owner's name and address
# are not shown at the top; the first section points to the card in the last
# section (Contact) and to the Impressum. "@END@" becomes that section's number.
_OP_REF = {
    "ko": '운영자의 주소와 연락처는 <a href="#ko-@END@">이 문서 맨 아래</a>와 <a href="/impressum/">Impressum</a>에 있습니다.',
    "en": 'The operator\'s address and contact details are at <a href="#en-@END@">the end of this document</a> and in the <a href="/impressum/">Impressum</a>.',
    "de": 'Anschrift und Kontaktdaten des Anbieters finden Sie <a href="#de-@END@">am Ende dieses Dokuments</a> und im <a href="/impressum/">Impressum</a>.',
    "it": 'Indirizzo e contatti del gestore si trovano <a href="#it-@END@">alla fine di questo documento</a> e nell\'<a href="/impressum/">Impressum</a>.',
}


def _op_ref(lang):
    return f'<p class="op-ref">{_OP_REF[lang]}</p>'


def _fix_end(docs):
    """Points the op-ref links at the last section (the contact card)."""
    for lang, d in docs.items():
        n = str(len(d["sections"]))
        d["sections"] = [(h, b.replace("@END@", n)) for h, b in d["sections"]]

WELEGATO_PRIVACY = "https://welegato.com/legal/"
IMSLP_PRIVACY = "https://imslp.org/wiki/IMSLP:Privacy_Policy"
GOOGLE_PRIVACY = "https://policies.google.com/privacy"
MLKIT_TERMS = "https://developers.google.com/ml-kit/terms"

PRIVACY = {
 "ko": {
  "title": "렛지 악보(Leggii) 개인정보처리방침",
  "h1": "개인정보처리방침",
  "meta": [("시행일", "2027.01.01"), ("버전", "1.6"), ("운영자", "Vicino Labs")],
  "lede": "Vicino Labs가 만든 악보 앱 렛지 악보(Leggii)의 기본 기능은 회원가입 없이 기기 안에서만 동작하며, 악보·필기·녹음은 이용자의 기기에 저장됩니다. AI 레슨 분석, 구매 확인, 선택 로그인(위레가토 통합 아이디), 렛지 클라우드(Plus), 렛지에게 물어보기를 쓸 때만 저희 서버(EU)와 아래 서비스를 거칩니다. 앱이 다루는 정보를 정확하게 적어 둡니다.",
  "footer": "본 방침은 2027년 1월 1일부터 시행됩니다 (버전 1.6). 이번 변경: Google Gemini가 답할 수 없을 때 도우미가 Anthropic Claude로 답하는 내용을 더했습니다. 이전 버전 1.5: 2026년 11월 19일, 1.4: 2026년 11월 10일, 1.3: 2026년 11월 9일, 1.2: 2026년 11월 6일, 1.1: 2026년 11월 5일, 1.0: 2026년 10월 22일.",
  "other": "이용약관 보기 →",
  "sections": [
   ("처리자(운영자) 정보", _op_ref("ko") + "<p>Vicino Labs는 EU 일반개인정보보호규정(GDPR)상 이 앱과 관련된 개인정보 처리의 “컨트롤러(controller)”입니다.</p>"),
   ("핵심 요약", """<div class="summary-box"><ul>
<li>기본 기능은 회원가입 없이 쓸 수 있고, 악보(PDF)·필기·폴더·연주목록·녹음은 <strong>기기 안에만</strong> 저장됩니다. Leggii Plus의 <strong>렛지 클라우드</strong>를 쓰면 같은 아이디의 기기들을 위해 클라우드(Cloudflare R2)에도 저장됩니다.</li>
<li>광고 네트워크와 분석·추적 도구가 없습니다. 앱 아래의 배너는 같은 회사 서비스 welegato를 알리는 자체 배너입니다.</li>
<li><strong>AI 레슨 분석</strong>은 이용자가 요청할 때만 녹음 오디오를 Google Gemini로 보내 분석하고, 분석이 끝나면 오디오를 지웁니다. 결과는 기기에 저장됩니다.</li>
<li>구매·구독·AI 시간 확인을 위해 <strong>가명 번호</strong>로 저희 서버(EU, 독일 프랑크푸르트)를 씁니다.</li>
<li><strong>위레가토 통합 아이디</strong> 로그인은 선택입니다. 로그인하면 계정 정보는 위레가토 개인정보처리방침에 따라 처리됩니다.</li>
<li><strong>렛지에게 물어보기</strong>의 질문은 답을 만들 때만 보내며 내용을 저장하지 않습니다. AI 답을 직접 신고할 때만 그 글과 의견을 180일 보관합니다. 악보 찾기는 기기 안에서만 합니다.</li>
<li>사진 스캔과 첫 페이지 글자 인식은 기기 안에서 처리됩니다. IMSLP는 이용자가 검색·다운로드할 때만 연결합니다.</li>
</ul></div>"""),
   ("기기에 저장되는 정보", """<ul>
<li>이용자가 가져오거나 만든 악보 PDF, 미리보기 이미지</li>
<li>필기·기호·텍스트·반복 연결, 책갈피, 마지막으로 본 페이지</li>
<li>악보 정보(제목, 작곡가, 출판사), 폴더, 즐겨찾기, 연주목록</li>
<li>녹음 파일과 녹음 정보(종류, 작품·주제, 이용자가 적은 이름, 페이지 넘김 기록)</li>
<li>설정 — 언어, 펜, 메트로놈, 보기 효과, 무료 체험 시작일, Pro 구매 여부 등</li>
<li>AI 분석 결과와 그 PDF(개인 노트), 남은 AI 시간 표시, 앱 설치 때 만든 무작위 설치 번호(AI 분석·구매 확인·도우미를 쓸 때만 서버로 전송, 아래 참고)</li>
</ul>
<p>이 정보는 기기 안의 앱 전용 저장소에 있고 저희에게 전송되지 않습니다. 앱에서 악보를 지우거나 앱을 삭제하면 사라집니다. “보관함 백업”으로 만든 파일은 이용자가 고른 곳(드라이브, 컴퓨터 등)에만 저장됩니다. 처리 근거: 앱 기능 제공(GDPR 제6조 제1항 b호).</p>"""),
   ("안드로이드 자동 백업", f"""<p>안드로이드에서는 기기의 Google 백업 기능이 켜져 있으면 앱의 <strong>설정</strong>(악보 파일은 제외)이 이용자의 Google 계정에 백업되어, 다시 설치할 때 복원됩니다. 이 백업은 Google이 <a href="{GOOGLE_PRIVACY}" target="_blank" rel="noopener">Google 개인정보처리방침</a>에 따라 처리하며 저희는 볼 수 없습니다. 기기 설정에서 끌 수 있습니다.</p>"""),
   ("카메라·사진", """<p>“사진으로 PDF 만들기”를 쓸 때만 카메라 권한을 요청하거나 사진을 고르게 합니다. 촬영·선택한 사진은 기기 안에서 PDF로 바뀌며 저희에게 보내지지 않습니다.</p>"""),
   ("마이크·녹음", """<p>레슨·리허설·앙상블·연습을 녹음할 때만 마이크 권한을 요청합니다. 녹음은 이용자가 녹음 버튼을 눌러 시작하고 직접 멈춥니다. 화면이 꺼지거나 다른 앱으로 가도 녹음이 이어지도록, 녹음 중에는 “녹음 중” 알림이 표시됩니다. 소리를 깎지 않도록 자동 음량 조절은 쓰지 않습니다.</p>
<p>녹음 파일과 녹음 정보는 <strong>기기 안에만</strong> 저장되며, 이용자가 요청한 AI 레슨 분석(아래)의 경우를 빼면 저희에게 전송되지 않습니다. 안드로이드 자동 백업에는 들어가지 않고, 이용자가 만드는 “보관함 백업” 파일에는 함께 들어갑니다. 녹음을 보내면(오디오 파일 또는 페이지 기록이 담긴 렛지 녹음 파일) 기기의 공유 화면에서 이용자가 고른 앱·사람에게만 전달됩니다.</p>
<p>녹음을 다시 들을 때는 다른 화면이나 백그라운드에서도 이어지도록 재생 알림(재생·일시정지·정지)이 표시됩니다.</p>
<p>다른 사람이 함께 녹음되는 경우, 녹음 전에 그분들의 동의를 받는 것은 이용자의 책임입니다. 앱은 처음 녹음할 때 이를 안내하고 확인을 받습니다.</p>"""),
   ("AI 레슨 분석 (요청할 때만)", """<p>녹음에서 “AI 분석”을 누르고, 차감될 AI 시간을 확인한 뒤 시작할 때만 동작합니다. 처음 쓸 때 이 내용을 안내하고 동의를 받습니다.</p>
<ul>
<li><strong>보내는 정보:</strong> 녹음 오디오(작은 조각으로 나누어 모노로 압축), 녹음 종류, 이용자가 적은 작품·참석자 이름, “내 악기·파트”, 페이지 넘김 시각, 답변 언어.</li>
<li><strong>처리:</strong> 저희 서버(Supabase, EU)가 분석을 준비하고, 오디오는 Google의 Gemini API로 바로 올라가 레슨 노트 또는 대화 받아 적기를 만듭니다. 유료 API로 쓰며, Google은 이 데이터를 자사 모델 학습에 쓰지 않습니다.</li>
<li><strong>삭제:</strong> 오디오 조각은 각 부분의 분석이 끝나면 지우며, 남은 경우에도 Google이 48시간 안에 자동으로 지웁니다. 결과는 이용자 기기로 돌려보내 기기에만 저장되고, 서버의 중간 결과는 분석이 끝나면 지웁니다.</li>
<li><strong>서버에 남는 것:</strong> 남은 AI 시간 계산을 위한 기록(분석 시각, 길이, 종류, 차감된 분, 비용)과 가명 계정 번호. 녹음 내용과 결과는 남지 않습니다.</li>
</ul>
<p>처리 근거: 이용자가 요청한 기능의 제공(GDPR 제6조 제1항 b호). 녹음된 다른 사람의 동의는 이용자가 받아야 합니다. 만 16세 미만은 보호자의 동의를 받아 이용해 주세요. Google의 처리는 <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google 개인정보처리방침</a>을 따릅니다.</p>"""),
   ("글자 인식 (제목·작곡가 자동 채우기)", f"""<p>악보 첫 페이지의 제목과 작곡가를 읽을 때 기기 안의 글자 인식 기능을 씁니다 — 안드로이드는 Google ML Kit, iPhone·iPad는 Apple Vision. 페이지 이미지는 기기 밖으로 나가지 않습니다. 다만 Google ML Kit는 기능 개선·진단을 위해 기기 종류, 앱 버전, 처리 성능 같은 <strong>익명 사용 통계</strong>를 Google에 보낼 수 있습니다(<a href="{MLKIT_TERMS}" target="_blank" rel="noopener">ML Kit 약관</a>). 악보 내용이나 사진은 포함되지 않습니다.</p>"""),
   ("IMSLP 검색·다운로드", f"""<p>“IMSLP”를 고르면 앱이 공개 악보 사이트 IMSLP(imslp.org)에 검색어를 보내 곡과 파일 목록을 받아 오고, 파일을 받을 때는 IMSLP의 다운로드 페이지를 앱 안에서 엽니다. 이때 검색어와 기기의 IP 주소가 IMSLP 서버에 전달되고, IMSLP가 쿠키를 저장할 수 있습니다. 이 처리는 <a href="{IMSLP_PRIVACY}" target="_blank" rel="noopener">IMSLP 개인정보처리방침</a>을 따릅니다. 저희는 검색어나 받은 악보를 알 수 없습니다.</p>"""),
   ("구매·구독·AI 시간", """<p>Pro(한 번 구매), Leggii Plus(정기 구독), AI 시간 충전은 Google Play(또는 App Store) 결제로 삽니다. 결제와 카드 정보는 스토어가 처리하며 저희는 받지 않습니다.</p>
<ul>
<li>앱은 구매 증명을 저희 서버로 보냅니다. Google Play에서 산 경우 서버가 Google Play 개발자 API로, App Store에서 산 경우 Apple이 서명한 거래 정보의 서명을 확인해, 실제 구매인지와 구독이 유효한지 확인합니다. App Store 구매에는 이 확인을 위해 이용자의 계정 번호(가명)를 구매에 함께 적어 둡니다. 서버에는 토큰 자체가 아니라 되돌릴 수 없는 <strong>해시값</strong>(App Store는 원 거래 번호의 해시)과 상품, 시각, 구독 만료일, AI 시간 기록만 저장합니다.</li>
<li>AI 시간 계정은 앱 설치 때 만든 무작위 설치 번호(해시로 저장)나 구매로 구분하며, 이름이나 이메일은 필요하지 않습니다.</li>
<li>7일 체험의 AI 30분을 기기당 한 번만 드리기 위해 기기 식별값(Android ID / iOS 키체인 값)의 해시를 저장합니다(남용 방지, GDPR 제6조 제1항 f호).</li>
<li>충전 기록은 같은 구매가 두 번 지급되지 않도록, 아이디를 삭제한 뒤에도 계정과 분리된 해시로 보관합니다.</li>
</ul>
<p>처리 근거: 구매한 서비스의 제공(b호), 남용 방지(f호). 스토어의 처리에는 <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google 개인정보처리방침</a>, App Store에서는 <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Apple 개인정보처리방침</a>이 적용됩니다.</p>
<p><strong>홈페이지에서 산 구독</strong></p>
<p>Leggii Plus는 저희 홈페이지(vicinolabs.com/leggii/plus/)에서도 구독하실 수 있습니다. 홈페이지 결제는 유럽에서만 받습니다. 이때는 위레가토 통합 아이디로 로그인하셔야 하며, 카드 결제는 Stripe Payments Europe, Ltd.(아일랜드 더블린)가 처리합니다. 카드 번호는 Stripe가 직접 받고 저희는 보지 않습니다.</p>
<ul>
<li>저희 서버에는 구독 번호와 고객 번호, 상품, 금액, 결제 주기, 구독 상태와 기간, 그리고 청구 국가(두 글자 국가 코드)를 저장합니다.</li>
<li>청구 국가는 두 가지에 씁니다. 유럽 밖 결제를 막기 위해서, 그리고 나라별 매출 합계를 세어 부가가치세 의무가 생기는지 보기 위해서입니다. 주소 전체는 저장하지 않습니다.</li>
<li>영수증은 가입하신 이메일 주소로 한 통 보내 드립니다(독일 민법 제312f조).</li>
<li>결제 기록은 상법·조세기본법에 따라 <strong>10년간</strong> 보관합니다.</li>
<li>홈페이지에서 구독하신 경우 요금제 변경과 해지는 홈페이지(vicinolabs.com/leggii/plus/)에서 하실 수 있습니다. 앱에서는 변경하실 수 없습니다.</li>
</ul>
<p>처리 근거: 계약의 이행(제6조 제1항 b호), 법적 의무(c호), 남용 방지(f호). Stripe의 처리에는 <a href="https://stripe.com/privacy" target="_blank" rel="noopener">Stripe 개인정보처리방침</a>이 적용됩니다.</p>"""),
   ("위레가토 통합 아이디 (선택)", """<p>로그인하지 않아도 렛지의 모든 기본 기능을 쓸 수 있습니다. 로그인하면 같은 회사가 운영하는 위레가토의 계정(위레가토 통합 아이디)을 씁니다.</p>
<ul>
<li><strong>계정 정보</strong>(이메일, 이름, 로그인 방식 Apple·Google·카카오·이메일, 계정 번호)는 <a href="https://welegato.com/legal/" target="_blank" rel="noopener">위레가토 개인정보처리방침</a>에 따라 처리됩니다. 렛지에서 가입하면 “렛지에서 가입함” 표시가 계정에 남고, 첫 로그인 때 환영 메일이 한 번 갑니다.</li>
<li>렛지는 아이디를 AI 시간·구매와 연결합니다(가명 계정 번호와 아이디의 연결 기록). 그래서 다른 기기에서 로그인해도 Pro·Plus·AI 시간이 이어집니다.</li>
<li>이메일 가입·로그인에서는 자동 가입을 막기 위해 Cloudflare Turnstile이 브라우저 정보를 확인합니다(<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare 개인정보처리방침</a>). Apple·Google·카카오 로그인에는 각 회사의 방침이 적용됩니다.</li>
<li>아이폰·아이패드에서 “Apple로 계속”을 고르면 Apple이 확인한 이름과 이메일을 받습니다. 이용자가 “이메일 가리기”를 고르면 Apple이 만든 중계 주소만 받습니다.</li>
<li>설정 › 위레가토 통합 아이디 › 아이디 관리에서 아이디를 삭제하면 위레가토 계정과 렛지의 AI 계정·연결 기록이 지워집니다. 렛지 클라우드의 파일도 함께 지워지며, 기기 안의 악보와 녹음은 남습니다.</li>
</ul>
<p>위레가토 약관에 따라 로그인은 만 16세 이상만 할 수 있습니다. 처리 근거: 이용자가 선택한 기능의 제공(b호).</p>"""),
   ("렛지 클라우드 (Leggii Plus, 선택)", """<p>Leggii Plus를 구독하고 위레가토 통합 아이디로 로그인하면, 렛지 클라우드가 같은 아이디의 모든 기기에서 보관함을 똑같이 맞춥니다.</p>
<ul>
<li><strong>저장하는 정보:</strong> 악보 PDF, 악보 정보·필기·책갈피, 폴더와 연주목록, 개인 노트(AI 노트 PDF), 그리고 “녹음도 클라우드에 올리기”가 켜져 있으면(기본값) 녹음 파일과 녹음 정보. 파일마다 크기와 지문값(SHA-256), 바뀐 시각을 함께 저장합니다.</li>
<li><strong>저장 위치:</strong> 파일은 Cloudflare R2(Cloudflare, Inc., 수탁자)에, 목록과 용량 기록은 저희 서버(Supabase, EU 독일 프랑크푸르트)에 저장됩니다. 전송은 암호화되며, 파일은 짧게만 유효한 서명된 주소로 해당 아이디의 앱에서만 주고받습니다. 저희는 이용자의 악보나 녹음을 열어 보지 않습니다.</li>
<li><strong>위레가토 채팅으로 보내기:</strong> 위레가토 채팅에서 클라우드에 있는 악보·레슨 노트·녹음을 골라 대화 상대에게 보내면, 상대는 보낸 때부터 7일 동안 짧게만 유효한 링크로 그 파일을 열어 볼 수 있습니다. 파일은 복사되지 않고, 위레가토가 공유 기록(제목·종류·크기)을 저장합니다. 공유는 언제든 끌 수 있습니다(<a href="https://welegato.com/legal/" target="_blank" rel="noopener">위레가토 개인정보처리방침</a>).</li>
<li><strong>동기화:</strong> 기본으로 Wi-Fi에서만 하며, 이용자가 모바일 데이터 동기화를 켤 수 있습니다. “이 기기에서 지우기(클라우드에 보관)”를 고르면 기기의 파일만 지우고 클라우드에는 남깁니다.</li>
<li><strong>보관과 삭제:</strong> 한 기기에서 지운 악보·녹음은 클라우드와 다른 기기에서도 지워집니다. 아이디를 삭제하면 클라우드의 모든 파일과 기록을 지체 없이(늦어도 24시간 안에) 지웁니다. Plus가 끝나면 새 업로드만 멈추고 90일 동안 내려받을 수 있으며, 그 전에 두 번 메일로 알린 뒤 클라우드의 파일을 지웁니다. 기기 안의 파일은 건드리지 않습니다.</li>
</ul>
<p>처리 근거: 구독한 서비스의 제공(GDPR 제6조 제1항 b호).</p>"""),
   ("렛지에게 물어보기", """<p>도우미에 질문하면 질문, 앱 언어, 지금 보고 있는 화면 이름, 최근 대화 몇 개를 저희 서버와 Google Gemini API로 보내 답을 만듭니다. <strong>질문 내용은 저장하지 않습니다.</strong> 악보 찾기는 기기 안에서만 하며 악보 제목은 보내지 않습니다.</p>
<p>Google Gemini API가 답할 수 없을 때에는 같은 내용을 Anthropic의 Claude API로 보내 답을 만듭니다. Anthropic은 이 내용을 모델 학습에 쓰지 않으며, 원칙적으로 30일 안에 지웁니다. 이용 정책 위반이 의심되는 내용이나 법에서 정한 경우에는 더 오래 보관할 수 있습니다.</p>
<p>무료 버전은 하루 10회, Pro·Plus·무료 체험은 하루 30회까지 쓸 수 있도록, 남용 방지를 위해 설치 번호의 해시, 시각, 질문 길이, 언어, 제안된 동작의 종류를 <strong>30일</strong> 보관한 뒤 지웁니다. 처리 근거: 요청한 기능의 제공(b호), 남용 방지(f호).</p>"""),
   ("AI 답 신고", """<p>렛지에게 물어보기의 답이나 AI 레슨 분석 결과가 부적절하거나 틀렸다고 생각되면 <strong>신고</strong>할 수 있습니다. 신고할 때만 신고한 AI 글(물어보기는 질문과 답), 고른 이유, 적은 의견, 앱 언어와 버전, 설치 번호의 해시를 저희 서버로 보내고, 담당자에게 알림 메일이 갑니다. 신고는 검토와 AI 품질 개선에만 쓰며 <strong>180일</strong> 보관한 뒤 지웁니다. 남용 방지를 위해 설치당 하루 10건까지 받습니다. 처리 근거: 서비스 개선과 부적절한 AI 출력 대응을 위한 정당한 이익(f호).</p>"""),
   ("서비스 제공자(수탁자)와 국외 이전", """<ul>
<li><strong>Supabase</strong> — 서버와 데이터베이스, EU(독일 프랑크푸르트) 데이터센터 (<a href="https://supabase.com/privacy" target="_blank" rel="noopener">방침</a>)</li>
<li><strong>Google</strong> — Gemini API(AI 분석·도우미), Google Play 결제와 구매 확인, 글자 인식(ML Kit)</li>
<li><strong>Anthropic Ireland, Limited</strong> — Claude API(도우미, Google Gemini API가 답할 수 없을 때만). 데이터는 미국에 저장되며 유럽, 아시아, 호주에서도 처리될 수 있습니다 (<a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener">방침</a>)</li>
<li><strong>Cloudflare</strong> — 렛지 클라우드의 파일 저장(R2, Plus), 이메일 로그인의 자동 가입 방지(Turnstile)</li>
<li><strong>Apple</strong> — App Store 결제와 구매 확인, Apple로 로그인(iPhone·iPad)</li>
<li><strong>Stripe</strong> — 홈페이지에서 산 구독의 카드 결제, Stripe Payments Europe, Ltd.(아일랜드 더블린) (<a href="https://stripe.com/privacy" target="_blank" rel="noopener">방침</a>)</li>
</ul>
<p>이 업체들이 EU 밖(예: 미국)에서 처리하는 경우, EU 표준계약조항 또는 EU-미국 데이터 프라이버시 프레임워크를 근거로 합니다.</p>"""),
   ("welegato 배너와 외부 링크", f"""<p>악보 목록 아래의 배너와 설정의 링크를 <strong>누를 때만</strong> 브라우저나 Google Play로 welegato(같은 회사가 운영하는 음악 플랫폼) 또는 다른 Vicino Labs 앱이 열립니다. 링크에는 “앱에서 왔다”는 표시(<code>utm_source=leggii</code>)만 붙고 이용자를 식별하는 값은 없습니다. 열린 뒤에는 해당 사이트의 방침이 적용됩니다 — <a href="{WELEGATO_PRIVACY}" target="_blank" rel="noopener">welegato 개인정보처리방침</a>.</p>
<p>무료 버전에서 사진 스캔 PDF를 공유하면 각 페이지 아래에 “위레가토와 함께하는 렛지 악보 · welegato.com” 문구가 들어갑니다. 이 문구에는 개인정보가 없습니다.</p>"""),
   ("공유·내보내기", """<p>악보를 공유하거나 필기 포함 PDF를 내보내면, 기기의 공유 화면에서 이용자가 고른 앱·사람에게만 파일이 전달됩니다.</p>"""),
   ("수집하지 않는 정보", """<p>로그인하지 않으면 이름·이메일·전화번호를 받지 않습니다. 위치, 연락처, 광고 식별자는 수집하지 않습니다. 녹음은 AI 분석을 요청한 경우에만 분석을 위해 잠시 보내며 저장하지 않습니다. 블루투스 페달은 키보드처럼 동작하며 별도 권한을 쓰지 않습니다.</p>"""),
   ("아동", """<p>기본 기능에는 연령 제한이 없습니다. 위레가토 통합 아이디 로그인은 만 16세 이상만 할 수 있고, 만 16세 미만이 AI 레슨 분석이나 렛지에게 물어보기를 쓸 때는 보호자의 동의가 필요합니다. 어린이가 IMSLP나 외부 링크를 쓸 때는 보호자가 함께해 주세요.</p>"""),
   ("정보주체의 권리", """<ul>
<li>열람·정정·삭제·처리제한·데이터 이동·이의제기권(GDPR 제15~21조)</li>
<li>감독기관에 민원을 제기할 권리 — 예: 노르트라인베스트팔렌주 정보보호·정보자유 감독관(LDI NRW) 또는 거주지 관할 감독기관</li>
</ul>
<p>저희는 이용자의 정보를 갖고 있지 않으므로, 기기 안의 정보는 앱이나 앱 삭제로 직접 지울 수 있습니다. 궁금한 점은 아래로 연락해 주세요.</p>"""),
   ("방침의 변경", """<p>법령이나 앱 기능이 바뀌면 본 방침을 고칠 수 있으며, 변경 내용과 시행일을 이 페이지에 게시합니다.</p>"""),
   ("문의처", "<p>개인정보 처리에 관한 문의는 아래로 연락해 주세요.</p>" + _id_card("ko")),
  ],
 },
 "en": {
  "title": "Leggii Privacy Policy",
  "h1": "Privacy Policy",
  "meta": [("Effective", "2027-01-01"), ("Version", "1.6"), ("Operator", "Vicino Labs")],
  "lede": "The basic features of Leggii, a sheet music app made by Vicino Labs, work without an account and only on your device; your scores, notes and recordings are stored there. Only AI lesson analysis, purchase checks, the optional sign-in (welegato ID), the Leggii cloud (Plus) and Ask Leggii go through our server (EU) and the services below. Here is exactly what the app handles.",
  "footer": "This policy is effective from 1 January 2027 (version 1.6). What changed: the assistant may answer through Anthropic Claude when Google Gemini cannot. Previous version 1.5: 19 November 2026, 1.4: 10 November 2026, 1.3: 9 November 2026, 1.2: 6 November 2026, 1.1: 5 November 2026, 1.0: 22 October 2026.",
  "other": "Terms of Service →",
  "sections": [
   ("Data controller", _op_ref("en") + "<p>Vicino Labs is the “controller” under the EU General Data Protection Regulation (GDPR) for any personal data processed in connection with this app.</p>"),
   ("Summary", """<div class="summary-box"><ul>
<li>The basic features need no account; scores (PDF), notes, folders, setlists and recordings stay <strong>on your device</strong>. With the <strong>Leggii cloud</strong> (Leggii Plus) they are also kept in the cloud (Cloudflare R2) for the devices of your ID.</li>
<li>No ad networks and no analytics or tracking tools. The banner at the bottom is our own banner for welegato, a service of the same company.</li>
<li><strong>AI lesson analysis</strong> sends a recording's audio to Google Gemini only when you ask, and the audio is deleted after the analysis. The results are stored on your device.</li>
<li>Purchases, subscriptions and AI time are checked on our server (EU, Frankfurt, Germany) under <strong>pseudonymous numbers</strong>.</li>
<li>Signing in with a <strong>welegato ID</strong> is optional; account data then falls under the welegato privacy policy.</li>
<li>Questions to <strong>Ask Leggii</strong> are sent only to write the answer and are not stored. Only an AI answer you report yourself is kept, with your comment, for 180 days. Finding a score happens on the device.</li>
<li>Photo scans and title recognition run on the device. IMSLP is contacted only when you search or download.</li>
</ul></div>"""),
   ("Data stored on your device", """<ul>
<li>The score PDFs you import or create, and preview images</li>
<li>Notes, symbols, text and repeat links, bookmarks and the last page read</li>
<li>Score details (title, composer, publisher), folders, favourites and setlists</li>
<li>Recordings and their details (kind, work or topic, names you typed, page turns)</li>
<li>Settings — language, pens, metronome, reading look, start of the free trial, whether Pro was bought, and similar</li>
<li>AI results and their PDFs (My notes), the AI time shown, and a random install number created on installation (sent to our server only for AI analysis, purchase checks and Ask Leggii, see below)</li>
</ul>
<p>This data stays in the app's private storage and is never sent to us. It is deleted when you remove a score or uninstall the app. A file made with “Back up library” is saved only where you choose (a drive, a computer…). Legal basis: providing the app's features (Art. 6(1)(b) GDPR).</p>"""),
   ("Android backup", f"""<p>On Android, if your device's Google backup is on, the app's <strong>settings</strong> (not your score files) are backed up to your Google account and restored when you reinstall. Google handles this backup under the <a href="{GOOGLE_PRIVACY}" target="_blank" rel="noopener">Google Privacy Policy</a>; we cannot see it. You can turn it off in your device settings.</p>"""),
   ("Camera and photos", """<p>The app asks for the camera, or lets you pick photos, only when you use “Photos to PDF”. The photos are turned into a PDF on your device and are not sent to us.</p>"""),
   ("Microphone and recordings", """<p>The app asks for the microphone only to record lessons, rehearsals, ensembles or practice. You start a recording with the record button and stop it yourself. While recording, a “Recording” notification is shown so the recording keeps going with the screen off or in another app. No automatic gain control is used, so loud passages are not squeezed.</p>
<p>Recordings and their details are stored <strong>only on your device</strong> and are not sent to us, except for an AI lesson analysis you ask for (below). They are not part of Android backup; they are included in a “Back up library” file you make yourself. When you send a recording (an audio file, or a Leggii recording file with its page turns), it goes only to the app or person you pick in your device's share sheet.</p>
<p>When you listen back, a playback notification (play, pause, stop) is shown so playback can continue on other screens or in the background.</p>
<p>If other people are recorded with you, it is your responsibility to get their consent first. The app reminds you of this and asks you to confirm before your first recording.</p>"""),
   ("AI lesson analysis (only on request)", """<p>It runs only when you tap “AI analysis” on a recording, see the AI minutes it costs and start it. The first time, the app explains this and asks for your consent.</p>
<ul>
<li><strong>What is sent:</strong> the recording's audio (split into small mono, compressed parts), the kind of recording, the work and people you entered, “My instrument or part”, page-turn times and the answer language.</li>
<li><strong>Processing:</strong> our server (Supabase, EU) prepares the job; the audio goes straight to Google's Gemini API, which writes the lesson notes or the transcript. We use the paid API; Google does not use this data to train its models.</li>
<li><strong>Deletion:</strong> each audio part is deleted once it is analysed; anything left is deleted by Google within 48 hours. The results go back to your device and are stored only there; interim results on the server are deleted when the analysis ends.</li>
<li><strong>Kept on the server:</strong> records to count your AI time (time, length, kind, minutes used, cost) with a pseudonymous account number – no recording content and no results.</li>
</ul>
<p>Legal basis: providing the feature you asked for (Art. 6(1)(b) GDPR). You must get the consent of other people who are recorded. Under 16, please use it with a parent's consent. Google processes data under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a>.</p>"""),
   ("Text recognition (title and composer)", f"""<p>To read the title and composer from a score's first page, the app uses on-device text recognition — Google ML Kit on Android, Apple Vision on iPhone and iPad. Page images do not leave the device. Google ML Kit may send Google <strong>anonymous usage statistics</strong> such as device type, app version and performance, for diagnostics and improvement (<a href="{MLKIT_TERMS}" target="_blank" rel="noopener">ML Kit terms</a>). Score content and photos are not included.</p>"""),
   ("IMSLP search and downloads", f"""<p>When you use “IMSLP”, the app sends your search terms to the public sheet music library IMSLP (imslp.org) to get works and file lists, and opens IMSLP's download page inside the app when you download. Your search terms and your device's IP address reach IMSLP's servers, and IMSLP may set cookies. This is governed by the <a href="{IMSLP_PRIVACY}" target="_blank" rel="noopener">IMSLP privacy policy</a>. We do not learn what you search for or download.</p>"""),
   ("Purchases, subscriptions and AI time", """<p>Pro (one-time), Leggii Plus (subscription) and AI time top-ups are bought through Google Play (or the App Store). The store handles payment and card details; we never receive them.</p>
<ul>
<li>The app sends the proof of purchase to our server. For Google Play purchases the server checks with the Google Play Developer API, for App Store purchases it verifies the signature of the transaction data signed by Apple, that the purchase is real and the subscription active. For this check, App Store purchases carry your pseudonymous account number. The server stores an irreversible <strong>hash</strong> instead of the token (for the App Store, of the original transaction ID), plus the product, time, subscription end date and AI time records.</li>
<li>AI time accounts are told apart by a random install number (stored as a hash) or by the purchase – no name or email is needed.</li>
<li>To give the trial's 30 AI minutes only once per device, a hash of the device identifier (Android ID / iOS keychain value) is stored (preventing abuse, Art. 6(1)(f) GDPR).</li>
<li>Top-up records are kept as hashes, separated from the account, even after an ID is deleted, so the same purchase is never credited twice.</li>
</ul>
<p>Legal basis: providing what you bought (b), preventing abuse (f). The store's processing falls under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a>, in the App Store under the <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Apple Privacy Policy</a>.</p>
<p><strong>Subscriptions bought on our website</strong></p>
<p>You can also subscribe to Leggii Plus on our website (vicinolabs.com/leggii/plus/). Website payment is available in Europe only. You sign in with your welegato ID, and the card payment is handled by Stripe Payments Europe, Ltd. (Dublin, Ireland). Stripe receives your card number directly; we never see it.</p>
<ul>
<li>Our server stores the Stripe subscription and customer reference, the product, the amount, the billing period, the status and the period end, and the billing country (two-letter code).</li>
<li>We need the billing country for two things: to refuse payments from outside Europe, and to count sales per country so we can see whether VAT duties arise. We do not store the full address.</li>
<li>We send the receipt once to your email address (§ 312f German Civil Code).</li>
<li>Payment records are kept for <strong>10 years</strong>, as German commercial and tax law require.</li>
<li>If you subscribed on the website, you change the plan or cancel on the website (vicinolabs.com/leggii/plus/). It cannot be changed in the app.</li>
</ul>
<p>Legal bases: performance of the contract (Art. 6(1)(b)), legal obligation (c), preventing abuse (f). Stripe's processing is covered by the <a href="https://stripe.com/privacy" target="_blank" rel="noopener">Stripe privacy policy</a>.</p>"""),
   ("welegato ID (optional)", """<p>Every basic feature of Leggii works without signing in. If you sign in, you use an account of welegato, run by the same company (the welegato ID).</p>
<ul>
<li><strong>Account data</strong> (email, name, sign-in method Apple, Google, Kakao or email, account number) is processed under the <a href="https://welegato.com/legal/" target="_blank" rel="noopener">welegato privacy policy</a>. An ID created in Leggii is marked “signed up in Leggii”, and one welcome email is sent at the first sign-in.</li>
<li>Leggii links the ID to your AI time and purchases (a record linking the pseudonymous account number to the ID), so Pro, Plus and AI time follow you to other devices.</li>
<li>For email sign-up and sign-in, Cloudflare Turnstile checks browser signals to stop automated sign-ups (<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare privacy policy</a>). Apple, Google and Kakao sign-in fall under those companies' policies.</li>
<li>If you choose “Continue with Apple” on iPhone or iPad, we receive the name and email confirmed by Apple. If you choose “Hide My Email”, we receive only a relay address created by Apple.</li>
<li>Deleting the ID in Settings › welegato ID › Manage ID deletes the welegato account, Leggii's AI account and links and the Leggii cloud. Scores and recordings on the device stay.</li>
</ul>
<p>Under welegato's terms, only people aged 16 or over can sign in. Legal basis: providing the feature you chose (b).</p>"""),
   ("Leggii cloud (Leggii Plus, optional)", """<p>With a Leggii Plus subscription and the welegato ID signed in, the Leggii cloud keeps the same library on every device of that ID.</p>
<ul>
<li><strong>What is stored:</strong> score PDFs, score details, ink and bookmarks, folders and setlists, my notes (AI notes PDFs) and — while “Recordings to the cloud too” is on (the default) — recordings and their details. For each file its size, fingerprint (SHA-256) and time of change are kept.</li>
<li><strong>Where:</strong> the files with Cloudflare R2 (Cloudflare, Inc., processor); the list of items and the space used on our server (Supabase, EU, Frankfurt, Germany). Transfers are encrypted; files go only between the app of that ID and the cloud, through signed links that are valid for a short time. We do not open your scores or recordings.</li>
<li><strong>Sending in welegato chat:</strong> if you pick a score, lesson notes or a recording from your cloud in a welegato chat, your chat partner can open that file for 7 days from sending, through links that are valid for a short time. The file is not copied; welegato keeps a record of the share (title, type, size). You can turn sharing off at any time (<a href="https://welegato.com/legal/" target="_blank" rel="noopener">welegato privacy policy</a>).</li>
<li><strong>Syncing:</strong> on Wi-Fi only by default; you can allow mobile data. “Remove from this device (keep in cloud)” removes only the copy on the device.</li>
<li><strong>Keeping and deleting:</strong> a score or recording deleted on one device is deleted in the cloud and on the other devices too. Deleting the ID deletes all its cloud files and records without delay (within 24 hours at the latest). When Plus ends, only new uploads stop and everything can be downloaded for 90 days; after two reminder emails the cloud files are then deleted. Files on your devices are never touched.</li>
</ul>
<p>Legal basis: providing the subscribed service (Art. 6(1)(b) GDPR).</p>"""),
   ("Ask Leggii", """<p>When you ask the assistant, your question, the app language, the name of the screen you are on and a few recent messages go to our server and the Google Gemini API to write the answer. <strong>Questions are not stored.</strong> Finding a score happens on the device; score titles are not sent.</p>
<p>If the Google Gemini API cannot answer, the same content is sent to Anthropic's Claude API to write the answer. Anthropic does not use it to train its models and, as a rule, deletes it within 30 days. Content suspected of breaching its usage policy, or content the law requires it to keep, may be stored longer.</p>
<p>To keep it free with 10 questions a day (30 with Pro, Plus or the trial), a hash of the install number, the time, the question length, the language and the kinds of suggested actions are kept for <strong>30 days</strong> to prevent abuse, then deleted. Legal basis: providing the feature you asked for (b), preventing abuse (f).</p>"""),
   ("Reporting an AI answer", """<p>If an Ask Leggii answer or an AI lesson analysis seems offensive or wrong, you can <strong>report</strong> it. Only then do the reported AI text (for Ask Leggii, the question and the answer), the reason you chose, your comment, the app language and version and a hash of the install number go to our server, and our team gets a notification mail. Reports are used only for review and to improve the AI, and are kept for <strong>180 days</strong>, then deleted. To prevent abuse we accept up to 10 reports a day per install. Legal basis: our legitimate interest in improving the service and handling inappropriate AI output (f).</p>"""),
   ("Service providers (processors) and transfers", """<ul>
<li><strong>Supabase</strong> — server and database, EU data centre (Frankfurt, Germany) (<a href="https://supabase.com/privacy" target="_blank" rel="noopener">policy</a>)</li>
<li><strong>Google</strong> — Gemini API (AI analysis, assistant), Google Play payments and purchase checks, text recognition (ML Kit)</li>
<li><strong>Anthropic Ireland, Limited</strong> — Claude API (assistant, only when the Google Gemini API cannot answer). Data is stored in the USA and may also be processed in Europe, Asia and Australia (<a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener">policy</a>)</li>
<li><strong>Cloudflare</strong> — file storage of the Leggii cloud (R2, Plus), protection against automated email sign-ups (Turnstile)</li>
<li><strong>Apple</strong> — App Store payments and purchase checks, Sign in with Apple (iPhone, iPad)</li>
<li><strong>Stripe</strong> — card payments for subscriptions bought on our website, Stripe Payments Europe, Ltd. (Dublin, Ireland) (<a href="https://stripe.com/privacy" target="_blank" rel="noopener">policy</a>)</li>
</ul>
<p>Where these providers process data outside the EU (e.g. in the USA), this is based on the EU Standard Contractual Clauses or the EU-U.S. Data Privacy Framework.</p>"""),
   ("The welegato banner and external links", f"""<p>The banner below the score list and the links in Settings open welegato (a music platform of the same company) or another Vicino Labs app in your browser or Google Play (the App Store on iPhone and iPad) <strong>only when you tap them</strong>. Links carry a tag (<code>utm_source=leggii</code>) that only says the visit came from the app, with no value that identifies you. Once open, that site's policy applies — <a href="{WELEGATO_PRIVACY}" target="_blank" rel="noopener">welegato privacy policy</a>.</p>
<p>When you share a photo scan as PDF from the free version, each page carries the line “Leggii Score with welegato · welegato.com”. It contains no personal data.</p>"""),
   ("Sharing and export", """<p>When you share a score or export a PDF with notes, the file goes only to the app or person you pick in your device's share sheet.</p>"""),
   ("Data we don't collect", """<p>Without signing in we receive no name, email or phone number. We collect no location, contacts or advertising ID. Recordings are sent only briefly, for an AI analysis you asked for, and are not stored. A Bluetooth pedal works like a keyboard and needs no extra permission.</p>"""),
   ("Children", """<p>The basic features have no age limit. Signing in with a welegato ID is only for people aged 16 or over; under 16, AI lesson analysis and Ask Leggii need a parent's consent. Children should use IMSLP and external links together with a parent.</p>"""),
   ("Your rights", """<ul>
<li>Access, rectification, erasure, restriction of processing, data portability and objection (Art. 15–21 GDPR)</li>
<li>Lodge a complaint with a supervisory authority — e.g. the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW) or the authority where you live</li>
</ul>
<p>We hold no data about you; what is on your device you can delete in the app or by uninstalling it. For any question, please contact us below.</p>"""),
   ("Changes to this policy", """<p>We may update this policy when the law or the app changes; changes and the effective date are posted on this page.</p>"""),
   ("Contact", "<p>For questions about data protection, please contact us.</p>" + _id_card("en")),
  ],
 },
 "de": {
  "title": "Leggii Datenschutzerklärung",
  "h1": "Datenschutzerklärung",
  "meta": [("Gültig ab", "01.01.2027"), ("Version", "1.6"), ("Betreiber", "Vicino Labs")],
  "lede": "Die Grundfunktionen von Leggii, einer Noten-App von Vicino Labs, funktionieren ohne Konto und nur auf Ihrem Gerät; Noten, Notizen und Aufnahmen werden dort gespeichert. Nur die KI-Unterrichtsanalyse, Kaufprüfungen, die freiwillige Anmeldung (welegato-ID), die Leggii Cloud (Plus) und „Leggii fragen“ laufen über unseren Server (EU) und die unten genannten Dienste. Hier steht genau, welche Daten die App verarbeitet.",
  "footer": "Diese Erklärung gilt ab dem 1. Januar 2027 (Version 1.6). Neu: Der Assistent kann über Anthropic Claude antworten, wenn Google Gemini nicht antworten kann. Vorherige Version 1.5: 19. November 2026, 1.4: 10. November 2026, 1.3: 9. November 2026, 1.2: 6. November 2026, 1.1: 5. November 2026, 1.0: 22. Oktober 2026.",
  "other": "Nutzungsbedingungen →",
  "sections": [
   ("Verantwortlicher", _op_ref("de") + "<p>Vicino Labs ist Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) für Verarbeitungen im Zusammenhang mit dieser App.</p>"),
   ("Kurzfassung", """<div class="summary-box"><ul>
<li>Die Grundfunktionen brauchen kein Konto; Noten (PDF), Notizen, Ordner, Setlists und Aufnahmen bleiben <strong>auf Ihrem Gerät</strong>. Mit der <strong>Leggii Cloud</strong> (Leggii Plus) liegen sie für die Geräte Ihrer ID auch in der Cloud (Cloudflare R2).</li>
<li>Keine Werbenetzwerke und keine Analyse- oder Tracking-Tools. Das Banner unten ist unser eigenes Banner für welegato, einen Dienst desselben Unternehmens.</li>
<li>Die <strong>KI-Unterrichtsanalyse</strong> sendet den Ton einer Aufnahme nur auf Ihren Wunsch an Google Gemini; nach der Analyse wird der Ton gelöscht. Die Ergebnisse werden auf Ihrem Gerät gespeichert.</li>
<li>Käufe, Abos und KI-Zeit werden auf unserem Server (EU, Frankfurt) unter <strong>pseudonymen Nummern</strong> geprüft.</li>
<li>Die Anmeldung mit einer <strong>welegato-ID</strong> ist freiwillig; Kontodaten unterliegen dann der welegato-Datenschutzerklärung.</li>
<li>Fragen an <strong>„Leggii fragen“</strong> werden nur zum Antworten gesendet und nicht gespeichert. Nur eine KI-Antwort, die Sie selbst melden, wird mit Ihrem Kommentar 180 Tage gespeichert. Noten werden auf dem Gerät gesucht.</li>
<li>Foto-Scans und Titelerkennung laufen auf dem Gerät. IMSLP wird nur bei Suche oder Download kontaktiert.</li>
</ul></div>"""),
   ("Auf dem Gerät gespeicherte Daten", """<ul>
<li>Von Ihnen importierte oder erstellte Noten-PDFs und Vorschaubilder</li>
<li>Notizen, Zeichen, Text und Sprünge, Lesezeichen und die zuletzt gelesene Seite</li>
<li>Notendetails (Titel, Komponist, Verlag), Ordner, Favoriten und Setlisten</li>
<li>Aufnahmen und ihre Angaben (Art, Werk oder Thema, von Ihnen eingetragene Namen, Seitenwechsel)</li>
<li>Einstellungen – Sprache, Stifte, Metronom, Ansicht, Beginn der Testphase, ob Pro gekauft wurde u. Ä.</li>
<li>KI-Ergebnisse und ihre PDFs (Meine Notizen), die angezeigte KI-Zeit und eine zufällige Installationsnummer (wird nur für KI-Analyse, Kaufprüfung und „Leggii fragen“ an unseren Server gesendet, siehe unten)</li>
</ul>
<p>Diese Daten bleiben im privaten Speicher der App und werden nicht an uns übermittelt. Sie werden gelöscht, wenn Sie Noten entfernen oder die App deinstallieren. Eine mit „Bibliothek sichern“ erstellte Datei wird nur dort gespeichert, wo Sie es wählen. Rechtsgrundlage: Bereitstellung der App-Funktionen (Art. 6 Abs. 1 lit. b DSGVO).</p>"""),
   ("Android-Sicherung", f"""<p>Unter Android werden, wenn die Google-Sicherung des Geräts aktiv ist, die <strong>Einstellungen</strong> der App (nicht die Notendateien) in Ihrem Google-Konto gesichert und bei einer Neuinstallation wiederhergestellt. Google verarbeitet diese Sicherung gemäß der <a href="{GOOGLE_PRIVACY}" target="_blank" rel="noopener">Google-Datenschutzerklärung</a>; wir haben keinen Zugriff. Sie können sie in den Geräteeinstellungen abschalten.</p>"""),
   ("Kamera und Fotos", """<p>Die App fragt nur bei „Fotos zu PDF“ nach der Kamera oder lässt Sie Fotos auswählen. Die Fotos werden auf dem Gerät zu einem PDF und nicht an uns gesendet.</p>"""),
   ("Mikrofon und Aufnahmen", """<p>Die App fragt nur nach dem Mikrofon, um Unterricht, Proben, Ensembles oder Üben aufzunehmen. Sie starten eine Aufnahme mit der Aufnahmetaste und beenden sie selbst. Während der Aufnahme wird eine Benachrichtigung „Aufnahme läuft“ angezeigt, damit die Aufnahme auch bei ausgeschaltetem Bildschirm oder in einer anderen App weiterläuft. Eine automatische Pegelanpassung wird nicht verwendet, damit laute Stellen nicht gedrückt werden.</p>
<p>Aufnahmen und ihre Angaben werden <strong>nur auf Ihrem Gerät</strong> gespeichert und nicht an uns gesendet – außer für eine von Ihnen gewünschte KI-Unterrichtsanalyse (siehe unten). Sie sind nicht Teil der Android-Sicherung; in einer von Ihnen erstellten „Bibliothek sichern“-Datei sind sie enthalten. Wenn Sie eine Aufnahme senden (als Audiodatei oder als Leggii-Aufnahmedatei mit Seitenwechseln), geht sie nur an die App oder Person, die Sie im Teilen-Dialog wählen.</p>
<p>Beim Anhören wird eine Wiedergabe-Benachrichtigung (Abspielen, Pause, Stopp) angezeigt, damit die Wiedergabe auf anderen Bildschirmen oder im Hintergrund weiterläuft.</p>
<p>Werden andere Personen mit aufgenommen, liegt es in Ihrer Verantwortung, vorher ihre Einwilligung einzuholen. Die App weist vor der ersten Aufnahme darauf hin und bittet um Bestätigung.</p>"""),
   ("KI-Unterrichtsanalyse (nur auf Wunsch)", """<p>Sie läuft nur, wenn Sie bei einer Aufnahme „KI-Analyse“ tippen, die Kosten in KI-Minuten sehen und sie starten. Beim ersten Mal erklärt die App das und bittet um Ihre Einwilligung.</p>
<ul>
<li><strong>Gesendet werden:</strong> der Ton der Aufnahme (in kleine, komprimierte Mono-Teile zerlegt), die Art der Aufnahme, die von Ihnen eingetragenen Werke und Personen, „Mein Instrument / meine Stimme“, Umblätterzeiten und die Antwortsprache.</li>
<li><strong>Verarbeitung:</strong> Unser Server (Supabase, EU) bereitet die Analyse vor; der Ton geht direkt an die Gemini-API von Google, die die Unterrichtsnotizen oder die Mitschrift erstellt. Wir nutzen die kostenpflichtige API; Google verwendet diese Daten nicht zum Training seiner Modelle.</li>
<li><strong>Löschung:</strong> Jeder Tonteil wird nach seiner Analyse gelöscht; Reste löscht Google spätestens nach 48 Stunden. Die Ergebnisse gehen an Ihr Gerät und werden nur dort gespeichert; Zwischenergebnisse auf dem Server werden nach der Analyse gelöscht.</li>
<li><strong>Auf dem Server bleiben:</strong> Einträge zur Berechnung Ihrer KI-Zeit (Zeitpunkt, Länge, Art, verbrauchte Minuten, Kosten) mit einer pseudonymen Kontonummer – keine Inhalte der Aufnahme und keine Ergebnisse.</li>
</ul>
<p>Rechtsgrundlage: Bereitstellung der gewünschten Funktion (Art. 6 Abs. 1 lit. b DSGVO). Die Einwilligung weiterer aufgenommener Personen holen Sie ein. Unter 16 bitte nur mit Einwilligung der Eltern. Google verarbeitet die Daten nach der <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Google</a>.</p>"""),
   ("Texterkennung (Titel und Komponist)", f"""<p>Um Titel und Komponist von der ersten Seite zu lesen, nutzt die App eine Texterkennung auf dem Gerät – Google ML Kit unter Android, Apple Vision auf iPhone und iPad. Seitenbilder verlassen das Gerät nicht. Google ML Kit kann <strong>anonyme Nutzungsstatistiken</strong> wie Gerätetyp, App-Version und Leistung zu Diagnosezwecken an Google senden (<a href="{MLKIT_TERMS}" target="_blank" rel="noopener">ML-Kit-Bedingungen</a>). Noteninhalte und Fotos sind nicht enthalten.</p>"""),
   ("Suche und Download bei IMSLP", f"""<p>Wenn Sie „IMSLP“ nutzen, sendet die App Ihre Suchbegriffe an die öffentliche Notenbibliothek IMSLP (imslp.org), um Werke und Dateilisten abzurufen, und öffnet beim Herunterladen die Download-Seite von IMSLP in der App. Dabei erreichen Suchbegriffe und die IP-Adresse Ihres Geräts die Server von IMSLP; IMSLP kann Cookies setzen. Es gilt die <a href="{IMSLP_PRIVACY}" target="_blank" rel="noopener">Datenschutzerklärung von IMSLP</a>. Wir erfahren nicht, was Sie suchen oder laden.</p>"""),
   ("Käufe, Abos und KI-Zeit", """<p>Pro (Einmalkauf), Leggii Plus (Abo) und KI-Zeit-Aufladungen kaufen Sie über Google Play (oder den App Store). Zahlung und Kartendaten verarbeitet der Store; wir erhalten sie nicht.</p>
<ul>
<li>Die App sendet den Kaufnachweis an unseren Server. Bei Käufen über Google Play prüft er über die Google Play Developer API, bei Käufen im App Store anhand der Signatur der von Apple signierten Transaktionsdaten, ob der Kauf echt und das Abo aktiv ist. Für diese Prüfung tragen App-Store-Käufe Ihre pseudonyme Kontonummer. Gespeichert wird statt des Tokens ein nicht umkehrbarer <strong>Hash</strong> (beim App Store der ursprünglichen Transaktionsnummer), dazu Produkt, Zeitpunkt, Abo-Ende und KI-Zeit-Einträge.</li>
<li>KI-Zeit-Konten werden über eine zufällige Installationsnummer (als Hash gespeichert) oder den Kauf unterschieden – Name oder E-Mail sind nicht nötig.</li>
<li>Damit die 30 KI-Minuten der Testphase nur einmal pro Gerät vergeben werden, speichern wir einen Hash der Gerätekennung (Android-ID / iOS-Schlüsselbund-Wert) (Missbrauchsschutz, Art. 6 Abs. 1 lit. f DSGVO).</li>
<li>Einträge zu Aufladungen bleiben als vom Konto getrennter Hash auch nach Löschen einer ID erhalten, damit derselbe Kauf nie doppelt gutgeschrieben wird.</li>
</ul>
<p>Rechtsgrundlage: Erbringung des Gekauften (lit. b), Missbrauchsschutz (lit. f). Für den Store gilt die <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Google</a>, im App Store die <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Datenschutzrichtlinie von Apple</a>.</p>
<p><strong>Auf unserer Website abgeschlossene Abos</strong></p>
<p>Leggii Plus können Sie auch auf unserer Website (vicinolabs.com/leggii/plus/) abonnieren. Die Zahlung über die Website nehmen wir nur in Europa entgegen. Dafür melden Sie sich mit Ihrer welegato-ID an; die Kartenzahlung wickelt Stripe Payments Europe, Ltd. (Dublin, Irland) ab. Ihre Kartennummer erhält Stripe direkt, wir sehen sie nie.</p>
<ul>
<li>Auf unserem Server speichern wir die Abo- und Kundennummer von Stripe, das Produkt, den Betrag, den Abrechnungsrhythmus, den Status und das Ende des Zeitraums sowie das Rechnungsland (zweistelliger Ländercode).</li>
<li>Das Rechnungsland brauchen wir für zwei Dinge: um Zahlungen außerhalb Europas abzulehnen und um die Umsätze je Land zu zählen, damit wir sehen, ob umsatzsteuerliche Pflichten entstehen. Die vollständige Anschrift speichern wir nicht.</li>
<li>Die Rechnung schicken wir einmal an Ihre E-Mail-Adresse (§ 312f BGB).</li>
<li>Zahlungsbelege bewahren wir nach handels- und steuerrechtlichen Vorgaben <strong>10 Jahre</strong> auf.</li>
<li>Wenn Sie auf der Website abonniert haben, ändern oder kündigen Sie das Abo auf der Website (vicinolabs.com/leggii/plus/). In der App ist das nicht möglich.</li>
</ul>
<p>Rechtsgrundlagen: Vertragserfüllung (Art. 6 Abs. 1 lit. b), rechtliche Verpflichtung (lit. c), Missbrauchsabwehr (lit. f). Für die Verarbeitung durch Stripe gilt die <a href="https://stripe.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Stripe</a>.</p>"""),
   ("welegato-ID (freiwillig)", """<p>Alle Grundfunktionen von Leggii funktionieren ohne Anmeldung. Wenn Sie sich anmelden, nutzen Sie ein Konto von welegato, einem Dienst desselben Unternehmens (die welegato-ID).</p>
<ul>
<li><strong>Kontodaten</strong> (E-Mail, Name, Anmeldeweg Apple, Google, Kakao oder E-Mail, Kontonummer) werden nach der <a href="https://welegato.com/legal/" target="_blank" rel="noopener">welegato-Datenschutzerklärung</a> verarbeitet. Eine in Leggii erstellte ID wird als „in Leggii registriert“ markiert; bei der ersten Anmeldung kommt eine Willkommens-E-Mail.</li>
<li>Leggii verknüpft die ID mit Ihrer KI-Zeit und Ihren Käufen (Eintrag, der die pseudonyme Kontonummer mit der ID verbindet), damit Pro, Plus und KI-Zeit auf anderen Geräten weitergelten.</li>
<li>Bei Registrierung und Anmeldung per E-Mail prüft Cloudflare Turnstile Browser-Signale gegen automatische Registrierungen (<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Datenschutzerklärung von Cloudflare</a>). Für die Anmeldung mit Apple, Google oder Kakao gelten deren Erklärungen.</li>
<li>Wählen Sie auf iPhone oder iPad „Mit Apple fortfahren“, erhalten wir den von Apple bestätigten Namen und die E-Mail-Adresse. Wählen Sie „E-Mail-Adresse verbergen“, erhalten wir nur eine von Apple erzeugte Weiterleitungsadresse.</li>
<li>Löschen Sie die ID unter Einstellungen › welegato-ID › ID verwalten, werden das welegato-Konto sowie Leggiis KI-Konto und Verknüpfungen gelöscht. Noten und Aufnahmen auf dem Gerät bleiben.</li>
</ul>
<p>Nach den welegato-Bedingungen können sich nur Personen ab 16 Jahren anmelden. Rechtsgrundlage: Bereitstellung der gewählten Funktion (lit. b).</p>"""),
   ("Leggii Cloud (Leggii Plus, optional)", """<p>Mit einem Leggii-Plus-Abo und angemeldeter welegato-ID hält die Leggii Cloud dieselbe Bibliothek auf allen Geräten dieser ID.</p>
<ul>
<li><strong>Was gespeichert wird:</strong> Noten-PDFs, Angaben zu den Noten, Notizen und Lesezeichen, Ordner und Setlists, Meine Notizen (KI-Notizen als PDF) und – solange „Aufnahmen auch in die Cloud“ an ist (Standard) – Aufnahmen und ihre Angaben. Zu jeder Datei werden Größe, Prüfsumme (SHA-256) und Änderungszeit gespeichert.</li>
<li><strong>Wo:</strong> die Dateien bei Cloudflare R2 (Cloudflare, Inc., Auftragsverarbeiter), die Liste der Einträge und der belegte Speicher auf unserem Server (Supabase, EU, Frankfurt). Die Übertragung ist verschlüsselt; Dateien gehen nur zwischen der App dieser ID und der Cloud, über kurz gültige signierte Links. Wir öffnen Ihre Noten und Aufnahmen nicht.</li>
<li><strong>Im welegato-Chat senden:</strong> Wählen Sie in einem welegato-Chat Noten, Unterrichtsnotizen oder eine Aufnahme aus Ihrer Cloud, kann Ihr Gegenüber die Datei ab dem Senden 7 Tage lang über kurz gültige Links öffnen. Die Datei wird nicht kopiert; welegato speichert einen Eintrag zur Freigabe (Titel, Art, Größe). Sie können die Freigabe jederzeit beenden (<a href="https://welegato.com/legal/" target="_blank" rel="noopener">Datenschutzerklärung von welegato</a>).</li>
<li><strong>Synchronisieren:</strong> standardmäßig nur im WLAN; mobile Daten können Sie erlauben. „Von diesem Gerät entfernen (in der Cloud behalten)“ löscht nur die Kopie auf dem Gerät.</li>
<li><strong>Aufbewahrung und Löschung:</strong> Was auf einem Gerät gelöscht wird, wird auch in der Cloud und auf den anderen Geräten gelöscht. Beim Löschen der ID werden alle Cloud-Dateien und Einträge unverzüglich (spätestens nach 24 Stunden) gelöscht. Endet Plus, stoppen nur neue Uploads; 90 Tage lang kann alles heruntergeladen werden, nach zwei Erinnerungs-E-Mails werden die Cloud-Dateien dann gelöscht. Dateien auf Ihren Geräten bleiben unberührt.</li>
</ul>
<p>Rechtsgrundlage: Erbringung des abonnierten Dienstes (Art. 6 Abs. 1 lit. b DSGVO).</p>"""),
   ("Leggii fragen", """<p>Wenn Sie den Assistenten fragen, gehen Ihre Frage, die App-Sprache, der Name des geöffneten Bildschirms und einige letzte Nachrichten an unseren Server und die Gemini-API von Google, um die Antwort zu schreiben. <strong>Fragen werden nicht gespeichert.</strong> Noten werden auf dem Gerät gesucht; Titel werden nicht gesendet.</p>
<p>Kann die Gemini-API von Google nicht antworten, senden wir dieselben Inhalte an die Claude-API von Anthropic, um die Antwort zu schreiben. Anthropic verwendet sie nicht zum Training seiner Modelle und löscht sie in der Regel innerhalb von 30 Tagen. Bei Verdacht auf einen Verstoß gegen die Nutzungsrichtlinien oder bei gesetzlichen Pflichten kann die Speicherung länger dauern.</p>
<p>Damit der Dienst kostenlos bleibt (10 Fragen pro Tag, mit Pro, Plus oder der Testphase 30), speichern wir zum Missbrauchsschutz einen Hash der Installationsnummer, Zeitpunkt, Länge der Frage, Sprache und die Art der vorgeschlagenen Aktionen für <strong>30 Tage</strong> und löschen sie dann. Rechtsgrundlage: Bereitstellung der Funktion (lit. b), Missbrauchsschutz (lit. f).</p>"""),
   ("KI-Antworten melden", """<p>Wenn eine Antwort von „Leggii fragen“ oder eine KI-Unterrichtsanalyse anstößig oder falsch wirkt, können Sie sie <strong>melden</strong>. Nur dann gehen der gemeldete KI-Text (bei „Leggii fragen“ Frage und Antwort), der gewählte Grund, Ihr Kommentar, App-Sprache und -Version sowie ein Hash der Installationsnummer an unseren Server, und unser Team erhält eine Benachrichtigung per E-Mail. Meldungen dienen nur der Prüfung und der Verbesserung der KI und werden <strong>180 Tage</strong> gespeichert und dann gelöscht. Zum Missbrauchsschutz nehmen wir bis zu 10 Meldungen pro Tag und Installation an. Rechtsgrundlage: berechtigtes Interesse an der Verbesserung des Dienstes und am Umgang mit unangemessenen KI-Ausgaben (lit. f).</p>"""),
   ("Dienstleister (Auftragsverarbeiter) und Übermittlungen", """<ul>
<li><strong>Supabase</strong> – Server und Datenbank, EU-Rechenzentrum (Frankfurt) (<a href="https://supabase.com/privacy" target="_blank" rel="noopener">Erklärung</a>)</li>
<li><strong>Google</strong> – Gemini-API (KI-Analyse, Assistent), Google-Play-Zahlungen und Kaufprüfung, Texterkennung (ML Kit)</li>
<li><strong>Anthropic Ireland, Limited</strong> – Claude-API (Assistent, nur wenn die Gemini-API von Google nicht antworten kann). Die Daten werden in den USA gespeichert und können auch in Europa, Asien und Australien verarbeitet werden (<a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener">Datenschutz</a>)</li>
<li><strong>Cloudflare</strong> – Dateispeicher der Leggii Cloud (R2, Plus), Schutz vor automatischen E-Mail-Registrierungen (Turnstile)</li>
<li><strong>Apple</strong> – App-Store-Zahlungen und Kaufprüfung, Mit Apple anmelden (iPhone, iPad)</li>
<li><strong>Stripe</strong> – Kartenzahlungen für auf der Website abgeschlossene Abos, Stripe Payments Europe, Ltd. (Dublin, Irland) (<a href="https://stripe.com/privacy" target="_blank" rel="noopener">Erklärung</a>)</li>
</ul>
<p>Verarbeiten diese Anbieter Daten außerhalb der EU (z. B. in den USA), geschieht das auf Grundlage der EU-Standardvertragsklauseln oder des EU-U.S. Data Privacy Framework.</p>"""),
   ("welegato-Banner und externe Links", f"""<p>Das Banner unter der Notenliste und die Links in den Einstellungen öffnen welegato (eine Musikplattform desselben Unternehmens) oder eine andere App von Vicino Labs im Browser oder in Google Play (auf iPhone und iPad im App Store) <strong>nur, wenn Sie sie antippen</strong>. Links tragen nur die Kennung <code>utm_source=leggii</code>, die Sie nicht identifiziert. Danach gilt die Erklärung der jeweiligen Seite – <a href="{WELEGATO_PRIVACY}" target="_blank" rel="noopener">welegato-Datenschutz</a>.</p>
<p>Wenn Sie in der kostenlosen Version einen Foto-Scan als PDF teilen, steht unten auf jeder Seite „Leggii Noten mit welegato · welegato.com“. Diese Zeile enthält keine personenbezogenen Daten.</p>"""),
   ("Teilen und Export", """<p>Beim Teilen von Noten oder beim Export eines PDFs mit Notizen geht die Datei nur an die App oder Person, die Sie im Teilen-Dialog des Geräts wählen.</p>"""),
   ("Nicht erhobene Daten", """<p>Ohne Anmeldung erhalten wir weder Namen noch E-Mail-Adresse oder Telefonnummer. Standort, Kontakte und Werbe-IDs erheben wir nicht. Aufnahmen werden nur kurz für eine gewünschte KI-Analyse gesendet und nicht gespeichert. Ein Bluetooth-Pedal funktioniert wie eine Tastatur und braucht keine eigene Berechtigung.</p>"""),
   ("Kinder", """<p>Die Grundfunktionen haben keine Altersgrenze. Die Anmeldung mit einer welegato-ID ist erst ab 16 Jahren möglich; unter 16 brauchen KI-Unterrichtsanalyse und „Leggii fragen“ die Einwilligung der Eltern. Kinder sollten IMSLP und externe Links gemeinsam mit Eltern nutzen.</p>"""),
   ("Ihre Rechte", """<ul>
<li>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO)</li>
<li>Beschwerde bei einer Aufsichtsbehörde – z. B. bei der Landesbeauftragten für Datenschutz und Informationsfreiheit NRW (LDI NRW) oder der Behörde Ihres Wohnorts</li>
</ul>
<p>Wir speichern keine Daten über Sie; Daten auf Ihrem Gerät können Sie in der App oder durch Deinstallation löschen. Bei Fragen erreichen Sie uns unten.</p>"""),
   ("Änderungen", """<p>Wir können diese Erklärung anpassen, wenn sich Recht oder App ändern; Änderungen und das Datum stehen auf dieser Seite.</p>"""),
   ("Kontakt", "<p>Fragen zum Datenschutz richte bitte an:</p>" + _id_card("de")),
  ],
 },
 "it": {
  "title": "Leggii — Informativa sulla privacy",
  "h1": "Informativa sulla privacy",
  "meta": [("In vigore dal", "01.01.2027"), ("Versione", "1.6"), ("Gestore", "Vicino Labs")],
  "lede": "Le funzioni di base di Leggii, un'app per spartiti di Vicino Labs, funzionano senza account e solo sul tuo dispositivo; spartiti, annotazioni e registrazioni restano lì. Solo l'analisi AI delle lezioni, la verifica degli acquisti, l'accesso facoltativo (welegato ID), il cloud di Leggii (Plus) e «Chiedi a Leggii» passano dal nostro server (UE) e dai servizi indicati sotto. Ecco esattamente quali dati tratta l'app.",
  "footer": "Questa informativa è in vigore dal 1° gennaio 2027 (versione 1.6). Novità: l'assistente può rispondere tramite Anthropic Claude quando Google Gemini non può farlo. Versione precedente 1.5: 19 novembre 2026, 1.4: 10 novembre 2026, 1.3: 9 novembre 2026, 1.2: 6 novembre 2026, 1.1: 5 novembre 2026, 1.0: 22 ottobre 2026.",
  "other": "Termini di utilizzo →",
  "sections": [
   ("Titolare del trattamento", _op_ref("it") + "<p>Vicino Labs è il titolare del trattamento ai sensi del Regolamento generale sulla protezione dei dati (GDPR) per i dati trattati in relazione a questa app.</p>"),
   ("In breve", """<div class="summary-box"><ul>
<li>Le funzioni di base non richiedono un account; spartiti (PDF), annotazioni, cartelle, scalette e registrazioni restano <strong>sul tuo dispositivo</strong>. Con il <strong>cloud di Leggii</strong> (Leggii Plus) sono conservati anche nel cloud (Cloudflare R2) per i dispositivi del tuo ID.</li>
<li>Nessuna rete pubblicitaria e nessuno strumento di analisi o tracciamento. Il banner in basso è il nostro banner per welegato, un servizio della stessa società.</li>
<li>L'<strong>analisi AI delle lezioni</strong> invia l'audio di una registrazione a Google Gemini solo quando lo chiedi; dopo l'analisi l'audio viene cancellato. I risultati restano sul dispositivo.</li>
<li>Acquisti, abbonamenti e tempo AI vengono verificati sul nostro server (UE, Francoforte) con <strong>numeri pseudonimi</strong>.</li>
<li>L'accesso con un <strong>welegato ID</strong> è facoltativo; i dati dell'account seguono allora l'informativa di welegato.</li>
<li>Le domande a <strong>«Chiedi a Leggii»</strong> vengono inviate solo per rispondere e non sono salvate. Solo una risposta AI che segnali tu viene conservata, con il tuo commento, per 180 giorni. La ricerca degli spartiti avviene sul dispositivo.</li>
<li>Scansioni e riconoscimento del titolo avvengono sul dispositivo. IMSLP viene contattato solo quando cerchi o scarichi.</li>
</ul></div>"""),
   ("Dati salvati sul dispositivo", """<ul>
<li>I PDF degli spartiti importati o creati e le anteprime</li>
<li>Annotazioni, simboli, testo e collegamenti di ripetizione, segnalibri e l'ultima pagina letta</li>
<li>Dati dello spartito (titolo, compositore, editore), cartelle, preferiti e scalette</li>
<li>Registrazioni e relativi dati (tipo, opera o argomento, nomi inseriti da te, cambi pagina)</li>
<li>Impostazioni — lingua, penne, metronomo, aspetto, inizio della prova gratuita, acquisto di Pro e simili</li>
<li>Risultati AI e i loro PDF (Le mie note), il tempo AI mostrato e un numero di installazione casuale (inviato al nostro server solo per analisi AI, verifica acquisti e «Chiedi a Leggii», vedi sotto)</li>
</ul>
<p>Questi dati restano nella memoria privata dell'app e non ci vengono inviati. Si cancellano eliminando gli spartiti o disinstallando l'app. Un file creato con “Backup della libreria” è salvato solo dove scegli tu. Base giuridica: fornitura delle funzioni dell'app (art. 6, par. 1, lett. b GDPR).</p>"""),
   ("Backup Android", f"""<p>Su Android, se il backup Google del dispositivo è attivo, le <strong>impostazioni</strong> dell'app (non i file degli spartiti) vengono salvate nel tuo account Google e ripristinate in caso di reinstallazione. Google le tratta secondo la propria <a href="{GOOGLE_PRIVACY}" target="_blank" rel="noopener">informativa sulla privacy</a>; noi non vi abbiamo accesso. Puoi disattivarlo nelle impostazioni del dispositivo.</p>"""),
   ("Fotocamera e foto", """<p>L'app chiede la fotocamera, o ti fa scegliere delle foto, solo quando usi “Foto in PDF”. Le foto diventano un PDF sul dispositivo e non ci vengono inviate.</p>"""),
   ("Microfono e registrazioni", """<p>L'app chiede il microfono solo per registrare lezioni, prove, ensemble o studio. Avvii una registrazione con il pulsante di registrazione e la fermi tu. Durante la registrazione compare la notifica “Registrazione in corso”, così continua anche a schermo spento o in un'altra app. Non si usa il controllo automatico del volume, per non comprimere i passaggi forti.</p>
<p>Le registrazioni e i relativi dati restano <strong>solo sul dispositivo</strong> e non ci vengono inviati, salvo per un'analisi AI che hai chiesto (vedi sotto). Non fanno parte del backup Android; sono incluse nel file “Backup della libreria” che crei tu. Quando invii una registrazione (file audio o file di registrazione Leggii con i cambi pagina), va solo all'app o alla persona che scegli nella finestra di condivisione.</p>
<p>Quando riascolti, compare una notifica di riproduzione (riproduci, pausa, stop) così l'ascolto continua su altre schermate o in background.</p>
<p>Se vengono registrate altre persone, spetta a te ottenere prima il loro consenso. L'app lo ricorda e chiede conferma prima della prima registrazione.</p>"""),
   ("Analisi AI delle lezioni (solo su richiesta)", """<p>Funziona solo quando tocchi «Analisi AI» su una registrazione, vedi quanti minuti AI costa e la avvii. La prima volta l'app lo spiega e chiede il tuo consenso.</p>
<ul>
<li><strong>Cosa viene inviato:</strong> l'audio della registrazione (diviso in piccole parti mono compresse), il tipo di registrazione, opere e persone che hai inserito, «Il mio strumento o parte», i momenti dei cambi pagina e la lingua della risposta.</li>
<li><strong>Trattamento:</strong> il nostro server (Supabase, UE) prepara l'analisi; l'audio va direttamente all'API Gemini di Google, che scrive le note della lezione o la trascrizione. Usiamo l'API a pagamento; Google non usa questi dati per addestrare i propri modelli.</li>
<li><strong>Cancellazione:</strong> ogni parte audio viene cancellata dopo la sua analisi; ciò che resta viene cancellato da Google entro 48 ore. I risultati tornano al tuo dispositivo e restano solo lì; i risultati intermedi sul server vengono cancellati a fine analisi.</li>
<li><strong>Sul server restano:</strong> i dati per calcolare il tempo AI (momento, durata, tipo, minuti usati, costo) con un numero di account pseudonimo – nessun contenuto della registrazione e nessun risultato.</li>
</ul>
<p>Base giuridica: fornire la funzione richiesta (art. 6, par. 1, lett. b GDPR). Il consenso delle altre persone registrate spetta a te. Sotto i 16 anni, usala con il consenso di un genitore. Google tratta i dati secondo l'<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">informativa privacy di Google</a>.</p>"""),
   ("Riconoscimento del testo (titolo e compositore)", f"""<p>Per leggere titolo e compositore dalla prima pagina l'app usa un riconoscimento del testo sul dispositivo — Google ML Kit su Android, Apple Vision su iPhone e iPad. Le immagini delle pagine non lasciano il dispositivo. Google ML Kit può inviare a Google <strong>statistiche anonime d'uso</strong> come tipo di dispositivo, versione dell'app e prestazioni, a fini diagnostici (<a href="{MLKIT_TERMS}" target="_blank" rel="noopener">termini di ML Kit</a>). Contenuti degli spartiti e foto non sono inclusi.</p>"""),
   ("Ricerca e download su IMSLP", f"""<p>Quando usi “IMSLP”, l'app invia i termini di ricerca alla biblioteca musicale pubblica IMSLP (imslp.org) per ottenere opere ed elenchi di file, e apre nell'app la pagina di download di IMSLP. I termini di ricerca e l'indirizzo IP del dispositivo raggiungono i server di IMSLP, che può impostare cookie. Si applica l'<a href="{IMSLP_PRIVACY}" target="_blank" rel="noopener">informativa privacy di IMSLP</a>. Noi non sappiamo cosa cerchi o scarichi.</p>"""),
   ("Acquisti, abbonamenti e tempo AI", """<p>Pro (acquisto unico), Leggii Plus (abbonamento) e le ricariche di tempo AI si acquistano tramite Google Play (o l'App Store). Il pagamento e i dati della carta li gestisce lo store; noi non li riceviamo.</p>
<ul>
<li>L'app invia la prova d'acquisto al nostro server. Per gli acquisti su Google Play il server verifica con la Google Play Developer API, per quelli nell'App Store controlla la firma dei dati della transazione firmati da Apple, che l'acquisto sia reale e l'abbonamento attivo. Per questa verifica gli acquisti App Store riportano il tuo numero di account pseudonimo. Al posto del token viene salvato un <strong>hash</strong> irreversibile (per l'App Store, del numero della transazione originale), con prodotto, momento, scadenza dell'abbonamento e registrazioni del tempo AI.</li>
<li>Gli account del tempo AI si distinguono con un numero di installazione casuale (salvato come hash) o con l'acquisto – non servono nome né email.</li>
<li>Per dare i 30 minuti AI della prova una sola volta per dispositivo, salviamo un hash dell'identificativo del dispositivo (Android ID / valore del portachiavi iOS) (prevenzione degli abusi, art. 6, par. 1, lett. f GDPR).</li>
<li>Le registrazioni delle ricariche restano come hash separati dall'account anche dopo l'eliminazione di un ID, così lo stesso acquisto non viene accreditato due volte.</li>
</ul>
<p>Base giuridica: fornire quanto acquistato (lett. b), prevenire abusi (lett. f). Per lo store vale l'<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">informativa privacy di Google</a>, nell'App Store l'<a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">informativa privacy di Apple</a>.</p>
<p><strong>Abbonamenti sottoscritti sul nostro sito</strong></p>
<p>Può abbonarsi a Leggii Plus anche sul nostro sito (vicinolabs.com/leggii/plus/). Il pagamento sul sito è disponibile solo in Europa. Deve accedere con il suo ID welegato; il pagamento con carta è gestito da Stripe Payments Europe, Ltd. (Dublino, Irlanda). Il numero della carta lo riceve direttamente Stripe, noi non lo vediamo mai.</p>
<ul>
<li>Sul nostro server conserviamo il riferimento dell'abbonamento e del cliente di Stripe, il prodotto, l'importo, la periodicità, lo stato e la fine del periodo, oltre al paese di fatturazione (codice di due lettere).</li>
<li>Il paese di fatturazione ci serve per due cose: rifiutare i pagamenti da fuori Europa e contare il fatturato per paese, così da vedere se sorgono obblighi IVA. Non conserviamo l'indirizzo completo.</li>
<li>La ricevuta le arriva una volta all'indirizzo e-mail con cui si è registrato (§ 312f del Codice civile tedesco).</li>
<li>I documenti di pagamento sono conservati per <strong>10 anni</strong>, come prevedono le norme commerciali e fiscali tedesche.</li>
<li>Se si è abbonato sul sito, il cambio di piano e la disdetta avvengono sul sito (vicinolabs.com/leggii/plus/). Dall'app non è possibile.</li>
</ul>
<p>Basi giuridiche: esecuzione del contratto (art. 6, par. 1, lett. b), obbligo legale (lett. c), prevenzione degli abusi (lett. f). Al trattamento di Stripe si applica l'<a href="https://stripe.com/privacy" target="_blank" rel="noopener">informativa privacy di Stripe</a>.</p>"""),
   ("welegato ID (facoltativo)", """<p>Tutte le funzioni di base di Leggii funzionano senza accesso. Se accedi, usi un account di welegato, servizio della stessa società (il welegato ID).</p>
<ul>
<li>I <strong>dati dell'account</strong> (email, nome, modo di accesso Apple, Google, Kakao o email, numero di account) sono trattati secondo l'<a href="https://welegato.com/legal/" target="_blank" rel="noopener">informativa privacy di welegato</a>. Un ID creato in Leggii viene segnato «registrato in Leggii» e al primo accesso arriva un'email di benvenuto.</li>
<li>Leggii collega l'ID al tuo tempo AI e ai tuoi acquisti (un dato che collega il numero di account pseudonimo all'ID), così Pro, Plus e tempo AI ti seguono su altri dispositivi.</li>
<li>Per registrazione e accesso via email, Cloudflare Turnstile controlla segnali del browser contro le registrazioni automatiche (<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">informativa di Cloudflare</a>). Per l'accesso con Apple, Google o Kakao valgono le loro informative.</li>
<li>Se su iPhone o iPad scegli «Continua con Apple», riceviamo il nome e l'email confermati da Apple. Se scegli «Nascondi la mia email», riceviamo solo un indirizzo di inoltro creato da Apple.</li>
<li>Eliminando l'ID in Impostazioni › welegato ID › Gestisci ID vengono cancellati l'account welegato e l'account AI e i collegamenti di Leggii. Anche il cloud di Leggii viene cancellato. Spartiti e registrazioni sul dispositivo restano.</li>
</ul>
<p>Secondo i termini di welegato, possono accedere solo persone dai 16 anni in su. Base giuridica: fornire la funzione scelta (lett. b).</p>"""),
   ("Cloud di Leggii (Leggii Plus, facoltativo)", """<p>Con un abbonamento Leggii Plus e il welegato ID connesso, il cloud di Leggii mantiene la stessa libreria su tutti i dispositivi di quell'ID.</p>
<ul>
<li><strong>Cosa viene salvato:</strong> PDF degli spartiti, dati degli spartiti, annotazioni e segnalibri, cartelle e scalette, Le mie note (PDF delle note AI) e – finché “Registrazioni anche nel cloud” è attivo (impostazione predefinita) – le registrazioni e i loro dati. Per ogni file si conservano dimensione, impronta (SHA-256) e ora di modifica.</li>
<li><strong>Dove:</strong> i file su Cloudflare R2 (Cloudflare, Inc., responsabile del trattamento), l'elenco degli elementi e lo spazio usato sul nostro server (Supabase, UE, Francoforte). Il trasferimento è cifrato; i file passano solo tra l'app di quell'ID e il cloud, tramite link firmati validi per poco tempo. Non apriamo i tuoi spartiti né le tue registrazioni.</li>
<li><strong>Invio nella chat di welegato:</strong> se in una chat di welegato scegli uno spartito, note di lezione o una registrazione dal tuo cloud, il tuo interlocutore può aprire quel file per 7 giorni dall'invio, tramite link validi per poco tempo. Il file non viene copiato; welegato conserva un registro della condivisione (titolo, tipo, dimensione). Puoi disattivare la condivisione in qualsiasi momento (<a href="https://welegato.com/legal/" target="_blank" rel="noopener">informativa di welegato</a>).</li>
<li><strong>Sincronizzazione:</strong> per impostazione predefinita solo con il Wi-Fi; puoi consentire i dati mobili. “Rimuovi da questo dispositivo (tieni nel cloud)” elimina solo la copia sul dispositivo.</li>
<li><strong>Conservazione e cancellazione:</strong> ciò che elimini su un dispositivo viene eliminato anche nel cloud e sugli altri dispositivi. Eliminando l'ID, tutti i file e i dati nel cloud vengono cancellati senza ritardo (al più tardi entro 24 ore). Quando Plus termina, si fermano solo i nuovi caricamenti e per 90 giorni puoi scaricare tutto; dopo due email di promemoria i file nel cloud vengono cancellati. I file sui tuoi dispositivi non vengono toccati.</li>
</ul>
<p>Base giuridica: fornitura del servizio in abbonamento (art. 6, par. 1, lett. b GDPR).</p>"""),
   ("Chiedi a Leggii", """<p>Quando fai una domanda all'assistente, la domanda, la lingua dell'app, il nome della schermata aperta e alcuni messaggi recenti vanno al nostro server e all'API Gemini di Google per scrivere la risposta. <strong>Le domande non vengono salvate.</strong> La ricerca degli spartiti avviene sul dispositivo; i titoli non vengono inviati.</p>
<p>Se l'API Gemini di Google non può rispondere, gli stessi contenuti vengono inviati all'API Claude di Anthropic per scrivere la risposta. Anthropic non li usa per addestrare i propri modelli e, di norma, li cancella entro 30 giorni. In caso di sospetta violazione delle sue regole d'uso o di obblighi di legge, la conservazione può durare più a lungo.</p>
<p>Per mantenerlo gratuito con 10 domande al giorno (30 con Pro, Plus o la prova), per prevenire abusi conserviamo per <strong>30 giorni</strong> un hash del numero di installazione, il momento, la lunghezza della domanda, la lingua e il tipo di azioni proposte, poi li cancelliamo. Base giuridica: fornire la funzione (lett. b), prevenire abusi (lett. f).</p>"""),
   ("Segnalare una risposta AI", """<p>Se una risposta di «Chiedi a Leggii» o un'analisi AI della lezione ti sembra offensiva o sbagliata, puoi <strong>segnalarla</strong>. Solo allora il testo AI segnalato (per «Chiedi a Leggii», domanda e risposta), il motivo scelto, il tuo commento, lingua e versione dell'app e un hash del numero di installazione vanno al nostro server, e il nostro team riceve un'email di avviso. Le segnalazioni servono solo per la verifica e per migliorare l'AI e sono conservate per <strong>180 giorni</strong>, poi cancellate. Per prevenire abusi accettiamo fino a 10 segnalazioni al giorno per installazione. Base giuridica: legittimo interesse a migliorare il servizio e a gestire risposte AI inappropriate (lett. f).</p>"""),
   ("Fornitori di servizi (responsabili) e trasferimenti", """<ul>
<li><strong>Supabase</strong> — server e database, data center UE (Francoforte) (<a href="https://supabase.com/privacy" target="_blank" rel="noopener">informativa</a>)</li>
<li><strong>Google</strong> — API Gemini (analisi AI, assistente), pagamenti e verifica acquisti di Google Play, riconoscimento del testo (ML Kit)</li>
<li><strong>Anthropic Ireland, Limited</strong> — API Claude (assistente, solo quando l'API Gemini di Google non può rispondere). I dati sono conservati negli USA e possono essere trattati anche in Europa, Asia e Australia (<a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener">informativa</a>)</li>
<li><strong>Cloudflare</strong> — archiviazione dei file del cloud di Leggii (R2, Plus), protezione dalle registrazioni email automatiche (Turnstile)</li>
<li><strong>Apple</strong> — pagamenti e verifica acquisti App Store, Accedi con Apple (iPhone, iPad)</li>
<li><strong>Stripe</strong> — pagamenti con carta per gli abbonamenti sottoscritti sul sito, Stripe Payments Europe, Ltd. (Dublino, Irlanda) (<a href="https://stripe.com/privacy" target="_blank" rel="noopener">informativa</a>)</li>
</ul>
<p>Se questi fornitori trattano dati fuori dall'UE (ad es. negli USA), ciò avviene in base alle Clausole contrattuali standard UE o all'EU-U.S. Data Privacy Framework.</p>"""),
   ("Banner welegato e link esterni", f"""<p>Il banner sotto l'elenco degli spartiti e i link nelle impostazioni aprono welegato (una piattaforma musicale della stessa azienda) o un'altra app di Vicino Labs nel browser o in Google Play (su iPhone e iPad nell'App Store) <strong>solo quando li tocchi</strong>. I link portano solo l'indicazione <code>utm_source=leggii</code>, che non ti identifica. Poi si applica l'informativa del sito aperto — <a href="{WELEGATO_PRIVACY}" target="_blank" rel="noopener">privacy di welegato</a>.</p>
<p>Se nella versione gratuita condividi una scansione da foto come PDF, in fondo a ogni pagina compare “Leggii con welegato · welegato.com”. La riga non contiene dati personali.</p>"""),
   ("Condivisione ed esportazione", """<p>Quando condividi uno spartito o esporti un PDF con annotazioni, il file va solo all'app o alla persona che scegli nella finestra di condivisione del dispositivo.</p>"""),
   ("Dati che non raccogliamo", """<p>Senza accesso non riceviamo nome, email né numero di telefono. Non raccogliamo posizione, contatti né ID pubblicitari. Le registrazioni vengono inviate solo brevemente, per un'analisi AI che hai chiesto, e non vengono salvate. Un pedale Bluetooth funziona come una tastiera e non richiede permessi.</p>"""),
   ("Minori", """<p>Le funzioni di base non hanno limiti di età. L'accesso con un welegato ID è riservato a chi ha almeno 16 anni; sotto i 16 anni, analisi AI e «Chiedi a Leggii» richiedono il consenso di un genitore. I bambini dovrebbero usare IMSLP e i link esterni insieme a un genitore.</p>"""),
   ("I tuoi diritti", """<ul>
<li>Accesso, rettifica, cancellazione, limitazione, portabilità e opposizione (artt. 15–21 GDPR)</li>
<li>Reclamo a un'autorità di controllo — ad es. l'autorità per la protezione dei dati della Renania Settentrionale-Vestfalia (LDI NRW) o quella del tuo luogo di residenza</li>
</ul>
<p>Non conserviamo dati su di te; quelli sul dispositivo puoi eliminarli nell'app o disinstallandola. Per domande contattaci qui sotto.</p>"""),
   ("Modifiche", """<p>Possiamo aggiornare questa informativa se cambiano la legge o l'app; modifiche e data di entrata in vigore sono pubblicate in questa pagina.</p>"""),
   ("Contatti", "<p>Per domande sulla protezione dei dati scrivici:</p>" + _id_card("it")),
  ],
 },
}

_fix_end(PRIVACY)
