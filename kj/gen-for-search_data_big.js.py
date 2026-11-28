import json
from pathlib import Path
import re
from bs4 import BeautifulSoup, NavigableString, Tag

KJ_DIR = Path(r"V:\udc64x\lit-biblemerge\chinese_tr\kj")
OUT_JS = KJ_DIR / "search_data.js"

BOOK_MAP = {
    "01": ("GEN", "創世記"), "02": ("EXO", "出埃及記"), "03": ("LEV", "利未記"),
    "04": ("NUM", "民數記"), "05": ("DEU", "申命記"), "06": ("JOS", "約書亞記"),
    "07": ("JDG", "士師記"), "08": ("RUT", "路得記"), "09": ("1SA", "撒母耳上"),
    "10": ("2SA", "撒母耳下"), "11": ("1KI", "列王紀上"), "12": ("2KI", "列王紀下"),
    "13": ("1CH", "歷代志上"), "14": ("2CH", "歷代志下"), "15": ("EZR", "以斯拉記"),
    "16": ("NEH", "尼希米記"), "17": ("EST", "以斯帖記"), "18": ("JOB", "約伯記"),
    "19": ("PSA", "詩篇"), "20": ("PRO", "箴言"), "21": ("ECC", "傳道書"),
    "22": ("SNG", "雅歌"), "23": ("ISA", "以賽亞書"), "24": ("JER", "耶利米書"),
    "25": ("LAM", "耶利米哀歌"), "26": ("EZK", "以西結書"), "27": ("DAN", "但以理書"),
    "28": ("HOS", "何西阿書"), "29": ("JOL", "約珥書"), "30": ("AMO", "阿摩司書"),
    "31": ("OBA", "俄巴底亞書"), "32": ("JON", "約拿書"), "33": ("MIC", "彌迦書"),
    "34": ("NAM", "那鴻書"), "35": ("HAB", "哈巴谷書"), "36": ("ZEP", "西番雅書"),
    "37": ("HAG", "哈該書"), "38": ("ZEC", "撒迦利亞書"), "39": ("MAL", "瑪拉基書"),
    "40": ("MAT", "馬太福音"), "41": ("MRK", "馬可福音"), "42": ("LUK", "路加福音"),
    "43": ("JHN", "約翰福音"), "44": ("ACT", "使徒行傳"), "45": ("ROM", "羅馬書"),
    "46": ("1CO", "哥林多前書"), "47": ("2CO", "哥林多後書"), "48": ("GAL", "加拉太書"),
    "49": ("EPH", "以弗所書"), "50": ("PHP", "腓立比書"), "51": ("COL", "歌羅西書"),
    "52": ("1TH", "帖撒羅尼迦前書"), "53": ("2TH", "帖撒羅尼迦後書"), "54": ("1TI", "提摩太前書"),
    "55": ("2TI", "提摩太後書"), "56": ("TIT", "提多書"), "57": ("PHM", "腓利門書"),
    "58": ("HEB", "希伯來書"), "59": ("JAS", "雅各書"), "60": ("1PE", "彼得前書"),
    "61": ("2PE", "彼得後書"), "62": ("1JN", "約翰一書"), "63": ("2JN", "約翰二書"),
    "64": ("3JN", "約翰三書"), "65": ("JUD", "猶大書"), "66": ("REV", "啟示錄"),
}


def extract_lines(htm_path: Path, book_code: str, chap: str):
    en3, zh4 = BOOK_MAP[book_code]
    soup = BeautifulSoup(htm_path.read_text(encoding="utf-8", errors="replace"), "html.parser")
    body = soup.find(id="textBody") or soup
    rows = []

    for span in body.find_all("span", class_="verse"):
        v_num = (span.get("id") or span.get_text(strip=True)).strip()
        parts = []
        for node in span.next_siblings:
            if isinstance(node, Tag):
                if node.name == "span" and "verse" in (node.get("class") or []):
                    break
                if node.name == "br":
                    break
                parts.append(node.get_text(" ", strip=True))
            elif isinstance(node, NavigableString):
                parts.append(str(node))
        txt = re.sub(r"\s+", " ", "".join(parts)).strip()
        if txt:
            rows.append({
                "b": book_code,
                "c": int(chap) if chap.isdigit() else chap,
                "v": v_num,
                "r": f"{en3}{zh4} {chap}:{v_num}",
                "u": f"{book_code}/{chap}-ce.htm#{v_num}",
                "t": txt,
            })
    return rows


all_rows = []
chap_count = 0
for book_code in sorted(BOOK_MAP):
    bdir = KJ_DIR / book_code
    if not bdir.exists():
        continue
    for htm in sorted(bdir.glob("*-ce.htm")):
        chap_count += 1
        chap = htm.stem[:-3] if htm.stem.endswith("-ce") else htm.stem
        all_rows.extend(extract_lines(htm, book_code, chap))

OUT_JS.write_text(
    "window.BIBLE_DATA = " + json.dumps(all_rows, ensure_ascii=False) + ";\n",
    encoding="utf-8",
)
print(f"Scanned {chap_count} *-ce.htm files, wrote {len(all_rows)} verses to {OUT_JS}")