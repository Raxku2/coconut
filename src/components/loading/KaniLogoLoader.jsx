import { createEffect, onCleanup } from "solid-js";

/**
 * KaniLogoLoader
 * Universal SolidJS 1.x & 2.0 animated logo + circular comet loader.
 * Zero external dependencies (no GSAP required), 120Hz-ready, zero per-frame GC.
 *
 * ============================================================================
 * PROPS REFERENCE
 * ============================================================================
 * @prop {number} [size=160]
 *   Outer width and height of the component in pixels.
 *
 * @prop {string} [color="currentColor"]
 *   Solid fill color for the entire logo (K + face + all 3 hair locks).
 *   Used whenever `logoGradient` is not provided.
 *
 * @prop {string[] | { colors?: string[], stops?: Array<{ offset: string, color: string, opacity?: number }>, angle?: number } | null} [logoGradient=null]
 *   Applies one continuous linear gradient across the entire logo from any angle.
 *   - Shorthand array: `["#FFFFFF", "#C4B5FD", "#6E56CF"]` (uses `logoGradientAngle`)
 *   - Full object: `{ angle: 135, stops: [{ offset: "0%", color: "#FFF" }, { offset: "100%", color: "#6E56CF", opacity: 0.92 }] }`
 *
 * @prop {number} [logoGradientAngle=135]
 *   Direction of `logoGradient` in degrees (0–360, standard CSS linear-gradient angles):
 *   - `0`   = bottom → top
 *   - `45`  = bottom-left → top-right
 *   - `90`  = left → right
 *   - `135` = top-left → bottom-right (default)
 *   - `180` = top → bottom
 *   - `270` = right → left
 *   (Overridden if `logoGradient.angle` is set.)
 *
 * @prop {string} [ringColor="currentColor"]
 *   Solid color for the circular comet loader. Used when `ringGradient` is not set.
 *
 * @prop {string[] | null} [ringGradient=null]
 *   Optional color array from fading tail → bright leading tip of the circular comet.
 *   Example: `["#6E56CF", "#A78BFA", "#FFFFFF"]`
 *
 * @prop {string} [trackColor="rgba(128, 128, 128, 0.16)"]
 *   Color of the subtle circular background track. Pass `"transparent"` to hide it.
 *
 * @prop {number} [ringWidth=3.0]
 *   Stroke thickness of the circular loader and background track (in SVG units).
 *
 * @prop {boolean} [ringGlow=true]
 *   Adds a soft, GPU-friendly radial glow halo at the leading comet tip (zero blur filter cost).
 *
 * @prop {number} [ringDuration=1.45]
 *   Seconds per full 360° orbit of the circular comet ring.
 *
 * @prop {string} [ringEasing="linear"]
 *   CSS timing function for the ring orbit:
 *   - `"linear"` for steady precision
 *   - `"cubic-bezier(0.42, 0.08, 0.58, 0.92)"` for subtle luxury orbital momentum
 *
 * @prop {boolean} [loading=true]
 *   Shows and orbits the circular loading ring. Switching to `false` smoothly fades the ring
 *   out and pauses its GPU animation (0% GPU draw when idle).
 *
 * @prop {boolean} [animateHair=true]
 *   Enables the independent 3-lash soft-wind physics simulation. Switching to `false` smoothly
 *   settles all 3 hair locks back to their exact original vector rest positions.
 *
 * @prop {number} [windStrength=1]
 *   Breeze amplitude multiplier (`0.6` = subtle luxury idle, `1` = balanced flow, `1.35` = fuller breeze).
 *
 * @prop {number} [windDuration=3.8]
 *   Primary wind wave period in seconds (higher = slower, dreamier floating motion).
 *
 * @prop {number} [maxFps=0]
 *   Optional FPS cap for the hair physics loop.
 *   `0` runs uncapped at the display's native refresh rate (true 120Hz / 144Hz).
 *   Set to `60` or `30` to cap CPU/battery usage explicitly.
 *
 * @prop {boolean} [pauseOffscreen=true]
 *   Automatically pauses hair physics and ring orbit when scrolled out of view or tab is hidden.
 *
 * @prop {boolean} [respectReducedMotion=true]
 *   Respects OS `prefers-reduced-motion: reduce` (settles hair to rest automatically).
 *
 * @prop {string} [class=""]
 *   Optional CSS class string applied to the outer wrapper `<div>`.
 *
 * @prop {string} [ariaLabel]
 *   Custom accessible label. Defaults to `"Loading"` while `loading` is true, else `"Kani Logo"`.
 * ============================================================================
 */

// --- Universal SolidJS 1.x & 2.0 Effect Bridge ---
// Solid 1.x: passes 2nd arg as initial `prev` into 1st fn; cleanup via onCleanup().
// Solid 2.0: runs 1st fn (tracked compute, `prev` starts undefined) then 2nd fn (untracked effect returning cleanup).
const runEffect = (compute, effect) => {
    createEffect((prev) => {
        const value = compute();
        if (prev === effect) {
            const cleanup = effect(value);
            if (typeof cleanup === "function") onCleanup(cleanup);
            return effect;
        }
        return value;
    }, effect);
};

// --- Inject GPU-composited CSS keyframes once per document ---
const STYLE_ID = "kani-logo-loader-css";
let instanceCounter = 0;

const ensureStyles = () => {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
    @keyframes kani-orbit-spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
    document.head.appendChild(style);
};

