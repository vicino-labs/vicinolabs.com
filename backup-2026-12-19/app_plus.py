#!/usr/bin/env python3
"""끼아베 Pro·Pro+ 와 스퀼로 Pro 홈페이지 구독 — /chiave/plus/, /squillo/plus/ (2026-12-17).

렛지·프로바 Plus 페이지(leggii_plus.py, prova_plus.py)와 같은 화면·같은 흐름이다.
요금제 고르기 → 위레가토 아이디 → 결제(Stripe). 유럽 밖이면 같은 화면이 스토어로 보낸다.
문구는 프로바 판(T)을 바탕으로 앱마다 다른 줄만 바꾼다.

상품 이름은 틀이 쓰는 것을 그대로 쓴다: plus-10-* = Pro, plus-50-* = Pro+(끼아베).
서버(web-checkout APPS, web_products, stripe-webhook 의 앱 표 반영)는 HQ 가 같은 날 맞췄다.
값은 애플에 올린 값과 같다(끼아베 docs/가격-확정-2026-11-25.md, 스퀼로 SQUILLO.md).

실행: python3 app_plus.py  (이 폴더에서)
"""
import copy, os, sys
import leggii_plus as LP
import prova_plus as PP

APPS = {
 "chiave": {
  "name": "Chiave", "play": "com.vicinolabs.chiave", "apple": "6833407293", "show50": True,
  "prices": {"plus-10-month": 999, "plus-10-year": 7999, "plus-50-month": 1999, "plus-50-year": 17999},
  "T": {
   "ko": {"title": "Chiave Pro 구독 | 끼아베 · Vicino Labs",
          "desc": "끼아베 Pro와 Pro+를 홈페이지에서 바로 구독하세요. 위레가토 아이디로 가입하고, 앱에서 같은 아이디로 로그인하면 열려요.",
          "h1": "Chiave Pro",
          "lede": "사진과 PDF를 고칠 수 있는 악보로 바꾸고, 마디와 악기 제한 없이 써요. 여기서 구독하신 뒤 앱에서 같은 위레가토 아이디로 로그인하시면 돼요.",
          "s1h": "요금제와 결제 주기를 고르세요. 값은 앱 스토어·구글 플레이와 같아요.",
          "size10": "Pro · 매월 20쪽 스캔", "size50": "Pro+ · 매월 50쪽 스캔", "save": "연간이 더 저렴해요",
          "incl_h": "구독에 들어 있는 것",
          "incl": ["사진·PDF를 악보로: Pro 매월 20쪽, Pro+ 매월 50쪽", "마디와 재생 악기 제한 없음, 배너 없음",
                   "Edition welegato 악보, 악보 백업 1GB"],
          "have": "이 아이디로 이미 구독하고 있어요.",
          "cloud_note": "나중에 '나의 구독'에서 Pro+로 올리실 수 있어요.",
          "acc_up": "Pro+로 올리기",
          "acc_quota_note": "매월 스캔 쪽수는 다음 달 1일에 다시 채워져요.",
          "acc_end_note": "구독이 끝나도 만든 악보는 기기에 그대로 남아요. 받아 둔 Edition welegato 악보는 30일 동안 열리고, 그 뒤에도 지우지 않아요.",
          "acc_benefit": "다른 혜택으로 구독을 쓰고 계세요.",
          "back": "끼아베 소개로", "thanks_title": "구독이 시작되었어요 | 끼아베"},
   "en": {"title": "Chiave Pro subscription | Vicino Labs",
          "desc": "Subscribe to Chiave Pro or Pro+ here. Sign up with your welegato ID and sign in to the app with the same ID.",
          "h1": "Chiave Pro",
          "lede": "Turn photos and PDFs into scores you can edit, with no limit on bars or instruments. Subscribe here, then sign in to the app with the same welegato ID.",
          "s1h": "Pick a plan and how often to pay. The price is the same as on the App Store and Google Play.",
          "size10": "Pro · 20 pages a month", "size50": "Pro+ · 50 pages a month", "save": "cheaper by the year",
          "incl_h": "What you get",
          "incl": ["Photos and PDFs into scores: Pro 20 pages a month, Pro+ 50", "No limit on bars or playback instruments, no banner",
                   "Edition welegato scores, 1 GB score backup"],
          "have": "This ID already has a subscription.",
          "cloud_note": "You can move up to Pro+ later under 'My subscription'.",
          "acc_up": "Move up to Pro+",
          "acc_quota_note": "Your monthly scan pages refill on the 1st of each month.",
          "acc_end_note": "When the subscription ends, the scores you made stay on your device. Edition welegato scores you downloaded stay open for 30 days and are never deleted.",
          "acc_benefit": "You have a subscription through a benefit.",
          "back": "Back to Chiave", "thanks_title": "Your subscription has started | Chiave"},
   "de": {"title": "Chiave Pro abonnieren | Vicino Labs",
          "desc": "Chiave Pro oder Pro+ direkt hier abonnieren. Mit welegato-ID registrieren und in der App mit derselben ID anmelden.",
          "h1": "Chiave Pro",
          "lede": "Fotos und PDFs werden zu Noten, die Sie bearbeiten können, ohne Grenze bei Takten und Instrumenten. Hier abonnieren, dann in der App mit derselben welegato-ID anmelden.",
          "s1h": "Wählen Sie Tarif und Zahlungsweise. Der Preis ist derselbe wie im App Store und bei Google Play.",
          "size10": "Pro · 20 Seiten im Monat", "size50": "Pro+ · 50 Seiten im Monat", "save": "jährlich günstiger",
          "incl_h": "Das ist enthalten",
          "incl": ["Fotos und PDFs zu Noten: Pro 20 Seiten im Monat, Pro+ 50", "Keine Grenze bei Takten und Instrumenten, kein Banner",
                   "Noten der Edition welegato, 1 GB Notensicherung"],
          "have": "Mit dieser ID besteht bereits ein Abo.",
          "cloud_note": "Unter „Mein Abo“ können Sie später auf Pro+ wechseln.",
          "acc_up": "Auf Pro+ wechseln",
          "acc_quota_note": "Die Scan-Seiten füllen sich am 1. jedes Monats wieder auf.",
          "acc_end_note": "Endet das Abo, bleiben Ihre Noten auf dem Gerät. Geladene Noten der Edition welegato bleiben 30 Tage offen und werden nie gelöscht.",
          "acc_benefit": "Ihr Abo läuft über einen Vorteil.",
          "back": "Zurück zu Chiave", "thanks_title": "Ihr Abo hat begonnen | Chiave"},
  }},
 "squillo": {
  "name": "Squillo", "play": "com.vicinolabs.squillo", "apple": "", "show50": False,
  "prices": {"plus-10-month": 499, "plus-10-year": 4999},
  "T": {
   "ko": {"title": "Squillo Pro 구독 | 스퀼로 · Vicino Labs",
          "desc": "스퀼로 Pro를 홈페이지에서 바로 구독하세요. 위레가토 아이디로 가입하고, 앱에서 같은 아이디로 로그인하면 열려요.",
          "h1": "Squillo Pro",
          "lede": "파노프카, 콘코네, 바카이, 마르케시 모든 곡과 내 악보로 연습해요. 여기서 구독하신 뒤 앱에서 같은 위레가토 아이디로 로그인하시면 돼요.",
          "s1h": "결제 주기를 고르세요. 값은 앱 스토어·구글 플레이와 같아요.",
          "size10": "Pro", "size50": "Pro", "save": "2개월 무료",
          "incl_h": "Pro에 들어 있는 것",
          "incl": ["파노프카, 콘코네, 바카이, 마르케시 모든 곡", "나의 연습: Chiave에서 만든 MusicXML과 합창 파트",
                   "Edition welegato 악보, 클라우드 백업"],
          "have": "이 아이디로 이미 Pro를 쓰고 있어요.", "cloud_note": "",
          "acc_quota_note": "", 
          "acc_end_note": "구독이 끝나도 앱은 무료 범위로 계속 써요. 받아 둔 Edition welegato 악보는 30일 동안 열리고, 그 뒤에도 지우지 않아요.",
          "acc_benefit": "다른 혜택으로 Pro를 쓰고 계세요.",
          "back": "스퀼로 소개로", "thanks_title": "구독이 시작되었어요 | 스퀼로"},
   "en": {"title": "Squillo Pro subscription | Vicino Labs",
          "desc": "Subscribe to Squillo Pro here. Sign up with your welegato ID and sign in to the app with the same ID.",
          "h1": "Squillo Pro",
          "lede": "Every piece by Panofka, Concone, Vaccai and Marchesi, plus your own music. Subscribe here, then sign in to the app with the same welegato ID.",
          "s1h": "Monthly or yearly. The price is the same as on the App Store and Google Play.",
          "size10": "Pro", "size50": "Pro", "save": "2 months free",
          "incl_h": "What Pro includes",
          "incl": ["Every piece by Panofka, Concone, Vaccai and Marchesi", "My pieces: MusicXML from Chiave, choir parts too",
                   "Edition welegato scores, cloud backup"],
          "have": "This ID already has Pro.", "cloud_note": "", "acc_quota_note": "",
          "acc_end_note": "When Pro ends you keep the free part of the app. Edition welegato scores you downloaded stay open for 30 days and are never deleted.",
          "acc_benefit": "You have Pro through a benefit.",
          "back": "Back to Squillo", "thanks_title": "Your subscription has started | Squillo"},
   "de": {"title": "Squillo Pro abonnieren | Vicino Labs",
          "desc": "Squillo Pro direkt hier abonnieren. Mit welegato-ID registrieren und in der App mit derselben ID anmelden.",
          "h1": "Squillo Pro",
          "lede": "Alle Stücke von Panofka, Concone, Vaccai und Marchesi und Ihre eigenen Noten. Hier abonnieren, dann in der App mit derselben welegato-ID anmelden.",
          "s1h": "Monatlich oder jährlich. Der Preis ist derselbe wie im App Store und bei Google Play.",
          "size10": "Pro", "size50": "Pro", "save": "2 Monate geschenkt",
          "incl_h": "Das ist in Pro enthalten",
          "incl": ["Alle Stücke von Panofka, Concone, Vaccai und Marchesi", "Eigene Stücke: MusicXML aus Chiave, auch Chorstimmen",
                   "Noten der Edition welegato, Cloud-Sicherung"],
          "have": "Mit dieser ID haben Sie bereits Pro.", "cloud_note": "", "acc_quota_note": "",
          "acc_end_note": "Endet Pro, nutzen Sie die App kostenlos weiter. Geladene Noten der Edition welegato bleiben 30 Tage offen und werden nie gelöscht.",
          "acc_benefit": "Sie nutzen Pro über einen Vorteil.",
          "back": "Zurück zu Squillo", "thanks_title": "Ihr Abo hat begonnen | Squillo"},
  }},
}

