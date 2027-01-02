"""길로 세 앱의 개인정보처리방침과 이용약관 (2027-01-02).

/eurogillo/{privacy,terms}/, /plangillo/{privacy,terms}/, /moneygillo/{privacy,terms}/
본문은 gillo_legal_src/<앱>-<문서>-<말>.md. 틀은 nomio_legal.legal_page 와 같다.
`@owner` 는 맨 아래로 보내는 줄, `@contact` 는 운영자 칸(맨 아래 한 번만)이다.
/nomio/ 의 두 페이지는 머니길로가 출시되는 날 바꾼다(지금 쓰는 노미오 이용자가 본다).
"""
import html
import os
import re

import nomio_legal
from legal_owner import op_ref

HERE = os.path.dirname(os.path.abspath(__file__))
LANGS = [("ko", "한국어"), ("en", "English"), ("de", "Deutsch")]
APPS = {"eurogillo": ("EuroGillo", "유럽길로"), "plangillo": ("PlanGillo", "플랜길로"), "moneygillo": ("MoneyGillo", "머니길로")}
DOC = {"privacy": {"ko": "개인정보처리방침", "en": "Privacy Policy", "de": "Datenschutzerklärung"},
       "terms": {"ko": "이용약관", "en": "Terms of Service", "de": "Nutzungsbedingungen"}}
META = {"ko": ("시행일", "판", "운영자"), "en": ("Effective", "Version", "Operator"), "de": ("Stand", "Version", "Betreiber")}
DATE = {"ko": "2027년 1월 2일", "en": "2 January 2027", "de": "2. Januar 2027"}
MG_DATE = {"ko": "머니길로 1.7.0부터", "en": "from MoneyGillo 1.7.0", "de": "ab MoneyGillo 1.7.0"}
CARD = {
    "ko": ("상호", "Vicino Labs (독일 개인사업자, Einzelunternehmen)", "대표자", "주소", "Ruhrallee 41, 44139 Dortmund, 독일", "이메일", "Impressum"),
    "en": ("Trading name", "Vicino Labs (sole proprietorship, Einzelunternehmen)", "Owner", "Address", "Ruhrallee 41, 44139 Dortmund, Germany", "Email", "Legal notice"),
    "de": ("Firma", "Vicino Labs (Einzelunternehmen)", "Inhaber", "Anschrift", "Ruhrallee 41, 44139 Dortmund, Deutschland", "E-Mail", "Impressum"),
}
ASK = {"ko": "궁금하신 점이나 요청은 아래로 보내 주세요.", "en": "For questions or requests, please contact us.", "de": "Bei Fragen oder Anliegen erreichen Sie uns hier."}


def card(l):
    c = CARD[l]
    return (f'<p>{ASK[l]}</p><div class="id-card"><dt>{c[0]}</dt><dd>{c[1]}</dd><dt>{c[2]}</dt><dd>Jeong-Hwan Lee</dd>'
            f'<dt>{c[3]}</dt><dd>{c[4]}</dd><dt>{c[5]}</dt><dd><a href="mailto:contact@vicinolabs.com">contact@vicinolabs.com</a></dd>'
            f'<dt>{c[6]}</dt><dd><a href="/impressum/">vicinolabs.com/impressum</a></dd></div>')


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    return re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)


def body(text, lang, last):
    out, para, items, kind, rows = [], [], [], None, []

    def flush():
        nonlocal para, items, kind, rows
        if para:
            out.append("<p>" + "<br>".join(map(inline, para)) + "</p>")
        if items:
            out.append(f"<{kind}>" + "".join(f"<li>{inline(i)}</li>" for i in items) + f"</{kind}>")
        if rows:
            head, *rest = rows
            out.append('<div class="tw"><table><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
                       + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rest) + "</tbody></table></div>")
        para, items, kind, rows = [], [], None, []

    for line in text.strip().split("\n"):
        s = line.strip()
        m = re.match(r"(-|\d+\.) (.*)", s)
        if not s:
            flush()
        elif s == "@owner":
            flush(); out.append(op_ref(lang, last))
        elif s == "@contact":
            flush(); out.append(card(lang))
        elif s.startswith("### "):
            flush(); out.append(f"<h3>{inline(s[4:])}</h3>")
        elif s.startswith("|"):
            if not rows:
                flush()
            if not re.fullmatch(r"[|\-\s:]+", s):
                rows.append([c.strip() for c in s.strip("|").split("|")])
        elif m:
            k = "ul" if m[1] == "-" else "ol"
            if para or kind not in (None, k):
                flush()
            kind = k
            items.append(m[2])
        else:
            if items or rows:
                flush()
            para.append(s)
    flush()
    return "".join(out)


def doc(app, name, lang):
    t = open(os.path.join(HERE, "gillo_legal_src", f"{app}-{name}-{lang}.md"), encoding="utf-8").read()
    head, *secs = re.split(r"(?m)^## \d+\. ", t)
    lede = " ".join(l.strip() for l in head.split("\n") if l.strip() and not l.startswith("#"))
    n = len(secs)
    other = "terms" if name == "privacy" else "privacy"
    title = f"{APPS[app][1] if lang == 'ko' else APPS[app][0]} {DOC[name][lang]}"
    date = (MG_DATE if app == "moneygillo" else DATE)[lang]
    m = META[lang]
    return {"title": title, "h1": title, "meta": [(m[0], date), (m[1], "5.0" if app == "moneygillo" else "1.0"), (m[2], "Vicino Labs")],
            "lede": inline(lede), "footer": "© 2027 Vicino Labs", "other": DOC[other][lang],
            "sections": [(s.split("\n", 1)[0].strip(), body(s.split("\n", 1)[1], lang, n)) for s in secs]}


EXTRA = ("h3{font-size:17px;margin:22px 0 6px}.tw{overflow-x:auto;margin:12px 0}table{border-collapse:collapse;width:100%;font-size:14.5px}"
         "th,td{border-bottom:1px solid var(--line);padding:9px 12px 9px 0;text-align:left;vertical-align:top}th{color:var(--soft);font-weight:600}</style>")


def build(root):
    for app, (latin, _) in APPS.items():
        conf = {"name": latin, "home": "/", "mark_img": f"/apps/{app}.png", "langs": LANGS, "storage": "gillo-legal-lang"}
        for name in DOC:
            other = "terms" if name == "privacy" else "privacy"
            page = nomio_legal.legal_page(f"/{app}/{name}/", {l: doc(app, name, l) for l, _ in LANGS}, f"/{app}/{other}/", app=conf)
            page = page.replace("</style>", EXTRA, 1).replace('<meta name="color-scheme"', '<meta name="robots" content="noindex">\n<meta name="color-scheme"', 1)
            out = os.path.join(root, app, name, "index.html")
            os.makedirs(os.path.dirname(out), exist_ok=True)
            open(out, "w", encoding="utf-8").write(page)


if __name__ == "__main__":
    build(HERE)
    print("ok")