// --- Exact static vector paths from kani_icon_black_p.svg ---
const FACE_UPPER_PATH =
    "m 81.797,20.081 c 0,0 5.039,2.606 6.981,11.259 0.685,3.05 -0.262,5.957 -0.391,8.134 -0.2,3.36 -0.001,4.766 2.361,7.772 1.377,1.751 4.586,5.03 0.476,7.368 -0.879,0.5 -2.122,0.668 -1.322,2.606 0.508,1.232 0.176,2.173 -0.17,2.646 -1.528,2.083 -6.282,-0.068 -6.282,-0.068 0,0 2.792,-0.172 3.914,-1.213 0.335,-0.31 -0.32,-1.654 -0.369,-2.232 -0.049,-0.57 0.199,-1.708 0.483,-2.119 0.365,-0.527 1.261,-1.124 1.676,-1.313 0.288,-0.131 1.243,-0.521 1.406,-1.205 0.147,-0.618 -0.635,-1.356 -1.06,-2.003 -0.84,-1.28 -2.54,-2.971 -3.475,-6.52 -0.595,-2.26 0.138,-5.992 0.366,-8.139 0.212,-2 -0.194,-3.639 -0.471,-4.57 -1.09,-3.655 -2.819,-6.483 -5.386,-8.738 -2.566,-2.256 0.758,-2.229 0.758,-2.229 z";

const FACE_LOWER_AND_EYE_PATH =
    "m 64.635,64.667 c 1.922,0.899 2.534,1.714 6.655,2.753 3.52,0.835 6.597,1.374 9.836,2.022 3.513,0.26 3.854,-0.357 4.108,-2.168 -0.08,-1.111 -0.473,-2.45 -0.194,-3.302 0.15,-0.417 0.536,-1.271 1.329,-1.792 0,0 0.39,-0.233 0.055,-0.529 -0.625,-0.515 -2.003,-1.439 -2.814,-1.82 l 4.428,0.219 0.632,0.248 c 0.412,0.44 0.532,0.88 0.619,1.32 0.066,0.473 -0.014,0.951 -0.495,1.388 a 5.7,5.7 0 0 0 -0.908,0.963 c -0.234,0.336 -0.425,0.824 -0.22,1.306 0.17,1.076 0.12,1.94 0.041,2.874 -0.856,3.42 -3.288,4.483 -6.71,3.946 a 920,920 0 0 0 -4.84,-0.921 c -1.881,-0.252 -3.24,0.615 -4.4,1.911 -0.911,1.108 -1.206,2.37 -1.512,3.63 -0.17,1.197 -0.14,1.84 -0.107,2.48 l -2.34,-3.085 c 0.358,-3.169 1.637,-5.178 3.602,-6.325 -4.179,-1.284 -5.723,-3.504 -6.765,-5.118 m 18.398,-25.13 c 0,0 -0.945,-0.215 -2.27,0.36 -1.325,0.575 -2.894,1.51 -3.167,1.715 -0.273,0.205 -0.994,0.546 -0.4,-0.185 0.595,-0.73 2.573,-2.212 3.967,-2.738 1.393,-0.526 2.738,-0.39 3.079,-0.117 0.34,0.273 0.643,0.692 0.623,0.955 -0.02,0.263 -0.214,0.36 -0.438,0.341 -0.224,-0.02 -1.394,-0.331 -1.394,-0.331 m -5.213,5.748 c 2.603,2.852 5.532,2.745 7.62,1.735 -0.957,-0.302 -1.581,-1.128 -1.715,-2.475 -0.738,0.811 -0.642,2.067 -5.905,0.74";

const K_TOP_RIGHT_SERIF =
    "m 100.037,11.705 c 2.31,0 2.339,0.356 2.339,1.295 0,0.822 -0.186,1.124 -1.464,1.124 -6.484,0.385 -11.725,3.006 -15.891,7.562 -0.255,0.279 -0.34,0.826 -0.083,1.251 l -6.672,-3.356 -3.118,-1.598 -3.066,0.72 c 0.042,-0.184 0.075,-0.322 0.086,-0.544 L 72.146,16.19 c 0.039,-1.35 -1.313,-2.137 -1.8,-2.137 -0.673,0 -0.75,-0.622 -0.75,-1.218 0,-0.636 0.13,-1.053 0.819,-1.053 z";

const K_BOTTOM_RIGHT_LEG =
    "m 45.043,68.911 c 2.082,-1.593 4.165,-2.617 6.248,-3.876 3.68,-2.126 8.778,-4.293 15.292,-9.487 -2.41,3.211 -5.549,6.44 -9.72,9.696 5.864,4.533 9.405,8.99 10.918,10.502 4.115,4.116 9.909,11.653 14.023,15.766 6.142,6.332 11.974,11.745 18.942,13.363 2.631,0.63 3.84,0.694 5.099,0.81 0.963,0 1.075,0.889 1.075,1.215 0,0.608 -0.254,1.31 -1.356,1.31 H 86.481 c -4.404,0 -10.16,-2.814 -15.622,-8.56 C 62.879,90.857 56.642,82.743 45.043,68.91";

