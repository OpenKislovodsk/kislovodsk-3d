// Проспект Победы, 37А. Локальная ось X направлена вдоль проспекта.
const yaw = -1.307;
export function paintLyceum(c) {
  c.save();
  c.translate(-5, -1807);
  c.rotate(yaw);
  c.fillStyle = '#c7bbaa';
  c.fillRect(-3, -30, 52, 12);
  c.fillRect(3, -19, 9, 9);
  c.fillStyle = '#96948f';
  c.fillRect(-29, -80, 30, 62);
  c.fillStyle = '#e6e3d8';
  for (let z = -76; z < -26; z += 2.7) {
    c.fillRect(-28, z, 5, .14);
    c.fillRect(-6, z, 5, .14);
  }
  c.restore();
}

export function lyceum(art, height) {
  const root = art.place(-5, 0, -1807, yaw);
  function at(u, w, turn = 0) {
    const [x, , z] = root.world(u, 0, w);
    return art.place(x, height(x, z), z, yaw + turn);
  }
  const white = '#f1eee3', cream = '#dfd7c4', brown = '#754e39';
  art.level('public', 1400);
  art.identify('проспект Победы, 37А');
  function block(u, w, width, depth, angle = 0) {
    const p = at(u, w, angle);
    p.box(0, 5.5, 0, width, 17, depth, cream);
    p.box(0, 14.1, 0, width + .6, .42, depth + .6, white);
    p.box(0, 14.35, 0, width, .15, depth, '#797976');
    for (let i = 0; i < 4; i++) {
      const span = i % 2 ? depth : width;
      const d = (i % 2 ? width : depth) / 2;
      const face = p.frame(0, 0, 0, i * Math.PI / 2);
      const bays = Math.round(span / 4);
      const step = (span - 1) / bays;
      for (let floor = 0; floor < 4; floor++) {
        const y = 2.12 + floor * 3.36;
        face.box(0, y, d + .06, span - 1, 2.19, .15, brown);
        for (let j = 0; j < bays; j++) {
          const x = (j + .5 - bays / 2) * step;
          face.box(x, y, d + .16, step - .42, 1.92, .08, '#536774');
          face.box(x, y, d + .23, .09, 2, .08, brown);
        }
        face.box(0, y - 1.15, d + .2, span, .16, .44, white);
      }
      for (let j = 0; j <= bays; j++)
        face.box((j - bays / 2) * step, 6.93, d + .18, .43, 13.74, .42, white);
    }
    return p;
  }
  block(10.2, -63.5, 17.6, 32);
  block(71.5, -86.7, 23, 41.4);
  block(59, -52.5, 36, 13, -.88);
  const front = block(25.7, -38.7, 48.6, 18.6);
  const door = front.frame(-18, 0, 9.3, 0);
  for (let i = 0; i < 5; i++)
    door.box(0, i * .16 - .46, 3.6 - i * .19, 10, 1.24, 7.2 - i * .38, '#afa698');
  door.box(0, 2.16, .56, 6, 2.76, .6, brown);
  for (let i = -2; i <= 2; i++)
    door.box(i * 1.15, 2.16, .9, 1, 2.36, .09, '#34454b');
  for (const x of [-4.3, 4.3])
    door.box(x, 2.26, 4.8, .58, 3, .58, white);
  door.box(0, 3.98, 3, 11.6, .84, 6.1, white);
  door.part('pyr', 0, 5.05, 3, 11, 1.35, 5.8, '#b39758');
  door.sign(0, 3.98, 6.1, 10.4, .68, 'КИСЛОВОДСКИЙ ГУМАНИТАРНЫЙ ЛИЦЕЙ', '#8b3023', white, true);
  art.identify(null);
  art.level('trees', 720);
  for (let u = -12; u <= 38; u += 1.5) {
    if (u > 1 && u < 14) continue;
    const bed = at(u, -16);
    bed.part('orb', 0, .53, 0, 1.86, 1.23, 1.81, '#52713a');
    bed.part('orb', 0, .38, 1, 1.5, .73, .9, '#718843');
    for (const dx of [-.52, 0, .52])
      bed.part('orb', dx, .71, 1, .38, .29, .36, '#fff6df');
  }
}

const co = Math.cos(yaw), si = Math.sin(yaw);
export function lyceumPaving(x, z) {
  const u = (x + 5) * co + (z + 1807) * si;
  const w = (z + 1807) * co - (x + 5) * si;
  return u >= -29 && u <= 1 && w >= -80 && w <= -18 ||
    u >= -3 && u <= 49 && w >= -48 && w <= -18 ||
    u >= 3 && u <= 12 && w >= -19 && w <= -10;
}

export function lyceumBays() {
  const bays = [];
  for (const u of [-25.5, -3.5]) {
    for (const i of (u < -10 ? [2, 3, 6, 9, 11, 12, 15] : [4, 5, 9, 13, 14, 16])) {
      const w = -76 + 2.7 * (i + .5);
      bays.push([-5 + co * u - si * w, -1807 + si * u + co * w,
        (u < -10 ? 1 : -1) * Math.PI / 2 - yaw, 0]);
    }
  }
  return bays;
}
