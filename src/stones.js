// Uneven beach stones: a squashed ball of points, pushed in and out by a few smooth bumps. Seeded, so stone 3 is always stone 3.
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function stone(seed, size = 1) {
  const r = rng(seed * 7919 + 5), a = (.085 + .035 * r()) * size, b = a * (.68 + .25 * r()), c = a * (.36 + .22 * r()), bumps = Array.from({ length: 5 }, () => { const z = r() * 2 - 1, t = r() * 6.283, q = Math.sqrt(1 - z * z); return [q * Math.cos(t), q * Math.sin(t), z, (r() - .45) * .28]; });
  const shape = (x, y, z) => { let k = 1; for (const [u, v, w, h] of bumps) k += h * Math.max(0, x * u + y * v + z * w) ** 3; const flat = 1 - .12 * Math.abs(z) ** 4; return [x * a * k, y * b * k, z * c * k * flat]; };
  const n = 70, v = []; for (let i = 0; i < n; i++) { const z = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - z * z), t = i * 2.399963; v.push(shape(q * Math.cos(t), q * Math.sin(t), z)); }
  return { a, b, c, v, shape };
}
export const SIZES = [1.35, 1.2, 1.12, 1.02, .95, .86, .78, .7, .62];
export function xml(set, dt = .004) {
  const S = set.map((s, i) => stone(s, SIZES[i])); const mesh = S.map((s, i) => `<mesh name="s${i}" vertex="${s.v.flat().map(x => x.toFixed(4)).join(' ')}"/>`).join(''), body = S.map((s, i) => `<body name="s${i}" pos="${i * .4 - 1.6} 1 .2"><freejoint/><geom name="g${i}" type="mesh" mesh="s${i}" density="2400" friction=".75 .01 .002"/></body>`).join('');
  return `<mujoco><option timestep="${dt}" integrator="implicitfast" iterations="30" cone="elliptic" impratio="10" noslip_iterations="4"/><default><geom solref=".006 1" solimp=".95 .99 .001" condim="4"/></default><asset>${mesh}</asset><worldbody><geom name="floor" type="plane" size="5 5 .1" friction=".9 .02 .002"/>${body}</worldbody></mujoco>`;
}

// the corners of every stone as the simulator holds them (it moves a mesh so that its centre of mass is the origin)
export function corners(mj, m, n, rot) {
  const T = mj.mjtObj; return Array.from({ length: n }, (_, i) => { const me = mj.mj_name2id(m, T.mjOBJ_MESH.value, 's' + i), g = mj.mj_name2id(m, T.mjOBJ_GEOM.value, 'g' + i), a = m.mesh_vertadr[me], c = m.mesh_vertnum[me], gp = Array.from(m.geom_pos.slice(g * 3, g * 3 + 3)), gq = Array.from(m.geom_quat.slice(g * 4, g * 4 + 4)); return Array.from({ length: c }, (_, k) => { const r = rot(gq, [m.mesh_vert[(a + k) * 3], m.mesh_vert[(a + k) * 3 + 1], m.mesh_vert[(a + k) * 3 + 2]]); return [r[0] + gp[0], r[1] + gp[1], r[2] + gp[2]]; }); });
}
