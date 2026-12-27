// stage.js: the clock, the shutter and the capture hook.
import { use } from './type.js';
// The picture is 720 x 1280 units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
/** Fast at the start and slow at the end, and the other way round. The two movements of this style */
export const out = (x, n = 4) => 1 - (1 - Math.min(1, Math.max(0, x))) ** n, into = (x, n = 3) => Math.min(1, Math.max(0, x)) ** n;
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1, too far, and back, like something of rubber */
export const spring = (t, start, dur = 0.6, wild = 1) => { const k = ramp(t, start, dur); return k <= 0 ? 0 : 1 - Math.exp(-6 * k) * Math.cos(k * 14) * (1 - k) * (k < 0.08 ? 1 : wild); };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
export const sway = (t, every = 2, late = 0) => Math.sin((t / every + late) * Math.PI * 2);

/** draw(t) draws one picture. poses: pictures per second. shutter: 0 is sharp, 0.5 leaves the trail of a camera. looks: how many pictures make that trail */
export async function run({ draw: sheet, dur = 8, poses = 24, sounds = [], shutter = 0.5, looks = 8 }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || (Q.has('capture') ? '1080x1920' : '540x960')).split('x').map(Number), S = w / 720, C = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, [cv, G] = C(), [a, g] = C(); document.body.appendChild(cv); use(g); if (!Q.has('capture')) looks = Math.min(looks, 3);
  let t = 0, pose = -1, drawn = -2; const step = () => { const i = Math.floor(t * poses + 1e-4); if (i === pose) return 0; pose = i; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; const n = shutter ? looks : 1; for (let i = 0; i < n; i++) { g.setTransform(S, 0, 0, S, 0, 0); g.globalAlpha = 1; sheet((pose + shutter * i / n) / poses); G.globalAlpha = 1 / (i + 1); G.drawImage(a, 0, 0); } };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