LANGS = PP.LANGS
EMAIL = PP.EMAIL


def _texts(app):
    T = copy.deepcopy(PP.T)
    name = APPS[app]["name"]
    for l in T:
        for k, v in list(T[l].items()):
            if isinstance(v, str):
                T[l][k] = (v.replace("프로바", {"chiave": "끼아베", "squillo": "스퀼로"}[app])
                            .replace("Prova", name).replace("Plus", "Pro"))
        T[l].update(APPS[app]["T"][l])
    return T


def _badges(app):
    a = APPS[app]
    out = []
    for l, _ in LANGS:
        b = l if l in ("ko", "de", "en") else "en"
        s = [f'<a href="https://play.google.com/store/apps/details?id={a["play"]}&amp;hl={l}" target="_blank" rel="noopener" aria-label="Google Play">'
             f'<img src="/badges/google-play-{b}-nb.png" alt="Google Play" width="162" height="48" '
             f'style="height:48px;width:auto;border-radius:10px;border:1px solid #a6a6a6;box-sizing:border-box"></a>']
        if a["apple"]:
            s.append(f'<a href="https://apps.apple.com/app/id{a["apple"]}" target="_blank" rel="noopener" aria-label="App Store">'
                     f'<img src="/badges/app-store-{b}.svg" alt="App Store" width="144" height="48" style="height:48px;width:auto"></a>')
        out.append(f'<div data-l="{l}"{" class=on" if l == "en" else ""}><div class="stores">{"".join(s)}</div></div>')
    return "".join(out)


