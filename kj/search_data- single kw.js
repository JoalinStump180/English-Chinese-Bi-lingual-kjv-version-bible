(function () {
  const BOOKS = {
    "01": { en3: "GEN", zh4: "創世記", slugs: ["gen", "genesis"], chaps: 50 },
    "02": { en3: "EXO", zh4: "出埃及記", slugs: ["exo", "exodus"], chaps: 40 },
    "03": { en3: "LEV", zh4: "利未記", slugs: ["lev", "leviticus"], chaps: 27 },
    "04": { en3: "NUM", zh4: "民數記", slugs: ["num", "numbers"], chaps: 36 },
    "05": { en3: "DEU", zh4: "申命記", slugs: ["deu", "deuteronomy"], chaps: 34 },
    "06": { en3: "JOS", zh4: "約書亞記", slugs: ["jos", "joshua"], chaps: 24 },
    "07": { en3: "JDG", zh4: "士師記", slugs: ["jdg", "judges"], chaps: 21 },
    "08": { en3: "RUT", zh4: "路得記", slugs: ["rut", "ruth"], chaps: 4 },
    "09": { en3: "1SA", zh4: "撒母耳上", slugs: ["1sa", "1samuel"], chaps: 31 },
    "10": { en3: "2SA", zh4: "撒母耳下", slugs: ["2sa", "2samuel"], chaps: 24 },
    "11": { en3: "1KI", zh4: "列王紀上", slugs: ["1ki", "1kings"], chaps: 22 },
    "12": { en3: "2KI", zh4: "列王紀下", slugs: ["2ki", "2kings"], chaps: 25 },
    "13": { en3: "1CH", zh4: "歷代志上", slugs: ["1ch", "1chronicles"], chaps: 29 },
    "14": { en3: "2CH", zh4: "歷代志下", slugs: ["2ch", "2chronicles"], chaps: 36 },
    "15": { en3: "EZR", zh4: "以斯拉記", slugs: ["ezr", "ezra"], chaps: 10 },
    "16": { en3: "NEH", zh4: "尼希米記", slugs: ["neh", "nehemiah"], chaps: 13 },
    "17": { en3: "EST", zh4: "以斯帖記", slugs: ["est", "esther"], chaps: 10 },
    "18": { en3: "JOB", zh4: "約伯記", slugs: ["job"], chaps: 42 },
    "19": { en3: "PSA", zh4: "詩篇", slugs: ["psa", "ps", "psalms"], chaps: 150 },
    "20": { en3: "PRO", zh4: "箴言", slugs: ["pro", "pr", "proverbs"], chaps: 31 },
    "21": { en3: "ECC", zh4: "傳道書", slugs: ["ecc", "ecclesiastes"], chaps: 12 },
    "22": { en3: "SNG", zh4: "雅歌", slugs: ["sng", "song"], chaps: 8 },
    "23": { en3: "ISA", zh4: "以賽亞書", slugs: ["isa", "is", "isaiah"], chaps: 66 },
    "24": { en3: "JER", "zh4": "耶利米書", slugs: ["jer", "jeremiah"], chaps: 52 },
    "25": { en3: "LAM", "zh4": "耶利米哀歌", slugs: ["lam", "lamentations"], chaps: 5 },
    "26": { en3: "EZK", "zh4": "以西結書", slugs: ["ezk", "ezekiel"], chaps: 48 },
    "27": { en3: "DAN", "zh4": "但以理書", slugs: ["dan", "daniel"], chaps: 12 },
    "28": { en3: "HOS", "zh4": "何西阿書", slugs: ["hos", "hosea"], chaps: 14 },
    "29": { en3: "JOL", "zh4": "約珥書", slugs: ["jol", "joel"], chaps: 3 },
    "30": { en3: "AMO", "zh4": "阿摩司書", slugs: ["amo", "amos"], chaps: 9 },
    "31": { en3: "OBA", "zh4": "俄巴底亞書", slugs: ["oba", "obadiah"], chaps: 1 },
    "32": { en3: "JON", "zh4": "約拿書", slugs: ["jon", "jonah"], chaps: 4 },
    "33": { en3: "MIC", "zh4": "彌迦書", slugs: ["mic", "micah"], chaps: 7 },
    "34": { en3: "NAM", "zh4": "那鴻書", slugs: ["nam", "nahum"], chaps: 3 },
    "35": { en3: "HAB", "zh4": "哈巴谷書", slugs: ["hab", "habakkuk"], chaps: 3 },
    "36": { en3: "ZEP", "zh4": "西番雅書", slugs: ["zep", "zephaniah"], chaps: 3 },
    "37": { en3: "HAG", "zh4": "哈該書", slugs: ["hag", "haggai"], chaps: 2 },
    "38": { en3: "ZEC", "zh4": "撒迦利亞書", slugs: ["zec", "zechariah"], chaps: 14 },
    "39": { en3: "MAL", "zh4": "瑪拉基書", slugs: ["mal", "malachi"], chaps: 4 },
    "40": { en3: "MAT", "zh4": "馬太福音", slugs: ["mat", "mt", "matthew"], chaps: 28 },
    "41": { en3: "MRK", "zh4": "馬可福音", slugs: ["mrk", "mk", "mark"], chaps: 16 },
    "42": { en3: "LUK", "zh4": "路加福音", slugs: ["luk", "lk", "luke"], chaps: 24 },
    "43": { en3: "JHN", "zh4": "約翰福音", slugs: ["jhn", "jn", "john"], chaps: 21 },
    "44": { en3: "ACT", "zh4": "使徒行傳", slugs: ["act", "acts"], chaps: 28 },
    "45": { en3: "ROM", "zh4": "羅馬書", slugs: ["rom", "ro", "romans"], chaps: 16 },
    "46": { en3: "1CO", "zh4": "哥林多前書", slugs: ["1co", "1corinthians"], chaps: 16 },
    "47": { en3: "2CO", "zh4": "哥林多後書", slugs: ["2co", "2corinthians"], chaps: 13 },
    "48": { en3: "GAL", "zh4": "加拉太書", slugs: ["gal", "galatians"], chaps: 6 },
    "49": { en3: "EPH", "zh4": "以弗所書", slugs: ["eph", "ephesians"], chaps: 6 },
    "50": { en3: "PHP", "zh4": "腓立比書", slugs: ["php", "philippians"], chaps: 4 },
    "51": { en3: "COL", "zh4": "歌羅西書", slugs: ["col", "colossians"], chaps: 4 },
    "52": { en3: "1TH", "zh4": "帖撒羅尼迦前書", slugs: ["1th", "1thessalonians"], chaps: 5 },
    "53": { en3: "2TH", "zh4": "帖撒羅尼迦後書", slugs: ["2th", "2thessalonians"], chaps: 3 },
    "54": { en3: "1TI", "zh4": "提摩太前書", slugs: ["1ti", "1timothy"], chaps: 6 },
    "55": { en3: "2TI", "zh4": "提摩太後書", slugs: ["2ti", "2timothy"], chaps: 4 },
    "56": { en3: "TIT", "zh4": "提多書", slugs: ["tit", "titus"], chaps: 3 },
    "57": { en3: "PHM", "zh4": "腓利門書", slugs: ["phm", "philemon"], chaps: 1 },
    "58": { en3: "HEB", "zh4": "希伯來書", slugs: ["heb", "hebrews"], chaps: 13 },
    "59": { en3: "JAS", "zh4": "雅各書", slugs: ["jas", "james"], chaps: 5 },
    "60": { en3: "1PE", "zh4": "彼得前書", slugs: ["1pe", "1peter"], chaps: 5 },
    "61": { en3: "2PE", "zh4": "彼得後書", slugs: ["2pe", "2peter"], chaps: 3 },
    "62": { en3: "1JN", "zh4": "約翰一書", slugs: ["1jn", "1john"], chaps: 5 },
    "63": { en3: "2JN", "zh4": "約翰二書", slugs: ["2jn", "2john"], chaps: 1 },
    "64": { en3: "3JN", "zh4": "約翰三書", slugs: ["3jn", "3john"], chaps: 1 },
    "65": { en3: "JUD", "zh4": "猶大書", slugs: ["jud", "jude"], chaps: 1 },
    "66": { en3: "REV", "zh4": "啟示錄", slugs: ["rev", "revelation"], chaps: 22 }
  };

  function resolveBookCode(token) {
    const t = token.trim().toLowerCase();
    if (BOOKS[t]) return t;
    if (/^\d+$/.test(t)) {
      const pad = t.padStart(2, "0");
      if (BOOKS[pad]) return pad;
    }
    for (const [code, info] of Object.entries(BOOKS)) {
      if (info.en3.toLowerCase() === t || info.zh4 === token.trim() || info.slugs.includes(t)) {
        return code;
      }
    }
    return null;
  }

  function expandRangePart(part, maxChap) {
    const out = [];
    if (part.includes("-")) {
      const [a, b] = part.split("-").map((n) => parseInt(n, 10));
      if (!isNaN(a) && !isNaN(b)) {
        const start = Math.max(1, Math.min(a, b));
        const end = Math.min(maxChap || Math.max(a, b), Math.max(a, b));
        for (let c = start; c <= end; c++) out.push(c);
      }
    } else {
      const n = parseInt(part, 10);
      if (!isNaN(n) && n >= 1 && (!maxChap || n <= maxChap)) out.push(n);
    }
    return out;
  }

  function parseQuery(raw) {
    const trimmed = raw.trim();
    let queryText = "";
    let chapFilter = "";

    const inchapMatch = trimmed.match(/\binchap:(.+)$/i);
    if (inchapMatch) {
      chapFilter = inchapMatch[1].trim();
      queryText = trimmed.slice(0, inchapMatch.index).trim();
    } else {
      queryText = trimmed;
    }

    if ((queryText.startsWith('"') && queryText.endsWith('"')) ||
        (queryText.startsWith("'") && queryText.endsWith("'"))) {
      queryText = queryText.slice(1, -1);
    }

    // Set of "bookCode:chap" keys; null means search all chapters
    let targetSet = null;
    if (chapFilter) {
      targetSet = new Set();
      const items = chapFilter.split(",").map((s) => s.trim()).filter(Boolean);
      const hasBookToken = items.some((it) => resolveBookCode(it.split(":")[0]) !== null);

      if (hasBookToken) {
        for (const it of items) {
          const [bookPart, chapPart] = it.split(":");
          const code = resolveBookCode(bookPart);
          if (!code) continue;
          const maxC = BOOKS[code].chaps;
          const chaps = chapPart ? expandRangePart(chapPart, maxC) : Array.from({ length: maxC }, (_, i) => i + 1);
          for (const c of chaps) targetSet.add(`${code}:${c}`);
        }
      } else {
        const defaultCode = "01";
        const maxC = BOOKS[defaultCode].chaps;
        for (const it of items) {
          for (const c of expandRangePart(it, maxC)) {
            targetSet.add(`${defaultCode}:${c}`);
          }
        }
      }
    }

    return { queryText, targetSet };
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  const form = document.getElementById("ce-search-form");
  const input = document.getElementById("ce-search-input");
  const clearBtn = document.getElementById("ce-search-clear");
  const statusEl = document.getElementById("ce-search-status");
  const resultsEl = document.getElementById("ce-search-results");

  clearBtn.addEventListener("click", () => {
    input.value = "";
    statusEl.textContent = "";
    resultsEl.innerHTML = "";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = window.BIBLE_DATA;
    if (!Array.isArray(data)) {
      statusEl.textContent = "search_data.js not loaded or window.BIBLE_DATA is missing.";
      return;
    }

    const { queryText, targetSet } = parseQuery(input.value);
    if (!queryText) {
      statusEl.textContent = "Enter search text first.";
      return;
    }

    const needle = queryText.toLowerCase();
    const matches = [];
    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      if (targetSet && !targetSet.has(`${row.b}:${row.c}`)) continue;
      if (typeof row.t === "string" && row.t.toLowerCase().includes(needle)) {
        matches.push(row);
      }
    }

    statusEl.textContent = `Found ${matches.length} matching line(s).`;
    resultsEl.innerHTML = "";
    if (!matches.length) return;

    const re = new RegExp(queryText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    const frag = document.createDocumentFragment();
    matches.slice(0, 200).forEach((m) => {
      const div = document.createElement("div");
      div.style.cssText = "padding: 6px 4px; border-bottom: 1px solid #e5e5e5; font-size: 13px;";
      const highlighted = escapeHtml(m.t).replace(re, (hit) => `<mark>${escapeHtml(hit)}</mark>`);
      div.innerHTML = `<a href="${escapeHtml(m.u)}" style="font-weight: bold; text-decoration: none;">[${escapeHtml(m.r)}]</a> ${highlighted}`;
      frag.appendChild(div);
    });
    resultsEl.appendChild(frag);
    if (matches.length > 200) {
      const note = document.createElement("div");
      note.style.cssText = "padding: 6px 4px; color: #666; font-size: 12px;";
      note.textContent = `Showing first 200 of ${matches.length} matches.`;
      resultsEl.appendChild(note);
    }
  });
})();