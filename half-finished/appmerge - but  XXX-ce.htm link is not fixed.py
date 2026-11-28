from pathlib import Path
import re
from bs4 import BeautifulSoup, NavigableString, Tag

BASE_DIR = Path(r"V:\udc64x\chinese_tr")
EN_DIR = BASE_DIR / "kj"
ZH_DIR = BASE_DIR / "guest"

# Map 2-digit folder name -> (3-char EN book, 4-char ZH book)
BOOK_MAP = {
    "01": ("GEN", "創世記"),
    "02": ("EXO", "出埃及記"),
    "03": ("LEV", "利未記"),
    "04": ("NUM", "民數記"),
    "05": ("DEU", "申命記"),
    "06": ("JOS", "約書亞記"),
    "07": ("JDG", "士師記"),
    "08": ("RUT", "路得記"),
    "09": ("1SA", "撒母耳上"),
    "10": ("2SA", "撒母耳下"),
}


def read_html_soup(path: Path) -> BeautifulSoup:
    raw = path.read_bytes()
    for enc in ("utf-8", "utf-8-sig", "cp950", "big5", "gb18030", "latin1"):
        try:
            text = raw.decode(enc)
            break
        except UnicodeDecodeError:
            continue
    return BeautifulSoup(text, "html.parser")


def extract_verse_spans_and_texts(soup: BeautifulSoup) -> list[tuple[str, Tag, str]]:
    """
    Returns [(v_num, span_tag, verse_text), ...] in document order.
    """
    body = soup.find(id="textBody") or soup
    results: list[tuple[str, Tag, str]] = []

    for span in body.find_all("span", class_="verse"):
        v_num = (span.get("id") or span.get_text(strip=True)).strip()
        if not v_num:
            continue

        parts: list[str] = []
        for node in span.next_siblings:
            if isinstance(node, Tag):
                if node.name == "span" and "verse" in (node.get("class") or []):
                    break
                if node.name in ("h3", "h4", "div"):
                    break
                if node.name == "br":
                    continue
                parts.append(node.get_text(" ", strip=True))
            elif isinstance(node, NavigableString):
                parts.append(str(node))

        cleaned = re.sub(r"\s+", " ", "".join(parts)).strip()
        results.append((v_num, span, cleaned))

    return results


def build_zh_lookup(zh_path: Path) -> dict[str, str]:
    if not zh_path.exists():
        return {}
    zh_soup = read_html_soup(zh_path)
    zh_map: dict[str, str] = {}
    for v_num, _, txt in extract_verse_spans_and_texts(zh_soup):
        if txt:
            zh_map[v_num] = f"{zh_map[v_num]} {txt}".strip() if v_num in zh_map else txt
    return zh_map


def main() -> None:
    generated = 0

    for book_code, (en_abbr, zh_abbr) in sorted(BOOK_MAP.items()):
        en_book_dir = EN_DIR / book_code
        zh_book_dir = ZH_DIR / book_code
        if not en_book_dir.exists():
            continue

        for en_file in sorted(
            en_book_dir.glob("*.htm"),
            key=lambda p: (0, int(p.stem)) if p.stem.isdigit() else (1, p.stem),
        ):
            # Skip already-generated *-ce files if re-running
            if en_file.stem.endswith("-ce"):
                continue

            chap_num = en_file.stem
            en_soup = read_html_soup(en_file)
            zh_map = build_zh_lookup(zh_book_dir / en_file.name)

            en_items = extract_verse_spans_and_texts(en_soup)
            if not en_items:
                continue

            prefix = f"{en_abbr}{zh_abbr} {chap_num}"

            for v_num, span, _ in en_items:
                zh_txt = zh_map.get(v_num, "")
                if not zh_txt:
                    continue

                # Walk forward after <span class="verse"> to find the end of this verse's nodes
                # (stops right before the next <span class="verse"> or <br /> or closing parent).
                insert_after: Tag | NavigableString = span
                for node in list(span.next_siblings):
                    if isinstance(node, Tag):
                        if node.name == "span" and "verse" in (node.get("class") or []):
                            break
                        if node.name == "br":
                            break
                        insert_after = node
                    elif isinstance(node, NavigableString):
                        insert_after = node

                append_tag = en_soup.new_tag("span", **{"class": "ce-append"})
                append_tag.string = f" [{prefix}:{v_num}] {zh_txt}"
                insert_after.insert_after(append_tag)

            out_file = en_book_dir / f"{chap_num}-ce.htm"
            out_file.write_text(str(en_soup), encoding="utf-8")
            generated += 1

    print(f"Generated {generated} *-ce.htm files.")


if __name__ == "__main__":
    main()