const K_LEFT_STEM =
    "m 38.797,74.136 c -0.108,9.417 -0.085,20.034 0.725,25.421 0.402,3.036 1.24,4.708 4.326,5.379 1.933,0.401 3.867,0.54 5.8,0.772 1.21,0 1.333,0.786 1.333,1.263 0,0.554 -0.231,1.3 -1.094,1.3 H 44.46 l -5.5,-0.973 -4.701,-2.385 -1.053,-3.134 C 26.741,91.007 33.118,79.219 38.796,74.136 M 24.461,36.135 24.508,46.212 c 4.579,-3.415 9.02,-5.857 14.312,-7.75 V 26.078 c 0,-10.966 2.54,-11.833 9.12,-11.833 1.01,0 1.249,-0.405 1.24,-1.24 0,-0.98 -0.42,-1.31 -1.31,-1.31 H 14.125 c -0.573,0 -1.017,0.445 -1.017,1.018 0,1.117 0.265,1.462 1.462,1.462 8.519,0 9.845,3.25 9.845,9.845 z";

// Original hair path (path3) decomposed into 21 exact relative cubic segments
const HAIR_START = [72.169, 18.158];
const HAIR_REL_CUBICS = [
    [0, 0, -0.624, 11.693, -28.687, 21.515],
    [-14.82, 5.187, -23.018, 12.174, -26.934, 18.705],
    [-3.498, 5.835, -3.468, 11.541, -3.468, 11.541],
    [0, 0, 1.873, -7.084, 8.993, -13.266],
    [5.286, -4.59, 15.739, -8.533, 18.446, -9.496],
    [19.391, -6.896, 30.054, -11.126, 34.3, -26.972],
    [0, 0, 2.975, 18.848, -26.603, 27.769],
    [-27.977, 8.437, -31.567, 17.945, -34.357, 28.357],
    [-0.414, 1.547, -0.37, 9.243, 1.779, 14.48],
    [2.443, 5.955, 7.108, 10.621, 7.108, 10.621],
    [0, 0, -6.82, -11.711, -3.943, -22.45],
    [3.111, -11.613, 12.149, -17.98, 22.695, -22.814],
    [5.708, -2.617, 10.403, -4.158, 10.403, -4.158],
    [0, 0, -22.607, 9.51, -28.064, 22.295],
    [-5.456, 12.784, 0.312, 24.01, 4.21, 27.751],
    [2.57, 2.467, 5.86, 4.708, 8.367, 5.38],
    [4.281, 1.147, 8.47, 0.856, 8.47, 0.856],
    [0, 0, -19.16, -4.245, -15.98, -23.464],
    [2.994, -18.091, 29.482, -24.13, 41.238, -36.716],
    [13.252, -14.187, 11.225, -23.386, 11.225, -25.257],
    [0, -1.87, -3.586, -7.483, -3.586, -7.483],
];

const ALL_ABS = (() => {
    let cx = HAIR_START[0];
    let cy = HAIR_START[1];
    return HAIR_REL_CUBICS.map(([dx1, dy1, dx2, dy2, dx, dy]) => {
        const seg = {
            c1: [cx + dx1, cy + dy1],
            c2: [cx + dx2, cy + dy2],
            p: [cx + dx, cy + dy],
        };
        cx += dx;
        cy += dy;
        return seg;
    });
})();

const P0 = HAIR_START;
const P6 = ALL_ABS[5].p;
const P13 = ALL_ABS[12].p;

// --- High-Density Mesh Subdivision (Exact de Casteljau Cubic Split) ---

const midPt = (a, b) => [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5];
const distPt = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

const subdivideCubicRec = (p0, seg, maxLen, depth, out) => {
    const approxLen =
        0.5 *
        (distPt(p0, seg.p) +
            distPt(p0, seg.c1) +
            distPt(seg.c1, seg.c2) +
            distPt(seg.c2, seg.p));

    if (depth <= 0 || approxLen <= maxLen) {
        out.push(seg);
        return;
    }

    const m01 = midPt(p0, seg.c1);
    const m12 = midPt(seg.c1, seg.c2);
    const m23 = midPt(seg.c2, seg.p);
    const m012 = midPt(m01, m12);
    const m123 = midPt(m12, m23);
    const m0123 = midPt(m012, m123);

    subdivideCubicRec(p0, { c1: m01, c2: m012, p: m0123 }, maxLen, depth - 1, out);
    subdivideCubicRec(m0123, { c1: m123, c2: m23, p: seg.p }, maxLen, depth - 1, out);
};

const refineMesh = (startPt, segments, maxLen = 12, maxDepth = 2) => {
    const out = [];
    let prev = startPt;
    for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        subdivideCubicRec(prev, seg, maxLen, maxDepth, out);
        prev = seg.p;
    }
    return out;
};

// --- High-Density Inextensible FK Spine Rig (Zero-GC Typed Arrays) ---

