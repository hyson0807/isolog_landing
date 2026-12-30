// Scroll scenes of the home page, in plain DOM code: one animation frame reads
// the scroll position and moves everything marked with data-m. React only
// renders the markup.

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before `a`, 1 after `b`, eased in between. */
const ramp = (x: number, a: number, b: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const bounce = (t: number) => {
  const n = 7.5625;
  const q = 2.75;
  if (t < 1 / q) return n * t * t;
  if (t < 2 / q) return n * (t - 1.5 / q) ** 2 + 0.75;
  if (t < 2.5 / q) return n * (t - 2.25 / q) ** 2 + 0.9375;
  return n * (t - 2.625 / q) ** 2 + 0.984375;
};

// The example course matches the app screenshots: day 85, 81 doses, 2,160 mg.
const DAYS = 182;
const TODAY = 85;
const MISSED = new Set([19, 38, 52, 71]);
const mgOn = (day: number) =>
  day <= TODAY
    ? 30 + ((day - 1) / (TODAY - 1)) * 2130
    : 2160 + ((day - TODAY) / (DAYS - TODAY)) * 3840;

// Sheet made by scripts/build-capsules.mjs
const SHEET = "/capsules.webp";
const FRAMES = 32;
const COLS = 8;
const CELL = 144;
/** A frame is this much wider than the capsule in it. */
const PAD = 1.14;

/** Below this width the layout is stacked. Same breakpoint as landing.css. */
const STACKED = "(max-width: 1100px)";
/** Touch flings go far and cannot be slowed down, so on the stacked layout the
 *  pinned scenes take this much more scrolling. Same number as --pace in
 *  landing.css. */
const STACKED_PACE = 1.5;
/** Share of the wheel distance that is used, and how softly it settles (ms). */
const WHEEL = 0.7;
const WHEEL_EASE = 110;

type Point = [number, number];

export function startLanding(root: HTMLElement): () => void {
  const stop = new AbortController();
  const { signal } = stop;
  const html = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stackedQuery = matchMedia(STACKED);

  const el = <T extends HTMLElement = HTMLElement>(name: string) => {
    const found = root.querySelector<T>(`[data-m="${name}"]`);
    if (!found) throw new Error(`landing: ${name} is missing`);
    return found;
  };
  const course = el("course");
  const stage = el("stage");
  const phone = el("phone");
  const night = el("night");
  const iso = el("iso");
  const isoInner = el("isoInner");
  const gallery = el("gallery");
  const last = el("last");
  const cta = el("cta");
  const dark = el("dark");
  const finish = el("finish");
  const count = el("count");
  const stopsList = el("stops");
  const dim = el("dim");
  const calendar = el("calendar");
  const dosage = el("dosage");
  const liftDose = el("liftDose");
  const liftGoal = el("liftGoal");
  const mg = el("mg");
  const mgFinal = el("mgFinal");
  const clock = el("clock");
  const time = el("time");
  const week = el("week");
  const feed = el("feed");
  const question = el("question");
  const plan = el("plan");
  const steps = [...root.querySelectorAll<HTMLElement>("[data-m-step]")];
  const stops = [...stopsList.children];
  const chatBox = el("chatBox");
  const chatList = el("chat");
  const chat = [...chatList.children] as HTMLElement[];
  const nightItems: [HTMLElement, number][] = [
    [el("note"), 0.57],
    [week, 0.85],
    [el("nightTitle"), 1.15],
    [el("nightBody"), 1.25],
  ];
  const field = el<HTMLCanvasElement>("field");
  const lastField = el<HTMLCanvasElement>("lastField");
  const fieldCtx = field.getContext("2d");
  const lastCtx = lastField.getContext("2d");
  if (!fieldCtx || !lastCtx) return () => {};

  // Touch the DOM only when a value really changes.
  const written = new Map<HTMLElement, Record<string, string>>();
  const put = (node: HTMLElement, key: "opacity" | "transform" | "text", value: string) => {
    let old = written.get(node);
    if (!old) written.set(node, (old = {}));
    if (old[key] === value) return;
    old[key] = value;
    if (key === "text") node.textContent = value;
    else node.style[key] = value;
  };
  const fade = (node: HTMLElement, v: number) => put(node, "opacity", v < 0.004 ? "0" : v.toFixed(3));
  const shift = (node: HTMLElement, y: number) =>
    put(node, "transform", `translate3d(0,${y.toFixed(1)}px,0)`);

  // ---- Sizes ---------------------------------------------------------------
  let W = 0;
  let H = 0;
  let dpr = 1;
  let stacked = false;
  let pinned = false;
  let phoneTop = 0;
  let capsule = 0; // capsule length in the full field
  let capsuleSmall = 0; // and in the small grid next to the total
  let hero: Point[] = [];
  let grid: Point[] = [];
  let full: Point[] = [];
  let lastW = 0;
  let lastH = 0;
  let dots: Point[] = [];
  let dotGap = 0;
  let firstDot = 0;
  let filled: number[] = [];
  const at = { course: 0, courseH: 0, night: 0, iso: 0, gallery: 0 };

  // ---- Capsule frames, scaled once to the size they are drawn at -----------
  const sheet = new Image();
  let frames: HTMLCanvasElement[] = [];
  let frameSize = 0;
  const cutFrames = () => {
    if (!sheet.naturalWidth) return;
    const size = Math.min(CELL, Math.ceil(capsule * dpr * PAD));
    if (size === frameSize || size < 1) return;
    frameSize = size;
    frames = Array.from({ length: FRAMES }, (_, i) => {
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(sheet, (i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL, CELL, 0, 0, size, size);
      }
      return c;
    });
  };
  const frameAt = (tilt: number) => frames[Math.round(clamp(tilt) * (FRAMES - 1))];

  // Shows part of a screenshot, given in fractions of it, `k` times larger
  // than on the phone.
  const crop = (
    box: HTMLElement,
    phoneW: number,
    [x, y, w, h]: [number, number, number, number],
    k: number,
    top: number,
    lowest: number,
  ) => {
    const shotW = phoneW * 0.97 * k;
    const shotH = shotW * (1800 / 828);
    const img = box.firstElementChild as HTMLElement;
    Object.assign(box.style, {
      width: `${shotW * w}px`,
      height: `${shotH * h}px`,
      left: `${(phoneW - shotW * w) / 2}px`,
      top: `${Math.min(top, lowest - shotH * h)}px`,
      borderRadius: `${16 * k}px`,
    });
    Object.assign(img.style, {
      width: `${shotW}px`,
      left: `${-shotW * x}px`,
      top: `${-shotH * y}px`,
    });
  };

  const layoutCourse = () => {
    // Phone size and position come from landing.css, so they are right before
    // this script runs.
    const phoneW = phone.offsetWidth;
    const phoneH = phoneW * 2.17;
    phoneTop = phone.offsetTop;
    field.width = W * dpr;
    field.height = H * dpr;

    const cols = stacked ? 14 : 26;
    const rows = DAYS / cols;
    const g = W / cols;
    const rowGap = stacked ? Math.min(g * 1.35, 64) : Math.min(g * 1.06, (H - phoneTop - 20) / rows);
    const top = stacked ? phoneTop + 30 : phoneTop + rowGap * 0.75;
    const sg = stacked ? Math.min((W - 40) / 26, 13.5) : 13;
    const sx = stacked ? 20 : W - Math.max(32, W / 2 - 544) - 338;
    const sy = stacked ? 88 : H / 2 - 20;
    capsule = stacked ? Math.min(g * 0.95, 50) : g * 0.8;
    capsuleSmall = sg * 0.86;
    hero = [];
    grid = [];
    full = [];
    for (let d = 0; d < DAYS; d++) {
      const col = stacked ? d % cols : Math.floor(d / 7);
      const row = stacked ? Math.floor(d / cols) : d % 7;
      hero.push([g * (col + 0.5), top + rowGap * row]);
      full.push([g * (col + 0.5), (H / rows) * (row + 0.5)]);
      grid.push([sx + sg * (Math.floor(d / 7) + 0.5), sy + sg * ((d % 7) + 0.5)]);
    }
    // Stacked, the phone runs off the bottom of the screen. The cards stay above
    // it, also while the address bar is showing: the night stage is 100svh.
    const nightStage = night.firstElementChild as HTMLElement;
    const lowest = stacked ? nightStage.clientHeight - phoneTop - 24 : Infinity;
    crop(liftDose, phoneW, [0.43, 0.141, 0.526, 0.2], stacked ? 1.55 : 1.95, phoneH * 0.27, lowest);
    crop(liftGoal, phoneW, [0.047, 0.702, 0.906, 0.16], stacked ? 1.12 : 1.26, phoneH * 0.665, lowest);
  };

  // Side by side, the conversation is pinned only where all of it fits. Stacked,
  // it always is: older messages move up to make room for the next one.
  let chatShift: number[] = [];
  const layoutIso = () => {
    if (stacked) {
      pinned = !still && H >= 520;
    } else {
      iso.classList.remove("pin");
      pinned = !still && isoInner.offsetHeight < H * 0.86;
    }
    iso.classList.toggle("pin", pinned);
    const room = stacked && pinned ? chatBox.clientHeight : Infinity;
    chatShift = chat.map((node) => Math.max(0, node.offsetTop + node.offsetHeight - room));
  };

  const layoutLast = () => {
    lastW = last.clientWidth;
    lastH = last.clientHeight;
    lastField.width = lastW * dpr;
    lastField.height = lastH * dpr;
    const cols = stacked ? Math.max(8, Math.round(lastW / 52)) : 26;
    dotGap = lastW / cols;
    const top = cta.offsetTop + cta.offsetHeight + (stacked ? 44 : 60);
    const rows = Math.max(3, Math.floor((lastH - top) / dotGap));
    dots = Array.from({ length: rows * cols }, (_, i) => [
      dotGap * ((i % cols) + 0.5),
      top + dotGap * (Math.floor(i / cols) + 0.5),
    ]);
    firstDot = Math.floor(cols / 2);
    filled = dots.map(() => 0);
  };

  const measure = () => {
    const top = (node: HTMLElement) => node.getBoundingClientRect().top + scrollY;
    at.course = top(course);
    at.courseH = course.offsetHeight;
    at.night = top(night);
    at.iso = top(iso);
    at.gallery = top(gallery);
  };

  const fit = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const same = w === W && h === H && ratio === dpr;
    W = w;
    H = h;
    dpr = ratio;
    stacked = stackedQuery.matches;
    // Phones fire resize when the address bar moves; nothing to redo then.
    if (!same) {
      layoutCourse();
      cutFrames();
    }
    layoutIso(); // also when the font arrives, which changes the line breaks
    layoutLast();
    measure();
  };

  // ---- Pointer -------------------------------------------------------------
  const aim = { x: 0, y: 0, on: 0 };
  const mouse = { x: 0, y: 0, on: 0 };
  let lastMouse: { x: number; y: number } | null = null;
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      aim.x = e.clientX;
      aim.y = e.clientY - Math.max(0, at.course - scrollY);
      aim.on = 1;
      if (mouse.on < 0.02) {
        mouse.x = aim.x;
        mouse.y = aim.y;
      }
    },
    { signal, passive: true },
  );
  html.addEventListener("pointerleave", () => (aim.on = 0), { signal });
  last.addEventListener(
    "pointermove",
    (e) => {
      const r = lastField.getBoundingClientRect();
      lastMouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    },
    { signal, passive: true },
  );
  last.addEventListener("pointerleave", () => (lastMouse = null), { signal });

  // ---- Wheel ---------------------------------------------------------------
  // Wheel and trackpad cover less distance and settle softly, so the scenes do
  // not fly past. Touch, keyboard and the scrollbar stay native.
  let goal: number | null = null;
  let current = 0;
  if (!still) {
    addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1;
        if (goal === null) goal = current = scrollY;
        goal = clamp(
          goal + clamp(e.deltaY * unit, -220, 220) * WHEEL,
          0,
          html.scrollHeight - innerHeight,
        );
      },
      { signal, passive: false },
    );
    for (const type of ["keydown", "pointerdown", "touchstart"] as const) {
      addEventListener(type, () => (goal = null), { signal, passive: true });
    }
  }
  const glide = (dt: number) => {
    if (goal === null) return;
    current += (goal - current) * (1 - Math.exp(-dt / WHEEL_EASE));
    const done = Math.abs(goal - current) < 0.4;
    if (done) current = goal;
    scrollTo({ top: current, behavior: "instant" });
    if (done) goal = null;
  };

  // ---- Drawing -------------------------------------------------------------
  /** `small`: 0 = full field, 1 = small grid. `days`: how many are filled. */
  const drawField = (now: number, small: number, days: number, from: Point[]) => {
    const ctx = fieldCtx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#d5d5d0";
    for (let d = 0; d < DAYS; d++) {
      // Later days leave a little later, which bends the move into a stream.
      const lag = clamp(small * 1.5 - (d / DAYS) * 0.5);
      const e = lag * lag * (3 - 2 * lag);
      let x = mix(from[d][0], grid[d][0], e);
      let y = mix(from[d][1], grid[d][1], e) - Math.sin(e * Math.PI) * 40;
      const length = mix(capsule, capsuleSmall, e);
      const on = frames.length ? clamp((days - d) * 0.6) : 0;
      const missed = MISSED.has(d) && on > 0;
      if (on < 1 || missed) {
        ctx.beginPath();
        ctx.arc(x, y, Math.max(1.4, length * 0.085) * (missed ? 1 : 1 - on), 0, 7);
        ctx.fill();
      }
      if (on <= 0 || missed) continue;
      const dx = x - mouse.x;
      const dy = y - mouse.y;
      const near = Math.exp(-(dx * dx + dy * dy) / 14000) * (1 - e) * mouse.on;
      const sway = still ? 0 : Math.sin(now / 1900 + x * 0.005 + y * 0.009) * 0.16 * (1 - e);
      const roll = 0.35 + (still ? 0 : Math.sin(now / 1500 - x * 0.007 + y * 0.012) * 0.4);
      x += dx * near * 0.22;
      y += dy * near * 0.22;
      const size = length * PAD * (on < 1 ? on * (1.25 - 0.25 * on) : 1);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(sway + near * 1.1);
      ctx.drawImage(frameAt(mix(mix(roll, 1, near), 0.15, e)), -size / 2, -size / 2, size, size);
      ctx.restore();
    }
  };

  // An empty course and its first capsule. Pointing at a day fills it.
  let drop = 0;
  const drawLast = (now: number, dt: number) => {
    const r = lastField.getBoundingClientRect();
    if (r.top > H || r.bottom < 0) return;
    if (frames.length && (still || r.top < H * 0.35)) drop = still ? 1 : Math.min(1, drop + dt / 900);
    else if (r.top > H * 0.9) drop = 0;
    const ctx = lastCtx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, lastW, lastH);
    const length = Math.min(dotGap * 0.86, 60);
    ctx.fillStyle = "#cfcfca";
    dots.forEach(([x, y], i) => {
      const first = i === firstDot;
      if (!first) {
        const near = lastMouse && Math.hypot(x - lastMouse.x, y - lastMouse.y) < dotGap * 0.75;
        filled[i] = near ? 1.6 : Math.max(0, filled[i] - dt / 1600);
      }
      const v = first ? drop : frames.length ? clamp(filled[i] * 1.6) : 0;
      if (v < 1) {
        ctx.globalAlpha = first ? 1 : 1 - v;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 7);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (v <= 0) return;
      const size = length * PAD * (first ? 1.35 : v);
      const roll = 0.35 + (still ? 0 : Math.sin(now / 1500 + i) * 0.3);
      ctx.save();
      ctx.translate(x, first ? y - (1 - bounce(v)) * (y + length) : y);
      if (first) ctx.rotate((1 - v) * -5);
      ctx.drawImage(frameAt(roll), -size / 2, -size / 2, size, size);
      ctx.restore();
    });
  };

  // ---- Scenes. Positions are in screen heights from the start of each one. --
  const playCourse = (now: number, s: number, intro: number) => {
    let days = TODAY * (1 - (1 - intro) ** 3);
    if (s > 0.12) days = mix(TODAY, 1, ramp(s, 0.12, 0.7));
    if (s > 1.45) days = mix(1, TODAY, ramp(s, 1.45, 2.55));
    if (s > 4.85) days = mix(TODAY, DAYS + 2, clamp((s - 4.9) / 0.75));
    drawField(now, ramp(s, 0.12, 0.75) * (1 - ramp(s, 4.85, 5.6)), days, s > 2 ? full : hero);

    fade(steps[0], ramp(s, 0.55, 0.8) * (1 - ramp(s, 1.25, 1.45)));
    fade(steps[1], ramp(s, 1.45, 1.7) * (1 - ramp(s, 3, 3.2)));
    fade(steps[2], ramp(s, 3.2, 3.45) * (1 - ramp(s, 4.7, 4.95)));
    const side = ramp(s, 0.55, 0.8) * (1 - ramp(s, 4.7, 4.95));
    fade(count, side);
    fade(stopsList, side);
    const total = Math.round(mgOn(clamp(days, 1, DAYS))).toLocaleString("en-US");
    put(mg, "text", total);
    put(mgFinal, "text", s > 4 ? total : "6,000");
    const stopNow = s < 1.45 ? 0 : s < 3.2 ? 1 : s < 4.9 ? 2 : 3;
    stops.forEach((node, i) => node.classList.toggle("on", i === stopNow));

    fade(calendar, ramp(s, 1.3, 1.6));
    fade(dosage, ramp(s, 3.05, 3.35));
    const dose = ramp(s, 0.6, 0.9) * (1 - ramp(s, 1.25, 1.45));
    const goalCard = ramp(s, 3.7, 4) * (1 - ramp(s, 4.65, 4.85));
    fade(dim, dose * 0.86 + goalCard * 0.6);
    for (const [node, v] of [[liftDose, dose], [liftGoal, goalCard]] as const) {
      fade(node, clamp(v * 2));
      put(node, "transform", `scale(${mix(0.62, 1, v).toFixed(4)})`);
    }
    shift(phone, ramp(s, 4.85, 5.55) * (H - phoneTop + 60));
    fade(finish, ramp(s, 5.3, 5.65));
  };

  const playNight = (n: number) => {
    put(time, "text", n < 0.15 ? "8:57" : n < 0.35 ? "8:58" : n < 0.55 ? "8:59" : "9:00");
    shift(clock, (1 - ramp(n, 0.4, 0.8)) * H * 0.2);
    for (const [node, start] of nightItems) {
      const v = ramp(n, start, start + 0.2);
      fade(node, v);
      shift(node, (1 - v) * 24);
    }
    week.firstElementChild?.classList.toggle("done", n > 1.12);
  };

  const playIso = (pos: number) => {
    const r = iso.getBoundingClientRect();
    if (r.top > H * 1.2 || r.bottom < -H) return;
    const t = (pos - at.iso) / H / (stacked ? STACKED_PACE : 1);
    let last = 0;
    chat.forEach((node, i) => {
      const show = pinned
        ? t > -0.12 + i * 0.36
        : node.getBoundingClientRect().top < H * 0.8 || node.classList.contains("said");
      node.classList.toggle("said", show);
      if (show) last = i;
    });
    shift(chatList, -(chatShift[last] ?? 0));
  };

  const playGallery = () => {
    const r = gallery.getBoundingClientRect();
    if (r.top > H || r.bottom < 0) return;
    const rise = (node: HTMLElement, by: number) => {
      const panel = node.parentElement ?? node;
      const v = still ? 1 : ramp((H - panel.getBoundingClientRect().top) / H, 0.1, 0.88);
      shift(node, (1 - v) * by);
    };
    rise(feed, 150);
    rise(question, 60);
    rise(plan, 70);
  };

  // ---- Loop ----------------------------------------------------------------
  let raf = 0;
  let prev = 0;
  let shown = 0; // when the capsules were ready
  let pos: number | null = null;
  let tone = "";
  const frame = (now: number) => {
    const pace = stacked ? STACKED_PACE : 1;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(64, now - prev);
    prev = now;
    glide(dt);
    const real = scrollY;
    // Follow the scroll with a short lag, so wheel steps become one move.
    if (pos === null || still || Math.abs(real - pos) > H * 2.5) pos = real;
    else pos += (real - pos) * (1 - Math.exp(-dt / 50));
    if (Math.abs(real - pos) < 0.2) pos = real;
    const ease = 1 - Math.exp(-dt / 130);
    mouse.x += (aim.x - mouse.x) * ease;
    mouse.y += (aim.y - mouse.y) * ease;
    mouse.on += (aim.on - mouse.on) * ease;

    if (real < at.course + at.courseH && real + H > at.course) {
      if (!shown && frames.length) shown = now;
      const intro = still ? 1 : shown ? clamp((now - shown - 100) / 1500) : 0;
      const s = (pos - at.course) / H;
      playCourse(now, s > 0 ? s / pace : s, intro);
    }
    const n = (pos - at.night) / H;
    const night01 = ramp(n, -0.75, -0.15) * (1 - ramp((pos - at.gallery) / H, -0.55, -0.1));
    fade(dark, night01);
    // The header reads this (landing.css).
    const next = night01 > 0.98 ? "dark" : night01 > 0.5 ? "dusk" : night01 > 0.02 ? "dawn" : "";
    if (next !== tone) {
      tone = next;
      if (tone) html.dataset.tone = tone;
      else delete html.dataset.tone;
    }
    if (n > -1 && n < 3.5 * pace) playNight(n > 0 ? n / pace : n);
    playIso(pos);
    playGallery();
    drawLast(now, dt);
  };

  fit();
  sheet.onload = () => {
    if (!signal.aborted) cutFrames();
  };
  sheet.src = SHEET;
  addEventListener("resize", fit, { signal });
  addEventListener("load", fit, { signal });
  document.fonts.ready.then(() => {
    if (!signal.aborted) fit();
  });
  raf = requestAnimationFrame(frame);

  return () => {
    stop.abort();
    cancelAnimationFrame(raf);
    delete html.dataset.tone;
  };
}
