// scene.js: the example. Each word does what it says, on the beat of a drum. At the end the letters get together and make a robot.
import { run, ease, out, into, ramp, spring, sway, mix } from './stage.js';
import { word, block, ring, along, inside, strips, solid, at, disc, bar, clipBar, eye, fit, measure, paper, blend, wheel, BLACK, WHITE, YELLOW, PINK, CYAN, GREEN, VIOLET, ORANGE } from './type.js';
const { sin, cos, PI, max, min, abs, floor } = Math, B = 0.48; // B: one beat, in seconds
const WORDS = 0, JUMP = 2 * B, FALL = 4 * B, GROW = 6 * B, SPIN = 8 * B, CUT = 12 * B, WAVE = 14 * B, FACE = 17 * B, SIGN = 22 * B, DUR = 27.2 * B, RAIN = [PINK, ORANGE, YELLOW, GREEN, CYAN, VIOLET], hit = (t, b) => 1 + 0.06 * (1 - ramp(t, b, 0.25)) ** 2;

// ---- 1. three words that build a wall, one on each half beat ----
function words(t) {
  const u = t - WORDS; paper(YELLOW); const s = hit(t, floor(t / (B / 2)) * B / 2); at(360, 640, () => at(-360, -640, () => {
    const a = out(u / 0.16), b = out((u - B / 2) / 0.16), c = out((u - B) / 0.16); block('WORDS', 40, mix(-420, 150, a), 640, 300, BLACK); if (b > 0) block('CAN', mix(-700, 40, b), 480, 640, 300, BLACK); if (c > 0) { bar(40, mix(1400, 810, c), 640, 330, PINK); block('MOVE', 64, mix(1424, 834, c), 592, 282, WHITE); }
  }), { s });
}
// ---- 2. it takes a run, jumps, and the floor feels it ----
function jump(t) {
  const u = (t - JUMP) / (2 * B); paper(GREEN); bar(-20, 930, 800, 400, BLACK); word('AND', 360, 1130, 130, GREEN);
  word('JUMP', 360, 930, 330, BLACK, { sx: fit('JUMP', 620) / 330, each: (i) => { const p = ramp(u, 0.12 + i * 0.09, 0.42), down = p > 0 && p < 1, land = ramp(u, 0.54 + i * 0.09, 0.2), get = ramp(u, 0.02 + i * 0.09, 0.1), q = down ? 1 + 0.28 * abs(1 - 2 * p) : land > 0 && land < 1 ? 1 - 0.34 * sin(land * PI) : 1 - 0.3 * sin(get * PI / 1); return { y: -520 * 4 * p * (1 - p) * 0.8, sy: q, sx: 1 + (1 - q) * 0.5, r: down ? 0.35 * sin(p * PI * 2) * (i % 2 ? 1 : -1) : 0 }; } });
}
// ---- 3. each letter comes off its nail ----
function fall(t) {
  const u = t - FALL; paper(CYAN); const Y = [1180, 1165, 1190, 1172], R = [0.5, -1.35, 1.9, -0.32], X = [-20, 60, -40, 10];
  for (let i = 0; i < 4; i++) disc(136 + i * 150, 250, 9, BLACK);
  word('FALL', 360, 560, 320, BLACK, { sx: fit('FALL', 620) / 320, each: (i) => { const s = u - 0.1 - [0.12, 0, 0.3, 0.2][i], hang = max(0, min(1, s / 0.14)), f = max(0, s - 0.14), y = 2600 * f * f, D = Y[i] - 560 - 40, T = Math.sqrt(D / 2600), b = f - T, y2 = b < 0 ? y : D - max(0, 560 * b - 2600 * b * b); return { y: y2, x: X[i] * min(1, f / T), r: b < 0 ? 0.3 * ease(hang) * (i % 2 ? -1 : 1) + (R[i] - 0.3 * (i % 2 ? -1 : 1)) * min(1, f / T) ** 1.5 : R[i] }; } });
  bar(-20, 1200, 800, 100, BLACK);
}
// ---- 4. from a whisper to a shout, and through the O ----
function grow(t) {
  const u = (t - GROW) / (2 * B), s = u < 0.55 ? mix(1, 5.2, into(u / 0.55, 2)) : 5.2 + 62 * into((u - 0.55) / 0.45, 3), h = 80, [ox, oy] = eye('GROW', 2, 0, 40, h), f = ease(ramp(u, 0.4, 0.25)); paper(PINK); at(mix(360, 360 - ox * s, f), mix(640, 640 - oy * s, f), () => word('GROW', 0, 40, h, WHITE), { s });
}
// ---- 5. a tunnel. The rings turn one against the other ----
function tunnel(t, go, turn, deep = 1) { const n = 9, k = go % 1; for (let i = n; i >= 0; i--) { const z = i + 1 - k, r = 46 * 1.62 ** (n - z) * deep, id = floor(go) + i; if (r < 12 || r > 1500) continue; const d = id % 2 ? 1 : -1; ring('SPIN', 360, 640, r, r * 1.62 * 0.93, wheel([PINK, ORANGE, YELLOW, GREEN, CYAN, VIOLET], turn * d * 0.8 + id), { n: 2 + id % 2, turn: turn * d + id * 0.7, track: 0.07 }); } }
function spin(t) { const u = t - SPIN; paper(BLACK); tunnel(t, u * 2.2 + 1.4 * into(u / (4 * B), 4), u * 1.5 + 2.4 * into(u / (4 * B), 3)); disc(360, 640, 20 + 10 * (1 - ramp(u % B, 0, 0.2)), WHITE); }
// ---- 6. two hits of the knife, and everything slides ----
function cut(t) {
  const u = (t - CUT) / (2 * B), one = out((u - 0.06) / 0.3, 5), two = out((u - 0.5) / 0.3, 5), o = { sx: fit('SLICE', 640) / 420 }; paper(ORANGE);
  const word1 = () => strips('SLICE', 360, 850, 420, BLACK, 2, (i) => (i ? 90 : -90) * one, o); if (two <= 0) word1(); else for (let i = 0; i < 9; i++) { const d = (i % 2 ? 1 : -1) * 130 * two * (0.5 + (i * 37 % 7) / 7); clipBar(-900, 410 + i * 52.4, 2600, 52.8, () => at(d, 0, word1)); }
  for (const [s, y, r] of [[u - 0.02, 640, 0], [u - 0.46, 640, -0.5]]) { const k = ramp(s, 0, 0.12); if (k > 0 && k < 1) at(360, y, () => bar(mix(-1200, 500, k), -5 * (1 - k), 900, 10 * (1 - k), WHITE), { r }); }
}
// ---- 7. the same word many times, as water ----
function wave(t) { const u = t - WAVE; paper(VIOLET); for (let j = 0; j < 9; j++) { const k = out((u - j * 0.035) / 0.3), h = 118; word('WAVE WAVE WAVE', 360 + (j % 2 ? 1 : -1) * (900 * (1 - k)) + 60 * sway(t, 3, j * 0.1), 165 + j * 145, h, j === 4 ? YELLOW : j % 2 ? WHITE : CYAN, { bend: (x, y) => [x, y * (1 + 0.42 * sin(x * 0.011 + t * 7 + j * 0.5)) + 34 * sin(x * 0.009 - t * 6 + j * 0.55)] }); } }

