// type.js: letters made of points, so that they can be bent, cut, spun and built with. Units: a 720 x 1280 picture. y goes down.
import { GLYPHS, CAP } from './glyphs.js';
const { sin, cos, PI, max, min, floor, hypot, atan2, abs } = Math; let g = null; export const use = (target) => { g = target; };
export const BLACK = '#0c0b12', WHITE = '#fbf7ee', YELLOW = '#ffd319', PINK = '#ff2e88', CYAN = '#12d6f2', GREEN = '#21e67c', VIOLET = '#7b45ff', ORANGE = '#ff6a1f';
/** One colour, or several that change along the picture: blend([PINK, CYAN], angle, move) */
export const blend = (colors, angle = 0.8, move = 0, long = 900) => { const c = cos(angle) * long / 2, s = sin(angle) * long / 2, z = g.createLinearGradient(360 - c, 640 - s, 360 + c, 640 + s), n = colors.length; for (let i = 0; i <= 24; i++) { const p = (i / 24 * n + move * n) % n, a = floor(p), f = p - a; z.addColorStop(i / 24, mixc(colors[(a + n) % n], colors[(a + 1 + n) % n], f)); } return z; };
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); export const mixc = (a, b, k) => { a = hex(a); b = hex(b); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`; };
/** The same colours, round a point */
export const wheel = (colors, turn = 0, x = 360, y = 640) => { const z = g.createConicGradient(turn, x, y), n = colors.length; for (let i = 0; i <= n; i++) z.addColorStop(i / n, colors[i % n]); return z; };
export const paper = (color) => { g.fillStyle = color; g.fillRect(-900, -900, 2600, 3200); };

// ---- measure ----
const wide = (c) => (GLYPHS[c] || GLYPHS['?'])[0];
/** How wide a word is, in units, when its capitals are h tall. track: space between letters, 0.02 is normal */
export const measure = (s, h, track = 0.02) => [...s].reduce((n, c) => n + wide(c) * h / CAP + track * h, -track * h);
/** The size that makes a word w wide */
export const fit = (s, w, track = 0.02) => w / measure(s, 1, track);

// ---- draw. A letter is a list of points, and each point can go where you want ----
const trace = (c, k, put) => { for (const p of (GLYPHS[c] || GLYPHS['?'])[1]) { for (let i = 0; i < p.length; i += 2) { const [x, y] = put(p[i] * k, p[i + 1] * k); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); } };
const ink = (color, line, a) => { if (a !== 1) { g.save(); g.globalAlpha *= a; } if (line) { g.strokeStyle = color; g.lineWidth = line; g.lineJoin = 'round'; g.stroke(); } else { g.fillStyle = color; g.fill('nonzero'); } if (a !== 1) g.restore(); };
/** A word. (x, y): the middle of its foot. h: how tall are its capitals. sx: how wide.
 *  each(i, n) gives {x, y, r, s, sx, sy, a, color} for each letter: moves, turn, size round its foot, and so on.
 *  bend(x, y, i) moves any point, measured from (x, y). line: only the outline, with this width */
export const word = (s, x, y, h, color = WHITE, { sx = 1, track = 0.02, align = 'center', r = 0, each, bend, line = 0, a = 1 } = {}) => {
  const L = [...s], W = measure(s, h, track) * sx, C = cos(r), Z = sin(r), k = h / CAP, one = !each; let X = align === 'left' ? 0 : align === 'right' ? -W : -W / 2; if (one) g.beginPath();
  L.forEach((c, i) => { const w = wide(c) * k * sx, e = each ? each(i, L.length) || {} : {}, S = e.s ?? 1, ax = S * (e.sx ?? 1), ay = S * (e.sy ?? 1), cr = cos(e.r || 0), sr = sin(e.r || 0), ox = X + w / 2 + (e.x || 0), oy = e.y || 0; X += w + track * h * sx; if (!ax || !ay || e.a === 0) return; if (!one) g.beginPath(); trace(c, k, (px, py) => { const u = (px * sx - w / 2) * ax, v = py * ay; let q = ox + u * cr - v * sr, t = oy + u * sr + v * cr; if (bend) [q, t] = bend(q, t, i); return [x + q * C - t * Z, y + q * Z + t * C]; }); if (!one) ink(e.color || color, line, a * (e.a ?? 1)); }); if (one) ink(color, line, a); return W; };
/** A word that fills a box exactly, w wide and h tall. (x, y): the top left corner */
export const block = (s, x, y, w, h, color = WHITE, o = {}) => { const n = measure(s, h, o.track ?? 0.02); return word(s, x + w / 2, y + h, h, color, { ...o, sx: w / n }); };
/** A band of words round (x, y), from the radius r to the radius R. n: how many times. turn: radians. span: how much of the circle */
export const ring = (s, x, y, r, R, color = WHITE, { n = 1, turn = 0, span = PI * 2, track = 0.05, line = 0, a = 1 } = {}) => { const t = (s + ' ').repeat(n), W = measure(t, 1, track) + track; g.beginPath(); let X = 0; for (const c of t) { trace(c, 1 / CAP, (px, py) => { const q = turn + (X + px) / W * span, d = r + (R - r) * max(-0.2, -py); return [x + d * sin(q), y - d * cos(q)]; }); X += wide(c) / CAP + track; } ink(color, line, a); };
/** Words that walk along a path of points [[x, y], …], closed or not. move: 0 to 1 */
export const along = (s, path, h, color = WHITE, { n = 1, move = 0, track = 0.06, closed = true } = {}) => { const P = closed ? [...path, path[0]] : path, D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = D[D.length - 1], where = (d) => { d = closed ? ((d % L) + L) % L : max(0, min(L, d)); let i = 1; while (i < D.length - 1 && D[i] < d) i++; const f = (d - D[i - 1]) / (D[i] - D[i - 1] || 1), a = P[i - 1], b = P[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, atan2(b[1] - a[1], b[0] - a[0])]; }, t = (s + ' ').repeat(n), W = measure(t, h, track) + track * h, q = closed ? L / W : 1; let X = move * L; g.beginPath(); for (const c of t) { const w = wide(c) * h / CAP * q; trace(c, h / CAP, (px, py) => { const [a, b, r] = where(X + px * q); return [a - py * sin(r), b + py * cos(r)]; }); X += w + track * h * q; } ink(color, 0, 1); };
/** Draws only inside the letters of a word. The word has the options of word() */
export const inside = (s, x, y, h, fn, o = {}) => { g.save(); word(s, x, y, h, 'rgba(0,0,0,0)', { ...o, each: undefined }); g.clip('nonzero'); fn(); g.restore(); };
/** A word cut in n horizontal strips. shift(i, n) gives how much each strip goes to the side */
export const strips = (s, x, y, h, color, n, shift, o = {}) => { const m = h * 1.06 / n; for (let i = 0; i < n; i++) { g.save(); g.beginPath(); g.rect(-900, y - h * 1.03 + i * m - 0.4, 2600, m + 0.8); g.clip(); word(s, x + shift(i, n), y, h, color, o); g.restore(); } };
/** A word with a thick side, as if it was a box. deep: how far, angle: where to */
export const solid = (s, x, y, h, color, side, deep = 30, angle = 0.8, o = {}) => { const n = max(1, Math.ceil(deep / 1.5)); for (let i = n; i > 0; i--) word(s, x + cos(angle) * deep * i / n, y + sin(angle) * deep * i / n, h, side, o); word(s, x, y, h, color, o); };
export const at = (x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) => { if (!s || !sx || !sy) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); };
export const disc = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.ellipse(x, y, max(0, r), max(0, r), 0, 0, 7); g.fill(); }, bar = (x, y, w, h, color) => { g.fillStyle = color; g.fillRect(x, y, w, h); };
/** Only what is inside this circle is drawn */
export const hole = (x, y, r, fn) => { g.save(); g.beginPath(); g.arc(x, y, max(0, r), 0, 7); g.clip(); fn(); g.restore(); };
/** The same with a box */
export const clipBar = (x, y, w, h, fn) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); fn(); g.restore(); };
/** The middle of the O of a word, as [x, y, half width]: to go through it */
export const eye = (s, i, x, y, h, { sx = 1, track = 0.02 } = {}) => { const L = [...s], a = measure(L.slice(0, i).join(''), h, track) + (i ? track * h : 0); return [x - measure(s, h, track) * sx / 2 + (a + wide(L[i]) * h / CAP / 2) * sx, y - h / 2, h * 0.1 * sx]; };
