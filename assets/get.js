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
    const mine = ++turn, packed = (/^#([\w-]+)/.exec(location.hash) || [])[1], android = /Android/i.test(navigator.userAgent), all = $("all").classList, where = android ? "" : " It's for Android phones and TVs.";
    $("addons").replaceChildren(); for (const id of ["sent", "wrong", "second", "hint", "trust"]) $(id).hidden = true;
    $("welcome").hidden = false; all.remove("two-steps"); $("get").textContent = "Get the app." + where; $("no-phone").hidden = $("iphone").hidden = android; $("tv-add-ons").hidden = true; $("open").hidden = false;
    if (!packed) return;
    $("open").href = "movieapp://get?d=" + packed;
    let sent;
    try { sent = await unpack(packed); } catch (e) {
      if (mine !== turn) return;
      const old = typeof DecompressionStream === "undefined";
      $("title").textContent = old ? "Add-ons were shared with you too" : "The add-ons didn't make it";
      $("wrong").textContent = old ? "This browser is too old to show them, but the app can open them." : "Part of this link is missing or damaged. Ask for the add-ons as a file instead.";
      $("wrong").hidden = $("sent").hidden = false;
      if (old) steps(android, false);
      return;
    }
    if (mine !== turn) return;
    const list = sent.addons.filter((a) => a && typeof a === "object").slice(0, 100), one = list.length === 1, also = sent.app === true;
    if (!list.length) return;
    $("title").textContent = (one ? "This add-on was " : `These ${list.length} add-ons were `) + "shared with you";
    // Sent without the app: they have it already, most likely.
    if (!also) $("get").textContent = "Get FlickMaster, if you don't have it yet." + where;
    $("welcome").hidden = !also;
    $("addons").append(...list.map(row));
    $("sent").hidden = $("trust").hidden = false;
    steps(android, one);
  }

  /** Only on Android can the app be opened from here. Elsewhere the same link has to be opened on the phone. */
  function steps(android, one) {
    $("all").classList.add("two-steps");
    $("open").textContent = one ? "Get this add-on" : "Get these add-ons"; $("open").hidden = $("else").hidden = !android;
    $("how").textContent = android ? "Once it's installed, come back here and tap this." : `Open this same link on your Android phone to get the add-on${one ? "" : "s"}. Only have a TV? See How to install.`;
    $("second").hidden = $("tv-add-ons").hidden = false;
  }
  // By hand: an address ending in #install would no longer hold the add-ons.
  for (const [link, to] of [["guide", "install"], ["again", "install"], ["jump", "no-phone"]]) $(link).addEventListener("click", (e) => { e.preventDefault(); $(to).scrollIntoView(); });
  // For browsers inside other apps, which open no apps themselves and show no address to copy.
  $("copy").addEventListener("click", async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(location.href); } catch (e) {
      const box = make("textarea"); box.value = location.href; document.body.append(box); box.select(); try { ok = document.execCommand("copy"); } catch (e2) { ok = false; } box.remove();
    }
    $("copy").textContent = ok ? "Copied" : "Copy it from the address bar"; setTimeout(() => { $("copy").textContent = "Copy the link"; }, 2500);
  });
  // Fades the end of the list while there's more of it. When even a short list can't fit (large text, a phone on its side), the page grows instead.
  const fades = () => { const l = $("addons"); l.classList.toggle("more", l.scrollHeight - l.scrollTop - l.clientHeight > 4); };
  const fit = () => { const all = $("all"), sent = $("sent"); all.classList.remove("tall"); all.classList.toggle("tall", all.scrollHeight > all.clientHeight + 1 || sent.scrollHeight > sent.clientHeight + 1); fades(); };
  $("addons").addEventListener("scroll", fades, { passive: true }); new ResizeObserver(fit).observe(document.documentElement); new MutationObserver(fit).observe($("all"), { childList: true, subtree: true });

  // Without the app nothing happens at all when it's tapped: then say so.
  $("open").addEventListener("click", () => {
    let left = false; const gone = () => { left = true; };
    addEventListener("blur", gone); document.addEventListener("visibilitychange", gone);
    $("hint").hidden = true;
    setTimeout(() => { removeEventListener("blur", gone); document.removeEventListener("visibilitychange", gone); if (!left) { $("hint").textContent = "Nothing opened? Make sure you have the newest version of the app."; $("hint").hidden = false; } }, 1800);
  });
  addEventListener("hashchange", show);
  show();
})();
