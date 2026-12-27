import { run, ease, out, into, ramp, spring, sway, mix } from './stage.js';
import { word, block, ring, solid, at, disc, bar, hole, fit, paper, BLACK, WHITE, YELLOW, PINK, CYAN, ORANGE } from './type.js';

const B = 0.5, CREAM = '#f3e6cf', COFFEE = '#3a1d12', hit = (t, at0) => (1 - ramp(t, at0, 0.25)) ** 2; // B: one beat

// 1. "wake" lifts itself up, tired
function wake(t) {
  paper(COFFEE); const up = [0.15, 0.4, 1][Math.min(2, Math.floor(t / (B * 0.66)))];
  word('WAKE', 360, 800, 420, CREAM, { sx: fit('WAKE', 620) / 420, each: (i) => ({ sy: up + 0.03 * Math.sin(t * 20 + i), r: (1 - up) * 0.12 * (i % 2 ? 1 : -1) }) });
  bar(0, 800, 720, 8, CREAM);
}
// 2. "up" does not need to be asked twice
function up(t) {
  const u = t - 2 * B; paper(ORANGE); for (let i = 3; i >= 0; i--) { const y = 900 - 260 * i - 900 * into(u / 1.1, 3); word('UP', 360, y + 700 * (1 - out((u - i * 0.06) / 0.35)), 230, i ? COFFEE : CREAM, { sx: fit('UP', 600) / 230 }); }
}
// 3. the cup, seen from above: words that turn like the foam
function cup(t) {
  const u = t - 4 * B, k = spring(u, 0, 0.7); paper(CREAM); at(360, 640, () => { disc(0, 0, 330, WHITE); disc(0, 0, 270, COFFEE); ring('FRESH COFFEE', 0, 0, 175, 250, CREAM, { n: 2, turn: t * 1.2 }); ring('GOOD MORNING', 0, 0, 92, 160, ORANGE, { n: 1, turn: -t * 1.6 }); disc(0, 0, 52 + 14 * hit(t % B, 0), CREAM); }, { s: k });
  word('SLOWLY', 360, 1180, 110, COFFEE, { track: mix(0.02, 0.3, ease(u / 1.4)) });
}
// 4. the last line stays
function end(t) {
  const u = t - 7 * B; paper(ORANGE); solid('OPEN', 360, 620, 330, CREAM, COFFEE, 46 * out(u / 0.4), 0.8, { sx: fit('OPEN', 560) / 330 });
  word('FROM SEVEN', 360, 850, 112, COFFEE, { each: (i) => ({ y: -40 * Math.max(0, Math.sin(t * 8 - i * 0.5)), s: spring(u, 0.2 + i * 0.03, 0.5) }) });
}
const draw = (t) => (t < 2 * B ? wake : t < 4 * B ? up : t < 7 * B ? cup : end)(t);
run({ draw, dur: 5, sounds: [...Array.from({ length: 10 }, (_, i) => [i * B, 'drum', 0.9]), ...[1, 3, 5, 7, 9].map((i) => [i * B, 'clap', 0.5]), ...[36, 36, 39, 41, 36, 36, 34, 41, 36].map((n, i) => [(i + 0.5) * B, 'bass', 0.6, n]), [1, 'whoosh', 0.7], [2, 'pop', 0.8], ...[72, 76, 79, 84].map((n, i) => [3.5 + i * 0.125, 'pluck', 0.6, n])] });
