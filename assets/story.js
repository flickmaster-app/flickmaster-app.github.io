// Our story, told with the logo's triangles. They are dust, then the sound of a film (a whisper, an explosion), then the same sound tamed,
// then the wall Android put up, which breaks; and in the end they are the jewel. Each look has its place on the page and moves with it;
// on the way down the triangles fall from one to the next.
(() => {
  const canvas = document.getElementById("tale"); if (!canvas) return;
  // Phones get fewer and bigger pieces.
  const lite = matchMedia("(max-width: 760px)").matches, SIDE = lite ? 5 : 3.4, INKS = "c2f0dd b2dccc 56dfa9 6ebea0 61ac8f 199467 0c8c5c 0f7b54 117351 096847 056040 025b3c 005638 005234 004d30 00472b".split(" ");
  const GEM = (lite ? "////........1140.11000/....22200000550077401000004154/....2220000551b7777777130143325/.....220227611aa44ee33336365511/......02227666aaa4eee3333688b66669/.......2221666999eeeebdddd333bfa55/........11106699bbeeaadddd33bbff99/.........22076f88889999bbbb7777eeee44/..........5576ee887799eebb777788eed74/...........566eee87779eeeb7777888e/............53eee99991ccc8cccd3/.............58e9999111c888c/..............aafffbcccf18/..............aaafbbbcf/..............1113333/..............1177"
    : "/////....................0/............155011..3030/......0.0.0.000005560000774.0.0.0.0.1.2.2/.....022220030000555b007777447520000244443555/......22220000005515bb77777777777036043333222/.......2220222775111bb94444e83333365565511252/........002222776641baa4444ee33333376675555661655/.........02222266666aaaa44eeee33333376888166666699/..........222216666699999eeeeeedddddd3333333166559/...........1111166669999bbeeeeaadddddd3333bbff115/............11110666a99bbbbeeaaaadddddd33bbbbff9911/.............2110006aaabbbbbaaaaaaddddddbbbbbb999999bb/..............555776ffe88888799999ebbbb77777788eeee774/...............55776feee888777999eeebbb77777888aee7774/................5566eeeee8777789eeeedb7777778888ed77/.................533eeeee999999bccccccccccc333333/..................23eeee99999911cccc88ccccdd33/...................58ee9999991111cc8888ccdd/....................a8f9f9f9c1c1c1181818/....................aaaffffbbccccff11/....................aaaaffbbbbccff/....................aaaacbbbbbc/....................11111333/....................11117e8/.....................1.f").split("/");
  const g = canvas.getContext("2d"), calm = matchMedia("(prefers-reduced-motion: reduce)"), far = document.getElementById("far"), polished = document.querySelector(".polished");
  const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)), shades = INKS.map(rgb), clamp = (v) => Math.max(0, Math.min(1, v)), ease = (v) => v * v * (3 - 2 * v);
  let seed = 23; const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bits = [];
  GEM.forEach((line, row) => [...line].forEach((c, k) => { if (c !== ".") bits.push({ gx: (k - 1) * SIDE / 2 + SIDE / 2, gy: (row + ((k + row) % 2 ? .667 : .333)) * SIDE * .866, up: (k + row) % 2, ink: shades[parseInt(c, 16)], r: next(), q: next(), z: next(), w: next() * 6.28 }); }));
  // Mixed, so that neighbours in the jewel come from all over the wall and the sound.
  for (let i = bits.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [bits[i], bits[j]] = [bits[j], bits[i]]; }
  const N = bits.length, SILVER = [150, 164, 178], FIRE = [255, 122, 48], HOT = [255, 214, 140], SEA = [38, 184, 128], STONE = [46, 53, 56];
  let W = 0, H = 0, cols = 1, side = 1, cell = 1, across = 1, end = 1, scenes = [], cut = 0;
  const mix = (a, b, p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, a[2] + (b[2] - a[2]) * p];

  // Each look: where triangle i is on the screen, its size, colour, light, whether it points up, and how far it's turned. [s] is its scene.
  const dust = (b, i, t, s, y) => { const h = ((b.q - y / H * (.25 + b.z * .5)) % 1 + 1) % 1; return [((b.r + Math.sin(t * .1 + b.w) * .02) * 1.1 - .05) * W, H * (h * 1.1 - .05), 2 + b.z ** 3 * 13, b.ink, .1 + .45 * b.z, 1, b.w + t * .2 * (b.r - .5)]; };
  const sound = (b, i, t, s, y, bang, tame) => {
    const c = i % cols, level = Math.floor(i / cols), x = c / (cols - 1), wob = Math.abs(Math.sin(c * 1.7 + t * 2.1) * .6 + Math.sin(c * .63 - t * 3.3) * .4);
    const blast = Math.exp(-(((x - .5) / .2) ** 2)) * (.6 + .3 * wob) * bang, tall = tame ? .15 + .13 * wob : .05 + .07 * wob + blast, levels = N / cols, on = clamp(tall * levels - level + .5);
    const heat = clamp(blast * 1.7), ink = tame ? SEA : mix(mix(SILVER, FIRE, heat), HOT, heat * clamp(1 - level / levels * 2.2) * .8), shake = heat * 5, way = level % 2 ? 1 : -1;
    return [(c + .5) * W / cols + Math.sin(t * 41 + b.w) * shake, s.mid - y + Math.ceil(level / 2) * way * side * .9 + Math.cos(t * 37 + b.w) * shake, side * .58, ink, on * (.55 + .45 * b.z), way > 0 ? 0 : 1, 0];
  };
  const looks = {
    dust, hush: (b, i, t, s, y) => sound(b, i, t, s, y, 0, 0), tame: (b, i, t, s, y) => sound(b, i, t, s, y, 0, 1),
    loud: (b, i, t, s, y) => sound(b, i, t, s, y, ease(clamp((y + H * .85 - s.mid) / (H * .3))), 0),
    wall: (b, i, t, s, y) => { const k = i % across, row = Math.floor(i / across), x = k * cell / 2, up = (k + row) & 1; return [x, s.top - y + row * cell * .866 + cell * (up ? .577 : .289), cell * .565, mix(STONE, [92, 106, 110], b.z * .5), (row + 1) * across > N ? 0 : .5 + .4 * b.z, up, 0]; },
    broken: (b, i, t, s, y) => { const d = dust(b, i, t, s, y); d[2] = 3 + b.z ** 2 * 17; d[4] = (.2 + .4 * b.z) * (Math.abs(d[0] - W / 2) < Math.min(540, W * .47) ? .3 : 1); return d; },
    jewel: (b, i, t, s, y) => { const k = s.gem[2] / 100; return [s.gem[0] + b.gx * k, s.gem[1] - y + b.gy * k, SIDE * k * .585, b.ink, 1 - cut, b.up, 0]; },
  };
  const size = () => {
    const d = lite ? 1 : Math.min(devicePixelRatio || 1, 1.25), w = canvas.clientWidth, h = canvas.clientHeight;
    if (w !== W || h !== H) { W = w; H = h; canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); }
    cols = Math.max(8, Math.round(Math.sqrt(N * W * .78 / (H * .8)))); side = W / cols;
    cell = Math.sqrt(2 * W * H / (.866 * N)) * 1.04; across = Math.ceil(W / cell * 2) + 1; cell *= Math.max(1, Math.sqrt(H / (Math.floor(N / across) * cell * .866))); across = Math.ceil(W / cell * 2) + 1;
    const place = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top + scrollY, r.width, r.height]; };
    scenes = [...document.querySelectorAll(".scene")].map((el) => { const [, top, , tall] = place(el), band = el.querySelector(".band"), at = band && place(band); return { look: el.dataset.look, top, tall, mid: at ? at[1] + at[3] / 2 : top + tall / 2, gem: el.contains(polished) ? place(polished) : null }; });
    end = Math.max(1, document.documentElement.scrollHeight - H);
  };
  const draw = (ms) => {
    const t = calm.matches ? 4 : ms / 1000, y = scrollY, eye = y + H * .5; let n = scenes.length - 1;
    // Each scene keeps its look until its end nears the middle of the screen; then the pieces fall to the next.
    while (n && eye < scenes[n].top - H * .32) n--;
    const s = scenes[n], e = scenes[n + 1], was = scenes[n - 1], come = was ? clamp((eye - (s.top - H * .32)) / (H * .55)) : 1;
    const a = come < 1 ? was : s, z = come < 1 ? s : null, A = looks[a.look], Z = z && looks[z.look], same = !Z || A === Z;
    cut = s.look === "jewel" ? ease(clamp((y + H * .62 - (s.gem[1] + s.gem[3] / 2)) / (H * .16))) : 0; if (a.look === "jewel" && z) cut = 1 - clamp(come * 5);
    if (polished) polished.style.opacity = cut;
    if (far) far.style.transform = `scaleX(${clamp(y / end)})`;
    g.clearRect(0, 0, W, H); if (cut === 1) return;
    const inks = new Map();   // drawn together, one go for each colour
    for (let i = 0; i < N; i++) {
      const b = bits[i]; let v = A(b, i, t, a, y);
      if (!same) {
        const w = Z(b, i, t, z, y), k = calm.matches ? Math.round(come) : ease(clamp(come * 1.5 - b.r * .5)), air = Math.sin(Math.PI * k);
        v = [v[0] + (w[0] - v[0]) * k + Math.cos(b.w) * air * 50, v[1] + (w[1] - v[1]) * k + Math.sin(b.w) * air * 50, v[2] + (w[2] - v[2]) * k, mix(v[3], w[3], k), (v[4] + (w[4] - v[4]) * k) * (1 - air * .6), k < .5 ? v[5] : w[5], v[6] * (1 - k) + w[6] * k + air * (b.q - .5) * 5];
      } else if (z) v = Z(b, i, t, z, y);
      if (v[4] < .03 || v[1] < -40 || v[1] > H + 40) continue;
      const key = (v[3][0] >> 3) << 13 | (v[3][1] >> 3) << 8 | (v[3][2] >> 3) << 3 | Math.min(7, Math.ceil(v[4] * 7)); let list = inks.get(key); if (!list) inks.set(key, list = []); list.push(v);
    }
    for (const [key, list] of inks) {
      g.fillStyle = `rgb(${(key >> 13 & 31) * 8.2 | 0},${(key >> 8 & 31) * 8.2 | 0},${(key >> 3 & 31) * 8.2 | 0},${((key & 7) / 7).toFixed(2)})`; g.beginPath();
      for (const v of list) {
        const from = v[6] + (v[5] ? -1.5708 : 1.5708), x = Math.cos(from) * v[2], h = Math.sin(from) * v[2];   // the other corners are this one turned by a third
        g.moveTo(v[0] + x, v[1] + h); g.lineTo(v[0] - x / 2 - h * .866, v[1] - h / 2 + x * .866); g.lineTo(v[0] - x / 2 + h * .866, v[1] - h / 2 - x * .866); g.closePath();
      }
      g.fill();
    }
  };
  // Every frame while the page moves. At rest a few times a second for the sound, and on a phone not at all for the rest.
  let frame = 0, moved = 0, last = 0;
  const run = (ms) => {
    frame = 0; const busy = ms - moved < 250, s = scenes.find((s) => scrollY + H / 2 < s.top + s.tall), look = s ? s.look : "";
    const pace = calm.matches || !look || (look === "jewel" && cut === 1) ? 0 : look === "hush" || look === "loud" || look === "tame" ? 24 : lite ? 0 : 24;
    if (busy || (pace && ms - last > 1000 / pace - 4)) { last = ms; draw(ms); }
    if (!document.hidden && (busy || pace)) frame = requestAnimationFrame(run);
  };
  const wake = () => { moved = performance.now(); if (!frame) frame = requestAnimationFrame(run); };
  document.documentElement.classList.add("told");
  new ResizeObserver(() => { size(); wake(); }).observe(document.body); addEventListener("resize", () => { size(); wake(); }); addEventListener("scroll", wake, { passive: true }); document.addEventListener("visibilitychange", wake); size(); wake();
})();
