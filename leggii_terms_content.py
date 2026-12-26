"""Leggii(렛지 악보) 이용약관 본문 (ko/en/de/it) — leggii_legal.py가 HTML로 만든다.

2026-10-22 버전 1.0 (앱 1.0.0). 기본 기능 무료 + Pro 평생 이용권(스토어 인앱 결제) +
처음 7일 Pro 무료 체험. 이용자가 가져온 악보의 저작권은 이용자 책임(IMSLP 판본은 나라마다 다름).
2026-11-05 버전 1.1 (앱 1.2.0~1.4.0): 녹음, Leggii Plus 구독, AI 시간·충전, AI 레슨 분석,
렛지에게 물어보기, 위레가토 통합 아이디(선택).
2026-11-06 버전 1.2 (앱 1.5.0): 렛지 클라우드(Plus 10GB/50GB), 출시 가격 유지, Plus 종료 후 90일.
2026-12-21 버전 1.3 (앱 1.5.1, 2026-11-09 공지): 위레가토 채팅으로 보내기(7일, 권리·책임·신고·한도),
클라우드와 어긋나던 "기기에만 저장" 문장 정리. 위레가토 이용약관 1.4와 같은 날 시행.
2026-12-21 버전 1.4 (2026-11-10 공지, 사장님 승인, 1.3과 같은 날 시행): App Store 50GB 전환(즉시·비율 환불),
App Store 환불은 Apple(reportaproblem), 외부 서비스에 App Store, Apple 표준 EULA 함께 적용·지원 책임은 회사.
책임 제한은 독일법상 허용 범위(고의·중과실, 생명·신체·건강, 제조물책임법은 제한 불가).
2026-11-19 버전 1.5 (앱 1.5.4, 대표님 지시로 같은 날 시행): 무료 기능 축소(페달은 Pro, 연주목록 3개,
사진 스캔에 작은 렛지 표시), 악보·녹음 개수 제한 없음 명시, Pro의 매월 AI 30분은 Leggii Plus로
(1.5.4 전 구매자는 그대로), 한국어 “서재”를 “보관함”으로.
2026-11-25 버전 1.6 (앱 1.5.5, 대표님 지시로 같은 날 시행): 무료 체험 7일 → 3일,
무료 버전의 악보 5개·녹음 3분·스캔 사진 5장 한도 명시(1.5의 "악보·녹음 제한 없음"을 대신함).
"""

from appoggio_privacy_content import _id_card
from leggii_privacy_content import _op_ref, _fix_end

