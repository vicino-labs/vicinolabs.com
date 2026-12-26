# -*- coding: utf-8 -*-
"""파우자 개인정보처리방침·이용약관을 지금 올라가 있는 페이지 틀 안에 다시 채웁니다.
글은 pausa_privacy_content.py, pausa_terms_content.py 에서 고칩니다. 실행: python3 pausa_legal_v2.py"""
import re, html, pathlib
from pausa_privacy_content import P
from pausa_terms_content import T
B = pathlib.Path(__file__).parent
L = ['ko', 'en', 'de', 'it', 'fr', 'es', 'ru', 'zh']
MAIL = '<a href="mailto:contact@vicinolabs.com">contact@vicinolabs.com</a>'
IMP = '<a href="../../impressum/">Impressum</a>'
TOC = dict(ko='목차', en='Contents', de='Inhalt', it='Indice', fr='Sommaire', es='Índice', ru='Содержание', zh='目录')
HOME = dict(ko='카탈로그', en='Catalogue', de='Katalog', it='Catalogo', fr='Catalogue', es='Catálogo', ru='Каталог', zh='目录')
SKIP = dict(ko='본문으로 건너뛰기', en='Skip to content', de='Zum Inhalt springen', it='Vai al contenuto', fr='Aller au contenu', es='Ir al contenido', ru='Перейти к содержанию', zh='跳至正文')
OP = dict(
 ko='운영자의 주소와 연락처는 <a href="#{x}">이 문서 맨 아래</a>와 {i}에 있습니다.',
 en='The operator’s address and contact details are at <a href="#{x}">the end of this document</a> and in the {i}.',
 de='Anschrift und Kontaktdaten des Anbieters finden Sie <a href="#{x}">am Ende dieses Dokuments</a> und im {i}.',
 it='Indirizzo e contatti del gestore si trovano <a href="#{x}">alla fine di questo documento</a> e nell’{i}.',
 fr='L’adresse et les coordonnées de l’exploitant figurent <a href="#{x}">à la fin de ce document</a> et dans l’{i}.',
 es='La dirección y los datos de contacto del titular están <a href="#{x}">al final de este documento</a> y en el {i}.',
 ru='Адрес и контакты оператора указаны <a href="#{x}">в конце этого документа</a> и в разделе {i}.',
 zh='运营者的地址和联系方式见<a href="#{x}">本文末尾</a>和 {i}。')
CARD = dict(
 ko=('상호', 'Vicino Labs (개인사업자, Einzelunternehmen)', '대표자', '주소', '이메일'),
 en=('Trading name', 'Vicino Labs (sole proprietorship, Einzelunternehmen)', 'Owner', 'Address', 'Email'),
 de=('Firma', 'Vicino Labs (Einzelunternehmen)', 'Inhaber', 'Anschrift', 'E-Mail'),
 it=('Denominazione', 'Vicino Labs (ditta individuale, Einzelunternehmen)', 'Titolare', 'Indirizzo', 'E-mail'),
 fr=('Dénomination', 'Vicino Labs (entreprise individuelle, Einzelunternehmen)', 'Propriétaire', 'Adresse', 'E-mail'),
 es=('Denominación', 'Vicino Labs (empresa individual, Einzelunternehmen)', 'Propietario', 'Dirección', 'Correo'),
 ru=('Название', 'Vicino Labs (индивидуальное предприятие, Einzelunternehmen)', 'Владелец', 'Адрес', 'Эл. почта'),
 zh=('商号', 'Vicino Labs（个人企业，Einzelunternehmen）', '经营者', '地址', '邮箱'))
def card(l):
    a, n, o, ad, m = CARD[l]
    return (f'<div class="id-card"><dt>{a}</dt><dd>{n}</dd><dt>{o}</dt><dd>Jeong-Hwan Lee</dd><dt>{ad}</dt><dd>Ruhrallee 41, 44139 Dortmund, Germany</dd>'
            f'<dt>{m}</dt><dd>{MAIL}</dd><dt>Impressum</dt><dd><a href="../../impressum/">vicinolabs.com/impressum</a></dd></div>')
