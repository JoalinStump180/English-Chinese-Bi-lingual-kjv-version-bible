
(function () {

let highlightedHistoryRow = null;

  // Book map aligned with 01..66 folders in kj/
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
    "22": { en3: "SNG", "zh4": "雅歌", slugs: ["sng", "song"], chaps: 8 },
    "23": { en3: "ISA", "zh4": "以賽亞書", slugs: ["isa", "is", "isaiah"], chaps: 66 },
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

 // Extracts AND keywords while preserving exact spaces inside "..." or '...'
  function extractAndKeywords(queryText) {
    const keywords = [];
    const tokenRe = /"([^"]*)"|'([^']*)'|(\S+)/g;
    let match;
    while ((match = tokenRe.exec(queryText)) !== null) {
      const kw =
        match[1] !== undefined ? match[1] :
        match[2] !== undefined ? match[2] :
        match[3];
      if (kw.length > 0) {
        keywords.push(kw);
      }
    }
    return keywords;
  }



// Build once (put this right after the BOOKS object)
const CUMULATIVE = [];
let _g = 0;
for (const [code, info] of Object.entries(BOOKS)) {
  for (let c = 1; c <= info.chaps; c++) {
    _g++;
    CUMULATIVE.push({ bookCode: code, localChap: c, global: _g });
  }
}
const TOTAL_CHAPS = _g;