const sampleCatmullRom = (pts, samplesPerSpan = 12) => {
    const out = [];
    const n = pts.length;
    for (let i = 0; i < n - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(n - 1, i + 2)];
        const steps = i === n - 2 ? samplesPerSpan : samplesPerSpan - 1;
        for (let k = 0; k <= steps; k++) {
            const t = k / samplesPerSpan;
            const t2 = t * t;
            const t3 = t2 * t;
            out.push([
                0.5 *
                (2 * p1[0] +
                    (-p0[0] + p2[0]) * t +
                    (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
                    (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
                0.5 *
                (2 * p1[1] +
                    (-p0[1] + p2[1]) * t +
                    (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
                    (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
            ]);
        }
    }
    return out;
};

const unwrapAnglesInPlace = (arr, len) => {
    for (let i = 1; i < len; i++) {
        let diff = arr[i] - arr[i - 1];
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        arr[i] = arr[i - 1] + diff;
    }
};

const buildSpine = (controlPts) => {
    const pts = sampleCatmullRom(controlPts, 12);
    const count = pts.length;
    const restX = new Float64Array(count);
    const restY = new Float64Array(count);
    const boneLen = new Float64Array(count - 1);
    const boneAngle = new Float64Array(count - 1);
    const s = new Float64Array(count);
    const restTheta = new Float64Array(count);
    const restNx = new Float64Array(count);
    const restNy = new Float64Array(count);

    for (let i = 0; i < count; i++) {
        restX[i] = pts[i][0];
        restY[i] = pts[i][1];
    }

    let totalLen = 0;
    s[0] = 0;
    for (let i = 0; i < count - 1; i++) {
        const dx = restX[i + 1] - restX[i];
        const dy = restY[i + 1] - restY[i];
        const len = Math.hypot(dx, dy);
        boneLen[i] = len;
        boneAngle[i] = Math.atan2(dy, dx);
        totalLen += len;
        s[i + 1] = totalLen;
    }

    for (let i = 0; i < count; i++) s[i] /= totalLen;
    unwrapAnglesInPlace(boneAngle, count - 1);

    restTheta[0] = boneAngle[0];
    restTheta[count - 1] = boneAngle[count - 2];
    for (let i = 1; i < count - 1; i++) {
        restTheta[i] = 0.5 * (boneAngle[i - 1] + boneAngle[i]);
    }
    for (let i = 0; i < count; i++) {
        restNx[i] = -Math.sin(restTheta[i]);
        restNy[i] = Math.cos(restTheta[i]);
    }

    return {
        count,
        restX,
        restY,
        boneLen,
        boneAngle,
        s,
        restTheta,
        restNx,
        restNy,
        // Pre-allocated scratch buffers (zero allocations per frame)
        posX: new Float64Array(count),
        posY: new Float64Array(count),
        theta: new Float64Array(count),
        segAngles: new Float64Array(count - 1),
    };
};

const bindPointToSpine = (pt, spine) => {
    let bestDistSq = Infinity;
    let bestIdx = 0;
    let bestT = 0;

    for (let i = 0; i < spine.count - 1; i++) {
        const ax = spine.restX[i];
        const ay = spine.restY[i];
        const abx = spine.restX[i + 1] - ax;
        const aby = spine.restY[i + 1] - ay;
        const abLenSq = abx * abx + aby * aby || 1e-6;
        const t = Math.max(0, Math.min(1, ((pt[0] - ax) * abx + (pt[1] - ay) * aby) / abLenSq));
        const px = ax + abx * t;
        const py = ay + aby * t;
        const distSq = (pt[0] - px) ** 2 + (pt[1] - py) ** 2;
        if (distSq < bestDistSq) {
            bestDistSq = distSq;
            bestIdx = i;
            bestT = t;
        }
    }

    const sx = spine.restX[bestIdx] + (spine.restX[bestIdx + 1] - spine.restX[bestIdx]) * bestT;
    const sy = spine.restY[bestIdx] + (spine.restY[bestIdx + 1] - spine.restY[bestIdx]) * bestT;
    const theta0 =
        spine.restTheta[bestIdx] + (spine.restTheta[bestIdx + 1] - spine.restTheta[bestIdx]) * bestT;
    const dx = pt[0] - sx;
    const dy = pt[1] - sy;
    const cos = Math.cos(theta0);
    const sin = Math.sin(theta0);

    return {
        idx: bestIdx,
        t: bestT,
        along: dx * cos + dy * sin,
        perp: -dx * sin + dy * cos,
    };
};

const createRiggedLock = (startPt, rawSegments, spinePts, mode) => {
    const spine = buildSpine(spinePts);
    const refined = refineMesh(startPt, rawSegments, 12, 2);
    const bind = (pt) => bindPointToSpine(pt, spine);
    const segCount = refined.length;

    // Flat typed arrays for bound control points (maximum cache locality)
    const ptCount = 1 + segCount * 3;
    const bIdx = new Int16Array(ptCount);
    const bT = new Float64Array(ptCount);
    const bAlong = new Float64Array(ptCount);
    const bPerp = new Float64Array(ptCount);

    const writeBind = (slot, pt) => {
        const b = bind(pt);
        bIdx[slot] = b.idx;
        bT[slot] = b.t;
        bAlong[slot] = b.along;
        bPerp[slot] = b.perp;
    };

    writeBind(0, startPt);
    for (let i = 0; i < segCount; i++) {
        const base = 1 + i * 3;
        writeBind(base, refined[i].c1);
        writeBind(base + 1, refined[i].c2);
        writeBind(base + 2, refined[i].p);
    }

    return {
        mode,
        spine,
        segCount,
        bIdx,
        bT,
        bAlong,
        bPerp,
        chunks: new Array(1 + segCount * 3 + 1),
    };
};

// Free-tip cantilever lock solver (Locks 1 & 2) — preserves exact arc length & strand width
const solveFreeFK = (spine, phase, amp, cfg) => {
    const { count, restX, restY, boneLen, boneAngle, s, restTheta, posX, posY, theta } = spine;
    posX[0] = restX[0];
    posY[0] = restY[0];

    const gust = 0.84 + 0.16 * Math.sin(phase * 0.43 + cfg.phaseOffset * 0.4);
    const effAmp = amp * cfg.maxBend * gust;
    const k = cfg.waveK;
    const pOff = cfg.phaseOffset;
    const p2 = phase * 1.618 + pOff * 1.32;
    const stiff = cfg.stiffness;

    for (let i = 0; i < count - 1; i++) {
        const u = 0.5 * (s[i] + s[i + 1]);
        const w = Math.pow(u, stiff);
        const wave = Math.sin(phase - u * k + pOff) + 0.22 * Math.sin(p2 - u * k * 1.48);
        const a = boneAngle[i] + effAmp * w * wave;
        posX[i + 1] = posX[i] + boneLen[i] * Math.cos(a);
        posY[i + 1] = posY[i] + boneLen[i] * Math.sin(a);
    }

    for (let i = 0; i < count; i++) {
        const u = s[i];
        const w = Math.pow(u, stiff);
        const wave = Math.sin(phase - u * k + pOff) + 0.22 * Math.sin(p2 - u * k * 1.48);
        theta[i] = restTheta[i] + effAmp * w * wave;
    }
};

// Dual-anchored ribbon solver (Lock 3: pinned seamlessly at crown hairline AND K bottom foot)
const solvePinnedRibbon = (spine, phase, amp, cfg) => {
    const {
        count,
        restX,
        restY,
        s,
        restTheta,
        restNx,
        restNy,
        posX,
        posY,
        theta,
        segAngles,
    } = spine;

    const gust = 0.84 + 0.16 * Math.sin(phase * 0.43 + cfg.phaseOffset * 0.4);
    const effAmp = amp * cfg.maxDisp * gust;
    const k = cfg.waveK;
    const pOff = cfg.phaseOffset;
    const p2 = phase * 1.618 + pOff * 1.32;

    for (let i = 0; i < count; i++) {
        const u = s[i];
        const sinPi = Math.sin(Math.PI * u);
        const env = sinPi * sinPi;
        const wave = Math.sin(phase - u * k + pOff) + 0.2 * Math.sin(p2 - u * k * 1.48);
        const disp = effAmp * env * wave;
        posX[i] = restX[i] + restNx[i] * disp;
        posY[i] = restY[i] + restNy[i] * disp;
    }

    for (let i = 0; i < count - 1; i++) {
        segAngles[i] = Math.atan2(posY[i + 1] - posY[i], posX[i + 1] - posX[i]);
    }
    unwrapAnglesInPlace(segAngles, count - 1);

    theta[0] = restTheta[0];
    theta[count - 1] = restTheta[count - 1];
    for (let i = 1; i < count - 1; i++) {
        theta[i] = 0.5 * (segAngles[i - 1] + segAngles[i]);
    }
};

const renderRiggedLock = (lock) => {
    const { spine, segCount, bIdx, bT, bAlong, bPerp, chunks } = lock;
    const { posX, posY, theta } = spine;

    const fmt = (slot, prefix) => {
        const i = bIdx[slot];
        const t = bT[slot];
        const sx = posX[i] + (posX[i + 1] - posX[i]) * t;
        const sy = posY[i] + (posY[i + 1] - posY[i]) * t;
        const a = theta[i] + (theta[i + 1] - theta[i]) * t;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const x = Math.round((sx + bAlong[slot] * cos - bPerp[slot] * sin) * 100) / 100;
        const y = Math.round((sy + bAlong[slot] * sin + bPerp[slot] * cos) * 100) / 100;
        return `${prefix}${x},${y}`;
    };

    chunks[0] = fmt(0, "M");
    for (let s = 0; s < segCount; s++) {
        const base = 1 + s * 3;
        chunks[base] = fmt(base, "C");
        chunks[base + 1] = fmt(base + 1, " ");
        chunks[base + 2] = fmt(base + 2, " ");
    }
    chunks[1 + segCount * 3] = "Z";
    return chunks.join("");
};

// --- Build the 3 Independent High-Density Hair Locks (With Seamless Root Tuck) ---

// Lock 1: Top outer lash (crown -> upper-left free tip)
const LOCK_1 = createRiggedLock(
    P0,
    [...ALL_ABS.slice(0, 6), { c1: [75.8, 19.0], c2: [74.2, 17.6], p: P0 }],
    [
        [73.5, 19.2],
        [61.5, 32.5],
        [42.0, 43.4],
        [19.3, 57.5],
        [13.08, 69.92],
    ],
    "fk"
);

// Lock 2: Middle sweeping lash (crown -> lower-left free tip, tucked cleanly behind Lock 3's hairline)
const LOCK_2 = createRiggedLock(
    P6,
    [
        ...ALL_ABS.slice(6, 13),
        { c1: [56.5, 50.2], c2: [61.5, 48.2], p: [64.5, 44.5] },
        { c1: [70.5, 37.5], c2: [77.5, 31.0], p: P6 },
    ],
    [
        [75.5, 21.5],
        [67.0, 40.0],
        [47.5, 51.0],
        [28.5, 62.5],
        [16.3, 77.6],
        [17.2, 90.0],
        [22.75, 101.41],
    ],
    "fk"
);

// Lock 3: Inner/lower lash + forehead hairline (pinned at crown & bottom K foot)
const LOCK_3 = createRiggedLock(
    P13,
    [
        ...ALL_ABS.slice(13, 21),
        { c1: [76.0, 16.3], c2: [74.0, 17.2], p: P0 },
        { c1: [73.2, 18.8], c2: [74.1, 19.6], p: P6 },
        { c1: [77.0, 32.0], c2: [68.5, 45.5], p: P13 },
    ],
    [
        [68.0, 46.5],
        [50.0, 56.5],
        [34.0, 67.0],
        [26.2, 79.5],
        [28.5, 93.0],
        [35.5, 103.5],
        [44.88, 108.27],
    ],
    "pinned"
);

// Shared wind physics with independent strand inertia & phase lag
const LOCK_CONFIGS = [
    { lock: LOCK_1, maxBend: 0.064, stiffness: 1.38, waveK: 2.45, phaseOffset: 0.0 },
    { lock: LOCK_2, maxBend: 0.054, stiffness: 1.48, waveK: 2.65, phaseOffset: -0.72 },
    { lock: LOCK_3, maxDisp: 1.8, waveK: 2.35, phaseOffset: -1.38 },
];

const REST_PATHS = LOCK_CONFIGS.map((cfg) => {
    if (cfg.lock.mode === "fk") solveFreeFK(cfg.lock.spine, 0, 0, cfg);
    else solvePinnedRibbon(cfg.lock.spine, 0, 0, cfg);
    return renderRiggedLock(cfg.lock);
});

// --- Gradient & Color Utilities ---

const parseHex = (hex) => {
    if (typeof hex !== "string") return null;
    const h = hex.trim();
    if (!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(h)) return null;
    const full =
        h.length === 4 ? h[1] + h[1] + h[2] + h[2] + h[3] + h[3] : h.slice(1);
    return [
        parseInt(full.slice(0, 2), 16),
        parseInt(full.slice(2, 4), 16),
        parseInt(full.slice(4, 6), 16),
    ];
};

const lerpHex = (cA, cB, t) => {
    const a = parseHex(cA);
    const b = parseHex(cB);
    if (!a || !b) return t < 0.5 ? cA : cB;
    const ch = (i) =>
        Math.round(a[i] + (b[i] - a[i]) * t)
            .toString(16)
            .padStart(2, "0");
    return `#${ch(0)}${ch(1)}${ch(2)}`;
};

// Samples 4 seamless colors [tail, mid1, mid2, head] along the 240° comet arc
const sampleRingColors = (ringColor, ringGradient) => {
    if (!Array.isArray(ringGradient) || ringGradient.length === 0) {
        return [ringColor, ringColor, ringColor, ringColor];
    }
    if (ringGradient.length === 1) {
        return [ringGradient[0], ringGradient[0], ringGradient[0], ringGradient[0]];
    }
    const n = ringGradient.length - 1;
    return [0, 1 / 3, 2 / 3, 1].map((t) => {
        const scaled = t * n;
        const idx = Math.min(n - 1, Math.floor(scaled));
        return lerpHex(ringGradient[idx], ringGradient[idx + 1], scaled - idx);
    });
};

// Converts any CSS linear-gradient angle (0–360°) into exact logo-space coordinates
const angleToLogoCoords = (deg) => {
    const rad = (((deg ?? 135) % 360) * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dy = -Math.cos(rad);
    const halfExtent = 48 * (Math.abs(dx) + Math.abs(dy));
    return {
        x1: (60 - dx * halfExtent).toFixed(2),
        y1: (60 - dy * halfExtent).toFixed(2),
        x2: (60 + dx * halfExtent).toFixed(2),
        y2: (60 + dy * halfExtent).toFixed(2),
    };
};

const normalizeLogoStops = (grad) => {
    if (!grad) return null;
    if (Array.isArray(grad)) {
        if (grad.length === 0) return null;
        if (grad.length === 1) return [{ offset: "0%", color: grad[0], opacity: 1 }];
        return grad.map((c, i) => ({
            offset: `${((i / (grad.length - 1)) * 100).toFixed(1)}%`,
            color: c,
            opacity: 1,
        }));
    }
    if (Array.isArray(grad.stops) && grad.stops.length > 0) {
        return grad.stops.map((s) => ({
            offset: s.offset,
            color: s.color,
            opacity: s.opacity ?? 1,
        }));
    }
    if (Array.isArray(grad.colors) && grad.colors.length > 0) {
        return normalizeLogoStops(grad.colors);
    }
    return null;
};

// Exact 240° comet geometry split into three flush 80° clockwise arcs (R = 76, center = 60,60)
const RING_RADIUS = 76;
const COMET_ARC_1 = "M 22.000,125.818 A 76,76 0 0 1 -11.417,34.006";
const COMET_ARC_2 = "M -11.417,34.006 A 76,76 0 0 1 73.197,-14.845";
const COMET_ARC_3 = "M 73.197,-14.845 A 76,76 0 0 1 136.000,60.000";

export function KaniLogoLoader(props) {
    ensureStyles();
    const uid = ++instanceCounter;
    const logoGradId = `kani-logo-grad-${uid}`;
    const ringGrad1Id = `kani-ring-g1-${uid}`;
    const ringGrad2Id = `kani-ring-g2-${uid}`;
    const ringGrad3Id = `kani-ring-g3-${uid}`;
    const ringGlowId = `kani-ring-glow-${uid}`;

    let containerRef;
    let cometSvgRef;
    let lock1Ref;
    let lock2Ref;
    let lock3Ref;

    let hairPhase = 0;
    let currentAmp = 0;

    // Universal Solid 1.x + 2.0 physics & visibility lifecycle controller
    runEffect(
        () => ({
            animateHair: props.animateHair ?? true,
            windStrength: props.windStrength ?? 1,
            windDuration: props.windDuration ?? 3.8,
            maxFps: props.maxFps ?? 0,
            pauseOffscreen: props.pauseOffscreen ?? true,
            respectReducedMotion: props.respectReducedMotion ?? true,
            loading: props.loading ?? true,
        }),
        ({
            animateHair,
            windStrength,
            windDuration,
            maxFps,
            pauseOffscreen,
            respectReducedMotion,
            loading,
        }) => {
            const refs = [lock1Ref, lock2Ref, lock3Ref];
            if (!refs[0] || !refs[1] || !refs[2]) return;

            let isVisible = true;
            let isTabVisible =
                typeof document === "undefined" ? true : document.visibilityState === "visible";
            let prefersReduced = false;

            const mediaQuery =
                respectReducedMotion && typeof window !== "undefined" && window.matchMedia
                    ? window.matchMedia("(prefers-reduced-motion: reduce)")
                    : null;
            if (mediaQuery) prefersReduced = mediaQuery.matches;

            let rafId = 0;
            let lastTime = 0;
            let lastRenderTime = 0;
            const minFrameMs = maxFps > 0 ? 1000 / maxFps : 0;

            const syncRingPlayState = () => {
                if (!cometSvgRef) return;
                const active = loading && (!pauseOffscreen || (isVisible && isTabVisible));
                cometSvgRef.style.animationPlayState = active ? "running" : "paused";
            };

            const stopLoop = () => {
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = 0;
                }
                lastTime = 0;
            };

            const frame = (now) => {
                rafId = 0;
                if (pauseOffscreen && (!isVisible || !isTabVisible)) return;

                if (minFrameMs > 0 && lastRenderTime && now - lastRenderTime < minFrameMs - 0.5) {
                    rafId = requestAnimationFrame(frame);
                    return;
                }

                const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.008;
                lastTime = now;
                lastRenderTime = now;

                const targetAmp = animateHair && !prefersReduced ? windStrength : 0;
                currentAmp += (targetAmp - currentAmp) * Math.min(1, dt * 4.2);

                if (targetAmp === 0 && currentAmp < 0.002) {
                    currentAmp = 0;
                    for (let i = 0; i < 3; i++) refs[i].setAttribute("d", REST_PATHS[i]);
                    return;
                }

                hairPhase += (dt * Math.PI * 2) / windDuration;

                for (let i = 0; i < 3; i++) {
                    const cfg = LOCK_CONFIGS[i];
                    if (cfg.lock.mode === "fk") solveFreeFK(cfg.lock.spine, hairPhase, currentAmp, cfg);
                    else solvePinnedRibbon(cfg.lock.spine, hairPhase, currentAmp, cfg);
                    refs[i].setAttribute("d", renderRiggedLock(cfg.lock));
                }

                rafId = requestAnimationFrame(frame);
            };

            const startIfNeeded = () => {
                syncRingPlayState();
                const shouldRunHair =
                    (!pauseOffscreen || (isVisible && isTabVisible)) &&
                    ((animateHair && !prefersReduced) || currentAmp > 0.002);
                if (shouldRunHair && !rafId) {
                    lastTime = 0;
                    rafId = requestAnimationFrame(frame);
                } else if (!shouldRunHair) {
                    stopLoop();
                }
            };

            // Pause when scrolled out of viewport
            let observer = null;
            if (pauseOffscreen && typeof IntersectionObserver !== "undefined" && containerRef) {
                observer = new IntersectionObserver(
                    (entries) => {
                        isVisible = entries[0]?.isIntersecting ?? true;
                        startIfNeeded();
                    },
                    { threshold: 0.01 }
                );
                observer.observe(containerRef);
            }

            // Pause when browser tab is backgrounded
            const onVisChange = () => {
                isTabVisible = document.visibilityState === "visible";
                startIfNeeded();
            };
            if (pauseOffscreen && typeof document !== "undefined") {
                document.addEventListener("visibilitychange", onVisChange);
            }

            // React if OS reduced-motion preference changes live
            const onMotionChange = (e) => {
                prefersReduced = e.matches;
                startIfNeeded();
            };
            mediaQuery?.addEventListener?.("change", onMotionChange);

            startIfNeeded();

            return () => {
                stopLoop();
                observer?.disconnect();
                if (pauseOffscreen && typeof document !== "undefined") {
                    document.removeEventListener("visibilitychange", onVisChange);
                }
                mediaQuery?.removeEventListener?.("change", onMotionChange);
            };
        }
    );

    // Reactive prop accessors (keeps full reactivity without destructuring props)
    const getLogoStops = () => normalizeLogoStops(props.logoGradient);
    const getLogoCoords = () =>
        angleToLogoCoords(
            props.logoGradient && !Array.isArray(props.logoGradient)
                ? props.logoGradient.angle ?? props.logoGradientAngle ?? 135
                : props.logoGradientAngle ?? 135
        );
    const getLogoFill = () =>
        getLogoStops() ? `url(#${logoGradId})` : props.color ?? "currentColor";
    const getRingColors = () =>
        sampleRingColors(props.ringColor ?? "currentColor", props.ringGradient);
    const getRingWidth = () => props.ringWidth ?? 3.0;
    const isLoading = () => props.loading ?? true;

    return (
        <div
            ref={(el) => (containerRef = el)}
            class={props.class ?? ""}
            role="img"
            aria-label={props.ariaLabel ?? (isLoading() ? "Loading" : "Kani Logo")}
            style={`position:relative;display:inline-flex;align-items:center;justify-content:center;width:${props.size ?? 160}px;height:${props.size ?? 160}px;contain:layout style paint;`}
        >
            {/* Layer 1: Static Track + Kani Brand Mark & 120Hz Hair Physics */}
            <svg
                viewBox="-24 -24 168 168"
                width="100%"
                height="100%"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style="position:absolute;inset:0;overflow:visible;"
            >
                <defs>
                    <linearGradient
                        id={logoGradId}
                        gradientUnits="userSpaceOnUse"
                        x1={getLogoCoords().x1}
                        y1={getLogoCoords().y1}
                        x2={getLogoCoords().x2}
                        y2={getLogoCoords().y2}
                    >
                        {(getLogoStops() ?? []).map((st) => (
                            <stop
                                offset={st.offset}
                                stop-color={st.color}
                                stop-opacity={st.opacity}
                            />
                        ))}
                    </linearGradient>
                </defs>

                {/* Subtle Static Architectural Track */}
                <circle
                    cx="60"
                    cy="60"
                    r={RING_RADIUS}
                    stroke={props.trackColor ?? "rgba(128, 128, 128, 0.16)"}
                    stroke-width={getRingWidth()}
                    style={`opacity:${isLoading() ? 1 : 0};transition:opacity 0.35s ease;`}
                />

                {/* Kani Brand Mark (Unified Solid or Multi-Angle Gradient Fill) */}
                <g fill={getLogoFill()}>
                    <path d={K_LEFT_STEM} />
                    <path d={K_BOTTOM_RIGHT_LEG} />
                    <path d={K_TOP_RIGHT_SERIF} />
                    <path d={FACE_UPPER_PATH} />
                    <path d={FACE_LOWER_AND_EYE_PATH} />

                    {/* 3 Independent High-Density Spine-Rigged Hair Locks */}
                    <path ref={(el) => (lock3Ref = el)} d={REST_PATHS[2]} />
                    <path ref={(el) => (lock2Ref = el)} d={REST_PATHS[1]} />
                    <path ref={(el) => (lock1Ref = el)} d={REST_PATHS[0]} />
                </g>
            </svg>

            {/* Layer 2: Dedicated GPU-Composited Circular Comet Ring (Immune to Main-Thread Lag) */}
            <div
                style={`position:absolute;inset:0;pointer-events:none;opacity:${isLoading() ? 1 : 0};transform:scale(${isLoading() ? 1 : 0.94});transition:opacity 0.35s ease, transform 0.35s ease;`}
            >
                <svg
                    ref={(el) => (cometSvgRef = el)}
                    viewBox="-24 -24 168 168"
                    width="100%"
                    height="100%"
                    fill="none"
                    shape-rendering="geometricPrecision"
                    xmlns="http://www.w3.org/2000/svg"
                    style={`display:block;will-change:transform;transform-origin:center;animation:kani-orbit-spin ${props.ringDuration ?? 1.45}s ${props.ringEasing ?? "linear"} infinite;`}
                >
                    <defs>
                        <linearGradient
                            id={ringGrad1Id}
                            gradientUnits="userSpaceOnUse"
                            x1="22.000"
                            y1="125.818"
                            x2="-11.417"
                            y2="34.006"
                        >
                            <stop offset="0%" stop-color={getRingColors()[0]} stop-opacity="0" />
                            <stop offset="100%" stop-color={getRingColors()[1]} stop-opacity="0.22" />
                        </linearGradient>
                        <linearGradient
                            id={ringGrad2Id}
                            gradientUnits="userSpaceOnUse"
                            x1="-11.417"
                            y1="34.006"
                            x2="73.197"
                            y2="-14.845"
                        >
                            <stop offset="0%" stop-color={getRingColors()[1]} stop-opacity="0.22" />
                            <stop offset="100%" stop-color={getRingColors()[2]} stop-opacity="0.62" />
                        </linearGradient>
                        <linearGradient
                            id={ringGrad3Id}
                            gradientUnits="userSpaceOnUse"
                            x1="73.197"
                            y1="-14.845"
                            x2="136.000"
                            y2="60.000"
                        >
                            <stop offset="0%" stop-color={getRingColors()[2]} stop-opacity="0.62" />
                            <stop offset="100%" stop-color={getRingColors()[3]} stop-opacity="1" />
                        </linearGradient>
                        <radialGradient id={ringGlowId} cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stop-color={getRingColors()[3]} stop-opacity="0.72" />
                            <stop offset="45%" stop-color={getRingColors()[3]} stop-opacity="0.2" />
                            <stop offset="100%" stop-color={getRingColors()[3]} stop-opacity="0" />
                        </radialGradient>
                    </defs>

                    {/* 3 Flush 80° Comet Segments (Continuous Tapered Opacity & Color) */}
                    <path
                        d={COMET_ARC_1}
                        stroke={`url(#${ringGrad1Id})`}
                        stroke-width={getRingWidth()}
                        stroke-linecap="butt"
                    />
                    <path
                        d={COMET_ARC_2}
                        stroke={`url(#${ringGrad2Id})`}
                        stroke-width={getRingWidth()}
                        stroke-linecap="butt"
                    />
                    <path
                        d={COMET_ARC_3}
                        stroke={`url(#${ringGrad3Id})`}
                        stroke-width={getRingWidth()}
                        stroke-linecap="butt"
                    />

                    {/* Crisp Round Leading Head Cap */}
                    <circle
                        cx="136"
                        cy="60"
                        r={getRingWidth() * 0.5}
                        fill={getRingColors()[3]}
                    />

                    {/* Lightweight Radial Bloom Halo (Zero SVG Blur Filter Cost) */}
                    {(props.ringGlow ?? true) && (
                        <circle
                            cx="136"
                            cy="60"
                            r={getRingWidth() * 2.5}
                            fill={`url(#${ringGlowId})`}
                        />
                    )}
                </svg>
            </div>
        </div>
    );
}

export default KaniLogoLoader;