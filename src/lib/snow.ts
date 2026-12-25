/**
 * Seasonal snow (turned on with `features.snow` in site.config.ts).
 *
 * One fixed, click-through canvas sits under the top bar and over the page.
 * Physics runs in the viewport's frame of reference:
 *  - Flakes fall with gravity, air drag and a gentle sway.
 *  - The pointer acts as wind: moving it pushes nearby flakes along its path and
 *    blows loose snow off the pile.
 *  - Flakes that land build a pile along the bottom edge. Columns slump to an angle
 *    of repose. The pile is capped by a hilly ceiling that never goes above 12% of the
 *    viewport height, so a full pile still looks like drifts rather than a flat shelf.
 *  - 80% of flakes are six-armed crystals that slowly turn; the rest are round.
 *  - Scrolling moves the viewport through the air: flakes keep most of their place in
 *    the page, so they stream past the faster you scroll. A fast scroll down drops the
 *    floor out from under the pile, so snow lifts off and falls back; scrolling up
 *    packs it down.
 * The falling flakes are kept in sessionStorage when a page is left, so the next page
 * carries on mid-fall. The pile starts fresh on every page.
 */

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  /** Sway phase and speed, for the side-to-side drift. */
  ph: number;
  sw: number;
  /** Loose snow thrown off the pile: it rejoins the pile when it lands, and is never respawned. */
  grain: boolean;
  /** How much pile a grain carries back when it lands. */
  load: number;
  /** Crystal (six arms) or a plain round flake; crystals turn as they fall. */
  crystal: boolean;
  rot: number;
  spin: number;
};

const COL = 3; // pile column width, px
const MAX_PILE_FRACTION = 0.12; // pile height cap, as a fraction of the viewport height
const FILL_SECONDS = 290; // roughly how long an empty pile takes to reach the cap (under 6 minutes)
const GRAVITY = 900; // px/s² (scaled down: snow is light and drag-limited)
const DRAG = 2.2; // 1/s, pulls velocity back toward terminal fall speed
const WIND_RADIUS = 300; // px
const PILE_STILL_RADIUS = 150; // px, how far a resting cursor carves into the pile
const STILL_PUSH = 560; // px/s² outward push from a cursor that isn't moving
const WIND_STRENGTH = 9; // how much of the pointer's speed a flake picks up per second
const SCROLL_COUPLING = 0.75; // share of scroll motion flakes keep (1 = fixed in the page)
const LIFT_THRESHOLD = 380; // px/s of downward scroll before the pile lifts off
const MAX_GRAINS = 900;
const CRYSTAL_SHARE = 0.8;
const STORE_KEY = 'snow-state-v4';

/** Small seeded random, so the pile's hill pattern stays the same from page to page. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Returned by startSnow: pause and resume the snow (the snowflake button). */
export type SnowControl = { setEnabled: (on: boolean) => void };

/**
 * Start the snow on a canvas. With `fresh`, it starts clean (no carried-over flakes) with
 * snow drifting in from the top, as when a visitor turns the snow back on.
 */
