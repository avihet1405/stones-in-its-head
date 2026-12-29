// The body: a six-joint arm with a suction cup, in the same physics as the stones. Every joint is a motor holding an angle; nothing is moved by hand.
import { stone, SIZES, corners } from './stones.js'; import { rot, qmul, qinv, axisq } from './plan.js';
export const BASE = [-.66, 0], SH = .36, L1 = .64, L2 = .6, TOOL = .17, HOME = [0, -.35, 1.75, 1.74, 0, 0];
export const seats = n => Array.from({ length: n }, (_, i) => { const s = i % 2 ? 1 : -1, k = i >> 1, a = s * (.95 + k * .42), r = .74 + (k % 2) * .16; return [BASE[0] + Math.cos(a) * r, Math.sin(a) * r]; });
export function world(set, dt = .004) {
  const S = set.map((s, i) => stone(s, SIZES[i])), P = seats(set.length), mesh = S.map((s, i) => `<mesh name="s${i}" vertex="${s.v.flat().map(x => x.toFixed(4)).join(' ')}"/>`).join('');
  const body = S.map((s, i) => `<body name="s${i}" pos="${P[i][0]} ${P[i][1]} ${s.c + .05}" euler="0 0 ${i * 40}"><freejoint/><geom name="g${i}" type="mesh" mesh="s${i}" density="2400" friction=".75 .01 .002"/></body>`).join('');
  const link = (n, len, r) => `<geom type="capsule" fromto="0 0 0 0 0 ${len}" size="${r}" mass="${n}" contype="0" conaffinity="0"/>`;
  return `<mujoco><compiler angle="degree"/><option timestep="${dt}" integrator="implicitfast" iterations="30" cone="elliptic" impratio="10" noslip_iterations="4"/><default><geom solref=".006 1" solimp=".95 .99 .001" condim="4"/><joint damping="30" armature=".6"/><position kp="9000" kv="700" forcerange="-900 900"/></default><asset>${mesh}</asset><worldbody><geom name="floor" type="plane" size="5 5 .1" friction=".9 .02 .002"/>${body}
<body name="turret" pos="${BASE[0]} ${BASE[1]} 0" gravcomp="1"><joint name="j0" axis="0 0 1"/><geom type="cylinder" size=".1 .14" pos="0 0 .16" mass="8" contype="0" conaffinity="0"/>
<body name="upper" pos="0 0 ${SH}" gravcomp="1"><joint name="j1" axis="0 1 0"/>${link(6, L1, .05)}<body name="fore" pos="0 0 ${L1}" gravcomp="1"><joint name="j2" axis="0 1 0"/>${link(4, L2, .04)}<body name="wrist" pos="0 0 ${L2}" gravcomp="1"><joint name="j3" axis="0 1 0"/><geom type="sphere" size=".045" mass="1" contype="0" conaffinity="0"/><body name="roll" gravcomp="1"><joint name="j4" axis="1 0 0"/><geom type="sphere" size=".04" mass=".6" contype="0" conaffinity="0"/><body name="tool" gravcomp="1"><joint name="j5" axis="0 0 1"/><geom type="cylinder" size=".03 .05" pos="0 0 .08" mass=".6" contype="0" conaffinity="0"/><site name="cup" pos="0 0 ${TOOL}"/></body></body></body></body></body></body></worldbody>
<equality>${S.map((_, i) => `<weld name="w${i}" body1="tool" body2="s${i}" active="false" solref=".01 1" torquescale=".2"/>`).join('')}</equality><actuator>${[0, 1, 2, 3, 4, 5].map(i => `<position name="a${i}" joint="j${i}" ctrlrange="-7 7" ctrllimited="false"/>`).join('')}</actuator></mujoco>`;
}
const DOWN = [0, 1, 0, 0]; // cup looking straight down
export class Robot {
  constructor(mj, set) {
    this.mj = mj; const m = this.m = mj.MjModel.from_xml_string(world(set)), T = mj.mjtObj, id = (t, n) => mj.mj_name2id(m, t.value, n); this.d = new mj.MjData(m); this.k = new mj.MjData(m); this.n = set.length;
    this.bid = set.map((_, i) => id(T.mjOBJ_BODY, 's' + i)); this.gid = set.map((_, i) => id(T.mjOBJ_GEOM, 'g' + i)); this.tool = id(T.mjOBJ_BODY, 'tool'); this.cup = id(T.mjOBJ_SITE, 'cup'); this.links = ['turret', 'upper', 'fore', 'wrist', 'roll', 'tool'].map(n => id(T.mjOBJ_BODY, n)); this.q0 = this.n * 7;
    this.verts = corners(mj, m, this.n, rot);
    this.ang = [...HOME]; for (let i = 0; i < 6; i++) { this.d.qpos[this.q0 + i] = HOME[i]; this.d.ctrl[i] = HOME[i]; } mj.mj_forward(m, this.d); this.held = -1; this.path = null; this.time = 0;
  }
  pose(i) { return Array.from(this.d.qpos.subarray(i * 7, i * 7 + 7)); }
  // height of the stone's upper surface straight above (x, y): the hull, brute force
  above(i, x, y, p = this.pose(i)) { const v = this.verts[i].map(a => { const r = rot(p.slice(3), a); return [r[0] + p[0] - x, r[1] + p[1] - y, r[2] + p[2]]; }); let z = -9; for (let a = 0; a < v.length; a++) for (let b = a + 1; b < v.length; b++) { const ab = v[a][0] * v[b][1] - v[a][1] * v[b][0]; for (let c = b + 1; c < v.length; c++) { const bc = v[b][0] * v[c][1] - v[b][1] * v[c][0], ca = v[c][0] * v[a][1] - v[c][1] * v[a][0]; if ((ab >= 0 && bc >= 0 && ca >= 0) || (ab <= 0 && bc <= 0 && ca <= 0)) { const s = ab + bc + ca; if (Math.abs(s) > 1e-9) z = Math.max(z, (bc * v[a][2] + ca * v[b][2] + ab * v[c][2]) / s); } } } return z; }
  // joint angles that put the cup at p looking along q: damped least squares on a copy of the body
  reach(p, q, from = this.ang) {
    const { k, m, mj } = this, n = 6; let a = [...from]; a[0] = Math.atan2(p[1] - BASE[1], p[0] - BASE[0]); const fwd = () => { for (let i = 0; i < n; i++) k.qpos[this.q0 + i] = a[i]; mj.mj_kinematics(m, k); const s = Array.from(k.site_xpos.slice(this.cup * 3, this.cup * 3 + 3)), b = Array.from(k.xquat.slice(this.tool * 4, this.tool * 4 + 4)); let e = qmul(q, qinv(b)); if (e[0] < 0) e = e.map(x => -x); return { s, b, e: [p[0] - s[0], p[1] - s[1], p[2] - s[2], 2 * e[1] * .4, 2 * e[2] * .4, 2 * e[3] * .4] }; };
    let f = fwd(), er = Math.hypot(...f.e); for (let it = 0; it < 120 && er > 2e-4; it++) { const J = []; for (let j = 0; j < n; j++) { const h = 1e-4, o = a[j]; a[j] = o + h; const g = fwd(); a[j] = o; J.push(f.e.map((x, r) => (x - g.e[r]) / h)); } const A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => J[i].reduce((s, x, r) => s + x * J[j][r], 0) + (i === j ? 2e-4 : 0))), y = J.map(c => c.reduce((s, x, r) => s + x * f.e[r], 0)); const dx = solve(A, y), big = Math.max(...dx.map(Math.abs)), s = Math.min(1, .35 / big); a = a.map((x, i) => x + dx[i] * s); f = fwd(); er = Math.hypot(...f.e); } return { a, er };
  }
  go(a, secs) { a = a.map((x, i) => { if (i !== 5 && i !== 0) return x; while (x - this.ang[i] > Math.PI) x -= 2 * Math.PI; while (x - this.ang[i] < -Math.PI) x += 2 * Math.PI; return x; }); this.path = { from: [...this.ang], to: a, t: 0, T: secs }; }
  get busy() { return !!this.path; }
  step() { const P = this.path; if (P) { P.t += this.m.opt.timestep; const s = Math.min(1, P.t / P.T), e = s * s * s * (10 + s * (6 * s - 15)); for (let i = 0; i < 6; i++) { this.ang[i] = P.from[i] + (P.to[i] - P.from[i]) * e; this.d.ctrl[i] = this.ang[i]; } if (s >= 1) this.path = null; } this.mj.mj_step(this.m, this.d); this.time += this.m.opt.timestep; }
  grab(i) { const tp = Array.from(this.d.xpos.slice(this.tool * 3, this.tool * 3 + 3)), tq = Array.from(this.d.xquat.slice(this.tool * 4, this.tool * 4 + 4)), p = this.pose(i), iq = qinv(tq), rp = rot(iq, [p[0] - tp[0], p[1] - tp[1], p[2] - tp[2]]), rq = qmul(iq, p.slice(3)); const D = this.m.eq_data, w = i * (D.length / this.n); D.set([0, 0, 0, ...rp, ...rq, .2], w); this.d.eq_active[i] = 1; this.held = i; this.rel = { p: rp, q: rq }; }
  drop() { if (this.held >= 0) this.d.eq_active[this.held] = 0; this.held = -1; }
  // where must the cup be so that the held stone sits at pose p?
  cupFor(p) { const tq = qmul(p.slice(3), qinv(this.rel.q)), o = rot(tq, this.rel.p), t = [p[0] - o[0], p[1] - o[1], p[2] - o[2]], c = rot(tq, [0, 0, TOOL]); return { p: [t[0] + c[0], t[1] + c[1], t[2] + c[2]], q: tq }; }
  touching(i, others) { const o = this.gid[i], g = others.map(j => this.gid[j]); let hit = false; const V = this.d.contact; for (let c = 0; c < this.d.ncon; c++) { const k = V.get(c); if ((k.geom1 === o && (g.includes(k.geom2) || !g.length)) || (k.geom2 === o && (g.includes(k.geom1) || !g.length))) hit = true; k.delete?.(); if (hit) break; } V.delete?.(); return hit; }
  // the whole job for one stone, as steps you can run at any speed
  *place(i, target, pile) {
    const p = this.pose(i), z = this.above(i, p[0], p[1], p), yaw = Math.atan2(p[1] - BASE[1], p[0] - BASE[0]), q = qmul(axisq(0, 0, 1, yaw), DOWN); const up = this.reach([p[0], p[1], Math.max(z + .16, .3)], q, HOME); yield* this.do(up.a, .9); const dn = this.reach([p[0], p[1], z], q, up.a); yield* this.do(dn.a, .6); yield* this.rest(.15); this.grab(i); yield* this.rest(.2); if (p[2] > .16) for (const h of [.008, .02, .045]) yield* this.do(this.reach([p[0], p[1], z + h], q, this.ang).a, .3); yield* this.do(up.a, .7); yield* this.put(i, target, pile); }
  // set down the stone it is holding
  *put(i, target, pile) { const p = this.pose(i), yaw = Math.atan2(target[1] - BASE[1], target[0] - BASE[0]), q = qmul(axisq(0, 0, 1, yaw), DOWN), up = { a: [...this.ang] };
    let top = 0; for (const j of pile) { const a = this.pose(j); for (const v of this.verts[j]) top = Math.max(top, rot(a.slice(3), v)[2] + a[2]); }
    const c = this.cupFor(target), hi = this.reach([c.p[0], c.p[1], c.p[2] + .14], c.q, up.a), lo = this.reach([c.p[0], c.p[1], c.p[2] + .006], c.q, hi.a), end = this.reach([c.p[0], c.p[1], c.p[2] - .012], c.q, lo.a); this.err = Math.max(hi.er, lo.er, end.er);
    const mid = this.reach([p[0] * .55 + c.p[0] * .45, p[1] * .55 + c.p[1] * .45, Math.max(c.p[2] + .14, top + .3, p[2] + .16)], q, up.a); if (mid.er < .02) yield* this.do(mid.a, .8); yield* this.do(hi.a, 1.1); yield* this.rest(.25); yield* this.do(lo.a, .8); this.go(end.a, 1.2); while (this.busy) { if (this.touching(i, pile)) { this.path = null; break; } yield; } yield* this.rest(.35); this.drop(); yield* this.rest(.3);
    const at = this.pose(i), away = this.reach([at[0], at[1], this.above(i, at[0], at[1], at) + .2], q, lo.a); yield* this.do(away.a, .7); yield* this.do(HOME, 1.1);
  }
  *do(a, t) { this.go(a, t); while (this.busy) yield; }
  *rest(t) { const e = this.time + t; while (this.time < e) yield; }
}
function solve(A, y) { const n = y.length, M = A.map((r, i) => [...r, y[i]]); for (let c = 0; c < n; c++) { let b = c; for (let r = c; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[b][c])) b = r; [M[c], M[b]] = [M[b], M[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; } } return M.map((r, i) => r[n] / r[i]); }