def inl(t):
    t = t.replace('<b>', '<strong>').replace('</b>', '</strong>').replace('<M>', MAIL)
    t = re.sub(r'<W>(.*?)</W>', r'<a href="https://welegato.com/legal/" target="_blank" rel="noopener">\1</a>', t)
    return re.sub(r'<D>(.*?)</D>', r'<a href="https://welegato.com/konto-loeschen" target="_blank" rel="noopener">\1</a>', t)
def doc(D, l, kind, other):
    d = D[l]; n = len(d['s']); hd = lambda i, h: f'§ {i} {h}' if l == 'de' else f'{i}. {h}'
    secs = []
    for i, (h, bl) in enumerate(d['s'], 1):
        b = ''
        for x in bl:
            if x == '@op': b += '<p class="op-ref">' + OP[l].format(x=f'{l}-{n}', i=IMP) + '</p>'
            elif x == '@card': b += card(l)
            elif isinstance(x, list):
                u = '<ul>\n' + '\n'.join(f'<li>{inl(k)}</li>' for k in x) + '\n</ul>'
                b += f'<div class="summary-box">{u}</div>' if (kind == 'privacy' and i == 2) else u
            else: b += f'<p>{inl(x)}</p>'
        secs.append(f'<section id="{l}-{i}"><h2>{hd(i, h)}</h2>{b}</section>')
    h1 = f'<h1>{d["h1"]}</h1>' if l == 'en' else f'<div class="legal-h1" role="heading" aria-level="1">{d["h1"]}</div>'
    tags = ''.join(f'<span class="tag">{a} <b>{b}</b></span>' for a, b in d['meta'])
    toc = ''.join(f'<a href="#{l}-{i}">{hd(i, h)}</a>' for i, (h, _) in enumerate(d['s'], 1))
    ok = 'terms' if kind == 'privacy' else 'privacy'
    return f'''<div class="doc legal-doc" data-lang="{l}"{'' if l == 'en' else ' hidden'}>
<div class="wrap legal-mast">
<p class="eyebrow"><span class="sec-no">Vicino Labs</span> Pausa</p>
<a class="legal-applink" href="../../{l}/"><span class="legal-mark legal-mark-letter" style="background:#3B2A20">P</span><span>Pausa</span></a>
{h1}
<div class="meta legal-meta">{tags}</div>
</div>
<div class="wrap legal-layout">
<nav class="toc legal-toc" aria-label="{TOC[l]}"><div class="toc-label">{TOC[l]}</div>{toc}</nav>
<article class="legal-article"><p class="lede">{inl(d['lede'])}</p>{''.join(secs)}</article>
</div>
<div class="wrap"><footer class="legal-docfoot"><span>{d['footer']}</span><span class="legal-doclinks"><a href="../{ok}/#{l}">{other[l]['h1']} →</a>{IMP}<a href="../../datenschutz/">Datenschutz</a></span></footer></div>
</div>
'''
js = lambda m: '{' + ','.join(f'{k}:"{v}"' for k, v in m.items()) + '}'
for kind, D, O in (('privacy', P, T), ('terms', T, P)):
    f = B / 'pausa' / kind / 'index.html'; s = f.read_text()
    a = s.index('<div class="doc legal-doc"'); z = s.index('</main>')
    s = s[:a] + ''.join(doc(D, l, kind, O) for l in L) + s[z:]
    btn = ''.join(f'<button type="button" role="tab" data-lang="{l}" aria-selected="{"true" if l == "en" else "false"}">{l.upper()}</button>' for l in L)
    s = re.sub(r'(role="tablist">).*?(</nav>)', lambda m: m[1] + btn + m[2], s, count=1, flags=re.S)
    s = re.sub(r'HOME_L=\{.*?\}', lambda m: 'HOME_L=' + js(HOME), s); s = re.sub(r'SKIP_L=\{.*?\}', lambda m: 'SKIP_L=' + js(SKIP), s)
    if 'id="lg8"' not in s:
        s = s.replace('</head>', '<style id="lg8">@media(max-width:480px){.site-head .navin .legal-tabs button{padding:8px 3px;letter-spacing:0}.site-head .navin .legal-tabs{padding-left:8px}}</style>\n</head>', 1)
    f.write_text(s); print(kind, len(s))
