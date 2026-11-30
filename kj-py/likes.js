(function () {
  "use strict";

  const STORAGE_KEY = "ce_likes_v1";
  const PAGE_SIZE = 200;

  // ---------- storage helpers ----------
  function loadAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveAll(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function makeKey(book, chap, verse) {
    return `${book}:${chap}:${verse}`;
  }

  function parseKey(key) {
    const [b, c, v] = key.split(":");
    return { book: b, chap: parseInt(c, 10), verse: v };
  }

  function ensureEntry(all, key, ref) {
    if (!all[key]) {
      all[key] = { liked: false, unliked: false, ts: Date.now(), ref: ref || "", notes: [] };
    }
    if (!Array.isArray(all[key].notes)) all[key].notes = [];
    if (typeof all[key].liked !== "boolean") all[key].liked = false;
    if (typeof all[key].unliked !== "boolean") all[key].unliked = false;
    return all[key];
  }

  // ---------- chapter page (xxxx-ce.htm) ----------
  function isChapterPage() {
    return /\/\d{2}\/\d+-ce\.htm$/i.test(location.pathname) ||
           /\d+-ce\.htm$/i.test(location.pathname);
  }

  function getBookCodeFromPath() {
    const m = location.pathname.match(/(\d{2})\/\d+-ce\.htm/i);
    return m ? m[1] : "01";
  }

  function getChapFromPath() {
    const m = location.pathname.match(/(\d+)-ce\.htm/i);
    return m ? m[1] : "1";
  }

  function buildRef(book, chap, verse) {
    return `${book} ${chap}:${verse}`;
  }

  function injectButtons() {
    if (!isChapterPage()) return;

    const book = getBookCodeFromPath();
    const chap = getChapFromPath();
    const body = document.getElementById("textBody") || document.body;
    const verseSpans = body.querySelectorAll("span.verse");

    verseSpans.forEach((span) => {
      const verseId = (span.getAttribute("id") || span.textContent || "").trim();
      if (!verseId) return;

      let text = "";
      let node = span.nextSibling;
      while (node) {
        if (node.nodeType === 1 && node.tagName === "SPAN" && node.classList.contains("verse")) break;
        if (node.nodeType === 1 && node.tagName === "BR") break;
        text += node.textContent || "";
        node = node.nextSibling;
      }
      text = text.replace(/\s+/g, " ").trim();

      const key = makeKey(book, chap, verseId);
      const data = loadAll();
      const entry = data[key] || {};
      const liked = !!entry.liked;
      const unliked = !!entry.unliked;

      const ctrl = document.createElement("span");
      ctrl.className = "ce-like-ctrl";
      ctrl.style.cssText = "display:inline-block; margin-right:6px; white-space:nowrap; vertical-align:middle;";

      const likeBtn = document.createElement("button");
      likeBtn.textContent = liked ? "♥" : "♡";
      likeBtn.title = "Toggle like";
      likeBtn.style.cssText = "margin:0 2px; padding:1px 5px; font-size:12px; cursor:pointer;";

      const unlikeBtn = document.createElement("button");
      unlikeBtn.textContent = unliked ? "✖" : "✕";
      unlikeBtn.title = "Toggle unlike";
      unlikeBtn.style.cssText = "margin:0 2px; padding:1px 5px; font-size:12px; cursor:pointer;";

      const editBtn = document.createElement("button");
      editBtn.textContent = "✎";
      editBtn.title = "Add / edit notes";
      editBtn.style.cssText = "margin:0 2px; padding:1px 5px; font-size:12px; cursor:pointer;";

      likeBtn.onclick = () => {
        const all = loadAll();
        const e = ensureEntry(all, key, buildRef(book, chap, verseId));
        e.liked = !e.liked;
        e.ts = Date.now();
        if (e.liked && !e.notes.length && text) {
          e.notes.push({ text: text, ts: Date.now() });
        }
        saveAll(all);
        likeBtn.textContent = e.liked ? "♥" : "♡";
      };

      unlikeBtn.onclick = () => {
        const all = loadAll();
        const e = ensureEntry(all, key, buildRef(book, chap, verseId));
        e.unliked = !e.unliked;
        e.ts = Date.now();
        saveAll(all);
        unlikeBtn.textContent = e.unliked ? "✖" : "✕";
      };

      editBtn.onclick = () => openNotesEditor(key, buildRef(book, chap, verseId), text, span);

      ctrl.appendChild(likeBtn);
      ctrl.appendChild(unlikeBtn);
      ctrl.appendChild(editBtn);

      span.parentNode.insertBefore(ctrl, span);
    });
  }

  function openNotesEditor(key, ref, defaultText, afterNode) {
    const existing = document.getElementById("ce-inline-edit");
    if (existing) existing.remove();

    const all = loadAll();
    const entry = ensureEntry(all, key, ref);
    const notes = entry.notes.slice();

    const wrap = document.createElement("div");
    wrap.id = "ce-inline-edit";
    wrap.style.cssText = "margin:6px 0 10px 20px; padding:8px; border:1px solid #ccc; background:#fff; display:inline-block; max-width:520px;";

    const list = document.createElement("div");
    list.style.marginBottom = "6px";

    function renderNotes() {
      list.innerHTML = "";
      notes.forEach((n, i) => {
        const row = document.createElement("div");
        row.style.cssText = "margin:3px 0; font-size:12px; background:#f5f5f5; padding:3px;";
        row.textContent = n.text + "  (" + new Date(n.ts).toLocaleString() + ")";
        const del = document.createElement("button");
        del.textContent = "×";
        del.style.marginLeft = "6px";
        del.onclick = () => {
          notes.splice(i, 1);
          renderNotes();
        };
        row.appendChild(del);
        list.appendChild(row);
      });
    }
    renderNotes();

    const ta = document.createElement("textarea");
    ta.placeholder = "Add a new note…";
    ta.value = "";
    ta.style.cssText = "width:100%; height:60px; font-size:13px; resize:both; margin-top:4px;";

    const addBtn = document.createElement("button");
    addBtn.textContent = "Add note";
    addBtn.style.marginRight = "6px";
    addBtn.onclick = () => {
      const t = ta.value.trim();
      if (!t) return;
      notes.push({ text: t, ts: Date.now() });
      ta.value = "";
      renderNotes();
    };

    const save = document.createElement("button");
    save.textContent = "Save all";
    save.style.marginRight = "6px";
    const cancel = document.createElement("button");
    cancel.textContent = "Cancel";

    save.onclick = () => {
      const all2 = loadAll();
      const e = ensureEntry(all2, key, ref);
      e.notes = notes;
      e.ts = Date.now();
      saveAll(all2);
      wrap.remove();
    };
    cancel.onclick = () => wrap.remove();

    wrap.appendChild(document.createTextNode("Notes for " + ref));
    wrap.appendChild(list);
    wrap.appendChild(ta);
    wrap.appendChild(document.createElement("br"));
    wrap.appendChild(addBtn);
    wrap.appendChild(save);
    wrap.appendChild(cancel);

    afterNode.parentNode.insertBefore(wrap, afterNode.nextSibling);
  }

  // ---------- index.htm likes viewer ----------
  function setupLikesViewer() {
    const searchBox = document.getElementById("ce-search-box");
    if (!searchBox) return;

    const form = searchBox.querySelector("form");
    if (!form) return;

    // persistent checkboxes
    const cbBible = document.createElement("label");
    cbBible.style.cssText = "margin-left:10px; font-size:13px; white-space:nowrap;";
    cbBible.innerHTML = '<input type="checkbox" id="ce-search-in-bible" checked> in bible';
    const cbNotes = document.createElement("label");
    cbNotes.style.cssText = "margin-left:8px; font-size:13px; white-space:nowrap;";
    cbNotes.innerHTML = '<input type="checkbox" id="ce-search-in-notes"> in usernotes';

    // restore state
    try {
      const savedBible = localStorage.getItem("ce_search_in_bible");
      const savedNotes = localStorage.getItem("ce_search_in_notes");
      if (savedBible !== null) cbBible.querySelector("input").checked = savedBible === "1";
      if (savedNotes !== null) cbNotes.querySelector("input").checked = savedNotes === "1";
    } catch (e) {}

    cbBible.querySelector("input").addEventListener("change", (e) => {
      try { localStorage.setItem("ce_search_in_bible", e.target.checked ? "1" : "0"); } catch (err) {}
    });
    cbNotes.querySelector("input").addEventListener("change", (e) => {
      try { localStorage.setItem("ce_search_in_notes", e.target.checked ? "1" : "0"); } catch (err) {}
    });

    form.appendChild(cbBible);
    form.appendChild(cbNotes);

    const btnNotes = document.createElement("button");
    btnNotes.textContent = "Show usernotes";
    btnNotes.type = "button";
    btnNotes.style.cssText = "margin-left:8px; padding:6px 14px; cursor:pointer;";
    btnNotes.onclick = () => showPane("notes");
    form.appendChild(btnNotes);

    const btnLikes = document.createElement("button");
    btnLikes.textContent = "Show likes";
    btnLikes.type = "button";
    btnLikes.style.cssText = "margin-left:6px; padding:6px 14px; cursor:pointer;";
    btnLikes.onclick = () => showPane("likes");
    form.appendChild(btnLikes);

    const btnUnlikes = document.createElement("button");
    btnUnlikes.textContent = "Show unlikes";
    btnUnlikes.type = "button";
    btnUnlikes.style.cssText = "margin-left:6px; padding:6px 14px; cursor:pointer;";
    btnUnlikes.onclick = () => showPane("unlikes");
    form.appendChild(btnUnlikes);

    const exp = document.createElement("button");
    exp.textContent = "Export";
    exp.type = "button";
    exp.style.cssText = "margin-left:6px; padding:6px 10px; cursor:pointer;";
    exp.onclick = exportData;
    form.appendChild(exp);

    const imp = document.createElement("button");
    imp.textContent = "Import";
    imp.type = "button";
    imp.style.cssText = "margin-left:6px; padding:6px 10px; cursor:pointer;";
    imp.onclick = () => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "application/json,.json";
      input.onchange = () => {
        const f = input.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const incoming = JSON.parse(reader.result);
            if (!incoming || typeof incoming !== "object") {
              alert("Invalid JSON file.");
              return;
            }
            const current = loadAll();
            // Merge: for each key in the file, update/add, keep other local keys
            for (const key of Object.keys(incoming)) {
              const inc = incoming[key];
              if (!inc || typeof inc !== "object") continue;
              if (!current[key]) {
                current[key] = inc;
              } else {
                const loc = current[key];
                if (typeof inc.liked === "boolean") loc.liked = inc.liked;
                if (typeof inc.unliked === "boolean") loc.unliked = inc.unliked;
                loc.ts = Math.max(loc.ts || 0, inc.ts || 0);
                if (inc.ref) loc.ref = inc.ref;
                if (!Array.isArray(loc.notes)) loc.notes = [];
                if (Array.isArray(inc.notes)) {
                  for (const n of inc.notes) {
                    if (!n || !n.text) continue;
                    const dup = loc.notes.some(existing =>
                      existing.text === n.text && existing.ts === n.ts
                    );
                    if (!dup) loc.notes.push(n);
                  }
                }
              }
            }
            saveAll(current);
            alert("Imported and merged successfully.");
            if (document.getElementById("ce-likes-pane") &&
                document.getElementById("ce-likes-pane").style.display !== "none") {
              renderLikesPage(0);
            }
          } catch (e) {
            alert("Invalid JSON file.");
          }
        };
        reader.readAsText(f);
      };
      input.click();
    };
    form.appendChild(imp);

    const pane = document.createElement("div");
    pane.id = "ce-likes-pane";
    pane.style.cssText = "display:none; margin-top:12px; padding:10px; border:1px solid #ccc; background:#f9f9f9; max-height:520px; overflow-y:auto;";
    searchBox.appendChild(pane);
  }

  function exportData() {
    const data = loadAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "bible-likes-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  let currentPage = 0;
  let currentMode = "notes"; // "notes" | "likes" | "unlikes"

  function showPane(mode) {
    currentMode = mode;
    const pane = document.getElementById("ce-likes-pane");
    if (!pane) return;
    pane.style.display = "block";
    renderLikesPage(0);
  }

  function getSortedItems() {
    const all = loadAll();
    return Object.keys(all)
      .filter(k => {
        const e = all[k];
        if (!e) return false;
        if (currentMode === "likes") return !!e.liked;
        if (currentMode === "unlikes") return !!e.unliked;
        // notes
        return Array.isArray(e.notes) && e.notes.length > 0;
      })
      .map(k => ({ key: k, ...all[k] }))
      .sort((a, b) => {
        const pa = parseKey(a.key);
        const pb = parseKey(b.key);
        if (pa.book !== pb.book) return pa.book.localeCompare(pb.book);
        if (pa.chap !== pb.chap) return pa.chap - pb.chap;
        return (parseInt(pa.verse, 10) || 0) - (parseInt(pb.verse, 10) || 0);
      });
  }

  function renderLikesPage(page) {
    const pane = document.getElementById("ce-likes-pane");
    if (!pane) return;

    const items = getSortedItems();
    const total = items.length;
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    currentPage = Math.max(0, Math.min(page, pages - 1));

    const start = currentPage * PAGE_SIZE;
    const slice = items.slice(start, start + PAGE_SIZE);

    pane.innerHTML = "";

    const header = document.createElement("div");
    header.style.cssText = "margin-bottom:8px; font-size:13px;";
    const modeLabel = currentMode === "likes" ? "Likes" :
                      currentMode === "unlikes" ? "Unlikes" : "User notes";
    header.innerHTML = `${modeLabel}: ${total} &nbsp; | &nbsp; Page ${currentPage + 1} / ${pages}`;
    pane.appendChild(header);

    const nav = document.createElement("div");
    nav.style.marginBottom = "8px";
    if (currentPage > 0) {
      const prev = document.createElement("button");
      prev.textContent = "← Prev";
      prev.onclick = () => renderLikesPage(currentPage - 1);
      nav.appendChild(prev);
    }
    if (currentPage < pages - 1) {
      const next = document.createElement("button");
      next.textContent = "Next →";
      next.style.marginLeft = "6px";
      next.onclick = () => renderLikesPage(currentPage + 1);
      nav.appendChild(next);
    }
    const gotoLabel = document.createElement("span");
    gotoLabel.style.marginLeft = "12px";
    gotoLabel.textContent = "go to page ";
    const gotoInput = document.createElement("input");
    gotoInput.type = "number";
    gotoInput.min = "1";
    gotoInput.max = String(pages);
    gotoInput.value = String(currentPage + 1);
    gotoInput.style.cssText = "width:50px; margin:0 4px;";
    const gotoBtn = document.createElement("button");
    gotoBtn.textContent = "Go";
    gotoBtn.onclick = () => {
      const p = parseInt(gotoInput.value, 10);
      if (!isNaN(p) && p >= 1 && p <= pages) renderLikesPage(p - 1);
    };
    nav.appendChild(gotoLabel);
    nav.appendChild(gotoInput);
    nav.appendChild(gotoBtn);
    pane.appendChild(nav);

    slice.forEach((item) => {
      const row = document.createElement("div");
      row.style.cssText = "padding:6px 4px; border-bottom:1px solid #e5e5e5; font-size:13px;";

      const { book, chap, verse } = parseKey(item.key);
      const href = `${book}/${chap}-ce.htm#${encodeURIComponent(verse)}`;

      const refLink = document.createElement("a");
      refLink.href = href;
      refLink.style.cssText = "font-weight:bold; text-decoration:none; margin-right:6px;";
      refLink.textContent = `[${item.ref || item.key}]`;
      row.appendChild(refLink);

      const ts = document.createElement("span");
      ts.style.color = "#888";
      ts.style.fontSize = "11px";
      ts.textContent = new Date(item.ts).toLocaleString() + "  ";
      row.appendChild(ts);

      const notesDiv = document.createElement("div");
      notesDiv.style.marginLeft = "12px";
      (item.notes || []).forEach((n) => {
        const nd = document.createElement("div");
        nd.style.cssText = "margin:2px 0; font-size:12px;";
        nd.textContent = "• " + n.text;
        notesDiv.appendChild(nd);
      });
      row.appendChild(notesDiv);

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit notes";
      editBtn.style.cssText = "margin-left:8px; font-size:11px; padding:1px 6px;";
      editBtn.onclick = () => {
        const dummy = document.createElement("span");
        row.appendChild(dummy);
        openNotesEditor(item.key, item.ref, "", dummy);
        const observer = new MutationObserver(() => {
          if (!document.getElementById("ce-inline-edit")) {
            observer.disconnect();
            renderLikesPage(currentPage);
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
      };
      row.appendChild(editBtn);

      pane.appendChild(row);
    });
  }

  // expose controls for search results
  window.ceMakeVerseControls = function (book, chap, verse, defaultText, container) {
    const key = makeKey(book, chap, verse);
    const all = loadAll();
    const entry = all[key] || {};
    const liked = !!entry.liked;
    const unliked = !!entry.unliked;

    const ctrl = document.createElement("span");
    ctrl.style.cssText = "display:inline-block; margin-left:8px; white-space:nowrap;";

    const likeBtn = document.createElement("button");
    likeBtn.textContent = liked ? "♥" : "♡";
    likeBtn.title = "Toggle like";
    likeBtn.style.cssText = "margin:0 2px; padding:1px 5px; font-size:11px; cursor:pointer;";

    const unlikeBtn = document.createElement("button");
    unlikeBtn.textContent = unliked ? "✖" : "✕";
    unlikeBtn.title = "Toggle unlike";
    unlikeBtn.style.cssText = "margin:0 2px; padding:1px 5px; font-size:11px; cursor:pointer;";

    const editBtn = document.createElement("button");
    editBtn.textContent = "✎";
    editBtn.title = "Edit notes";
    editBtn.style.cssText = "margin:0 2px; padding:1px 5px; font-size:11px; cursor:pointer;";

    likeBtn.onclick = () => {
      const a = loadAll();
      const e = ensureEntry(a, key, `${book} ${chap}:${verse}`);
      e.liked = !e.liked;
      e.ts = Date.now();
      if (e.liked && !e.notes.length && defaultText) {
        e.notes.push({ text: defaultText, ts: Date.now() });
      }
      saveAll(a);
      likeBtn.textContent = e.liked ? "♥" : "♡";
    };

    unlikeBtn.onclick = () => {
      const a = loadAll();
      const e = ensureEntry(a, key, `${book} ${chap}:${verse}`);
      e.unliked = !e.unliked;
      e.ts = Date.now();
      saveAll(a);
      unlikeBtn.textContent = e.unliked ? "✖" : "✕";
    };

    editBtn.onclick = () => openNotesEditor(key, `${book} ${chap}:${verse}`, defaultText || "", container);

    ctrl.appendChild(likeBtn);
    ctrl.appendChild(unlikeBtn);
    ctrl.appendChild(editBtn);
    return ctrl;
  };

  // expose for search_data.js
  window.ceSearchNotes = function (keywords) {
    if (!keywords || !keywords.length) return [];
    const all = loadAll();
    const needles = keywords.map(k => k.toLowerCase());
    const hits = [];
    for (const key of Object.keys(all)) {
      const e = all[key];
      if (!e || !Array.isArray(e.notes)) continue;
      for (const n of e.notes) {
        if (!n || !n.text) continue;
        const hay = n.text.toLowerCase();
        if (needles.every(nd => hay.includes(nd))) {
          hits.push({
            key,
            ref: e.ref || key,
            text: n.text,
            ts: n.ts || e.ts
          });
        }
      }
    }
    return hits;
  };

  // ---------- boot ----------
  function boot() {
    injectButtons();
    setupLikesViewer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
