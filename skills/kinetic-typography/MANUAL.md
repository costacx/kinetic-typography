# Mini manual

## 1. Move your first words

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/coffee.js`:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.8 1.4 2.4 3.2 4.5`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. **The size of a word is the height of its capitals.** Angles are in radians.

## 2. The tools

| Tool | What it does |
|---|---|
| `word(text, x, y, h, color, {…})` | a word. (x, y) is the middle of its foot |
| `block(text, x, y, w, h, color)` | a word that fills this box exactly |
| `ring(text, x, y, r, R, color, {n, turn, span})` | words round a point, between two radii |
| `along(text, path, h, color, {n, move})` | words that walk along a path of points |
| `strips(text, x, y, h, color, n, (i) => move)` | a word cut in strips |
| `solid(text, x, y, h, color, side, deep, angle)` | a word with a thick side |
| `inside(text, x, y, h, () => { … })` | what you draw is seen only through the letters |
| `hole(x, y, r, () => { … })` | what you draw is seen only through a circle |
| `eye(text, i, x, y, h)` | the middle of the letter i. To go through an O |
| `fit(text, w)` `measure(text, h)` | the size for a width, and the width of a size |
| `at(x, y, () => { … }, {r, s})` `disc` `bar` `paper(color)` | groups, circles, boxes, and the background |

**Options of `word`:** `sx` how wide · `track` space between letters · `align` · `r` · `line` only the outline · `each(i, n)` gives `{x, y, r, s, sx, sy, a, color}` for each letter · `bend(x, y)` gives a new place for each point.

**Colours:** `BLACK` `WHITE` `YELLOW` `PINK` `CYAN` `GREEN` `VIOLET` `ORANGE`, `blend([a, b], angle, move)` along the picture, `wheel([a, b], turn)` round its centre.

**Shutter:** `run({ draw, dur, sounds, shutter: 0.5, looks: 8 })`. 0 is sharp. More than 0.8 is too much.

**Time:** `out(k)` fast and then soft · `into(k)` soft and then fast · `ease(k)` · `ramp(t, start, dur)` from 0 to 1 · `spring(t, start, dur)` rubber · `sway(t, seconds)` · `mix(a, b, k)`

## 3. Four movements

```js
// heavy: it falls, and everybody feels it
word('HEAVY', 360, mix(-100, 800, into(ramp(t, 0, 0.3))), 300, WHITE);
// cold: it trembles
word('COLD', 360, 800, 300, CYAN, { each: (i) => ({ x: 4 * Math.sin(t * 60 + i * 9) }) });
// melted: the points at the foot go down
word('MELTED', 360, 800, 200, PINK, { bend: (x, y) => [x, y > -60 ? y + (60 + y) * t * (1 + Math.sin(x * 0.05)) : y] });
// far away: small, with a lot of space round it
word('ALONE', 360, 700, 40, WHITE, { track: 0.4 });
```

## 4. Write on the beat

```js
const B = 0.5, SCENES = [[0, first], [2 * B, second], [4 * B, third]];
const draw = (t) => { let now = SCENES[0]; for (const s of SCENES) if (t >= s[0]) now = s; now[1](t - now[0]); };
```

Put the drum with the same numbers: `Array.from({ length: 12 }, (_, i) => [i * B, 'drum', 0.9])`. If you have a song, count its beats in ten seconds and calculate `B`.

## 5. The sounds

Each sound is `[second, type, volume, more]`: `drum`, `clap` on the beats 2 and 4, `bass` and `pluck` with their note, `tick`, `whoosh` for what passes, `thud` for what falls, `pop`, `scratch`, `blip`, `chime`. Note 72 is a C, and 36 a low one.

## Prompts to copy

**A promise**
> Use the kinetic-typography skill. Vertical 8-second kinetic typography for a gym: "Stronger than yesterday". "Stronger" lifts itself, "than" is small and waits, and "yesterday" is crushed under it. Black, white and one orange.

**A song or a speech**
> Use the kinetic-typography skill. Kinetic typography for this sentence, one word on each beat at 120 BPM. Choose three words that act what they say, and let the others only arrive.

**A menu**
> Use the kinetic-typography skill. The words "crunchy", "melted" and "spicy" act what they say, in the colours of my restaurant. End with the name. No prices.

**A teacher**
> Use the kinetic-typography skill. The verbs "to rise, to fall, to turn, to break and to join", one second each, and each one does what it means.

**A still**
> Use the kinetic-typography skill. One vertical poster with the word "LOUD" in rings that come out of the centre, in pink and cyan on black.

To correct a result, name the piece and the change: "FALL must fall later", "less blur", "the third word bigger", "change the green for our red".

## If it does not look right

| You see | Do this |
|---|---|
| I cannot read it in time|Fewer words, or a third of a second without moving after it arrives |
| The letters touch when they stretch|`track: 0.05` |
| A letter looks like another one|It is too narrow. Do not go under half of its natural width: use two lines |
| Everything looks the same|Alternate: big and small, full and empty, loud and still |
| Too much trail|`shutter: 0.25` |
| A sign is missing|There are 194 letters and signs of the western European languages. The others are drawn as "?" |
