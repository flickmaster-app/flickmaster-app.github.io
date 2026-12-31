// A shared playlist (list.html): the app packs it into the link, after #. Anyone can make such a link, so nothing in it is trusted: it's shown as plain text, with pictures from TMDB only.
(() => {
  const $ = (id) => document.getElementById(id), MOST = 4e6, FIRST = 60;
  const text = (v, most) => typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, most) : "";
  const picture = (v, size) => { const m = /^https:\/\/image\.tmdb\.org\/t\/p\/\w+(\/\w+\.(?:jpg|png|webp))$/.exec(v || ""); return m && "https://image.tmdb.org/t/p/" + size + m[1]; };
  const make = (tag, says) => { const e = document.createElement(tag); if (says) e.textContent = says; return e; };

  async function unpack(packed) {
    const bytes = Uint8Array.from(atob(packed.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")).getReader();
    const parts = []; let size = 0;
    for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > MOST) throw new Error("too big"); parts.push(value); }
    const list = JSON.parse(await new Blob(parts).text());
    if (list.format !== "movieapp-playlist" || !Array.isArray(list.items)) throw new Error("not a list");
    return list;
  }

  function tile(t) {
    const li = make("li"), cover = make("div"), name = text(t.title, 120) || "Untitled";
    cover.className = "cover"; const under = make("span", name); under.setAttribute("aria-hidden", "true"); cover.append(under);
    const from = picture(t.poster, "w342");
    if (from) { const img = make("img"); img.alt = ""; img.loading = "lazy"; img.onerror = () => img.remove(); img.src = from; cover.append(img); }
    li.append(cover, make("b", name));
    const small = [Number.isInteger(t.year) ? t.year : "", t.type === "series" ? "Series" : ""].filter(Boolean).join(" · ");
    if (small) li.append(make("small", small));
    return li;
  }

  let turn = 0;
  async function show() {
    const mine = ++turn, packed = (/^#([\w-]+)/.exec(location.hash) || [])[1], android = /Android/i.test(navigator.userAgent);
    $("titles").replaceChildren(); $("all").hidden = $("open").hidden = $("behind").hidden = $("hint").hidden = $("new").hidden = true; $("name").textContent = "A playlist for you";
    if (!packed) { $("about").textContent = "There's no list in this link. Part of it may be missing: ask for it again."; return; }
    $("open").href = "movieapp://playlist?d=" + packed;
    let list;
    try { list = await unpack(packed); } catch (e) {
      if (mine !== turn) return;
      const old = typeof DecompressionStream === "undefined";
      $("about").textContent = old ? "This browser is too old to show the list, but the app can open it." : "This link is damaged. Part of it may be missing: ask for it again.";
      $("open").hidden = !old || !android; return;
    }
    if (mine !== turn) return;
    const items = list.items.filter((t) => t && typeof t === "object");
    const name = text(list.name, 80) || "A playlist for you";
    $("name").textContent = name; document.title = name + ": FlickMaster";
    $("about").textContent = "A playlist with " + (items.length === 1 ? "1 title" : items.length + " titles") + ", shared with you." + (android ? "" : " To add it, open this link on your Android phone.");
    $("open").hidden = !android; $("app").classList.toggle("quiet", android); $("new").hidden = false;
    const wide = items.map((t) => picture(t.backdrop, "w1280")).find(Boolean);
    if (wide) { $("behind").src = wide; $("behind").hidden = false; }
    $("titles").append(...items.slice(0, FIRST).map(tile));
    if (items.length > FIRST) { $("all").textContent = "Show all " + items.length; $("all").hidden = false; $("all").onclick = () => { $("all").hidden = true; $("titles").append(...items.slice(FIRST).map(tile)); }; }
  }

  // Without the app nothing happens at all when it's tapped: then say so.
  $("open").addEventListener("click", () => {
    let left = false; const gone = () => { left = true; };
    addEventListener("blur", gone); document.addEventListener("visibilitychange", gone);
    $("hint").hidden = true;
    setTimeout(() => { removeEventListener("blur", gone); document.removeEventListener("visibilitychange", gone); if (!left) { $("hint").textContent = "Nothing opened? Get the app first, then come back and tap this again."; $("hint").hidden = false; } }, 1800);
  });
  addEventListener("hashchange", show);
  show();
})();