def _mine(s, app):
    return (s.replace('APP="leggii"', f'APP="{app}"').replace('app:"leggii"', f'app:"{app}"')
             .replace("/leggii/", f"/{app}/"))


def _swap(html, app):
    """프로바 머리·바닥을 이 앱 것으로."""
    return html.replace("/prova/", f"/{app}/").replace(">Prova<", f">{APPS[app]['name']}<")


def buy_page(app):
    a = APPS[app]; T = _texts(app)
    body = (_mine(LP.BUY_BODY, app).replace('\n    <p class="fine" style="margin-top:4px" data-t="launch_price"></p>', "")
            .replace("__BADGES__", _badges(app)).replace("__HIDE50__", "" if a["show50"] else " hidden"))
    js = (_mine(LP.COMMON_JS, app).replace("__T__", LP._json(T))
          + _mine(LP.BUY_JS, app).replace("__PRICES__", LP._json(a["prices"]))
                                 .replace("__SHOW50__", "true" if a["show50"] else "false"))
    return (_swap(PP._head(T["en"]["title"], T["en"]["desc"], f"/{app}/plus/"), app)
            + body + _swap(PP.FOOT, app) + f"<script>{js}</script>\n</body></html>\n")


def thanks_page(app):
    T = _texts(app)
    body = _mine(LP.THANKS_BODY, app).replace("__BADGES__", _badges(app))
    js = _mine(LP.COMMON_JS, app).replace("__T__", LP._json(T)) + _mine(LP.THANKS_JS, app)
    return (_swap(PP._head(T["en"]["thanks_title"], T["en"]["desc"], f"/{app}/plus/danke/"), app)
            + body + _swap(PP.FOOT, app) + f"<script>{js}</script>\n</body></html>\n")


if __name__ == "__main__":
    root = os.path.dirname(os.path.abspath(__file__))
    for app in APPS:
        for path, text in ((f"/{app}/plus/", buy_page(app)), (f"/{app}/plus/danke/", thanks_page(app))):
            out = os.path.join(root, path.strip("/"), "index.html")
            os.makedirs(os.path.dirname(out), exist_ok=True)
            open(out, "w", encoding="utf-8").write(text)
            print("wrote", path)
