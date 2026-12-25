// One scene from the film Tears of Steel, run through the app's own sound code with each profile. Bars: its real loudness, in dB.
(() => {
  const DB = {"standard":[-34,-29,-27,-22,-25,-25,-23,-26,-26,-23,-23,-22,-26,-20,-22,-22,-28,-25,-30,-27,-31,-26,-29,-28,-31,-29,-30,-31,-31,-27,-27,-28,-28,-23,-22,-25,-23,-23,-27,-30,-30,-29,-29,-30,-28,-25,-26,-19,-24,-22,-20,-18,-17,-24,-22,-17,-19,-21,-17,-24,-28,-28,-28,-28,-29,-32,-32,-17,-10,-12,-15,-15,-14,-15,-14,-15,-16,-14,-16,-18,-18,-18,-17,-18,-17,-17,-16,-16,-16,-11,-11,-12,-13,-15,-16,-19,-16,-17,-17,-17,-13,-13,-14,-16,-16,-16,-17,-17,-19,-22,-26,-35],"clear":[-31,-26,-22,-18,-21,-21,-19,-21,-20,-19,-19,-20,-22,-17,-20,-22,-25,-23,-26,-24,-27,-23,-26,-25,-27,-26,-27,-28,-28,-24,-24,-25,-25,-18,-20,-22,-19,-19,-24,-26,-27,-26,-26,-26,-25,-22,-23,-19,-24,-20,-17,-18,-17,-23,-19,-16,-18,-20,-16,-24,-26,-25,-25,-24,-26,-28,-28,-17,-14,-17,-19,-19,-18,-18,-18,-19,-19,-18,-20,-20,-20,-20,-19,-20,-19,-19,-18,-19,-18,-14,-14,-15,-16,-18,-19,-20,-19,-19,-19,-19,-15,-15,-17,-19,-19,-19,-19,-19,-22,-25,-29,-38],"night":[-29,-25,-21,-19,-22,-22,-21,-22,-21,-20,-20,-22,-24,-18,-22,-25,-26,-24,-26,-24,-26,-23,-26,-24,-26,-24,-25,-25,-25,-23,-24,-24,-24,-19,-21,-23,-20,-21,-25,-27,-25,-24,-24,-25,-23,-23,-24,-21,-26,-21,-19,-20,-19,-26,-20,-18,-20,-23,-18,-26,-29,-25,-25,-24,-25,-26,-25,-17,-17,-20,-22,-21,-21,-21,-21,-21,-22,-20,-22,-22,-22,-22,-21,-22,-21,-22,-21,-22,-20,-16,-17,-18,-20,-21,-22,-23,-21,-22,-22,-22,-17,-18,-20,-22,-22,-21,-21,-22,-25,-28,-32,-41],"max":[-31,-26,-22,-21,-24,-24,-22,-23,-23,-22,-22,-24,-26,-20,-24,-29,-27,-27,-28,-26,-28,-25,-28,-26,-27,-26,-27,-27,-26,-25,-26,-26,-26,-20,-23,-25,-22,-23,-27,-31,-28,-26,-26,-26,-25,-25,-26,-23,-28,-23,-21,-22,-21,-29,-22,-21,-22,-25,-20,-28,-32,-28,-27,-25,-27,-27,-26,-19,-20,-23,-25,-24,-24,-24,-24,-24,-24,-23,-25,-25,-25,-25,-24,-25,-24,-24,-24,-24,-22,-19,-20,-21,-23,-24,-25,-25,-24,-24,-25,-24,-19,-20,-23,-25,-26,-24,-24,-24,-28,-31,-35,-43]};
  const SAYS = { standard: "Standard: as it was mixed for the cinema.", clear: "Clear voice: the talking comes up, the blast comes down. Good for every day.",
    night: "Night: the blast is barely louder than the talking. For sleeping kids.", max: "Max dialogue: the voices above everything." };
  document.querySelectorAll("[data-sound-demo]").forEach((box) => {
    const wave = box.querySelector("canvas"), v = wave.getContext("2d"), says = box.querySelector("[aria-live]"), play = box.querySelector("[data-play]"), label = play.querySelector("span");
    const chips = [...box.querySelectorAll("[data-p]")], calm = matchMedia("(prefers-reduced-motion: reduce)"), LONG = 14;
    const high = (k) => DB[k].map((d) => Math.max(.03, Math.min(1, (d + 38) / 29)));
    let pick = "standard", now = high(pick), at = -1, frame = 0, sound = null, wanted = false;
    function draw() {
      const s = Math.min(devicePixelRatio || 1, 2), W = wave.clientWidth, H = wave.clientHeight, step = W / now.length;
      wave.width = W * s; wave.height = H * s; v.setTransform(s, 0, 0, s, 0, 0);
      now.forEach((n, i) => {
        const h = Math.max(3, n * H), w = Math.max(1.5, step * .62), played = at >= 0 && i / now.length <= at / LONG;
        v.globalAlpha = at < 0 || played ? 1 : .45; v.fillStyle = i >= 66 ? "#a8f5d3" : "#12a56e";
        v.beginPath(); v.roundRect ? v.roundRect(i * step, (H - h) / 2, w, h, w / 2) : v.rect(i * step, (H - h) / 2, w, h); v.fill();
      });
    }
    function tick() {
      frame = 0; const goal = high(pick); let left = 0;
      now = now.map((n, i) => { const d = goal[i] - n; left = Math.max(left, Math.abs(d)); return calm.matches ? goal[i] : n + d * .16; });
      at = sound ? sound.time() : -1;
      if (sound && at >= LONG - .05) stop();
      draw();
      if (sound || left > .002 && !calm.matches) frame = requestAnimationFrame(tick);
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    // The sounds come inside a script, loaded at the first press: it works opened from a folder too, and download managers leave it alone.
    const load = () => window.SOUND_SCENE ? Promise.resolve() : new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = (box.dataset.soundDemo || "assets/") + "sound-scene.js"; s.onload = ok; s.onerror = no; document.head.append(s);
    });
    // All four play together and only the picked one is heard, so changing profile never skips.
    async function together() {
      const ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); // at once: iPhones only allow sound started by the press itself
      await load();
      const all = await Promise.all(Object.keys(DB).map(async (k) => {
        const data = Uint8Array.from(atob(window.SOUND_SCENE[k]), (c) => c.charCodeAt(0)).buffer;
        return [k, await new Promise((ok, no) => ctx.decodeAudioData(data, ok, no))];
      }));
      await ctx.resume(); const start = ctx.currentTime + .05, gains = {};
      for (const [k, b] of all) { const n = ctx.createBufferSource(), g = gains[k] = ctx.createGain(); n.buffer = b; g.gain.value = k === pick ? 1 : 0; n.connect(g).connect(ctx.destination); n.start(start); }
      return { time: () => Math.max(0, ctx.currentTime - start), pick: (k) => { for (const o in gains) gains[o].gain.setTargetAtTime(o === k ? 1 : 0, ctx.currentTime, .02); }, stop: () => ctx.close() };
    }
    function stop() { wanted = false; if (sound) sound.stop(); sound = null; label.textContent = "Play the scene"; play.classList.remove("playing"); at = -1; wake(); }
    play.addEventListener("click", async () => {
      if (wanted) return stop();
      wanted = true; label.textContent = "Stop"; play.classList.add("playing");
      try {
        const made = await together();
        if (!wanted) return made.stop();
        sound = made; sound.pick(pick); wake();
      } catch (e) { stop(); says.textContent = "The sound couldn't be loaded. Check your connection and try again."; }
    });
    chips.forEach((b) => b.addEventListener("click", () => {
      chips.forEach((o) => o.setAttribute("aria-pressed", o === b));
      pick = b.dataset.p; says.textContent = SAYS[pick]; if (sound) sound.pick(pick); wake();
    }));
    new ResizeObserver(draw).observe(wave);
  });
})();