// ---- 8. the robot: an antenna that is an i, two O, a U that smiles, brackets for ears, and a frame of words ----
const FRAME = (() => { const P = [], c = (x, y, a) => { for (let i = 0; i <= 8; i++) P.push([x + 90 * cos(a + i / 8 * PI / 2), y + 90 * sin(a + i / 8 * PI / 2)]); }; c(224, 524, PI); c(496, 524, PI * 1.5); c(496, 770, 0); c(224, 770, PI / 2); return P; })();
const PARTS = [['O', 262, 698, 150, CYAN], ['O', 458, 698, 150, CYAN], ['U', 360, 806, 74, PINK], ['[', 44, 745, 200, ORANGE], [']', 676, 745, 200, ORANGE], ['i', 360, 372, 120, YELLOW]];
function face(t, home = 1) {
  const u = t - FACE, wink = abs((u - 1.55) / 0.14) < 1 ? abs((u - 1.55) / 0.14) : 1, look = [18 * sin(max(0, u - 0.9) * 4) * ramp(u, 0.9, 0.3), 8 * sin(max(0, u - 0.9) * 2.6)], beat = 1 - ramp((t - FACE) % B, 0, 0.18);
  const f = out((u - 0.35) / 0.5); if (f > 0) along('LETTERS CAN BE ANYTHING', FRAME, 46 * f, WHITE, { n: 2, move: t * 0.09 });
  PARTS.forEach(([c, x, y, h, color], i) => { const k = out((u - i * 0.07) / 0.45, 3), a = i * 2.3 + 1, H = i < 2 ? h * (i ? wink : 1) : i === 2 ? h * (1 + 0.12 * beat) : h; at(mix(360 + 900 * cos(a), x, k), mix(640 + 1100 * sin(a), y, k) - (i === 5 ? 26 * beat : 0), () => word(c, 0, i < 2 ? -(h - H) / 2 : 0, max(8, H), color, { sx: i === 2 ? 2.4 : i < 2 ? 1.75 * h / max(8, H) : 1 }), { r: (1 - k) * 7 }); if (i < 2 && k > 0.95 && wink > 0.5 || (i === 0 && k > 0.95)) disc(x + look[0], y - h / 2 + look[1], 19, YELLOW); });
}
function robot(t) {
  const u = t - FACE; paper(BLACK); if (u < 0.5) { at(360, 640, () => at(-360, -640, () => wave(t)), { s: 1 - out(u / 0.5, 2) * 0.999, r: 2.4 * into(u / 0.5, 2) }); } face(t); const s = 'YOUR WORDS', k = u - 1.0; if (k > 0) word(s, 360, 1040, 100, WHITE, { each: (i) => ({ y: 60 * (1 - out((k - i * 0.025) / 0.25)), a: ramp(k, i * 0.025, 0.1) }) }); if (k > 0.5) word('LOOK BACK', 360, 1170, 100, YELLOW, { each: (i) => ({ s: spring(k, 0.5 + i * 0.025, 0.5) }) });
}
// ---- 9. the signature ----
function sign(t) {
  const u = t - SIGN; paper(BLACK); const c = blend(RAIN, 0.5, u * 0.16), a = out((u - 0.05) / 0.35); word('MADE BY', 360, 250, 110, WHITE, { each: (i) => ({ y: -300 * (1 - out((u - i * 0.02) / 0.3)) }) });
  const pump = 1 + 0.03 * (1 - ramp((t - SIGN) % B, 0, 0.2)); const bend = (x, y) => [x * (1 + 0.03 * sin(y * 0.008 + t * 3)), y + 16 * sin(x * 0.012 + t * 3.4) * min(1, u)]; at(360, 640, () => { block('COSTA', -320, -325, 640, 310 * a, c, { track: 0.03, bend }); block('CX', -320, 320 - 310 * a, 640, 310 * a, c, { track: 0.05, bend }); }, { s: pump });
  word('costacx.com', 360, 1106, 98, WHITE, { each: (i) => ({ s: spring(u, 0.75 + i * 0.03, 0.55) }) }); if (u > 1.2) bar(360 - 260 * out((u - 1.2) / 0.3), 1136, 520 * out((u - 1.2) / 0.3), 9, YELLOW);
}
const SCENES = [[WORDS, words], [JUMP, jump], [FALL, fall], [GROW, grow], [SPIN, spin], [CUT, cut], [WAVE, wave], [FACE, robot], [SIGN, sign]];
const draw = (t) => { let f = words; for (const [s, fn] of SCENES) if (t >= s - 1e-6) f = fn; f(t); };
// ---- the music: drum, clap, bass and a few notes. [second, type, volume, note or seconds] ----
const at4 = (b, ...e) => [b * B, ...e], BASS = [36, 36, 39, 41, 36, 36, 34, 32], sounds = [...Array.from({ length: 27 }, (_, b) => at4(b, 'drum', 0.95)), ...Array.from({ length: 13 }, (_, i) => at4(i * 2 + 1, 'clap', 0.55)), ...Array.from({ length: 50 }, (_, i) => at4(i / 2 + 0.25, 'tick', 0.28)), ...Array.from({ length: 26 }, (_, b) => [0.5, 0.75].map((d) => at4(b + d, 'bass', 0.55, BASS[floor(b / 2) % 8]))).flat(), ...[2.24, 2.42, 2.6, 2.78].map((b, i) => at4(b, 'pluck', 0.6, 72 + i * 4)), ...[5.1, 5.2, 5.35, 5.5].map((b) => at4(b, 'thud', 0.7)), at4(7, 'whoosh', 0.9), ...[8, 9, 10, 11].map((b, i) => at4(b, 'pluck', 0.6, [72, 75, 79, 84][i])), at4(11, 'whoosh', 0.7), at4(12.05, 'scratch', 0.7), at4(12.95, 'scratch', 0.8), at4(14, 'wave', 0.4), at4(16.8, 'whoosh', 0.7), at4(18, 'blip', 0.4), at4(20.2, 'blip', 0.4), ...[72, 75, 79, 82, 84, 87, 91].map((n, i) => at4(22 + i * 0.25, 'pluck', 0.6, n)), at4(26, 'chime', 0.6), ...[48, 60, 67, 72].map((n) => at4(26, 'pluck', 0.6, n))];
run({ draw, dur: DUR, sounds });
