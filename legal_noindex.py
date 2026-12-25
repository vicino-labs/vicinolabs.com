"""성함·주소가 있는 법률 페이지를 검색에서 뺀다(2026-12-25, 대표님 지시).

페이지는 법 때문에 그대로 열려 있어야 하고, 검색 결과에만 나오지 않게 한다.
법률 페이지를 다시 만들었으면 `python3 legal_noindex.py` 를 돌리고 올린다.
robots.txt 로 막으면 안 된다: 검색엔진이 noindex 를 읽지 못한다.
"""
import re
import subprocess

TAG = '<meta name="robots" content="noindex">'
OWNER = re.compile(r"44139|Ruhrallee|Jeong-?[Hh]wan")
HOMES = {"index.html"} | {f"{l}/index.html" for l in ("de", "en", "es", "fr", "it", "ko", "ru", "zh")}
files = subprocess.run(["git", "ls-files", "-z", "*.html"], capture_output=True, text=True).stdout.split("\0")
for f in filter(None, files):
    s = open(f, encoding="utf-8").read()
    if not OWNER.search(s):
        continue
    if f in HOMES:  # 홈은 검색에 나와야 하므로 숨은 회사 정보(JSON-LD)에서 주소만 뺀다
        t = re.sub(r'\s*"address": \{"@type": "PostalAddress"[^}]*\},', "", s)
    elif "noindex" not in s:
        t = re.sub(r'(<meta name="viewport"[^>]*>)', lambda m: m.group(1) + "\n" + TAG, s, count=1)
    else:
        continue
    assert t != s, f
    open(f, "w", encoding="utf-8").write(t)
    print("고침:", f)
bad = [f for f in filter(None, files) if OWNER.search(s := open(f, encoding="utf-8").read()) and (f in HOMES or "noindex" not in s)]
assert not bad, bad