function parseQuery(raw) {
  const trimmed = raw.trim();
  let rawQueryPart = "";
  let chapFilter = "";

  const inchapMatch = trimmed.match(/\binchap:\s*(.+)$/i);
  if (inchapMatch) {
    chapFilter = inchapMatch[1];
    rawQueryPart = trimmed.slice(0, inchapMatch.index).trim();
  } else {
    rawQueryPart = trimmed;
  }

  const keywords = extractAndKeywords(rawQueryPart);

  const targets = [];
  let targetSet = null;

  if (!chapFilter) {
    // no filter → every chapter of every book
    for (const [code, info] of Object.entries(BOOKS)) {
      for (let c = 1; c <= info.chaps; c++) {
        targets.push({ bookCode: code, chap: c });
      }
    }
  } else {
    targetSet = new Set();

    // ----- detect whether a book token is present -----
    const items = chapFilter.split(/[,;\s]+/).map(s => s.trim()).filter(Boolean);
    const hasBookToken = items.some(it => resolveBookCode(it.split(":")[0]) !== null);

    if (hasBookToken) {
      // book-specific style:  gen:1-10   or   psa:23,24   or   19:1-5
      for (const it of items) {
        const [bookPart, chapPart] = it.split(":");
        const code = resolveBookCode(bookPart);
        if (!code) continue;
        const maxC = BOOKS[code].chaps;
        const chaps = chapPart
          ? expandRangePart(chapPart, maxC)
          : Array.from({ length: maxC }, (_, i) => i + 1);
        for (const c of chaps) {
          if (c >= 1 && c <= maxC) {
            targets.push({ bookCode: code, chap: c });
            targetSet.add(`${code}:${c}`);
          }
        }
      }
    } else {
      // ----- bare numbers / ranges = GLOBAL chapter numbers -----
      const numbers = new Set();

      // single numbers and ranges
      const rangeRe = /(\d+)\s*-\s*(\d+)/g;
      let rm;
      let processed = chapFilter;
      while ((rm = rangeRe.exec(chapFilter)) !== null) {
        const a = parseInt(rm[1], 10);
        const b = parseInt(rm[2], 10);
        const start = Math.max(1, Math.min(a, b));
        const end   = Math.min(TOTAL_CHAPS, Math.max(a, b));
        for (let n = start; n <= end; n++) numbers.add(n);
        processed = processed.replace(rm[0], "");
      }
      // remaining bare numbers
      const numRe = /\d+/g;
      let nm;
      while ((nm = numRe.exec(processed)) !== null) {
        const n = parseInt(nm[0], 10);
        if (n >= 1 && n <= TOTAL_CHAPS) numbers.add(n);
      }

      for (const g of [...numbers].sort((a, b) => a - b)) {
        const entry = CUMULATIVE[g - 1];
        if (entry) {
          targets.push({ bookCode: entry.bookCode, chap: entry.localChap });
          targetSet.add(`${entry.bookCode}:${entry.localChap}`);
        }
      }
    }
  }

  return { keywords, targets, targetSet };
}




 
  function matchesAllKeywords(text, needles) {
    const hay = text.toLowerCase();
    for (let i = 0; i < needles.length; i++) {
      if (!hay.includes(needles[i])) return false;
    }
    return true;
  }

  function extractVerseLinesFromHtml(htmlText, bookCode, chap) {
    const doc = new DOMParser().parseFromString(htmlText, "text/html");
    const body = doc.getElementById("textBody") || doc.body;
    if (!body) return [];

    const info = BOOKS[bookCode] || { en3: bookCode, zh4: "" };
    const lines = [];
    const spans = body.querySelectorAll("span.verse");

    spans.forEach((span) => {
      const vNum = (span.getAttribute("id") || span.textContent || "").trim();
      let buf = "";
      let cur = span.nextSibling;
      while (cur) {
        if (cur.nodeType === 1) {
          const tag = cur.tagName.toLowerCase();
          if (tag === "span" && cur.classList.contains("verse")) break;
          if (tag === "br") break;
          buf += " " + (cur.textContent || "");
        } else if (cur.nodeType === 3) {
          buf += cur.textContent || "";
        }
        cur = cur.nextSibling;
      }
      const cleanLine = buf.replace(/\s+/g, " ").trim();
      if (cleanLine) {
        lines.push({
          b: bookCode,
          c: chap,
          v: vNum,
          r: `${info.en3}${info.zh4} ${chap}:${vNum}`,
          u: `${bookCode}/${chap}-ce.htm#${encodeURIComponent(vNum)}`,
          t: cleanLine
        });
      }
    });

    return lines;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function matchesAllKeywords(text, needles) {
    const hay = text.toLowerCase();
    for (let i = 0; i < needles.length; i++) {
      if (!hay.includes(needles[i])) return false;
    }
    return true;
  }

  const form = document.getElementById("ce-search-form");
  const input = document.getElementById("ce-search-input");
  const clearBtn = document.getElementById("ce-search-clear");
  const statusEl = document.getElementById("ce-search-status");
  const resultsEl = document.getElementById("ce-search-results");

  if (!form || !input || !clearBtn || !statusEl || !resultsEl) return;


const HISTORY_KEY = "ce_search_history_v1";
  const MAX_HISTORY = 40;

  // Create dropdown container right under the search form/input
  const dropdownEl = document.createElement("div");
  dropdownEl.id = "ce-search-history-dropdown";
  dropdownEl.style.cssText = [
    "display: none;",
    "position: relative;",
    "z-index: 999;",
    "max-height: 240px;",
    "overflow-y: auto;",
    "border: 1px solid #bbb;",
    "border-top: none;",
    "background: #fff;",
    "box-shadow: 0 4px 10px rgba(0,0,0,0.12);",
    "font-size: 13px;"
  ].join("");
  form.insertAdjacentElement("afterend", dropdownEl);

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
    } catch (_) {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, MAX_HISTORY)));
    } catch (_) {
      // Ignore storage quota or privacy-mode errors
    }
  }

  function recordSearchHistory(query) {
    // Keep exact inner spaces; only skip empty/whitespace-only queries
    if (!query || !query.trim()) return;
    const current = loadHistory().filter((item) => item !== query);
    current.unshift(query);
    saveHistory(current.slice(0, MAX_HISTORY));
  }

  function hideHistoryDropdown() {
    dropdownEl.style.display = "none";
  }

  function renderHistoryDropdown(filterText = "") {
    const q = filterText.toLowerCase();
    const items = loadHistory().filter((item) => !q || item.toLowerCase().includes(q));

    dropdownEl.innerHTML = "";
    if (!items.length) {
      hideHistoryDropdown();
      return;
    }

    const frag = document.createDocumentFragment();
items.forEach((entry) => {
  const row = document.createElement("div");
  row.style.cssText = [
    "padding: 7px 10px;",
    "border-bottom: 1px solid #efefef;",
    "cursor: pointer;",
    "white-space: pre-wrap;",
    "word-break: break-word;"
  ].join("");
  row.textContent = entry;
  row.dataset.query = entry;          // easy to read later

  row.addEventListener("mouseenter", () => {
    // clear previous highlight
    if (highlightedHistoryRow && highlightedHistoryRow !== row) {
      highlightedHistoryRow.style.background = "#fff";
    }
    row.style.background = "#f0f4ff";
    highlightedHistoryRow = row;
  });

  row.addEventListener("mouseleave", () => {
    row.style.background = "#fff";
    if (highlightedHistoryRow === row) highlightedHistoryRow = null;
  });

  // keep the existing mousedown that fills the input
  row.addEventListener("mousedown", (ev) => {
    ev.preventDefault();
    input.value = entry;
    hideHistoryDropdown();
    input.focus();
  });

  frag.appendChild(row);
});

    dropdownEl.appendChild(frag);
    dropdownEl.style.display = "block";
  }