TERMS = {
 "ko": {
  "title": "렛지 악보(Leggii) 이용약관",
  "h1": "이용약관",
  "meta": [("시행일", "2026.12.26"), ("버전", "1.7"), ("운영자", "Vicino Labs")],
  "lede": "본 약관은 Vicino Labs가 만든 악보 앱 렛지 악보(Leggii)를 이용하시는 분들과 저희 사이의 약속입니다. 앱을 설치하고 이용하시면 아래 내용에 동의하신 것으로 봅니다.",
  "footer": "본 약관은 2026년 12월 26일부터 시행됩니다 (버전 1.7: 아이디를 삭제하면 홈페이지 구독도 해지됨). 이전 버전 1.6: 2026년 11월 25일(무료 체험 3일, 무료 버전의 악보·녹음·스캔 한도 명시), 1.5: 2026년 11월 19일(무료 요금제 범위 변경, AI 시간은 Leggii Plus로), 1.4: 2026년 11월 10일 공지(App Store 내용), 1.3: 2026년 11월 9일 공지, 1.2: 2026년 11월 6일, 1.1: 2026년 11월 5일, 1.0: 2026년 10월 22일.",
  "other": "개인정보처리방침 보기 →",
  "sections": [
   ("목적", "<p>본 약관은 Vicino Labs(이하 “회사”)가 제공하는 모바일 앱 렛지 악보(Leggii, 이하 “앱”)의 이용에 관한 회사와 이용자의 권리·의무를 정합니다.</p>"),
   ("사업자 정보", _op_ref("ko")),
   ("약관의 효력과 변경", """<ol>
<li>본 약관은 앱 안 또는 회사가 정한 방법으로 게시하면 효력이 생깁니다.</li>
<li>회사는 관련 법령을 위반하지 않는 범위에서 약관을 고칠 수 있으며, 시행일과 변경 이유를 미리 알립니다.</li>
<li>변경된 약관에 동의하지 않으면 앱 이용을 멈추고 삭제할 수 있습니다.</li>
</ol>"""),
   ("서비스 내용", """<ol>
<li><strong>무료 기능:</strong> PDF 악보 보기와 화면을 눌러 페이지 넘기기, 가져오기·사진 스캔(새로 만드는 스캔에는 작은 렛지 표시가 들어감)·IMSLP 검색, 오선지 만들기, 필기·기본 기호, 폴더·연주목록 3개까지·PDF 합치기, 메트로놈, 보관함 백업 등. 무료 버전은 악보 5개까지, 녹음은 한 번에 3분까지, 한 악보에 넣는 스캔 사진은 5장까지입니다.</li>
<li><strong>Pro 기능:</strong> 블루투스 페달로 페이지 넘기기, 연주목록 개수 제한 없음, 표시 없는 사진 스캔, 배너 없음, 사진 스캔 PDF 공유 시 하단 문구 없음, 나만의 펜, 추가 기호, 반복·D.C. 연결, 페이지 편집, 필기 포함 PDF 내보내기와 앞으로 Pro에 추가되는 기능</li>
<li>무료 버전에는 같은 회사 서비스 welegato를 알리는 배너가 표시됩니다.</li>
<li>무료 범위가 줄어도 이용자가 만든 연주목록·악보·필기는 지우지 않습니다. 무료 범위를 넘는 연주목록은 잠긴 채로 남고, 이용자가 열어 둘 3개를 고를 수 있으며, Pro나 Plus를 쓰면 바로 다시 열립니다.</li>
<li><strong>AI 레슨 분석:</strong> 이용자가 요청하면 녹음으로 레슨 노트나 대화 받아 적기를 만듭니다. AI 시간(분)을 씁니다.</li>
<li><strong>위레가토 통합 아이디(선택):</strong> 로그인하면 Pro·Plus·AI 시간이 여러 기기에서 이어집니다.</li>
<li><strong>렛지에게 물어보기:</strong> 앱 사용법과 요금제를 답하고 악보 찾기 같은 동작을 도와주는 AI 도우미(무료 버전은 하루 10회, Pro·Plus·무료 체험은 하루 30회까지).</li>
</ol>"""),
   ("Pro, Leggii Plus와 AI 시간", """<ol>
<li><strong>무료 체험:</strong> 앱을 처음 설치하면 <strong>3일 동안</strong> Pro 기능을 무료로 쓸 수 있고, 기기당 한 번 AI 시간 30분을 드립니다. 체험이 끝나면 자동으로 무료 버전으로 돌아가며 자동 결제는 없습니다. 체험 중에 만든 필기·기호·연결·페이지는 그대로 남습니다.</li>
<li><strong>Pro:</strong> 앱 스토어 인앱 결제로 한 번 구매하는 <strong>평생 이용권</strong>입니다. AI 시간과 렛지 클라우드는 Leggii Plus에 들어 있습니다. 1.5.4판이 나오기 전에 Pro를 구매하신 분께는 매월 AI 시간 30분을 그대로 드립니다. 같은 스토어 계정으로 다시 설치하면 “구매 복원”으로 되살릴 수 있습니다.</li>
<li><strong>Leggii Plus:</strong> 월간 또는 연간 <strong>정기 구독</strong>으로, 모든 Pro 기능과 매월 AI 시간 5시간이 포함됩니다. 해지할 때까지 같은 기간으로 자동 갱신되며, Google Play(또는 App Store)의 구독 관리에서 언제든 해지할 수 있습니다. 해지해도 이미 결제한 기간이 끝날 때까지 쓸 수 있고, 그 뒤에는 Pro를 구매했다면 Pro로, 아니면 무료 버전으로 돌아갑니다.</li>
<li><strong>렛지 클라우드(Plus):</strong> 위레가토 통합 아이디로 로그인하면 악보·필기·폴더·연주목록·개인 노트와, 이용자가 켜 둔 경우 녹음을 같은 아이디의 기기들에 맞춥니다. Plus에는 10GB가 포함되며, 더 큰 공간은 50GB 요금제로 바꿀 수 있습니다(올릴 때 Google Play는 남은 기간의 차액만 받고, App Store는 바로 바꾸면서 남은 기간의 금액을 비율대로 돌려줍니다). 저장 공간이 차면 새로 올리는 것만 멈추고 이미 올린 파일은 지우지 않습니다. 한 기기에서 지운 항목은 다른 기기와 클라우드에서도 지워집니다. Plus가 끝나면 새로 올리는 것은 멈추고 90일 동안 내려받으실 수 있으며, 메일로 두 번 알려 드린 뒤 클라우드의 파일을 지웁니다. 클라우드는 이용자 본인의 기기들 사이의 동기화를 위한 것입니다. 다른 사람은 이용자가 아래 “위레가토 채팅으로 보내기”로 고른 파일만, 정해진 기간 동안 열어 볼 수 있습니다. 중요한 자료는 “보관함 백업”으로도 따로 보관하기를 권합니다.</li>
<li><strong>홈페이지에서 구독한 경우:</strong> Leggii Plus는 저희 홈페이지(vicinolabs.com/leggii/plus/)에서도 구독할 수 있습니다. 이 경우 계약 상대방은 회사이고 카드 결제는 Stripe가 대행하며, 홈페이지 구독은 <strong>유럽에서만</strong> 판매합니다. 위 3·4·9항 가운데 스토어에 관한 부분 대신 다음이 적용됩니다.
<ul>
<li>구독은 해지할 때까지 같은 기간으로 자동 갱신됩니다. 해지는 홈페이지의 “나의 구독”에서 신청하시며, 해지 신청 후 <strong>다음 결제일에 자동 결제되지 않고</strong> 남은 이용 기간 동안 그대로 이용하실 수 있습니다. 앱에서는 홈페이지 구독을 바꾸거나 해지할 수 없습니다.</li>
<li>지금 바로 구독을 시작하는 데 동의하시면 그에 따라 청약철회권이 사라집니다(독일 민법 제356조 제5항). 이 동의는 결제 전에 화면에서 받습니다.</li>
<li>요금제를 올리시면(10GB → 50GB) 바로 바뀌고 남은 기간에 대한 차액만 결제됩니다.</li>
<li>저장 공간이 찼을 때와 Plus가 끝났을 때의 규칙은 위 4항과 같습니다.</li>
<li>가격은 결제 화면에 표시되며, 소규모사업자로 부가가치세는 붙지 않습니다(독일 부가가치세법 제19조). 영수증은 이메일로 보내 드립니다.</li>
</ul></li>
<li><strong>출시 가격:</strong> 2027년 12월 31일까지 Plus를 구독하면, 구독을 이어 가는 동안 그때의 가격이 유지됩니다. 그 뒤 새로 구독하는 경우에는 다른 가격이 적용될 수 있습니다.</li>
<li><strong>AI 시간 충전:</strong> 5시간·15시간 단위로 한 번 결제하며 구독이 아닙니다. 구매일로부터 12개월 동안 쓸 수 있고, Plus 구독 여부와 상관없이 남습니다.</li>
<li><strong>AI 시간 계산:</strong> 레슨 노트는 녹음 1분에 1분, 대화 받아 적기는 녹음 1분에 3분이 차감되며, 시작 전에 화면에 표시됩니다. 매월 주어지는 시간을 먼저 쓰고 그다음 충전 시간을 씁니다. 매월 시간은 다음 달로 넘어가지 않습니다. AI 시간은 현금으로 바꾸거나 다른 사람에게 넘길 수 없습니다.</li>
<li><strong>통합 아이디와 구매:</strong> 로그인하면 구매와 AI 시간이 그 아이디에 연결됩니다. 하나의 구매는 처음 연결된 아이디 하나에만 속합니다.</li>
<li>가격은 결제 화면에 표시됩니다. 결제·환불은 각 스토어의 정책과 절차에 따릅니다. App Store 구매의 환불은 Apple이 처리하며 <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>에서 요청할 수 있습니다. 회사는 App Store 결제를 직접 환불할 수 없습니다. 디지털 콘텐츠의 특성상, 구매 즉시 이용이 시작되는 데 동의하면 법이 허용하는 범위에서 청약철회권이 소멸할 수 있으며, 이 경우에도 스토어의 환불 절차는 이용할 수 있습니다.</li>
<li>회사는 Pro의 핵심 기능을 정당한 이유 없이 유료 이용자에게서 빼지 않습니다. 매월 AI 시간이나 충전 조건을 바꿀 때는 미리 알리며, 이미 결제한 기간과 이미 충전한 시간에는 적용하지 않습니다.</li>
</ol>"""),
   ("악보와 저작권", """<ol>
<li>이용자가 앱에 가져오거나 스캔·공유하는 악보에 대한 저작권 준수는 이용자의 책임입니다.</li>
<li>IMSLP의 악보는 IMSLP가 정한 조건으로 제공되며, 저작권 보호 기간은 나라마다 다릅니다. 앱은 EU에서 보호될 수 있는 판본에 안내를 표시하지만, 최종 판단은 이용자에게 있습니다.</li>
<li>렛지 클라우드를 쓰지 않으면 악보는 기기에만 있습니다. 클라우드를 쓰면 이용자 본인의 기기들에 맞추기 위해 저장되며, 회사는 그 내용을 살펴보지 않습니다.</li>
</ol>"""),
   ("녹음", """<ol>
<li>앱의 녹음 기능은 레슨·리허설·앙상블·연습을 이용자 본인의 연습과 기록을 위해 남기는 용도입니다.</li>
<li>다른 사람(선생님, 지휘자, 함께 연주하는 사람 등)의 목소리나 연주가 녹음되는 경우, 이용자는 녹음 전에 그분들의 동의를 받아야 합니다. 동의 없이 녹음하거나 녹음을 쓰는 데 따른 책임은 이용자에게 있습니다.</li>
<li>녹음을 다른 사람에게 보내거나 공개·배포할 때는 녹음된 사람들의 동의와 연주된 작품의 저작권·실연자 권리를 이용자가 확인해야 합니다.</li>
<li>녹음은 이용자의 기기에 저장되며, 이용자가 클라우드에 녹음 올리기를 켠 경우에만 렛지 클라우드에도 저장됩니다. AI 레슨 분석을 요청하면 분석하는 동안만 잠시 처리합니다. 회사는 기기에 있는 녹음을 보관하지 않으며, 잃어버린 녹음을 되살려 드릴 수 없습니다. 중요한 녹음은 “보관함 백업”이나 보내기로 따로 보관해 주세요.</li>
</ol>"""),
   ("AI 레슨 분석과 렛지에게 물어보기", """<ol>
<li>AI 레슨 분석과 렛지에게 물어보기의 결과는 AI가 만들며 <strong>틀리거나 빠진 내용이 있을 수 있습니다.</strong> 레슨이나 리허설의 지시를 대신하지 않으니 중요한 내용은 직접 확인해 주세요.</li>
<li>AI 레슨 분석은 이용자가 녹음 권리와 녹음된 사람들의 동의를 갖춘 녹음에만 써야 합니다.</li>
<li>렛지에게 물어보기는 무료 버전에서 기기당 하루 10회, Pro·Plus·무료 체험에서는 하루 30회까지 쓸 수 있습니다. 회사는 남용을 막기 위해 이용 횟수를 제한할 수 있습니다.</li>
<li>도우미가 제안하는 동작 중 AI 시간이 차감되는 것은 이용자가 확인하고 시작할 때만 실행됩니다. 결제와 구매는 도우미가 대신하지 않습니다.</li>
</ol>"""),
   ("위레가토 통합 아이디", """<ol>
<li>로그인은 선택이며, 로그인하지 않아도 렛지의 기본 기능을 모두 쓸 수 있습니다.</li>
<li>통합 아이디는 같은 회사가 운영하는 위레가토의 계정입니다. 아이디를 만들고 쓰는 데에는 <a href="https://welegato.com/legal/terms/" target="_blank" rel="noopener">위레가토 이용약관</a>이 함께 적용되며, 만 16세 이상만 로그인할 수 있습니다.</li>
<li>설정 › 위레가토 통합 아이디 › 아이디 관리에서 아이디를 삭제할 수 있습니다. 삭제하면 이 아이디로 쓰던 모든 Vicino Labs 앱에서 함께 지워지며, 홈페이지에서 산 구독은 바로 해지되고 남은 기간은 환불되지 않습니다. 스토어에서 산 Leggii Plus 구독은 스토어에서 따로 해지해야 결제가 멈춥니다.</li>
<li>계약 해지 방법은 설정 › 약관 및 정책 › 계약 해지(Verträge hier kündigen)에 모아 두었습니다.</li>
</ol>"""),
   ("위레가토 채팅으로 보내기", """<ol>
<li>위레가토 통합 아이디로 로그인한 이용자는 렛지 클라우드에 있는 악보 PDF, AI 레슨 노트 PDF, 녹음(오디오)을 위레가토 대화 상대에게 보낼 수 있습니다. 파일은 복사되지 않으며, 상대는 보낸 때부터 7일 동안 열어 볼 수 있습니다. 필기와 AI 분석 결과는 함께 가지 않습니다. 보낸 사람은 위레가토 채팅에서 언제든 공유를 끌 수 있습니다.</li>
<li>보내는 파일에 필요한 권리는 이용자에게 있어야 합니다. 여기에는 악보와 연주의 저작권, 그리고 녹음된 분들의 동의가 포함됩니다. 저작권자의 허락 없이 스캔하거나 복사한 악보나 녹음은 보낼 수 없습니다. 보낸 파일의 내용과 권리에 대한 책임은 보낸 이용자에게 있으며, 회사는 파일을 미리 살펴보지 않습니다.</li>
<li>신고된 파일은 바로 닫힙니다. 회사는 검토한 뒤 권리 침해나 불법 콘텐츠로 판단하면 공유를 계속 막고, 위레가토 이용약관에 따라 이용을 제한할 수 있습니다.</li>
<li>남용을 막기 위해 하루 20개, 한 번에 500MB까지 보낼 수 있습니다. 회사는 이 한도를 바꿀 수 있습니다.</li>
</ol>"""),
   ("welegato 및 외부 서비스", """<p>앱에는 welegato, IMSLP, Google Play, App Store 등 외부 서비스로 가는 링크와 기능이 있습니다. 이 서비스들은 앱과 별개이며 각자의 이용약관과 개인정보처리방침이 적용됩니다. 외부 서비스의 내용과 이용 가능 여부에 대해 회사는 책임지지 않습니다.</p><p>App Store에서 받은 앱에는 Apple의 <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">표준 최종 사용자 사용권 계약(Licensed Application EULA)</a>도 함께 적용됩니다. 이 약관과 다른 점이 있으면 이 약관이 앞서되, Apple의 표준 계약이 이용자에게 보장하는 권리는 줄어들지 않습니다. 앱과 그 지원에 대한 책임은 회사에 있으며 Apple에는 없습니다.</p>"""),
   ("지적재산권", """<p>앱의 로고, “Leggii·렛지” 명칭, 디자인, 문구, 소스코드에 대한 권리는 회사에 있습니다. 회사의 사전 서면 동의 없이 복제·배포·전송·출판·역설계하거나 2차적 저작물을 만들 수 없습니다.</p>"""),
   ("이용자의 의무", """<ol>
<li>앱을 역설계·디컴파일하거나 결제를 우회하지 않습니다.</li>
<li>앱의 정상적인 운영을 방해하지 않습니다.</li>
<li>관련 법령과 본 약관을 지킵니다.</li>
<li>필요한 권리가 없는 악보·녹음 등의 파일을 위레가토 채팅으로 보내지 않습니다(저작권자의 허락 없이 스캔·복사한 악보나 녹음 포함).</li>
</ol>"""),
   ("서비스의 변경·중단", """<p>회사는 운영상·기술상 필요에 따라 앱 기능의 전부 또는 일부를 바꾸거나 중단할 수 있으며, 긴급한 경우가 아니면 미리 알립니다. 외부 서비스(IMSLP 등)의 변경으로 관련 기능이 제한될 수 있습니다.</p>"""),
   ("책임", """<ol>
<li>회사는 고의 또는 중대한 과실, 생명·신체·건강의 침해, 그리고 제조물책임법에 따른 경우에는 법률에 따라 제한 없이 책임을 집니다.</li>
<li>경과실의 경우 회사는 계약상 본질적인 의무를 위반했을 때에만, 계약 체결 시 예견할 수 있었던 통상적인 손해에 한해 책임을 집니다.</li>
<li>클라우드를 쓰지 않으면 악보와 필기는 기기에만 저장됩니다. 기기 분실·앱 삭제·초기화로 인한 손실에 대비해 “보관함 백업”으로 직접 백업해 주세요.</li>
</ol>"""),
   ("준거법과 관할", """<p>본 약관에는 독일연방공화국 법이 적용됩니다. 소비자인 이용자가 상거소 국가(예: EU 회원국)의 강행 소비자보호 규정에 따라 갖는 권리는 영향을 받지 않습니다. 그 밖의 경우 관할 법원은 회사 소재지(독일 도르트문트)의 법원입니다.</p>"""),
   ("문의처", "<p>약관에 관한 문의는 아래로 연락해 주세요.</p>" + _id_card("ko")),
  ],
 },
 "en": {
  "title": "Leggii Terms of Service",
  "h1": "Terms of Service",
  "meta": [("Effective", "2026-12-26"), ("Version", "1.7"), ("Operator", "Vicino Labs")],
  "lede": "These terms are the agreement between you and Vicino Labs for using Leggii, a sheet music app. By installing and using the app you agree to them.",
  "footer": "These terms are effective from 26 December 2026 (version 1.7: deleting the ID also cancels website subscriptions). Previous versions 1.6: 25 November 2026 (a 3-day free trial, and the free version's score, recording and scan limits spelled out), 1.5: 19 November 2026 (the free plan changes, AI time moves to Leggii Plus), 1.4: announced 10 November 2026 (App Store details), 1.3: announced 9 November 2026, 1.2: 6 November 2026, 1.1: 5 November 2026, 1.0: 22 October 2026.",
  "other": "Privacy Policy →",
  "sections": [
   ("Scope", "<p>These terms govern the use of the mobile app Leggii (the “app”) provided by Vicino Labs (the “company”).</p>"),
   ("Provider", _op_ref("en")),
   ("Validity and changes", """<ol>
<li>These terms take effect when published in the app or in another way chosen by the company.</li>
<li>The company may change them within the law and will announce the effective date and reason in advance.</li>
<li>If you do not agree to changed terms, you may stop using and delete the app.</li>
</ol>"""),
   ("What the app offers", """<ol>
<li><strong>Free:</strong> reading PDF scores and turning pages by tap, importing, photo scans (new scans get a small Leggii mark), IMSLP search, staff paper, notes and basic symbols, folders, up to 3 setlists, merging PDFs, metronome, library backup and more. The free version holds up to 5 scores, records up to 3 minutes at a time, and takes up to 5 photos in one scan.</li>
<li><strong>Pro:</strong> page turns by Bluetooth pedal, unlimited setlists, photo scans without the mark, no banner, no credit line on shared photo scans, your own pens, more symbols, repeat and D.C. jumps, page editing, PDF export with notes, and Pro features added later</li>
<li>The free version shows a banner for welegato, a service of the same company.</li>
<li>If the free plan gets smaller, we never delete your setlists, scores or notes. Setlists above the free limit stay, locked; you choose which 3 stay open, and Pro or Plus opens them all again at once.</li>
<li><strong>AI lesson analysis:</strong> on request, lesson notes or a transcript from a recording. It uses AI time (minutes).</li>
<li><strong>welegato ID (optional):</strong> signed in, Pro, Plus and AI time follow you to other devices.</li>
<li><strong>Ask Leggii:</strong> an AI assistant that answers how the app and plans work and helps with actions such as finding a score (free: 10 questions a day, or 30 a day with Pro, Plus or the trial).</li>
</ol>"""),
   ("Pro, Leggii Plus and AI time", """<ol>
<li><strong>Free trial:</strong> after the first installation you can use the Pro features free for <strong>3 days</strong>, plus 30 AI minutes once per device. The trial then ends by itself; there is no automatic payment. Notes, symbols, links and pages made during the trial stay.</li>
<li><strong>Pro:</strong> a one-time in-app purchase that is <strong>yours for life</strong>. AI time and the Leggii cloud are part of Leggii Plus. If you bought Pro before version 1.5.4, you keep your 30 AI minutes every month. Reinstalling with the same store account restores it with “Restore purchase”.</li>
<li><strong>Leggii Plus:</strong> a monthly or yearly <strong>subscription</strong> with all Pro features and 5 hours of AI time every month. It renews for the same period until cancelled; cancel any time in Google Play (or the App Store) subscriptions. It keeps working until the paid period ends; afterwards you are back to Pro if you bought Pro, otherwise to the free version.</li>
<li><strong>Leggii cloud (Plus):</strong> signed in with the welegato ID, scores, ink, folders, setlists, my notes and — if you keep it on — recordings stay the same on the devices of that ID. Plus includes 10 GB; for more space you can switch to the 50 GB plan (Google Play then charges only the difference for the rest of the period; the App Store switches at once and refunds the unused part of the period pro rata). When the cloud is full, only new uploads stop and nothing is deleted. Something deleted on one device is deleted on the other devices and in the cloud too. When Plus ends, new uploads stop, everything can be downloaded for 90 days, and after two reminder emails the cloud files are deleted. The cloud is for syncing your own devices. Others can open only the files you choose with “Send to a welegato chat” below, and only for a limited time. We recommend also keeping important material with “Back up library”.</li>
<li><strong>Subscriptions bought on our website:</strong> You can also subscribe to Leggii Plus on our website (vicinolabs.com/leggii/plus/). In that case the contract is with us and the card payment is handled by Stripe, and the website subscription is sold <strong>in Europe only</strong>. Instead of the store-related parts of 3, 4 and 9 above, the following applies.
<ul>
<li>The subscription renews automatically for the same period until you cancel. You cancel under “Your subscription” on the website, and it <strong>ends when the period you paid for runs out</strong>. Until then Plus keeps working. A website subscription cannot be changed or cancelled in the app.</li>
<li>If you agree to start using the subscription right away, your right of withdrawal lapses accordingly (§ 356(5) German Civil Code). We take that agreement on screen before the payment.</li>
<li>Moving up a plan (10 GB → 50 GB) takes effect at once and only the difference for the remaining time is charged.</li>
<li>What happens when the storage is full and when Plus ends is the same as in 4 above.</li>
<li>Prices are shown at checkout and no VAT is added (small business, § 19 German VAT Act). The receipt is sent by email.</li>
</ul></li>
<li><strong>Launch price:</strong> subscribe to Plus by 31 December 2027 and keep that price for as long as you stay subscribed. A different price may apply to new subscriptions after that.</li>
<li><strong>AI time top-ups:</strong> 5 or 15 hours, paid once, not a subscription. Usable for 12 months from purchase, whether or not you subscribe to Plus.</li>
<li><strong>How AI time is counted:</strong> lesson notes use 1 minute per recording minute, transcripts 3 minutes; the cost is shown before starting. Monthly minutes are used first, then top-ups. Monthly minutes do not carry over. AI time has no cash value and cannot be transferred.</li>
<li><strong>welegato ID and purchases:</strong> when you sign in, purchases and AI time are linked to that ID. A purchase belongs to the first ID it was linked to.</li>
<li>Prices are shown at checkout. Payment and refunds follow each store's rules and process. Refunds for App Store purchases are handled by Apple and can be requested at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>; the company cannot refund App Store payments itself. For digital content, if you agree that use starts immediately, your right of withdrawal may end as far as the law allows; the store's refund process remains available.</li>
<li>We will not remove core Pro features from paying users without good reason. Changes to monthly AI time or top-up terms are announced in advance and do not apply to periods already paid or time already bought.</li>
</ol>"""),
   ("Scores and copyright", """<ol>
<li>You are responsible for respecting copyright in the scores you import, scan or share.</li>
<li>Scores from IMSLP are provided on IMSLP's terms, and copyright terms differ by country. The app flags editions that may still be protected in the EU, but the final judgement is yours.</li>
<li>Without Leggii cloud your scores stay on your device. With the cloud they are stored to keep your own devices in sync; the company does not look at their contents.</li>
</ol>"""),
   ("Recordings", """<ol>
<li>The recording feature is for keeping lessons, rehearsals, ensembles and practice for your own practice and notes.</li>
<li>If other people's voices or playing are recorded (a teacher, conductor or fellow musicians, for example), you must get their consent before recording. You are responsible for recording, or using a recording, without consent.</li>
<li>Before you send a recording to others or publish or distribute it, you must make sure the people recorded agree and that copyright and performers' rights in the music allow it.</li>
<li>Recordings are stored on your device, and in Leggii cloud only if you turn on recordings in the cloud. An AI analysis you ask for handles them only briefly. The company does not keep the recordings on your device and cannot restore a lost recording. Keep important recordings safe with “Back up library” or by sending them.</li>
</ol>"""),
   ("AI lesson analysis and Ask Leggii", """<ol>
<li>Results of the AI lesson analysis and Ask Leggii are made by AI and <strong>can be wrong or incomplete.</strong> They do not replace what was said in the lesson or rehearsal; please check what matters.</li>
<li>Use the AI lesson analysis only for recordings you may make, with the consent of the people recorded.</li>
<li>Ask Leggii gives you 10 questions a day per device on the free version, and 30 a day with Pro, Plus or the 3-day trial. We may limit use to prevent abuse.</li>
<li>Suggested actions that use AI time run only after you confirm them. The assistant never pays or buys for you.</li>
</ol>"""),
   ("welegato ID", """<ol>
<li>Signing in is optional; all basic features of Leggii work without it.</li>
<li>The ID is an account of welegato, run by the same company. Creating and using it is also governed by the <a href="https://welegato.com/legal/terms/" target="_blank" rel="noopener">welegato terms of use</a>; only people aged 16 or over can sign in.</li>
<li>You can delete the ID in Settings › welegato ID › Manage ID. It is then removed from all Vicino Labs apps; a subscription bought on our website is cancelled right away, with no refund for the remaining period. A Leggii Plus subscription bought in a store must be cancelled separately in that store to stop payments.</li>
<li>How to end each contract is collected in Settings › Terms & policies › Cancel contracts (Verträge hier kündigen).</li>
</ol>"""),
   ("Send to a welegato chat", """<ol>
<li>Signed in with the welegato ID, you can send score PDFs, AI lesson-note PDFs and recordings (audio) in your Leggii cloud to someone you chat with on welegato. The file is not copied; they can open it for 7 days from sending. Ink and AI analysis results are not included. You can turn sharing off at any time in the welegato chat.</li>
<li>You must hold the rights needed for what you send, including copyright in the score and the performance and the consent of the people recorded. Scores or recordings scanned or copied without the rights holder's permission may not be sent. The sender is responsible for the content of the file and the rights in it; the company does not check files in advance.</li>
<li>A reported file is closed at once. If, after review, the company finds an infringement or illegal content, it may keep the sharing blocked and restrict use under the welegato terms.</li>
<li>To prevent misuse you can send up to 20 files a day and up to 500 MB at a time. The company may change these limits.</li>
</ol>"""),
   ("welegato and external services", """<p>The app links to and uses external services such as welegato, IMSLP, Google Play and the App Store. They are separate from the app and governed by their own terms and privacy policies. The company is not responsible for their content or availability.</p><p>If you got the app from the App Store, Apple's <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">standard Licensed Application End User License Agreement (EULA)</a> also applies. Where it differs from these terms, these terms prevail, without reducing the rights Apple's standard agreement gives you. The company, not Apple, is responsible for the app and its support.</p>"""),
   ("Intellectual property", """<p>The company holds the rights to the app's logo, the name “Leggii”, its design, texts and source code. You may not copy, distribute, transmit, publish, reverse-engineer or create derivative works without prior written consent.</p>"""),
   ("Your obligations", """<ol>
<li>Do not reverse-engineer or decompile the app or circumvent payment.</li>
<li>Do not disrupt the app's normal operation.</li>
<li>Comply with applicable law and these terms.</li>
<li>Do not send files such as scores or recordings to a welegato chat without the rights needed (including scores or recordings scanned or copied without the rights holder's permission).</li>
</ol>"""),
   ("Changes and discontinuation", """<p>The company may change or discontinue all or part of the app for operational or technical reasons and will announce this in advance unless urgent. Changes to external services (such as IMSLP) may limit related features.</p>"""),
   ("Liability", """<ol>
<li>The company is liable without limitation for intent and gross negligence, for injury to life, body or health, and under the Product Liability Act.</li>
<li>For slight negligence the company is liable only for breach of essential contractual obligations, limited to the typical damage foreseeable when the contract was made.</li>
<li>Without the cloud, scores and notes are stored only on your device. To protect against loss of the device, deletion or reset, please make your own backups with “Back up library”.</li>
</ol>"""),
   ("Governing law and jurisdiction", """<p>German law applies. Mandatory consumer-protection rules of the country where you, as a consumer, habitually reside (e.g. an EU member state) remain unaffected. Otherwise the courts at the company's seat (Dortmund, Germany) have jurisdiction.</p>"""),
   ("Contact", "<p>For questions about these terms, please contact us.</p>" + _id_card("en")),
  ],
 },
 "de": {
  "title": "Leggii Nutzungsbedingungen",
  "h1": "Nutzungsbedingungen",
  "meta": [("Gültig ab", "26.12.2026"), ("Version", "1.7"), ("Betreiber", "Vicino Labs")],
  "lede": "Diese Bedingungen regeln die Nutzung von Leggii, einer Noten-App von Vicino Labs. Mit Installation und Nutzung der App stimmen Sie ihnen zu.",
  "footer": "Diese Bedingungen gelten ab dem 26. Dezember 2026 (Version 1.7: Mit der ID endet auch ein Website-Abo). Vorherige Versionen 1.6: 25. November 2026 (dreitägige Testphase; die Grenzen der kostenlosen Version für Noten, Aufnahmen und Scans ausdrücklich genannt), 1.5: 19. November 2026 (Änderung des kostenlosen Umfangs, KI-Zeit gehört zu Leggii Plus), 1.4: angekündigt am 10. November 2026 (App-Store-Angaben), 1.3: angekündigt am 9. November 2026, 1.2: 6. November 2026, 1.1: 5. November 2026, 1.0: 22. Oktober 2026.",
  "other": "Datenschutzerklärung →",
  "sections": [
   ("Geltungsbereich", "<p>Diese Bedingungen regeln die Nutzung der mobilen App Leggii („App“) von Vicino Labs („Anbieter“).</p>"),
   ("Anbieter", _op_ref("de")),
   ("Geltung und Änderungen", """<ol>
<li>Die Bedingungen gelten ab Veröffentlichung in der App oder auf andere vom Anbieter gewählte Weise.</li>
<li>Der Anbieter kann sie im Rahmen des Gesetzes ändern und kündigt Datum und Grund vorher an.</li>
<li>Wenn Sie geänderten Bedingungen nicht zustimmen, können Sie die App nicht mehr nutzen und löschen sie.</li>
</ol>"""),
   ("Leistungen", """<ol>
<li><strong>Kostenlos:</strong> PDF-Noten lesen und per Tippen blättern, Import, Foto-Scans (neue Scans erhalten ein kleines Leggii-Zeichen), IMSLP-Suche, Notenpapier, Notizen und Grundzeichen, Ordner, bis zu 3 Setlists, PDFs zusammenfügen, Metronom, Bibliothekssicherung u. a. Die kostenlose Version umfasst bis zu 5 Noten, Aufnahmen bis 3 Minuten und bis zu 5 Fotos pro Scan.</li>
<li><strong>Pro:</strong> Umblättern per Bluetooth-Pedal, beliebig viele Setlists, Foto-Scans ohne Zeichen, kein Banner, keine Hinweiszeile in geteilten Foto-Scans, eigene Stifte, weitere Zeichen, Wiederholungs- und D.C.-Sprünge, Seitenbearbeitung, PDF-Export mit Notizen sowie später hinzukommende Pro-Funktionen</li>
<li>Die kostenlose Version zeigt ein Banner für welegato, einen Dienst desselben Anbieters.</li>
<li>Wird der kostenlose Umfang kleiner, löschen wir keine Setlists, Noten oder Notizen. Setlists über der Grenze bleiben gesperrt erhalten; Sie wählen, welche 3 offen bleiben, und mit Pro oder Plus sind sofort wieder alle offen.</li>
<li><strong>KI-Unterrichtsanalyse:</strong> auf Wunsch Unterrichtsnotizen oder eine Mitschrift aus einer Aufnahme. Sie verbraucht KI-Zeit (Minuten).</li>
<li><strong>welegato-ID (freiwillig):</strong> angemeldet gelten Pro, Plus und KI-Zeit auf weiteren Geräten.</li>
<li><strong>Leggii fragen:</strong> ein KI-Assistent, der App und Tarife erklärt und bei Aktionen wie der Notensuche hilft (kostenlos 10 Fragen pro Tag, mit Pro, Plus oder der Testphase 30 pro Tag).</li>
</ol>"""),
   ("Pro, Leggii Plus und KI-Zeit", """<ol>
<li><strong>Testphase:</strong> Nach der ersten Installation können Sie die Pro-Funktionen <strong>3 Tage</strong> kostenlos nutzen, dazu einmal pro Gerät 30 KI-Minuten. Danach endet die Testphase von selbst; es gibt keine automatische Zahlung. Während der Testphase erstellte Notizen, Zeichen, Verknüpfungen und Seiten bleiben erhalten.</li>
<li><strong>Pro:</strong> ein einmaliger In-App-Kauf, <strong>dauerhaft</strong> nutzbar. KI-Zeit und die Leggii Cloud gehören zu Leggii Plus. Wer Pro vor Version 1.5.4 gekauft hat, behält die 30 KI-Minuten pro Monat. Bei Neuinstallation mit demselben Store-Konto stellt „Kauf wiederherstellen“ ihn wieder her.</li>
<li><strong>Leggii Plus:</strong> ein monatliches oder jährliches <strong>Abo</strong> mit allen Pro-Funktionen und 5 Stunden KI-Zeit pro Monat. Es verlängert sich um denselben Zeitraum, bis Sie kündigen; kündigen können Sie jederzeit in den Abos von Google Play (oder dem App Store). Es läuft bis zum Ende des bezahlten Zeitraums; danach gilt wieder Pro, wenn Sie Pro gekauft haben, sonst die kostenlose Version.</li>
<li><strong>Leggii Cloud (Plus):</strong> Mit der welegato-ID angemeldet sind Noten, Notizen, Ordner, Setlists, Meine Notizen und – wenn Sie es eingeschaltet lassen – Aufnahmen auf den Geräten dieser ID gleich. Plus enthält 10 GB; für mehr Platz können Sie auf den 50-GB-Tarif wechseln (Google Play berechnet dann nur die Differenz für den Rest des Zeitraums; der App Store wechselt sofort und erstattet den ungenutzten Teil anteilig). Ist die Cloud voll, stoppen nur neue Uploads, es wird nichts gelöscht. Was auf einem Gerät gelöscht wird, wird auch auf den anderen Geräten und in der Cloud gelöscht. Endet Plus, stoppen neue Uploads; 90 Tage lang kann alles heruntergeladen werden, nach zwei Erinnerungs-E-Mails werden die Cloud-Dateien gelöscht. Die Cloud dient dem Abgleich Ihrer eigenen Geräte. Andere können nur die Dateien öffnen, die Sie unten mit „An welegato-Chat senden“ auswählen, und nur für begrenzte Zeit. Wir empfehlen, Wichtiges zusätzlich mit „Bibliothek sichern“ aufzubewahren.</li>
<li><strong>Auf der Website abgeschlossene Abos:</strong> Leggii Plus können Sie auch auf unserer Website (vicinolabs.com/leggii/plus/) abonnieren. Vertragspartner sind dann wir, die Kartenzahlung wickelt Stripe ab, und das Website-Abo wird <strong>nur in Europa</strong> verkauft. Anstelle der Store-Teile von 3, 4 und 9 gilt Folgendes.
<ul>
<li>Das Abo verlängert sich automatisch um denselben Zeitraum, bis Sie kündigen. Gekündigt wird auf der Website unter „Mein Abo“; die Kündigung wirkt <strong>zum Ende des bezahlten Zeitraums</strong>. Bis dahin läuft Plus weiter. In der App lässt sich ein Website-Abo weder ändern noch kündigen.</li>
<li>Wenn Sie der sofortigen Nutzung zustimmen, erlischt Ihr Widerrufsrecht entsprechend (§ 356 Abs. 5 BGB). Diese Zustimmung holen wir vor der Zahlung auf dem Bildschirm ein.</li>
<li>Ein Wechsel nach oben (10 GB → 50 GB) gilt sofort; berechnet wird nur die Differenz für die restliche Zeit.</li>
<li>Was gilt, wenn der Speicher voll ist und wenn Plus endet, steht in Nummer 4.</li>
<li>Die Preise stehen auf der Zahlungsseite; Umsatzsteuer wird nicht berechnet (Kleinunternehmer, § 19 UStG). Die Rechnung kommt per E-Mail.</li>
</ul></li>
<li><strong>Einführungspreis:</strong> Wer Plus bis zum 31. Dezember 2027 abonniert, behält diesen Preis, solange das Abo läuft. Für spätere neue Abos kann ein anderer Preis gelten.</li>
<li><strong>KI-Zeit-Aufladungen:</strong> 5 oder 15 Stunden, einmal bezahlt, kein Abo. Nutzbar 12 Monate ab Kauf, unabhängig von einem Plus-Abo.</li>
<li><strong>Berechnung der KI-Zeit:</strong> Unterrichtsnotizen verbrauchen 1 Minute pro Aufnahmeminute, Mitschriften 3 Minuten; die Kosten werden vor dem Start angezeigt. Zuerst werden die Monatsminuten verbraucht, dann Aufladungen. Monatsminuten verfallen am Monatsende. KI-Zeit hat keinen Geldwert und ist nicht übertragbar.</li>
<li><strong>welegato-ID und Käufe:</strong> Bei Anmeldung werden Käufe und KI-Zeit mit dieser ID verknüpft. Ein Kauf gehört zu der ID, mit der er zuerst verknüpft wurde.</li>
<li>Preise werden an der Kasse angezeigt. Zahlung und Erstattung richten sich nach den Regeln und Abläufen des jeweiligen Stores. Erstattungen für App-Store-Käufe bearbeitet Apple; Sie können sie unter <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> beantragen. Der Anbieter kann App-Store-Zahlungen nicht selbst erstatten. Bei digitalen Inhalten kann das Widerrufsrecht im gesetzlich zulässigen Umfang erlöschen, wenn Sie dem sofortigen Beginn zustimmen; das Erstattungsverfahren des Stores bleibt möglich.</li>
<li>Wir entfernen zahlenden Nutzern zentrale Pro-Funktionen nicht ohne triftigen Grund. Änderungen der monatlichen KI-Zeit oder der Aufladebedingungen kündigen wir vorher an; sie gelten nicht für bereits bezahlte Zeiträume oder bereits gekaufte Zeit.</li>
</ol>"""),
   ("Noten und Urheberrecht", """<ol>
<li>Für die Einhaltung des Urheberrechts an importierten, gescannten oder geteilten Noten sind Sie selbst verantwortlich.</li>
<li>Noten von IMSLP werden zu den Bedingungen von IMSLP bereitgestellt; Schutzfristen sind je nach Land verschieden. Die App kennzeichnet Ausgaben, die in der EU noch geschützt sein können, die endgültige Beurteilung liegt aber bei Ihnen.</li>
<li>Ohne Leggii Cloud bleiben Ihre Noten auf Ihrem Gerät. Mit der Cloud werden sie gespeichert, um Ihre eigenen Geräte abzugleichen; der Anbieter sieht sich ihren Inhalt nicht an.</li>
</ol>"""),
   ("Aufnahmen", """<ol>
<li>Die Aufnahmefunktion dient dazu, Unterricht, Proben, Ensembles und Üben für Ihr eigenes Üben und Ihre Notizen festzuhalten.</li>
<li>Werden Stimme oder Spiel anderer Personen aufgenommen (z. B. Lehrkraft, Dirigent oder Mitmusiker), müssen Sie vor der Aufnahme ihre Einwilligung einholen. Für Aufnahmen oder deren Nutzung ohne Einwilligung sind Sie verantwortlich.</li>
<li>Bevor Sie eine Aufnahme weitergeben, veröffentlichen oder verbreiten, müssen Sie sicherstellen, dass die aufgenommenen Personen einverstanden sind und Urheber- und Leistungsschutzrechte an der Musik dies erlauben.</li>
<li>Aufnahmen werden auf Ihrem Gerät gespeichert und nur dann auch in der Leggii Cloud, wenn Sie Aufnahmen in der Cloud einschalten. Eine von Ihnen gewünschte KI-Analyse verarbeitet sie nur kurz. Der Anbieter speichert die Aufnahmen auf Ihrem Gerät nicht und kann verlorene Aufnahmen nicht wiederherstellen. Sichern Sie wichtige Aufnahmen mit „Bibliothek sichern“ oder indem Sie sie senden.</li>
</ol>"""),
   ("KI-Unterrichtsanalyse und „Leggii fragen“", """<ol>
<li>Ergebnisse der KI-Unterrichtsanalyse und von „Leggii fragen“ erstellt eine KI; sie <strong>können falsch oder unvollständig sein.</strong> Sie ersetzen nicht, was im Unterricht oder in der Probe gesagt wurde; bitte prüfe Wichtiges selbst.</li>
<li>Nutzen Sie die KI-Unterrichtsanalyse nur für Aufnahmen, die Sie machen dürfen, mit Einwilligung der aufgenommenen Personen.</li>
<li>„Leggii fragen“ bietet in der kostenlosen Version 10 Fragen pro Tag und Gerät, mit Pro, Plus oder der 3-tägigen Testphase 30 pro Tag. Zum Schutz vor Missbrauch können wir die Nutzung begrenzen.</li>
<li>Vorgeschlagene Aktionen, die KI-Zeit verbrauchen, starten erst nach Ihrer Bestätigung. Der Assistent zahlt oder kauft nie für Sie.</li>
</ol>"""),
   ("welegato-ID", """<ol>
<li>Die Anmeldung ist freiwillig; alle Grundfunktionen von Leggii funktionieren ohne sie.</li>
<li>Die ID ist ein Konto von welegato, einem Dienst desselben Unternehmens. Für Erstellung und Nutzung gelten zusätzlich die <a href="https://welegato.com/legal/terms/" target="_blank" rel="noopener">Nutzungsbedingungen von welegato</a>; anmelden können sich nur Personen ab 16 Jahren.</li>
<li>Sie können die ID unter Einstellungen › welegato-ID › ID verwalten löschen. Sie wird dann in allen Apps von Vicino Labs entfernt; ein auf unserer Website abgeschlossenes Abo endet dabei sofort, die Restlaufzeit wird nicht erstattet. Ein im Store gekauftes Leggii-Plus-Abo müssen Sie zusätzlich im Store kündigen, damit die Zahlungen enden.</li>
<li>Wie Sie jeden Vertrag beenden, steht gesammelt unter Einstellungen › AGB & Richtlinien › Verträge hier kündigen.</li>
</ol>"""),
   ("An welegato-Chat senden", """<ol>
<li>Mit der welegato-ID angemeldet können Sie Noten-PDFs, PDFs mit KI-Unterrichtsnotizen und Aufnahmen (Audio) aus Ihrer Leggii Cloud an jemanden senden, mit dem Sie auf welegato chatten. Die Datei wird nicht kopiert; die andere Person kann sie ab dem Senden 7 Tage lang öffnen. Notizen auf den Noten und KI-Analyseergebnisse werden nicht mitgesendet. Sie können das Teilen im welegato-Chat jederzeit beenden.</li>
<li>Sie müssen die nötigen Rechte an dem haben, was Sie senden – einschließlich der Urheberrechte an Noten und Darbietung und der Einwilligung der aufgenommenen Personen. Ohne Erlaubnis der Rechteinhaber gescannte oder kopierte Noten oder Aufnahmen dürfen nicht gesendet werden. Für Inhalt und Rechte der Datei ist die Person verantwortlich, die sie sendet; der Anbieter prüft Dateien nicht vorab.</li>
<li>Eine gemeldete Datei wird sofort geschlossen. Stellt der Anbieter nach Prüfung eine Rechtsverletzung oder rechtswidrige Inhalte fest, kann er das Teilen gesperrt lassen und die Nutzung nach den welegato-Nutzungsbedingungen einschränken.</li>
<li>Um Missbrauch zu verhindern, können Sie bis zu 20 Dateien pro Tag und bis zu 500 MB auf einmal senden. Der Anbieter kann diese Grenzen ändern.</li>
</ol>"""),
   ("welegato und externe Dienste", """<p>Die App verlinkt und nutzt externe Dienste wie welegato, IMSLP, Google Play und den App Store. Sie sind von der App getrennt; es gelten deren eigene Bedingungen und Datenschutzerklärungen. Für deren Inhalte und Verfügbarkeit ist der Anbieter nicht verantwortlich.</p><p>Haben Sie die App aus dem App Store, gilt zusätzlich Apples <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Standard-Endbenutzer-Lizenzvertrag (Licensed Application EULA)</a>. Weicht er von diesen Bedingungen ab, gehen diese Bedingungen vor, ohne die Rechte zu schmälern, die Ihnen Apples Standardvertrag gibt. Verantwortlich für die App und ihren Support ist der Anbieter, nicht Apple.</p>"""),
   ("Geistiges Eigentum", """<p>Die Rechte an Logo, dem Namen „Leggii“, Gestaltung, Texten und Quellcode der App liegen beim Anbieter. Ohne vorherige schriftliche Zustimmung sind Vervielfältigung, Verbreitung, Übertragung, Veröffentlichung, Reverse Engineering und Bearbeitungen nicht erlaubt.</p>"""),
   ("Pflichten der Nutzer", """<ol>
<li>Kein Reverse Engineering oder Dekompilieren der App und keine Umgehung der Bezahlung.</li>
<li>Keine Störung des normalen Betriebs der App.</li>
<li>Einhaltung der Gesetze und dieser Bedingungen.</li>
<li>Keine Dateien wie Noten oder Aufnahmen ohne die nötigen Rechte an einen welegato-Chat senden (auch keine ohne Erlaubnis der Rechteinhaber gescannten oder kopierten Noten oder Aufnahmen).</li>
</ol>"""),
   ("Änderung und Einstellung", """<p>Der Anbieter kann Funktionen der App aus betrieblichen oder technischen Gründen ganz oder teilweise ändern oder einstellen und kündigt dies, außer in dringenden Fällen, vorher an. Änderungen externer Dienste (z. B. IMSLP) können zugehörige Funktionen einschränken.</p>"""),
   ("Haftung", """<ol>
<li>Der Anbieter haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit sowie nach dem Produkthaftungsgesetz.</li>
<li>Bei leichter Fahrlässigkeit haftet der Anbieter nur bei Verletzung wesentlicher Vertragspflichten und begrenzt auf den bei Vertragsschluss vorhersehbaren, typischen Schaden.</li>
<li>Ohne Cloud werden Noten und Notizen nur auf Ihrem Gerät gespeichert. Sichern Sie sie mit „Bibliothek sichern“ gegen Verlust des Geräts, Löschung oder Zurücksetzen.</li>
</ol>"""),
   ("Anwendbares Recht und Gerichtsstand", """<p>Es gilt deutsches Recht. Zwingende Verbraucherschutzvorschriften des Staates, in dem Sie als Verbraucher Ihren gewöhnlichen Aufenthalt haben (z. B. ein EU-Mitgliedstaat), bleiben unberührt. Im Übrigen ist Gerichtsstand der Sitz des Anbieters (Dortmund).</p>"""),
   ("Kontakt", "<p>Fragen zu diesen Bedingungen richte bitte an:</p>" + _id_card("de")),
  ],
 },
 "it": {
  "title": "Leggii — Termini di utilizzo",
  "h1": "Termini di utilizzo",
  "meta": [("In vigore dal", "26.12.2026"), ("Versione", "1.7"), ("Gestore", "Vicino Labs")],
  "lede": "Questi termini regolano l'uso di Leggii, un'app per spartiti di Vicino Labs. Installando e usando l'app li accetti.",
  "footer": "Questi termini sono in vigore dal 26 dicembre 2026 (versione 1.7: eliminando l'ID si annulla anche l'abbonamento del sito). Versioni precedenti 1.6: 25 novembre 2026 (prova gratuita di 3 giorni e limiti della versione gratuita per spartiti, registrazioni e scansioni indicati espressamente), 1.5: 19 novembre 2026 (cambia la versione gratuita, il tempo AI fa parte di Leggii Plus), 1.4: annunciata il 10 novembre 2026 (indicazioni App Store), 1.3: annunciata il 9 novembre 2026, 1.2: 6 novembre 2026, 1.1: 5 novembre 2026, 1.0: 22 ottobre 2026.",
  "other": "Informativa sulla privacy →",
  "sections": [
   ("Oggetto", "<p>Questi termini regolano l'uso dell'app mobile Leggii (“app”) fornita da Vicino Labs (“fornitore”).</p>"),
   ("Fornitore", _op_ref("it")),
   ("Validità e modifiche", """<ol>
<li>I termini sono validi dalla pubblicazione nell'app o in altro modo scelto dal fornitore.</li>
<li>Il fornitore può modificarli nei limiti di legge, comunicando in anticipo data e motivo.</li>
<li>Se non accetti i termini modificati puoi smettere di usare l'app ed eliminarla.</li>
</ol>"""),
   ("Cosa offre l'app", """<ol>
<li><strong>Gratis:</strong> lettura di spartiti PDF e cambio pagina con un tocco, importazione, scansioni da foto (le nuove scansioni hanno un piccolo segno Leggii), ricerca IMSLP, carta pentagrammata, annotazioni e simboli di base, cartelle, fino a 3 scalette, unione di PDF, metronomo, backup della libreria e altro. La versione gratuita comprende fino a 5 spartiti, registrazioni fino a 3 minuti e fino a 5 foto per scansione.</li>
<li><strong>Pro:</strong> cambio pagina con pedale Bluetooth, scalette illimitate, scansioni senza segno, niente banner, nessuna riga di credito sulle scansioni condivise, penne personali, altri simboli, salti per ritornelli e D.C., modifica delle pagine, esportazione PDF con annotazioni e le funzioni Pro future</li>
<li>La versione gratuita mostra un banner di welegato, un servizio dello stesso fornitore.</li>
<li>Se la versione gratuita si riduce, non cancelliamo mai scalette, spartiti o annotazioni. Le scalette oltre il limite restano, bloccate; scegli tu quali 3 tenere aperte e con Pro o Plus si riaprono subito tutte.</li>
<li><strong>Analisi AI delle lezioni:</strong> su richiesta, note della lezione o una trascrizione da una registrazione. Usa tempo AI (minuti).</li>
<li><strong>welegato ID (facoltativo):</strong> con l'accesso, Pro, Plus e tempo AI ti seguono su altri dispositivi.</li>
<li><strong>Chiedi a Leggii:</strong> un assistente AI che spiega l'app e i piani e aiuta con azioni come trovare uno spartito (gratuito: 10 domande al giorno, 30 con Pro, Plus o la prova).</li>
</ol>"""),
   ("Pro, Leggii Plus e tempo AI", """<ol>
<li><strong>Prova gratuita:</strong> dopo la prima installazione puoi usare le funzioni Pro gratis per <strong>3 giorni</strong>, più 30 minuti AI una sola volta per dispositivo. Poi la prova termina da sola; non c'è alcun pagamento automatico. Annotazioni, simboli, collegamenti e pagine creati durante la prova restano.</li>
<li><strong>Pro:</strong> un acquisto in-app unico, <strong>per sempre</strong>. Il tempo AI e il cloud di Leggii fanno parte di Leggii Plus. Chi ha acquistato Pro prima della versione 1.5.4 mantiene i 30 minuti AI al mese. Reinstallando con lo stesso account dello store, «Ripristina acquisto» lo recupera.</li>
<li><strong>Leggii Plus:</strong> un <strong>abbonamento</strong> mensile o annuale con tutte le funzioni Pro e 5 ore di tempo AI al mese. Si rinnova per lo stesso periodo fino alla disdetta; puoi annullarlo in qualsiasi momento negli abbonamenti di Google Play (o dell'App Store). Resta attivo fino alla fine del periodo pagato; poi torni a Pro se lo hai acquistato, altrimenti alla versione gratuita.</li>
<li><strong>Cloud di Leggii (Plus):</strong> con il welegato ID connesso, spartiti, annotazioni, cartelle, scalette, Le mie note e – se lo lasci attivo – le registrazioni restano uguali sui dispositivi di quell'ID. Plus include 10 GB; per più spazio puoi passare al piano da 50 GB (Google Play addebita solo la differenza per il resto del periodo; l'App Store cambia subito e rimborsa in proporzione la parte non usata). Quando il cloud è pieno si fermano solo i nuovi caricamenti e nulla viene eliminato. Ciò che elimini su un dispositivo viene eliminato anche sugli altri dispositivi e nel cloud. Quando Plus termina, i nuovi caricamenti si fermano, per 90 giorni puoi scaricare tutto e, dopo due email di promemoria, i file nel cloud vengono eliminati. Il cloud serve a sincronizzare i tuoi dispositivi. Altre persone possono aprire solo i file che scegli con «Invia a una chat welegato» qui sotto, e solo per un periodo limitato. Consigliamo di conservare il materiale importante anche con “Backup della libreria”.</li>
<li><strong>Abbonamenti sottoscritti sul sito:</strong> Può abbonarsi a Leggii Plus anche sul nostro sito (vicinolabs.com/leggii/plus/). In questo caso la controparte contrattuale siamo noi, il pagamento con carta è gestito da Stripe e l'abbonamento dal sito è venduto <strong>solo in Europa</strong>. Al posto delle parti relative agli store dei punti 3, 4 e 9 vale quanto segue.
<ul>
<li>L'abbonamento si rinnova automaticamente per lo stesso periodo finché non disdice. La disdetta si fa sul sito, alla voce “Il mio abbonamento”, e ha effetto <strong>alla fine del periodo già pagato</strong>. Fino ad allora Plus continua a funzionare. Dall'app un abbonamento del sito non si può né modificare né disdire.</li>
<li>Se acconsente a usare subito l'abbonamento, il diritto di recesso si estingue di conseguenza (§ 356, comma 5, del Codice civile tedesco). Raccogliamo questo consenso a schermo prima del pagamento.</li>
<li>Il passaggio a un piano superiore (10 GB → 50 GB) ha effetto immediato e viene addebitata solo la differenza per il tempo restante.</li>
<li>Che cosa succede quando lo spazio è pieno e quando Plus finisce è indicato al punto 4.</li>
<li>I prezzi sono indicati nella pagina di pagamento e non viene applicata l'IVA (piccolo imprenditore, § 19 della legge tedesca sull'IVA). La ricevuta arriva via e-mail.</li>
</ul></li>
<li><strong>Prezzo di lancio:</strong> chi si abbona a Plus entro il 31 dicembre 2027 mantiene quel prezzo finché resta abbonato. Ai nuovi abbonamenti successivi può applicarsi un prezzo diverso.</li>
<li><strong>Ricariche di tempo AI:</strong> 5 o 15 ore, pagate una volta, non un abbonamento. Utilizzabili per 12 mesi dall'acquisto, con o senza Plus.</li>
<li><strong>Come si conta il tempo AI:</strong> le note della lezione usano 1 minuto per minuto di registrazione, le trascrizioni 3 minuti; il costo è mostrato prima di iniziare. Prima si usano i minuti mensili, poi le ricariche. I minuti mensili non si accumulano. Il tempo AI non ha valore in denaro e non è trasferibile.</li>
<li><strong>welegato ID e acquisti:</strong> con l'accesso, acquisti e tempo AI vengono collegati a quell'ID. Un acquisto appartiene al primo ID a cui è stato collegato.</li>
<li>I prezzi sono indicati al momento del pagamento. Pagamenti e rimborsi seguono le regole e le procedure di ciascuno store. I rimborsi degli acquisti App Store sono gestiti da Apple e si richiedono su <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>; il fornitore non può rimborsare direttamente i pagamenti App Store. Per i contenuti digitali, se accetti l'inizio immediato dell'uso, il diritto di recesso può estinguersi nei limiti di legge; la procedura di rimborso dello store resta disponibile.</li>
<li>Non togliamo funzioni Pro essenziali agli utenti paganti senza un valido motivo. Le modifiche al tempo AI mensile o alle condizioni delle ricariche vengono annunciate prima e non valgono per periodi già pagati o tempo già acquistato.</li>
</ol>"""),
   ("Spartiti e diritto d'autore", """<ol>
<li>Sei responsabile del rispetto del diritto d'autore sugli spartiti che importi, scansioni o condividi.</li>
<li>Gli spartiti di IMSLP sono forniti alle condizioni di IMSLP e la durata della protezione varia da paese a paese. L'app segnala le edizioni che potrebbero essere ancora protette nell'UE, ma la valutazione finale spetta a te.</li>
<li>Senza il cloud di Leggii i tuoi spartiti restano sul dispositivo. Con il cloud vengono salvati per sincronizzare i tuoi dispositivi; il fornitore non ne esamina il contenuto.</li>
</ol>"""),
   ("Registrazioni", """<ol>
<li>La funzione di registrazione serve a conservare lezioni, prove, ensemble e studio per il tuo esercizio e i tuoi appunti.</li>
<li>Se vengono registrate la voce o l'esecuzione di altre persone (ad es. insegnante, direttore o colleghi), devi ottenere il loro consenso prima di registrare. La responsabilità di registrazioni o usi senza consenso è tua.</li>
<li>Prima di inviare una registrazione ad altri, pubblicarla o diffonderla, devi assicurarti che le persone registrate siano d'accordo e che il diritto d'autore e i diritti degli interpreti sulla musica lo consentano.</li>
<li>Le registrazioni sono salvate sul tuo dispositivo e, solo se attivi le registrazioni nel cloud, anche nel cloud di Leggii. Un'analisi AI che hai chiesto le tratta solo brevemente. Il fornitore non conserva le registrazioni del tuo dispositivo e non può recuperare registrazioni perse. Conserva quelle importanti con “Backup della libreria” o inviandole.</li>
</ol>"""),
   ("Analisi AI delle lezioni e «Chiedi a Leggii»", """<ol>
<li>I risultati dell'analisi AI e di «Chiedi a Leggii» sono generati da un'AI e <strong>possono essere errati o incompleti.</strong> Non sostituiscono quanto detto a lezione o in prova; verifica ciò che è importante.</li>
<li>Usa l'analisi AI solo per registrazioni che puoi fare, con il consenso delle persone registrate.</li>
<li>«Chiedi a Leggii» offre 10 domande al giorno per dispositivo nella versione gratuita e 30 al giorno con Pro, Plus o la prova di 3 giorni. Possiamo limitarne l'uso per prevenire abusi.</li>
<li>Le azioni proposte che usano tempo AI partono solo dopo la tua conferma. L'assistente non paga né acquista mai al posto tuo.</li>
</ol>"""),
   ("welegato ID", """<ol>
<li>L'accesso è facoltativo; tutte le funzioni di base di Leggii funzionano anche senza.</li>
<li>L'ID è un account di welegato, servizio della stessa società. Per crearlo e usarlo valgono anche i <a href="https://welegato.com/legal/terms/" target="_blank" rel="noopener">termini di welegato</a>; possono accedere solo persone dai 16 anni in su.</li>
<li>Puoi eliminare l'ID in Impostazioni › welegato ID › Gestisci ID. Viene rimosso da tutte le app di Vicino Labs; un abbonamento acquistato sul nostro sito viene annullato subito, senza rimborso del periodo restante. Un abbonamento Leggii Plus acquistato in uno store va disdetto a parte nello store perché i pagamenti si fermino.</li>
<li>Come chiudere ogni contratto è riassunto in Impostazioni › Termini e informative › Disdici contratti (Verträge hier kündigen).</li>
</ol>"""),
   ("Invia a una chat welegato", """<ol>
<li>Con il welegato ID connesso puoi inviare PDF di spartiti, PDF di note di lezione AI e registrazioni (audio) del tuo cloud di Leggii a una persona con cui chatti su welegato. Il file non viene copiato; l'altra persona può aprirlo per 7 giorni dall'invio. Annotazioni e risultati delle analisi AI non vengono inviati. Puoi disattivare la condivisione in qualsiasi momento nella chat welegato.</li>
<li>Devi avere i diritti necessari su ciò che invii, compresi i diritti d'autore su spartito ed esecuzione e il consenso delle persone registrate. Non si possono inviare spartiti o registrazioni scansionati o copiati senza il permesso del titolare dei diritti. Chi invia è responsabile del contenuto del file e dei relativi diritti; il fornitore non controlla i file in anticipo.</li>
<li>Un file segnalato viene chiuso subito. Se dopo la verifica il fornitore riscontra una violazione o contenuti illeciti, può mantenere bloccata la condivisione e limitare l'uso secondo i termini di welegato.</li>
<li>Per evitare abusi puoi inviare fino a 20 file al giorno e fino a 500 MB alla volta. Il fornitore può modificare questi limiti.</li>
</ol>"""),
   ("welegato e servizi esterni", """<p>L'app collega e usa servizi esterni come welegato, IMSLP, Google Play e l'App Store. Sono separati dall'app e regolati dai propri termini e informative. Il fornitore non risponde del loro contenuto o della loro disponibilità.</p><p>Se hai scaricato l'app dall'App Store, si applica anche il <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">contratto di licenza standard per l'utente finale di Apple (Licensed Application EULA)</a>. Dove differisce da questi termini prevalgono questi termini, senza ridurre i diritti che il contratto standard di Apple ti riconosce. Della app e della sua assistenza risponde il fornitore, non Apple.</p>"""),
   ("Proprietà intellettuale", """<p>I diritti su logo, nome “Leggii”, grafica, testi e codice sorgente dell'app appartengono al fornitore. Senza consenso scritto preventivo non è consentito copiare, distribuire, trasmettere, pubblicare, decompilare o creare opere derivate.</p>"""),
   ("Obblighi dell'utente", """<ol>
<li>Non decompilare o analizzare l'app né aggirare il pagamento.</li>
<li>Non ostacolare il normale funzionamento dell'app.</li>
<li>Rispettare la legge e questi termini.</li>
<li>Non inviare a una chat welegato file come spartiti o registrazioni senza i diritti necessari (compresi spartiti o registrazioni scansionati o copiati senza il permesso del titolare dei diritti).</li>
</ol>"""),
   ("Modifica e sospensione", """<p>Il fornitore può modificare o sospendere in tutto o in parte le funzioni dell'app per motivi organizzativi o tecnici, avvisando prima salvo urgenza. Cambiamenti dei servizi esterni (come IMSLP) possono limitare le funzioni collegate.</p>"""),
   ("Responsabilità", """<ol>
<li>Il fornitore risponde senza limiti per dolo e colpa grave, per danni alla vita, al corpo o alla salute e ai sensi della legge sulla responsabilità del produttore.</li>
<li>Per colpa lieve risponde solo in caso di violazione di obblighi contrattuali essenziali, nei limiti del danno tipico prevedibile alla conclusione del contratto.</li>
<li>Senza il cloud, spartiti e annotazioni sono salvati solo sul dispositivo. Fai i tuoi backup con “Backup della libreria” contro perdita del dispositivo, cancellazione o ripristino.</li>
</ol>"""),
   ("Legge applicabile e foro", """<p>Si applica la legge tedesca. Restano salve le norme imperative a tutela dei consumatori del paese in cui risiedi abitualmente (ad es. uno Stato UE). Per il resto è competente il foro della sede del fornitore (Dortmund, Germania).</p>"""),
   ("Contatti", "<p>Per domande su questi termini scrivici:</p>" + _id_card("it")),
  ],
 },
}

_fix_end(TERMS)
