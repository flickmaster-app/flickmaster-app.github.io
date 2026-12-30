// Our story, told with the logo's triangles. They are dust, then the sound of a film (a whisper, an explosion), then the same sound tamed,
// then the wall Android put up, which breaks; and in the end they are the jewel. Where the page is scrolled to decides which.
(() => {
  const canvas = document.getElementById("tale"); if (!canvas) return;
  const SIDE = 3.4, INKS = "c2f0dd b2dccc 56dfa9 6ebea0 61ac8f 199467 0c8c5c 0f7b54 117351 096847 056040 025b3c 005638 005234 004d30 00472b".split(" ");
  const GEM = "/////....................0/............155011..3030/......0.0.0.000005560000774.0.0.0.0.1.2.2/.....022220030000555b007777447520000244443555/......22220000005515bb77777777777036043333222/.......2220222775111bb94444e83333365565511252/........002222776641baa4444ee33333376675555661655/.........02222266666aaaa44eeee33333376888166666699/..........222216666699999eeeeeedddddd3333333166559/...........1111166669999bbeeeeaadddddd3333bbff115/............11110666a99bbbbeeaaaadddddd33bbbbff9911/.............2110006aaabbbbbaaaaaaddddddbbbbbb999999bb/..............555776ffe88888799999ebbbb77777788eeee774/...............55776feee888777999eeebbb77777888aee7774/................5566eeeee8777789eeeedb7777778888ed77/.................533eeeee999999bccccccccccc333333/..................23eeee99999911cccc88ccccdd33/...................58ee9999991111cc8888ccdd/....................a8f9f9f9c1c1c1181818/....................aaaffffbbccccff11/....................aaaaffbbbbccff/....................aaaacbbbbbc/....................11111333/....................11117e8/.....................1.f".split("/");
  const g = canvas.getContext("2d"), calm = matchMedia("(prefers-reduced-motion: reduce)"), scenes = [...document.querySelectorAll(".scene")];
  const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)), inks = INKS.map(rgb), clamp = (v) => Math.max(0, Math.min(1, v)), ease = (v) => v * v * (3 - 2 * v);
  let seed = 23; const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bits = [];
  GEM.forEach((line, row) => [...line].forEach((c, k) => { if (c !== ".") bits.push({ gx: (k - 1) * SIDE / 2 + SIDE / 2, gy: (row + ((k + row) % 2 ? .667 : .333)) * SIDE * .866, up: (k + row) % 2, ink: inks[parseInt(c, 16)], r: next(), q: next(), z: next(), w: next() * 6.28 }); }));
  // Mixed, so that neighbours in the jewel come from all over the wall and the sound.
  for (let i = bits.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [bits[i], bits[j]] = [bits[j], bits[i]]; }
  const N = bits.length, SILVER = [150, 164, 178], FIRE = [255, 122, 48], HOT = [255, 214, 140], SEA = [38, 184, 128], STONE = [46, 53, 56];
  let W = 0, H = 0, cols = 1, side = 1, cell = 1, across = 1, tops = [];
  const mix = (a, b, p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, a[2] + (b[2] - a[2]) * p];

  // Each look: where triangle i is, its size, colour, light, whether it points up, and how far it's turned.
  const dust = (b, i, t) => { const y = (b.q + t * .006 * (.4 + b.z)) % 1; return [((b.r + Math.sin(t * .1 + b.w) * .02) * 1.1 - .05) * W, H * (1.05 - y * 1.1), 2 + b.z ** 3 * 13, b.ink, (.12 + .5 * b.z) * (.6 + .4 * Math.sin(t * (.5 + b.r) + b.w)), 1, b.w + t * .2 * (b.r - .5)]; };
  /** The sound: [bang] is how loud the explosion is by now, [tame] how far it has been evened out. */
  const sound = (b, i, t, bang, tame) => {
    const c = i % cols, level = Math.floor(i / cols), x = c / (cols - 1), wob = Math.abs(Math.sin(c * 1.7 + t * 2.1) * .6 + Math.sin(c * .63 - t * 3.3) * .4);
    const whisper = .05 + .07 * wob, blast = x > .52 ? Math.exp(-(((x - .8) / .13) ** 2)) * ((W < 760 ? (H < 720 ? .34 : .54) : .74) + .3 * wob) : 0, even = .15 + .13 * wob;
    const loud = whisper + blast * bang, tall = loud + (even - loud) * tame, levels = N / cols, on = clamp(tall * levels - level + .5);
    const heat = clamp(blast * bang * 1.5) * (1 - tame), ink = mix(mix(mix(SILVER, SEA, tame), FIRE, heat), HOT, heat * clamp(1 - level / levels * 2.2) * .8), shake = heat * bang * 5;
    const way = level % 2 ? 1 : -1, step = Math.ceil(level / 2) * way;
    return [(c + .5) * W / cols + Math.sin(t * 41 + b.w) * shake, H * (W < 760 ? .76 : .7) + step * side * .9 + Math.cos(t * 37 + b.w) * shake, side * .58, ink, on * (.55 + .45 * b.z), way > 0 ? 0 : 1, 0];
  };
  const wall = (b, i, t) => { const k = i % across, row = Math.floor(i / across), x = k * cell / 2, up = (k + row) & 1, far = Math.abs(x / W - (t * .12 % 1.6 - .3)); return [x, row * cell * .866 + cell * (up ? .577 : .289), cell * .565, mix(STONE, [92, 106, 110], clamp(1 - far * 5) * .6 + b.z * .22), .5 + .4 * b.z, up, 0]; };
  const broken = (b, i, t) => { const a = b.w + t * .015, d = .52 + b.r * .5; const x = W / 2 + Math.cos(a) * d * W * .62; return [x, H / 2 + Math.sin(a) * d * H * .66, 3 + b.z ** 2 * 17, b.ink, (.2 + .4 * b.z) * (Math.abs(x - W / 2) < Math.min(540, W * .47) ? .3 : 1), 1, b.w * 3 + t * .3 * (b.q - .5)]; };
  const heading = document.querySelector(".gemstone h2"); let room = 0;   // on a phone: the space above the text
  const gem = () => W < 760 ? [Math.min(W * .82, room * 1.06) / 100, W / 2, room / 2] : [Math.min(W * .46, H * .82) / 100, W * .73, H / 2];
  // Rough at first; then the finished logo takes its place, in the same spot.
  const polished = document.querySelector(".polished"); let cut = 0;
  const jewel = (b, i, t) => { const [s, cx, cy] = gem(), glint = clamp(1 - Math.abs((b.gx + b.gy * .5) / 150 - (t * .22 % 1.7 - .3)) * 9); return [cx + (b.gx - 50) * s, cy + (b.gy - 50) * s, SIDE * s * .585, mix(b.ink, [255, 255, 255], glint * .75), 1 - cut, b.up, 0]; };
  const looks = { dust, wall, broken, jewel, loud: (b, i, t, p) => sound(b, i, t, ease(clamp((p - .22) / .45)), 0), tame: (b, i, t, p) => sound(b, i, t, 1, ease(clamp((p + .05) / .5))) };

  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 1.5); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    cols = Math.max(8, Math.round(Math.sqrt(N * W * .78 / (H * .8)))); side = W / cols;
    cell = Math.sqrt(2 * W * H / (.866 * N)) * 1.04; across = Math.ceil(W / cell * 2) + 1; cell *= Math.max(1, Math.sqrt(H / (Math.floor(N / across) * cell * .866)));
    across = Math.ceil(W / cell * 2) + 1; tops = scenes.map((s) => [s.offsetTop, s.offsetHeight]);
    room = heading ? heading.offsetTop : H * .5;
    if (polished) { const [s, cx, cy] = gem(), pin = polished.parentElement; Object.assign(polished.style, { width: s * 100 + "px", height: s * 100 + "px", left: cx - s * 50 - pin.offsetLeft + "px", top: cy - s * 50 + "px" }); }
  };
  const draw = (ms) => {
    const t = calm.matches ? 4 : ms / 1000, y = scrollY; let n = tops.findIndex(([top, tall]) => y < top + tall); if (n < 0) n = tops.length - 1;
    // A scene stays while its page is pinned, and turns into the next one as that comes up.
    const [top, tall] = tops[n], hold = Math.max(1, tall - H), p = (y - top) / hold, turn = clamp((y - top - hold) / H), after = Math.min(n + 1, scenes.length - 1);
    const a = looks[scenes[n].dataset.look], z = looks[scenes[after].dataset.look], same = a === z;
    if (polished) { const s = scenes[n].dataset.look === "jewel" ? p : 0; cut = calm.matches ? +(s > 0) : ease(clamp((s - .3) / .25)); polished.style.opacity = cut * (1 - clamp(turn * 6)); if (turn > 0) cut = 1 - clamp(turn * 6); }
    g.clearRect(0, 0, W, H);
    for (let i = 0; i < N; i++) {
      const b = bits[i]; let s = a(b, i, t, same ? p : Math.min(p, 1));
      if (turn > 0 && !same) {
        const e = z(b, i, t, -(1 - turn)), k = calm.matches ? Math.round(turn) : ease(clamp(turn * 1.5 - b.r * .5)), air = Math.sin(Math.PI * k);
        s = [s[0] + (e[0] - s[0]) * k + Math.cos(b.w) * air * 60, s[1] + (e[1] - s[1]) * k + Math.sin(b.w) * air * 60, s[2] + (e[2] - s[2]) * k, mix(s[3], e[3], k), s[4] + (e[4] - s[4]) * k, k < .5 ? s[5] : e[5], s[6] * (1 - k) + e[6] * k + air * (b.q - .5) * 5];
      }
      if (s[4] < .02) continue;
      const from = s[6] + (s[5] ? -1.5708 : 1.5708), r = s[2]; g.globalAlpha = Math.min(1, s[4]); g.fillStyle = `rgb(${s[3][0] | 0},${s[3][1] | 0},${s[3][2] | 0})`;
      g.beginPath(); for (let k = 0; k < 3; k++) g.lineTo(s[0] + Math.cos(from + k * 2.0944) * r, s[1] + Math.sin(from + k * 2.0944) * r); g.fill();
    }
    g.globalAlpha = 1;
  };
  // The app grows piece by piece while its scene is pinned.
  const grow = document.querySelector(".grow"), said = grow ? [...grow.querySelectorAll(".and li")] : [], shots = grow ? [...grow.querySelectorAll(".pile img")] : [];
  const pieces = () => { if (!grow) return; const p = clamp((scrollY - grow.offsetTop + H * .35) / (grow.offsetHeight - H * .85)), at = Math.min(said.length - 1, Math.floor(p * said.length)); said.forEach((l, i) => { l.classList.toggle("on", i <= at); l.classList.toggle("now", i === at); }); shots.forEach((s, i) => s.classList.toggle("on", i <= at)); };
  let frame = 0; const run = (ms) => { frame = 0; draw(ms); if (!calm.matches && !document.hidden && scrollY < tops.at(-1)[0] + tops.at(-1)[1]) frame = requestAnimationFrame(run); };
  const wake = () => { pieces(); if (!frame) frame = requestAnimationFrame(run); };
  document.documentElement.classList.add("told");
  new ResizeObserver(() => { size(); wake(); }).observe(document.body); addEventListener("scroll", wake, { passive: true }); document.addEventListener("visibilitychange", wake); size(); wake();
})();