document.addEventListener("keydown", (ev) => {
  // only act when the dropdown is visible and something is highlighted
  if (dropdownEl.style.display === "none") return;
  if (!highlightedHistoryRow) return;
  if (ev.key !== "Delete" && ev.key !== "Backspace") return;

  ev.preventDefault();
  ev.stopPropagation();

  const queryToRemove = highlightedHistoryRow.dataset.query;
  if (!queryToRemove) return;

  // remove from storage
  const current = loadHistory().filter((item) => item !== queryToRemove);
  saveHistory(current);

  // re-render the dropdown (keeps the current filter text)
  renderHistoryDropdown(input.value);

  // clear highlight pointer (render creates fresh rows)
  highlightedHistoryRow = null;
});




  input.addEventListener("focus", () => {
    renderHistoryDropdown(input.value);
  });

  input.addEventListener("input", () => {
    renderHistoryDropdown(input.value);
  });

  document.addEventListener("click", (ev) => {
    if (!dropdownEl.contains(ev.target) && ev.target !== input) {
      hideHistoryDropdown();
    }
  });




  clearBtn.addEventListener("click", () => {
    input.value = "";
    statusEl.textContent = "";
    resultsEl.innerHTML = "";
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { keywords, targets, targetSet } = parseQuery(input.value);
    if (!keywords.length) {
      statusEl.textContent = "Enter search text first.";
      return;
    }

    recordSearchHistory(input.value);
    hideHistoryDropdown();

    const inBible = document.getElementById("ce-search-in-bible");
    const inNotes = document.getElementById("ce-search-in-notes");
    const doBible = !inBible || inBible.checked;
    const doNotes = inNotes && inNotes.checked;

    const needles = keywords.map((k) => k.toLowerCase());
    const matches = [];
    const noteMatches = [];

    if (doBible) {
      const bigData = window.BIBLE_DATA;
      if (Array.isArray(bigData) && bigData.length > 0) {
        statusEl.textContent = `Searching prebuilt index (${bigData.length} verses) with ${keywords.length} AND term(s)...`;
        resultsEl.innerHTML = "";

        for (let i = 0; i < bigData.length; i++) {
          const row = bigData[i];
          if (!row || typeof row.t !== "string") continue;
          const chapNum = parseInt(row.c, 10);
          if (targetSet && !targetSet.has(`${row.b}:${isNaN(chapNum) ? row.c : chapNum}`)) {
            continue;
          }
          if (matchesAllKeywords(row.t, needles)) {
            matches.push(row);
          }
        }
      } else {
        statusEl.textContent = `Searching ${targets.length} chapter file(s) with ${keywords.length} AND term(s)...`;
        resultsEl.innerHTML = "";

        const concurrency = 12;
        let idx = 0;

        async function worker() {
          while (idx < targets.length) {
            const t = targets[idx++];
            const url = `${t.bookCode}/${t.chap}-ce.htm`;
            try {
              const resp = await fetch(url);
              if (!resp.ok) continue;
              const html = await resp.text();
              const verses = extractVerseLinesFromHtml(html, t.bookCode, t.chap);
              for (const v of verses) {
                if (matchesAllKeywords(v.t, needles)) {
                  matches.push(v);
                }
              }
            } catch (_) {}
          }
        }

        await Promise.all(Array.from({ length: concurrency }, worker));
      }
    } else {
      resultsEl.innerHTML = "";
    }

    if (doNotes && typeof window.ceSearchNotes === "function") {
      const hits = window.ceSearchNotes(keywords);
      noteMatches.push(...hits);
    }

    const total = matches.length + noteMatches.length;
    statusEl.textContent = `Found ${matches.length} bible match(es)` +
      (doNotes ? ` and ${noteMatches.length} note match(es)` : "") + ".";

    if (!total) return;

    const highlightRe = new RegExp("(" + keywords.map(escapeRegExp).join("|") + ")", "gi");
    const frag = document.createDocumentFragment();

    // bible results
    matches.slice(0, 200).forEach((m) => {
      const row = document.createElement("div");
      row.style.cssText = "padding: 6px 4px; border-bottom: 1px solid #e5e5e5; font-size: 13px;";
      const highlighted = escapeHtml(m.t).replace(
        highlightRe,
        (hit) => `<mark>${escapeHtml(hit)}</mark>`
      );
      row.innerHTML = `<a href="${escapeHtml(m.u)}" style="font-weight: bold; text-decoration: none;">[${escapeHtml(m.r)}]</a> ${highlighted}`;

      // add like/unlike/edit controls if available
      if (typeof window.ceMakeVerseControls === "function") {
        const book = m.b || "01";
        const chap = String(m.c || "1");
        const verse = String(m.v || "");
        const ctrl = window.ceMakeVerseControls(book, chap, verse, m.t || "", row);
        row.appendChild(ctrl);
      }

      frag.appendChild(row);
    });

    // note results (with highlight)
    noteMatches.slice(0, 200).forEach((n) => {
      const row = document.createElement("div");
      row.style.cssText = "padding: 6px 4px; border-bottom: 1px solid #e5e5e5; font-size: 13px; background:#f0fff0;";
      const highlighted = escapeHtml(n.text).replace(
        highlightRe,
        (hit) => `<mark>${escapeHtml(hit)}</mark>`
      );
      const { book, chap, verse } = (function() {
        const parts = (n.key || "").split(":");
        return { book: parts[0] || "01", chap: parts[1] || "1", verse: parts[2] || "" };
      })();
      const href = `${book}/${chap}-ce.htm#${encodeURIComponent(verse)}`;
      row.innerHTML = `<a href="${escapeHtml(href)}" style="font-weight:bold; text-decoration:none;">[Note ${escapeHtml(n.ref)}]</a> ${highlighted} <span style="color:#888;font-size:11px;">(${new Date(n.ts).toLocaleString()})</span>`;

      if (typeof window.ceMakeVerseControls === "function") {
        const ctrl = window.ceMakeVerseControls(book, chap, verse, n.text || "", row);
        row.appendChild(ctrl);
      }

      frag.appendChild(row);
    });

    resultsEl.appendChild(frag);
    if (total > 200) {
      const note = document.createElement("div");
      note.style.cssText = "padding: 6px 4px; color: #666; font-size: 12px;";
      note.textContent = `Showing first 200 of ${total} matches.`;
      resultsEl.appendChild(note);
    }
  });
})();