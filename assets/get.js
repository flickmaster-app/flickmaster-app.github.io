// Add-ons in a link (get.html): the app packs them after #. Anyone can make such a link, so nothing in it is trusted: names are shown as plain text, and only the app installs anything.
(() => {
  const $ = (id) => document.getElementById(id), MOST = 4e6;
  const text = (v, most) => typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, most) : "";
  const make = (tag, says) => { const e = document.createElement(tag); if (says) e.textContent = says; return e; };
  const kinds = { stream: "Video source", live: "Live TV", catalog: "Catalogue", subtitles: "Subtitles", ratings: "Ratings", parents_guide: "Parents guide", meta: "Title details", addon_catalog: "Finds add-ons" };

  async function unpack(packed) {
    const bytes = Uint8Array.from(atob(packed.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")).getReader();
    const parts = []; let size = 0;
    for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > MOST) throw new Error("too big"); parts.push(value); }
    const sent = JSON.parse(await new Blob(parts).text());
    if (sent.format !== "movieapp-addons" || !Array.isArray(sent.addons)) throw new Error("not add-ons");
    return sent;
  }

  function row(a) {
    const li = make("li"), name = text(a.name, 80) || "An add-on", icon = make("i", [...name][0].toUpperCase());
    icon.setAttribute("aria-hidden", "true");
    const kind = (Array.isArray(a.does) ? a.does : []).map((d) => Object.hasOwn(kinds, d) ? kinds[d] : "").find(Boolean) || "Add-on", by = text(a.author, 60);
    li.append(icon, make("b", name), make("small", kind + (by ? ", by " + by : "")));
    return li;
  }

  let turn = 0;
  async function show() {
    const mine = ++turn, packed = (/^#([\w-]+)/.exec(location.hash) || [])[1], android = /Android/i.test(navigator.userAgent);
    $("addons").replaceChildren(); $("sent").hidden = $("open").hidden = $("wrong").hidden = $("hint").hidden = true; $("how").hidden = $("trust").hidden = false; $("main").classList.remove("sent");
    if (!packed) return;
    $("open").href = "movieapp://get?d=" + packed;
    let sent;
    try { sent = await unpack(packed); } catch (e) {
      if (mine !== turn) return;
      const old = typeof DecompressionStream === "undefined";
      $("title").textContent = old ? "You've also been sent add-ons" : "The add-ons didn't make it";
      $("wrong").textContent = old ? "This browser is too old to show them, but the app can open them." : "Part of this link is missing or damaged. Ask for the add-ons as a file instead.";
      $("wrong").hidden = false; $("sent").hidden = false; $("open").hidden = $("how").hidden = !old || !android; $("trust").hidden = !old; return;
    }
    if (mine !== turn) return;
    const list = sent.addons.filter((a) => a && typeof a === "object").slice(0, 100), one = list.length === 1;
    if (!list.length) return;
    // Sent without the app, the add-ons come first and getting it second.
    const also = sent.app === true;
    $("main").classList.toggle("sent", !also); $("open").classList.toggle("quiet", also); $("app").classList.toggle("quiet", !also);
    $("title").textContent = also ? (one ? "You've also been sent this add-on" : "You've also been sent these add-ons") : (one ? "You've been sent this add-on" : "You've been sent these add-ons");
    $("hello").firstChild.textContent = also ? "Welcome to " : "New to "; $("hello").lastChild.textContent = also ? "" : "?"; $("taste").hidden = !also;
    $("how").textContent = !android ? "To add " + (one ? "it" : "them") + ", open this link on your Android phone." : also ? "Get the app first, then come back here and tap this." : "You need FlickMaster 0.1.126 or newer.";
    $("addons").append(...list.map((a) => row(a))); $("open").hidden = !android; $("sent").hidden = false;
  }

  // Without the app nothing happens at all when it's tapped: then say so.
  $("open").addEventListener("click", () => {
    let left = false; const gone = () => { left = true; };
    addEventListener("blur", gone); document.addEventListener("visibilitychange", gone);
    $("hint").hidden = true;
    setTimeout(() => { removeEventListener("blur", gone); document.removeEventListener("visibilitychange", gone); if (!left) { $("hint").textContent = "Nothing opened? Get the app or its newest version first, then come back and tap this again."; $("hint").hidden = false; } }, 1800);
  });
  addEventListener("hashchange", show);
  show();
})();
