// The look of the story, features and Why pages: the logo's triangles on buttons and the name, a slow mosaic sky behind the text, sparks in the finale.
(() => {
  const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)"), lite = matchMedia("(max-width: 760px)").matches;
  const random = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647, clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  /** Rows of triangles in close shades of one colour, as a picture that repeats. */
  const tile = (rgb, side, spread, seed) => {
    const c = document.createElement("canvas"), g = c.getContext("2d"), next = random(seed), tall = side * .866; c.width = 900; c.height = Math.ceil(tall * 10);
    for (let y = 0, row = 0; y < c.height; y += tall, row++) for (let x = row % 2 ? -side * 1.5 : -side; x < c.width + side; x += side)
      for (const p of [[x, y + tall, x + side / 2, y, x + side, y + tall], [x + side / 2, y, x + side * 1.5, y, x + side, y + tall]]) {
        const f = (next() * 2 - 1) * spread; g.fillStyle = g.strokeStyle = `rgb(${rgb.map((v) => clamp(v + f)).join()})`;
        g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.lineTo(p[4], p[5]); g.closePath(); g.fill(); g.stroke();
      }
    return `url(${c.toDataURL()})`;
  };
  root.style.setProperty("--fill", tile([7, 133, 90], 30, 17, 11));
  root.style.setProperty("--silver", tile([216, 224, 234], 24, 36, 21));
  root.style.setProperty("--sea", tile([38, 184, 128], 24, 40, 22));
  root.classList.add("live");

  /** Draws on [canvas] while it's on screen, [pace] times a second at most. Once, for people who want no movement. */
  const scene = (canvas, draw, pace = 60) => {
    const g = canvas.getContext("2d"); let W = 0, H = 0, seen = false, frame = 0, last = 0;
    const once = (ms) => { g.clearRect(0, 0, W, H); draw(g, W, H, ms / 1000); };
    const run = (ms) => { frame = 0; if (!seen || calm.matches || !pace) return; if (ms - last > 1000 / pace - 4) { last = ms; once(ms); } frame = requestAnimationFrame(run); };
    const size = () => { const d = lite ? 1 : Math.min(devicePixelRatio || 1, 1.25), w = canvas.clientWidth, h = canvas.clientHeight; if (w === W && h === H) return; W = w; H = h; canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); once(performance.now()); };
    new ResizeObserver(size).observe(canvas); size();
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !frame) frame = requestAnimationFrame(run); }).observe(canvas);
    calm.addEventListener("change", () => { if (!frame) frame = requestAnimationFrame(run); });
  };

  // The sky behind the page: big triangles that light up as a slow light wanders over them. It follows the page a little.
  const sky = document.getElementById("sky");
  if (sky) {
    const next = random(7), bits = Array.from({ length: 2400 }, () => ({ s: next(), w: next() * 6.28, v: .3 + next() * .9, c: ["7,133,90", "18,165,110", "53,199,142", "3,92,61"][Math.floor(next() * 4)] }));
    scene(sky, (g, W, H, t) => {
      const side = W < 760 ? 54 : 84, tall = side * .866, off = lite ? 0 : scrollY * .18 % (tall * 2), high = lite ? Math.max(H, screen.height) : H, far = Math.max(W, high) * .62;
      const lights = [[W * (.82 + .14 * Math.sin(t * .11)), high * (.16 + .16 * Math.cos(t * .13)), 1], [W * (.08 + .12 * Math.cos(t * .09)), high * (.86 + .12 * Math.sin(t * .12)), .7]];
      let n = 0;
      for (let row = 0, y = -off; y < H; row++, y += tall) for (let k = -1; k * side / 2 < W; k++) {
        const b = bits[(n++ * 7 + row * 13) % 2400], x = k * side / 2, up = (k + row) & 1, cx = x + side / 2, cy = y + tall / 2; let light = 0;
        for (const [lx, ly, p] of lights) light += p * Math.max(0, 1 - Math.hypot(cx - lx, cy - ly) / far) ** 2;
        light *= (.1 + .32 * b.s) * (.65 + .35 * Math.sin(t * b.v + b.w)); if (light < .012) continue;
        g.fillStyle = `rgb(${b.c},${light.toFixed(3)})`; g.beginPath();
        if (up) { g.moveTo(x, y + tall); g.lineTo(cx, y); g.lineTo(x + side, y + tall); } else { g.moveTo(x, y); g.lineTo(x + side, y); g.lineTo(cx, y + tall); }
        g.fill();
      }
    }, lite ? 0 : 10);   // on a phone it is drawn once
  }

  // The night sky of the home page, behind the whole story: stars that glimmer and drift, now and then a shooting star.
  const night = document.getElementById("stars");
  if (night) {
    const next = random(7), all = Array.from({ length: 900 }, () => { const near = next() ** 5; return { x: next(), y: next(), r: .6 + near * 1.7, glow: .5 + next() * .5, phase: next() * 6.28, pace: .5 + next() * 1.9, drift: .8 + near * 5, tint: next() < .3 }; });
    scene(night, (g, W, H, t) => {
      // Placed by the screen, not by the window: a phone hides its address bar on the way down, and the stars must not move for that.
      const tall = Math.max(H, screen.height), many = Math.min(900, Math.round(W * tall / 1500));
      for (let i = 0; i < many; i++) {
        const s = all[i], x = (s.x * W + t * s.drift) % W, y = s.y * tall, a = s.glow * (.62 + .38 * Math.sin(t / s.pace + s.phase)); g.fillStyle = s.tint ? "#96f0c8" : "#fff";
        if (s.r > 1.5) { g.globalAlpha = a * .16; g.beginPath(); g.arc(x, y, s.r * 3.4, 0, 6.29); g.fill(); }
        g.globalAlpha = a; if (s.r < .9) g.fillRect(x - s.r * .8, y - s.r * .8, s.r * 1.6, s.r * 1.6); else { g.beginPath(); g.arc(x, y, s.r, 0, 6.29); g.fill(); }
      }
      g.globalAlpha = 1; const turn = Math.floor(t / 9), k = t % 9 / .9;
      if (k < 1 && !calm.matches) {
        const x = W * (.25 + turn * .37 % .6) + k * 340, y = tall * (.06 + turn * .23 % .3) + k * 150, tail = g.createLinearGradient(x, y, x - 130, y - 57);
        tail.addColorStop(0, `rgb(255 255 255 / ${Math.sin(k * Math.PI)})`); tail.addColorStop(1, "rgb(140 240 200 / 0)"); g.strokeStyle = tail; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 130, y - 57); g.stroke();
      }
    }, lite ? 20 : 24);
  }

  // The finale: triangles rise like sparks from under the TV.
  const finale = document.getElementById("sparks");
  if (finale) {
    const next = random(41), sparks = Array.from({ length: 150 }, () => ({ x: next(), p: next(), v: .03 + next() * .07, s: 3 + next() ** 3 * 20, r: next() * 6.28, w: .3 + next(), c: ["#07855a", "#12a56e", "#35c78e", "#c9f2e0", "#035c3d"][Math.floor(next() * 5)] }));
    scene(finale, (g, W, H, t) => {
      const many = lite ? 22 : Math.min(110, W / 11);
      for (let i = 0; i < many; i++) {
        const b = sparks[i], p = (b.p + t * b.v) % 1, x = (b.x + Math.sin(t * b.w + b.r) * .012) * W, y = H * (1.04 - p * 1.1), turn = b.r + t * b.w, size = b.s * (1 - p * .5);
        g.globalAlpha = Math.min(1, p * 6) * (1 - p) * .85; g.fillStyle = b.c; g.beginPath();
        for (let k = 0; k < 3; k++) g.lineTo(x + Math.cos(turn + k * 2.094) * size, y + Math.sin(turn + k * 2.094) * size);
        g.fill();
      }
      g.globalAlpha = 1;
    }, 30);
  }
  const show = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); show.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll(".get, main > section, main > .shot, main > .list, main > .pick, main > .beside").forEach((el) => show.observe(el));
})();
