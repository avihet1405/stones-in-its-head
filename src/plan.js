// The robot's imagination. It drops one stone onto the pile in many ways, in simulation only, and keeps the way that stays put, even when the pile is nudged.
import { rng, corners } from './stones.js';
export const qinv = q => [q[0], -q[1], -q[2], -q[3]];
export const qmul = (a, b) => [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3], a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2], a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1], a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
export const rot = (q, v) => { const [w, x, y, z] = q, t = [2*(y*v[2]-z*v[1]), 2*(z*v[0]-x*v[2]), 2*(x*v[1]-y*v[0])]; return [v[0]+w*t[0]+y*t[2]-z*t[1], v[1]+w*t[1]+z*t[0]-x*t[2], v[2]+w*t[2]+x*t[1]-y*t[0]]; };
export const axisq = (x, y, z, a) => { const s = Math.sin(a / 2); return [Math.cos(a / 2), x * s, y * s, z * s]; };
export class Mind {
  constructor(mj, model, n, seed = 1) { Object.assign(this, { mj, m: model, d: new mj.MjData(model), n, verts: corners(mj, model, n, rot), r: rng(seed) }); this.gid = Array.from({ length: n }, (_, i) => mj.mj_name2id(model, mj.mjtObj.mjOBJ_GEOM.value, 'g' + i)); }
  only(ids) { for (let i = 0; i < this.n; i++) { const on = ids.includes(i) ? 1 : 0; this.m.geom_contype[this.gid[i]] = on; this.m.geom_conaffinity[this.gid[i]] = on; } }
  load(pose, ids) { const { d, n, m, mj } = this; mj.mj_resetData(m, d); for (let i = 0; i < n; i++) { const p = ids.includes(i) ? pose[i] : [i * 2 + 20, 20, -5 - i, 1, 0, 0, 0]; for (let k = 0; k < 7; k++) d.qpos[i * 7 + k] = p[k]; } mj.mj_forward(m, d); }
  read(i) { return Array.from(this.d.qpos.subarray(i * 7, i * 7 + 7)); }
  low(i, q) { let z = 9; for (const v of this.verts[i]) z = Math.min(z, rot(q, v)[2]); return z; }
  top(i, p) { let z = -9; for (const v of this.verts[i]) z = Math.max(z, rot(p.slice(3), v)[2]); return z + p[2]; }
  run(secs) { const N = Math.round(secs / this.m.opt.timestep); for (let k = 0; k < N; k++) this.mj.mj_step(this.m, this.d); }
  // one imagined future: stone i set down at (x, y) with turn q, on top of the stones in `pile`
  imagine(pose, pile, i, x, y, q, push = true) {
    const ids = [...pile, i]; this.only(ids); const p = pose.map(a => a && [...a]); let h = 0; for (const j of pile) h = Math.max(h, this.top(j, pose[j])); p[i] = [x, y, h - this.low(i, q) + .002, ...q];
    // slide it down until it touches
    if (pile.length) { this.load(p, ids); let k = 0; while (k++ < 60) { let touch = false; const V = this.d.contact; for (let c = 0; c < this.d.ncon && !touch; c++) { const o = V.get(c); touch = o.geom1 === this.gid[i] || o.geom2 === this.gid[i]; o.delete?.(); } V.delete?.(); if (touch) break; p[i][2] -= .002; this.d.qpos[i * 7 + 2] = p[i][2]; this.mj.mj_forward(this.m, this.d); } p[i][2] += .001; }
    this.load(p, ids); const from = ids.map(j => this.read(j)), track = [...p[i]]; for (let k = 0; k < 9; k++) { this.run(.1); track.push(...this.read(i)); } const to = ids.map(j => this.read(j)); let move = 0; ids.forEach((j, k) => { move = Math.max(move, Math.hypot(to[k][0] - from[k][0], to[k][1] - from[k][1], (to[k][2] - from[k][2]) * .6)); });
    const e = to[ids.length - 1], H = this.top(i, e), stay = move < .02; const out = { i, x, y, q, start: p[i], end: e, height: H, gain: H - h, move, stay, track, hold: 0, score: -9 }; if (!stay || !push) return out;
    // is there a good seat for the next stone? how far is the pile's weight from its edge? ask by pushing
    let hold = 0; for (const [fx, fy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ids.forEach((j, k) => { for (let c = 0; c < 7; c++) this.d.qpos[j * 7 + c] = to[k][c]; }); this.d.qvel.fill(0); for (const j of ids) { this.d.qvel[j * 6] = fx * .07; this.d.qvel[j * 6 + 1] = fy * .07; } this.run(.7); const g = this.read(i); if (Math.hypot(g[0] - e[0], g[1] - e[1]) < .03 && g[2] > e[2] - .015) hold++; } out.hold = hold;
    const up = rot(e.slice(3), [0, 0, 1])[2]; out.score = hold * 1.2 + (pile.length ? (H - h) * 14 : -(H - h) * 12) - move * 30 + Math.abs(up) * 1.2; return out;
  }
  // second thoughts: the same idea with a shaky hand, a few millimetres and a degree or two off. How many of six still stay?
  doubt(pose, pile, o) { let sure = 0; const r = this.r; for (let k = 0; k < 6; k++) { const a = k * 1.047 + r(), t = r() * 6.283, d = .003 + r() * .004, g = this.imagine(pose, pile, o.i, o.x + Math.cos(a) * d, o.y + Math.sin(a) * d, qmul(axisq(Math.cos(t), Math.sin(t), 0, .015 + r() * .02), o.q), false); if (g.stay && Math.hypot(g.end[0] - o.end[0], g.end[1] - o.end[1], g.end[2] - o.end[2]) < .03) sure++; } return sure; }
  // a guess: turn it any way round, tilt it a little, set it near the middle of the stone below. It is never turned over: the cup holds it from above.
  guess(pose, pile, free, lie) { const r = this.r, i = free[(r() * free.length) | 0], b = pile.length ? pose[pile[pile.length - 1]] : [0, 0, 0], s = pile.length ? .04 : .05, t = r() * 6.283, q = qmul(axisq(Math.cos(t), Math.sin(t), 0, (r() + r() - 1) * .3), qmul(axisq(0, 0, 1, r() * 6.283), lie[i].slice(3))); return [i, b[0] + (r() + r() - 1) * s, b[1] + (r() + r() - 1) * s, q]; }
}

// Of all ideas that stayed up, the eight best get second thoughts. It acts on the surest one.
export const shortlist = (all, n = 8) => all.filter(o => o.stay).sort((a, b) => b.score - a.score).slice(0, n);
export const choose = list => { const b = list.filter(o => o.sure >= 4).sort((a, b) => b.sure * 1.5 + b.score - a.sure * 1.5 - a.score)[0]; return b || null; };
