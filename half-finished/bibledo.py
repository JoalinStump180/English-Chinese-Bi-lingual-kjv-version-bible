from pathlib import Path
from bs4 import BeautifulSoup

EXTRACT_DIR = Path("./src11")
OUT_DIR = Path("./wordproject_chinese_tr/merged")
OUT_DIR.mkdir(parents=True, exist_ok=True)


def extract_bilingual_lines(soup: BeautifulSoup) -> tuple[list[str], list[str]]:
    """
    Adjust this function after inspecting 1.htm!
    Example: if verses or lines live in <p> or <tr> tags, filter and split them here.
    """
    blocks = [el.get_text(" ", strip=True) for el in soup.find_all(["p", "tr"])]
    blocks = [b for b in blocks if b]

    # Placeholder split: adjust based on actual HTML tags/classes in 1.htm
    mid = len(blocks) // 2
    zh_lines = blocks[:mid]
    en_lines = blocks[mid:]
    return zh_lines, en_lines


for htm_path in sorted(EXTRACT_DIR.rglob("*.htm")):
    html = htm_path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(html, "html.parser")
    zh_lines, en_lines = extract_bilingual_lines(soup)

    merged_lines = []
    max_len = max(len(zh_lines), len(en_lines))
    for i in range(max_len):
        zh = zh_lines[i] if i < len(zh_lines) else ""
        en = en_lines[i] if i < len(en_lines) else ""
        merged_lines.append(f"{zh} | {en}".strip(" |"))

    rel_out = (OUT_DIR / htm_path.relative_to(EXTRACT_DIR)).with_suffix(".txt")
    rel_out.parent.mkdir(parents=True, exist_ok=True)
    rel_out.write_text("\n".join(merged_lines) + "\n", encoding="utf-8")

print("Done merging .htm files into:", OUT_DIR)