export function startSnow(canvas: HTMLCanvasElement, opts: { fresh?: boolean } = {}): SnowControl | null {
  const ctxOrNull = canvas.getContext('2d');
  if (!ctxOrNull) return null;
  const ctx: CanvasRenderingContext2D = ctxOrNull;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let maxPile = 0;
  let heights = new Float32Array(0);
  /** Per-column ceiling: rolling hills that top out at maxPile. */
  let cap = new Float32Array(0);
  /** Per-column surface bumps (px), drawn on top of the height for a lumpy texture. */
  let bumps = new Float32Array(0);
  /** Speckles inside the pile: column, depth below the surface (px), shade. */
  let speckles: { i: number; d: number; a: number }[] = [];
  /** Glints on the surface: column, phase, rate. */
  let glints: { i: number; ph: number; sp: number }[] = [];
  let seed = Math.floor(Math.random() * 1e9);
  // Small offscreen map for the pile's shading (see drawPile).
  const shadeCanvas = document.createElement('canvas');
  const shadeCtx = shadeCanvas.getContext('2d') as CanvasRenderingContext2D;
  let shadeImg = new ImageData(1, 1);
  let shadeFrame = 0;
  let flakeTarget = 0;
  let depositScale = 1;
  const parts: Particle[] = [];
  let grainCount = 0;

  // Pointer, with a smoothed velocity so the wind follows the hand, not single events.
  let px = -9999;
  let py = -9999;
  let pvx = 0;
  let pvy = 0;
  let lastMoveT = 0;

  let lastScroll = window.scrollY;
  let scrollVel = 0; // px/s, positive when scrolling down

  const rand = (a: number, b: number) => a + Math.random() * (b - a);

  function terminal(r: number) {
    // Bigger flakes fall a bit faster.
    return 38 + r * 22;
  }

  function newFlake(atTop: boolean): Particle {
    const r = Math.pow(Math.random(), 1.8) * 2.6 + 0.9;
    return {
      x: rand(-20, W + 20),
      y: atTop ? rand(-60, -6) : rand(-20, H - pileHeightAt(0) - 10),
      vx: 0,
      vy: terminal(r) * rand(0.7, 1.1),
      r,
      ph: rand(0, Math.PI * 2),
      sw: rand(0.6, 1.6),
      grain: false,
      load: 0,
      crystal: Math.random() < CRYSTAL_SHARE,
      rot: rand(0, Math.PI),
      spin: rand(-1.2, 1.2),
    };
  }

  function pileHeightAt(x: number) {
    const n = heights.length;
    if (!n) return 0;
    const i = Math.min(n - 1, Math.max(0, Math.floor(x / COL)));
    return heights[i];
  }

  function resize() {
    const oldHeights = heights;
    const oldMax = maxPile;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    maxPile = H * MAX_PILE_FRACTION;

    // Resample the pile onto the new column count, keeping its shape.
    const n = Math.ceil(W / COL) + 1;
    heights = resample(oldHeights, n, oldMax ? maxPile / oldMax : 1);
    buildTerrain(n);
    for (let i = 0; i < n; i++) if (heights[i] > cap[i]) heights[i] = cap[i];
    shadeCanvas.width = n;
    shadeCanvas.height = Math.max(1, Math.ceil((maxPile + 8) / 2));
    shadeImg = shadeCtx.createImageData(shadeCanvas.width, shadeCanvas.height);

    flakeTarget = Math.round(Math.min(210, Math.max(40, (W * H) / 11500)));
    // Deposit per landing so the pile fills in about FILL_SECONDS. Landings per second is
    // roughly flakes × mean fall speed ÷ fall height; mean r² for the size mix is about 3.
    const landingsPerSec = (flakeTarget * terminal(1.6)) / Math.max(H, 1);
    const area = n * maxPile;
    // The 0.41 is measured: flakes land about 2.4x more often than this simple estimate says.
    depositScale = (0.41 * area) / (FILL_SECONDS * landingsPerSec * 3);
  }

  /** The hilly ceiling, surface bumps and texture, all from the session's seed. */
  function buildTerrain(n: number) {
    const r = seeded(seed);
    const p = [r(), r(), r(), r(), r()].map((v) => v * Math.PI * 2);
    // Hill wavelengths in px, so they look the same on any screen width.
    const k1 = (Math.PI * 2) / 900;
    const k2 = (Math.PI * 2) / 380;
    const k3 = (Math.PI * 2) / 150;
    const k4 = (Math.PI * 2) / 60;
    cap = new Float32Array(n);
    let lo = Infinity;
    let hi = -Infinity;
    const raw = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = i * COL;
      const v =
        0.5 * Math.sin(x * k1 + p[0]) +
        0.3 * Math.sin(x * k2 + p[1]) +
        0.14 * Math.sin(x * k3 + p[2]) +
        0.06 * Math.sin(x * k4 + p[3]);
      raw[i] = v;
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
    // Ceiling runs from 55% to 100% of the max, so a full pile is drifts, not a shelf.
    for (let i = 0; i < n; i++) cap[i] = maxPile * (0.55 + (0.45 * (raw[i] - lo)) / Math.max(hi - lo, 1e-6));

    // Small lumps on the surface, smoothed so they read as soft clumps.
    bumps = new Float32Array(n);
    const noise = new Float32Array(n);
    for (let i = 0; i < n; i++) noise[i] = r() * 2 - 1;
    for (let i = 0; i < n; i++) {
      let s = 0;
      let w = 0;
      for (let k = -3; k <= 3; k++) {
        const j = i + k;
        if (j < 0 || j >= n) continue;
        const wk = 4 - Math.abs(k);
        s += noise[j] * wk;
        w += wk;
      }
      bumps[i] = (s / w) * 2.2;
    }

    speckles = [];
    const count = Math.round(n * 1.4);
    for (let s = 0; s < count; s++) speckles.push({ i: Math.floor(r() * n), d: 3 + r() * maxPile, a: 0.08 + r() * 0.14 });
    glints = [];
    const gcount = Math.round(n / 9);
    for (let g = 0; g < gcount; g++) glints.push({ i: Math.floor(r() * n), ph: r() * Math.PI * 2, sp: 0.6 + r() * 1.6 });
  }

  function resample(src: Float32Array, n: number, scale: number) {
    const out = new Float32Array(n);
    if (!src.length) return out;
    for (let i = 0; i < n; i++) {
      const s = (i / Math.max(n - 1, 1)) * (src.length - 1);
      const a = Math.floor(s);
      const b = Math.min(src.length - 1, a + 1);
      out[i] = (src[a] + (src[b] - src[a]) * (s - a)) * scale;
    }
    return out;
  }

  /** Add snow to the pile around x, spread over a few columns like a little mound. */
  function deposit(x: number, amount: number) {
    const n = heights.length;
    const c = Math.floor(x / COL);
    const spread = 2;
    let wsum = 0;
    for (let k = -spread; k <= spread; k++) wsum += spread + 1 - Math.abs(k);
    for (let k = -spread; k <= spread; k++) {
      const i = c + k;
      if (i < 0 || i >= n) continue;
      heights[i] = Math.min(cap[i], heights[i] + (amount * (spread + 1 - Math.abs(k))) / wsum);
    }
  }

  /** Let steep steps slump to an angle of repose, and keep the pile under the cap. */
  function relax() {
    const n = heights.length;
    const repose = 0.9; // max height step between neighbouring columns, px (a soft drift, not a cone)
    for (let pass = 0; pass < 2; pass++) {
      const leftToRight = pass === 0;
      for (let j = 0; j < n - 1; j++) {
        const i = leftToRight ? j : n - 2 - j;
        const d = heights[i] - heights[i + 1];
        if (d > repose) {
          const m = (d - repose) * 0.25;
          heights[i] -= m;
          heights[i + 1] += m;
        } else if (d < -repose) {
          const m = (-d - repose) * 0.25;
          heights[i + 1] -= m;
          heights[i] += m;
        }
      }
    }
    for (let i = 0; i < n; i++) if (heights[i] > cap[i]) heights[i] = cap[i];
  }

  /** Turn a slice of pile at column i into loose grains with the given velocity. */
  function liftFrom(i: number, amount: number, vx: number, vy: number) {
    if (grainCount >= MAX_GRAINS) return;
    const take = Math.min(heights[i], amount);
    if (take <= 0.05) return;
    heights[i] -= take;
    // One grain carries `take` worth of snow back when it lands.
    // Bigger slices come off as bigger clumps.
    const r = Math.min(4.2, 0.9 + take * 0.32);
    parts.push({
      x: i * COL + rand(0, COL),
      y: H - heights[i] - rand(0, 3),
      vx,
      vy,
      r,
      ph: rand(0, Math.PI * 2),
      sw: rand(0.6, 1.6),
      grain: true,
      load: take,
      crystal: false,
      rot: 0,
      spin: 0,
    });
    grainCount++;
  }

  function onPointer(x: number, y: number, t: number) {
    if (px > -9000 && t > lastMoveT) {
      const dt = Math.max((t - lastMoveT) / 1000, 1 / 240);
      const ivx = (x - px) / dt;
      const ivy = (y - py) / dt;
      pvx += (ivx - pvx) * 0.35;
      pvy += (ivy - pvy) * 0.35;
    }
    px = x;
    py = y;
    lastMoveT = t;
  }

  window.addEventListener(
    'pointermove',
    (e) => onPointer(e.clientX, e.clientY, e.timeStamp || performance.now()),
    { passive: true },
  );
  window.addEventListener(
    'touchmove',
    (e) => {
      const t = e.touches[0];
      if (t) onPointer(t.clientX, t.clientY, e.timeStamp || performance.now());
    },
    { passive: true },
  );
  // When the cursor leaves the window, or a finger lifts, the wind stops.
  const clearPointer = () => {
    px = py = -9999;
    pvx = pvy = 0;
  };
  window.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget) clearPointer();
  });
  window.addEventListener('touchend', clearPointer, { passive: true });
  window.addEventListener('blur', clearPointer);

  // Keep the pile between pages in this tab.
  // Keep the falling flakes between pages in this tab, so the next page carries on
  // mid-fall. The pile (and loose clumps thrown off it) start fresh on each page.
  const r1 = (v: number) => Math.round(v * 10) / 10;
  const r2 = (v: number) => Math.round(v * 100) / 100;
  function save() {
    if (!running || draining) {
      try {
        sessionStorage.removeItem(STORE_KEY);
      } catch {
        /* nothing to clear */
      }
      return;
    }
    try {
      sessionStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          w: W,
          vh: H,
          // x, y, vx, vy, r, crystal, rot, spin, phase, sway, grain, load
          p: parts.filter((q) => !q.grain).map((q) => [
            r1(q.x),
            r1(q.y),
            r1(q.vx),
            r1(q.vy),
            r2(q.r),
            q.crystal ? 1 : 0,
            r2(q.rot),
            r2(q.spin),
            r2(q.ph),
            r2(q.sw),
            q.grain ? 1 : 0,
            r2(q.load),
          ]),
        }),
      );
    } catch {
      /* storage off or full: the snow just starts fresh next page */
    }
  }
  function restore() {
    try {
      const raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw) as { p?: number[][]; w?: number; vh?: number };
      if (Array.isArray(data.p)) {
        // If the window changed size between pages, stretch positions to fit.
        const sx = data.w ? W / data.w : 1;
        const sy = data.vh ? H / data.vh : 1;
        for (const a of data.p.slice(0, 2000)) {
          if (!Array.isArray(a) || a.length < 12) continue;
          const n = a.map((v) => Number(v) || 0);
          if (n[10] === 1) continue; // loose pile snow isn't carried over
          const grain = false;
          parts.push({
            x: n[0] * sx,
            y: n[1] * sy,
            vx: n[2],
            vy: n[3],
            r: Math.max(0.5, Math.min(5, n[4])),
            crystal: n[5] === 1,
            rot: n[6],
            spin: n[7],
            ph: n[8],
            sw: n[9],
            grain,
            load: 0,
          });
        }
      }
    } catch {
      /* ignore a bad or missing entry */
    }
  }
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') save();
  });

  /** Spawn the full set of flakes above the view, staggered so they drift in over a few seconds. */
  function freshFromTop() {
    for (let i = parts.length - grainCount; i < flakeTarget; i++) {
      const f = newFlake(true);
      f.y = -rand(6, H * 0.9);
      parts.push(f);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  if (opts.fresh) {
    freshFromTop();
  } else {
    restore();
    // Top up to the usual number of flakes (all of them on a first visit).
    for (let i = parts.length - grainCount; i < flakeTarget; i++) parts.push(newFlake(false));
  }

  let last = performance.now();
  let time = 0;
  let running = true;
  /** Turned off: no new snow; what's in the air falls out and the pile melts, then it stops. */
  let draining = false;

  function step(now: number) {
    if (!running) return;
    let dt = (now - last) / 1000;
    last = now;
    if (dt > 1 / 20) dt = 1 / 20; // after a stall or a hidden tab, don't jump
    if (dt <= 0) {
      requestAnimationFrame(step);
      return;
    }
    time += dt;

    // Scroll: how far the viewport moved this frame, and how fast.
    const sy = window.scrollY;
    const dScroll = sy - lastScroll;
    lastScroll = sy;
    scrollVel += (dScroll / dt - scrollVel) * Math.min(1, dt * 12);

    // Wind dies down when the pointer stops.
    const idle = (now - lastMoveT) / 1000;
    if (idle > 0.05) {
      const k = Math.exp(-dt * 8);
      pvx *= k;
      pvy *= k;
    }
    const pSpeed = Math.hypot(pvx, pvy);

    // Fast scroll down: the floor drops away faster than the snow can follow, so the top of
    // the pile lifts off. Throw it upward (on screen) in proportion to the excess speed.
    if (!draining && scrollVel > LIFT_THRESHOLD) {
      const excess = Math.min(scrollVel - LIFT_THRESHOLD, 5000);
      const n = heights.length;
      const share = Math.min(0.4, (0.05 + excess / 4000) * dt * 6);
      for (let i = 0; i < n; i += 3) {
        if (grainCount >= MAX_GRAINS) break;
        if (heights[i] < 1) continue;
        if (Math.random() > 0.5) continue;
        // Take a little from this column and its neighbours as one clump.
        let amt = 0;
        for (let k = 0; k < 3 && i + k < n; k++) {
          const a = heights[i + k] * share;
          heights[i + k] -= a;
          amt += a;
        }
        heights[i] += amt; // liftFrom takes it back out of column i
        liftFrom(i, amt, rand(-40, 40), -(excess + 250) * rand(0.2, 0.5));
      }
    }

    // Wind over the pile. A moving cursor blows snow off along its path, harder and in
    // bigger clumps when it is down inside the pile. A cursor resting near the pile slowly
    // blows a hollow around itself.
    const pointerOn = px > -9000;
    if (!draining && pointerOn && py > H - maxPile - WIND_RADIUS) {
      const n = heights.length;
      const c0 = Math.max(0, Math.floor((px - WIND_RADIUS) / COL));
      const c1 = Math.min(n - 1, Math.ceil((px + WIND_RADIUS) / COL));
      const inPile = py > H - pileHeightAt(px) - 6;
      const boost = inPile ? 2.6 : 1;
      for (let i = c0; i <= c1; i++) {
        if (heights[i] < 0.5) continue;
        const sx = i * COL;
        const surf = H - heights[i];
        // Distance to the snow: to the surface, or zero for snow that covers the cursor.
        const dy = py > surf ? 0 : surf - py;
        const dist = Math.hypot(sx - px, dy);
        if (dist > WIND_RADIUS) continue;
        const f = 1 - dist / WIND_RADIUS;
        const dir = sx < px ? -1 : 1;
        if (pSpeed > 60) {
          if (Math.random() > f * (inPile ? 0.9 : 0.6)) continue;
          const amt = Math.min(heights[i], (pSpeed / 1000) * f * dt * 60 * boost);
          liftFrom(
            i,
            amt,
            pvx * rand(0.3, 0.7) + dir * pSpeed * f * 0.15 * boost,
            Math.min(-60, pvy * 0.4) - pSpeed * f * rand(0.1, 0.3) * boost,
          );
        } else {
          // Still cursor: gentle and steady, pushing snow outward and up, within a tighter
          // radius so a cursor resting while someone reads doesn't eat the whole pile.
          const fs = 1 - dist / PILE_STILL_RADIUS;
          if (fs <= 0.1 || Math.random() > fs * 0.35) continue;
          const amt = Math.min(heights[i], fs * fs * dt * 55);
          liftFrom(i, amt, dir * rand(60, 160) * fs, -rand(80, 200) * fs);
        }
      }
    }

    if (draining) {
      // Melt the pile away over about a second while the last flakes fall.
      for (let i = 0; i < heights.length; i++) heights[i] = Math.max(0, heights[i] - (heights[i] * 2.5 + 8) * dt);
    }

    relax();

    // Particles.
    for (let idx = parts.length - 1; idx >= 0; idx--) {
      const p = parts[idx];

      // Scrolling: flakes keep most of their place in the page.
      p.y -= dScroll * SCROLL_COUPLING;

      // Gravity and drag toward a sway around terminal speed.
      const tv = terminal(p.r);
      const sway = Math.sin(time * p.sw + p.ph) * (10 + p.r * 4);
      p.vy += GRAVITY * dt * 0.08;
      p.vx += (sway - p.vx) * DRAG * dt;
      p.vy += (tv - p.vy) * DRAG * dt;

      // Pointer wind: flakes are carried along by a moving cursor, and a still cursor
      // keeps a pocket of clear air around itself.
      if (pointerOn) {
        const dx = p.x - px;
        const dy = p.y - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < WIND_RADIUS * WIND_RADIUS) {
          const d = Math.sqrt(d2) || 1;
          const f = 1 - d / WIND_RADIUS;
          const g = f * f * WIND_STRENGTH * dt;
          p.vx += pvx * g;
          p.vy += pvy * g;
          // Outward push: a puff that grows with cursor speed, plus a steady breeze at rest.
          const out = pSpeed * g * 0.15 + STILL_PUSH * f * f * dt;
          p.vx += (dx / d) * out;
          p.vy += (dy / d) * out;
        }
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.spin * dt;

      // Wrap sideways.
      if (p.x < -30) p.x += W + 60;
      else if (p.x > W + 30) p.x -= W + 60;

      // Landed on the pile (only when actually falling, not when a scroll carried it down).
      const floor = H - pileHeightAt(p.x);
      if (draining && p.y - p.r > Math.max(floor, H - 2)) {
        // Turned off: flakes fall out through the bottom and are gone.
        if (p.grain) grainCount--;
        parts.splice(idx, 1);
        continue;
      }
      if (!draining && p.y + p.r >= floor) {
        if (p.grain) {
          deposit(p.x, p.load);
          parts.splice(idx, 1);
          grainCount--;
          continue;
        }
        if (dScroll < 0 && p.vy < tv * 1.5) {
          // Carried down by scrolling up: treat as passing by, re-enter from the top.
          Object.assign(p, newFlake(true));
          continue;
        }
        deposit(p.x, depositScale * p.r * p.r);
        Object.assign(p, newFlake(true));
        continue;
      }

      // Pushed off the top (by wind or by scrolling down): flakes come back in lower down,
      // as if the viewport has moved into fresh snow; grains fall back on their own.
      // Flakes still waiting above the view (a fresh start) aren't "pushed off": only ones
      // moving up, or carried up by a scroll.
      if (p.y < -80 && (draining || p.vy < 0 || dScroll > 0)) {
        if (draining) {
          if (p.grain) grainCount--;
          parts.splice(idx, 1);
          continue;
        }
        if (p.grain) {
          if (p.y < -H) {
            // Thrown far above the view: it lands somewhere out of sight, back onto the pile.
            deposit(p.x, p.load);
            parts.splice(idx, 1);
            grainCount--;
          }
          continue;
        }
        if (dScroll > 0) {
          p.y += H * rand(0.6, 0.95);
          if (p.y > H - pileHeightAt(p.x) - 4) p.y = rand(0, H * 0.5);
        } else {
          Object.assign(p, newFlake(true));
        }
      }
    }

    if (draining) {
      let left = 0;
      for (let i = 0; i < heights.length; i++) if (heights[i] > left) left = heights[i];
      if (parts.length === 0 && left < 0.2) {
        // All gone: stop until it's turned back on.
        running = false;
        draining = false;
        ctx.clearRect(0, 0, W, H);
        canvas.style.display = 'none';
        return;
      }
      draw();
      requestAnimationFrame(step);
      return;
    }

    // Keep the flake count on target (resizes change it).
    let flakes = parts.length - grainCount;
    while (flakes < flakeTarget) {
      parts.push(newFlake(true));
      flakes++;
    }
    if (flakes > flakeTarget + 20) {
      for (let i = parts.length - 1; i >= 0 && flakes > flakeTarget; i--) {
        if (!parts[i].grain) {
          parts.splice(i, 1);
          flakes--;
        }
      }
    }

    draw();
    requestAnimationFrame(step);
  }

  /** Snow colours come from the --snow-* tokens in global.css, re-read when the theme changes. */
  type Palette = {
    flake: string;
    pileTop: string;
    pileMid: string;
    pileBottom: string;
    shade: [number, number, number];
    crest: string;
    edge: string;
    glint: string;
  };
  let palette: Palette | null = null;
  let paletteTheme = '';
  function readPalette(theme: string): Palette {
    if (palette && paletteTheme === theme) return palette;
    const cs = getComputedStyle(document.documentElement);
    const v = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;
    const rgb = v('--snow-shade-rgb', '128, 154, 190')
      .split(',')
      .map((n) => Number(n.trim()) || 0);
    palette = {
      flake: v('--snow-flake', 'white'),
      pileTop: v('--snow-pile-top', 'white'),
      pileMid: v('--snow-pile-mid', 'white'),
      pileBottom: v('--snow-pile-bottom', 'white'),
      shade: [rgb[0] ?? 0, rgb[1] ?? 0, rgb[2] ?? 0],
      crest: v('--snow-crest', 'white'),
      edge: v('--snow-edge', 'transparent'),
      glint: v('--snow-glint', 'white'),
    };
    paletteTheme = theme;
    return palette;
  }

  function draw() {
    const theme = document.documentElement.dataset.theme || 'dark';
    const light = theme !== 'dark';
    const pal = readPalette(theme);
    ctx.clearRect(0, 0, W, H);
    drawFlakes(pal);
    drawPile(light, pal);
  }

  function drawFlakes(pal: Palette) {
    const colour = pal.flake;
    // Round flakes and thrown clumps: one filled path.
    const round = new Path2D();
    // Crystals: six arms (three lines through the centre), with side branches on the big
    // ones. Two stroked paths, thin for small crystals and a little heavier for big ones.
    const small = new Path2D();
    const big = new Path2D();
    for (const p of parts) {
      if (p.y < -12 || p.y > H + 12) continue;
      if (!p.crystal) {
        round.moveTo(p.x + p.r, p.y);
        round.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        continue;
      }
      const L = p.r * 2.1;
      const path = L > 4 ? big : small;
      for (let k = 0; k < 3; k++) {
        const a = p.rot + (k * Math.PI) / 3;
        const c = Math.cos(a) * L;
        const sn = Math.sin(a) * L;
        path.moveTo(p.x - c, p.y - sn);
        path.lineTo(p.x + c, p.y + sn);
      }
      if (L > 4) {
        const b = L * 0.38;
        for (let k = 0; k < 6; k++) {
          const a = p.rot + (k * Math.PI) / 3;
          const bx = p.x + Math.cos(a) * L * 0.58;
          const by = p.y + Math.sin(a) * L * 0.58;
          for (const side of [-1, 1]) {
            const ba = a + side * (Math.PI / 3);
            path.moveTo(bx, by);
            path.lineTo(bx + Math.cos(ba) * b, by + Math.sin(ba) * b);
          }
        }
      }
    }
    ctx.fillStyle = colour;
    ctx.fill(round);
    ctx.strokeStyle = colour;
    ctx.lineCap = 'round';
    ctx.lineWidth = 0.9;
    ctx.stroke(small);
    ctx.lineWidth = 1.15;
    ctx.stroke(big);
  }

  function drawPile(light: boolean, pal: Palette) {
    const n = heights.length;
    if (!n) return;
    let any = false;
    for (let i = 0; i < n; i++)
      if (heights[i] > 0.4) {
        any = true;
        break;
      }
    if (!any) return;

    // Surface height with soft lumps; lumps shrink to nothing where the snow is thin.
    const surf = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const h = heights[i];
      surf[i] = h <= 0.2 ? 0 : h + bumps[i] * Math.min(1, h / 12);
    }

    const top = new Path2D();
    top.moveTo(-2, H - surf[0]);
    for (let i = 1; i < n; i++) {
      const x0 = (i - 1) * COL;
      const x1 = i * COL;
      top.quadraticCurveTo(x0, H - surf[i - 1], (x0 + x1) / 2, (H - surf[i - 1] + H - surf[i]) / 2);
    }
    top.lineTo(W + 2, H - surf[n - 1]);
    const body = new Path2D(top);
    body.lineTo(W + 2, H + 2);
    body.lineTo(-2, H + 2);
    body.closePath();

    // Body: bright near the surface, cooler and bluer deeper down, like snow in shade.
    const grad = ctx.createLinearGradient(0, H - maxPile, 0, H);
    grad.addColorStop(0, pal.pileTop);
    grad.addColorStop(0.55, pal.pileMid);
    grad.addColorStop(1, pal.pileBottom);
    ctx.fillStyle = grad;
    ctx.fill(body);

    ctx.save();
    ctx.clip(body);

    // Shading from a light up and to the left: slopes facing right and hollows go a cool
    // blue, slopes facing the light stay bright. The shade is smoothed along the pile so it
    // fades in and out like real light, then drawn as a few soft strokes (bucketed by
    // strength) clipped to the inside of the pile.
    const raw = new Float32Array(n);
    for (let i = 4; i < n - 4; i++) {
      if (heights[i] < 2) continue;
      const slope = (surf[i + 4] - surf[i - 4]) / (8 * COL); // + rises to the right (faces the light)
      const hollow = (surf[i - 4] + surf[i + 4] - 2 * surf[i]) / 8; // + in a dip
      raw[i] = Math.min(1, Math.max(0, -slope * 2.2) + Math.max(0, hollow * 0.3)) * Math.min(1, heights[i] / 10);
    }
    const shadeArr = new Float32Array(n);
    const R = 7;
    for (let i = 0; i < n; i++) {
      let sum = 0;
      let w = 0;
      for (let k = -R; k <= R; k++) {
        const j = i + k;
        if (j < 0 || j >= n) continue;
        const wk = R + 1 - Math.abs(k);
        sum += raw[j] * wk;
        w += wk;
      }
      shadeArr[i] = sum / w;
    }
    // Paint the shade into a small map (one pixel per column, two px per row) that fades
    // with depth below the surface, then let the canvas scale it up smoothly.
    // The pile changes slowly, so the map is repainted every other frame.
    shadeFrame++;
    const repaint = shadeFrame % 2 === 0;
    const rows = shadeImg.height;
    const data = shadeImg.data;
    const topY = H - rows * 2;
    const [sr, sg, sb] = pal.shade;
    const peak = light ? 0.2 : 0.3;
    for (let i = 0; repaint && i < n; i++) {
      const sh = shadeArr[i] * peak;
      const surfY = H - surf[i];
      for (let r = 0; r < rows; r++) {
        const o = (r * n + i) * 4;
        const depth = topY + r * 2 + 1 - surfY;
        let a = 0;
        // Starts a few px below the surface, so the top edge itself stays white.
        if (depth > 0 && sh > 0.004) a = sh * Math.min(1, depth / 8) * (0.12 + 0.88 * Math.exp(-depth / 18));
        data[o] = sr;
        data[o + 1] = sg;
        data[o + 2] = sb;
        data[o + 3] = Math.round(Math.min(1, a) * 255);
      }
    }
    if (repaint) shadeCtx.putImageData(shadeImg, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(shadeCanvas, 0, topY, n * COL, rows * 2);

    // Grainy texture: faint speckles under the surface.
    ctx.fillStyle = `rgb(${sr},${sg},${sb})`;
    for (const sp of speckles) {
      if (sp.d > surf[sp.i] - 2) continue;
      ctx.globalAlpha = sp.a * (light ? 0.6 : 0.8);
      ctx.fillRect(sp.i * COL + ((sp.d * 7) % COL), H - surf[sp.i] + sp.d, 1.2, 1.2);
    }
    ctx.globalAlpha = 1;

    // A soft bright crest just inside the surface, where the light catches the top.
    ctx.strokeStyle = pal.crest;
    ctx.lineWidth = 2;
    ctx.translate(0, 1.2);
    ctx.stroke(top);
    ctx.translate(0, -1.2);
    ctx.restore();

    // A near-white edge so white snow still separates from the page (transparent in dark mode).
    if (pal.edge !== 'transparent') {
      ctx.lineWidth = 1;
      ctx.strokeStyle = pal.edge;
      ctx.stroke(top);
    }

    // Sparkle: a few glints on the surface that twinkle.
    ctx.fillStyle = pal.glint;
    for (const g of glints) {
      if (heights[g.i] < 3) continue;
      const t = Math.sin(time * g.sp + g.ph);
      if (t < 0.9) continue;
      const a = (t - 0.9) * 10;
      ctx.globalAlpha = a * (light ? 0.7 : 0.9);
      const x = g.i * COL;
      const y = H - surf[g.i] + 2.5;
      const s = 1.2 + a * 1.3;
      ctx.fillRect(x - s, y - 0.5, s * 2, 1);
      ctx.fillRect(x - 0.5, y - s, 1, s * 2);
    }
    ctx.globalAlpha = 1;
  }

  requestAnimationFrame(step);

  return {
    setEnabled(on: boolean) {
      if (on) {
        // Back on: start over, with an empty pile and fresh snow drifting in from the top.
        draining = false;
        parts.length = 0;
        grainCount = 0;
        heights.fill(0);
        freshFromTop();
        canvas.style.display = '';
        if (!running) {
          running = true;
          last = performance.now();
          lastScroll = window.scrollY;
          scrollVel = 0;
          requestAnimationFrame(step);
        }
      } else if (running) {
        // Off: let what's already falling finish, then stop (see `draining` in step).
        draining = true;
      }
    },
  };
}

