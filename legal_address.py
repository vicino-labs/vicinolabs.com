"""성함과 집 주소는 Impressum 한 곳에만 둔다 (대표님 2027-01-02).

약관과 방침의 맨 아래 칸에서는 성함·주소를 빼고 상호, 이메일, Impressum 연결만 남긴다.
법률 페이지를 다시 만들었으면 legal_noindex.py 다음에 `python3 legal_address.py` 를 돌리고 올린다.
"""
import glob
import re

NAME = "|".join(["대표자", "Owner", "Inhaber", "Titolare", "Propriétaire", "Propietario", "Владелец", "经营者"])
ADDR = "|".join(["주소", "Address", "Anschrift", "Indirizzo", "Adresse", "Dirección", "Адрес", "地址"])
REF = {
    "ko": '운영자의 연락처는 {a}이 문서 맨 아래</a>에, 상호와 주소는 {i}에 있습니다.',
    "en": 'Contact details are at {a}the end of this document</a>. The operator\'s name and address are in the {i}.',
    "de": 'Die Kontaktdaten finden Sie {a}am Ende dieses Dokuments</a>, Name und Anschrift des Anbieters im {i}.',
    "it": 'I contatti si trovano {a}alla fine di questo documento</a>, nome e indirizzo del gestore nell\'{i}.',
    "fr": 'Les coordonnées figurent {a}à la fin de ce document</a>, le nom et l’adresse de l’exploitant dans l’{i}.',
    "es": 'Los datos de contacto están {a}al final de este documento</a>; el nombre y la dirección del titular, en el {i}.',
    "ru": 'Контакты указаны {a}в конце этого документа</a>, а имя и адрес оператора в разделе {i}.',
    "zh": '联系方式见{a}本文末尾</a>，运营者的名称和地址见 {i}。',
}
CSS = ".id-card{background:none!important;border:0!important;padding:0!important;font-size:13px!important;gap:3px 14px!important}"


def clean(s):
    def card(m):
        return re.sub(rf"<dt>(?:{NAME}|{ADDR})</dt>\s*<dd>.*?</dd>\s*", "", m[0], flags=re.S)

    def ref(m):
        a = re.search(r'<a href="#(\w+)-\d+">', m[0])
        i = re.search(r'<a href="[^"]*impressum/">Impressum</a>', m[0])
        return f'<p class="op-ref">{REF[a[1]].format(a=a[0], i=i[0])}</p>'

    s = re.sub(r'<div class="id-card">.*?</div>', card, s, flags=re.S)
    s = re.sub(r'<p class="op-ref">.*?</p>', ref, s, flags=re.S)
    return s if CSS in s else s.replace("</style>", CSS + "</style>", 1)


if __name__ == "__main__":
    for f in sorted(glob.glob("*/privacy/index.html") + glob.glob("*/terms/index.html")):
        s = open(f, encoding="utf-8").read()
        t = clean(s)
        assert not re.search(r"Ruhrallee|44139|Jeong-?[Hh]wan", t), f
        assert "contact@vicinolabs.com" in t and "impressum/" in t and "noindex" in t, f
        if t != s:
            open(f, "w", encoding="utf-8").write(t)
            print("고침:", f)
