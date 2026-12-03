/**
 * Hòn Gà Chọi — biểu tượng vịnh Hạ Long, dựng hoàn toàn bằng mã (by SirV).
 * Hai khối đá vôi nhô khỏi mặt nước, đối mặt nhau như hai con gà đang chọi (kịch bản mục 7):
 *  - chân thắt nhỏ bị sóng khoét, thân phình (ức gà) rồi vươn cao thành cổ, đỉnh nghiêng về phía khối kia như cái đầu có "mỏ";
 *  - khối trống to cao hơn (42 m), khối mái nhỏ thấp hơn (33 m), khe nước hẹp ở giữa;
 *  - vách xám vàng có vệt nước chảy (dùng chung vân đá rockTex của các núi khác), rêu ướt sát mặt nước, cây lưa thưa trên đỉnh.
 * Phóng to so với thật (~13–14 m) để đọc ra dáng từ xa.
 */
import * as THREE from 'three';

/** Mặt cắt dọc bán kính theo độ cao (0 = mặt nước, 1 = đỉnh): khoét chân → ức phình → cổ thắt → đầu → đỉnh tròn. */
const PROF = [[0, 0.8], [0.035, 0.58], [0.09, 0.66], [0.2, 0.93], [0.33, 1.0], [0.46, 0.9], [0.58, 0.7], [0.68, 0.57], [0.76, 0.6], [0.84, 0.63], [0.91, 0.53], [0.96, 0.36], [0.99, 0.14], [1, 0]];
const profAt = y => {
  for (let i = 1; i < PROF.length; i++) if (y <= PROF[i][0]) {
    const [y0, r0] = PROF[i - 1], [y1, r1] = PROF[i], u = (y - y0) / (y1 - y0), s = u * u * (3 - 2 * u);
    return r0 + (r1 - r0) * s;
  }
  return 0;
};

/**
 * Dựng Hòn Gà Chọi.
 * @param {object} d { ROCK_MAT, TREE_GEO, TREE_MAT, fbm3, hash3, smooth, isMobile } dùng chung với núi đá trong main.js.
 * @returns {{grp: THREE.Group, cols: {ox: number, oz: number, R: number}[]}} nhóm 3D (đặt tâm tại gốc) + vùng va chạm.
 */
export function makeGaChoi(d) {
  const { ROCK_MAT, TREE_GEO, TREE_MAT, fbm3, hash3, smooth, isMobile } = d;
  const grp = new THREE.Group();
  /**
   * Một khối "gà": hình trụ biến dạng, trục mặt hướng +x (về phía khối kia).
   * @param {number} H cao (m). @param {number} S bán kính ức (m). @param {number} seed hạt nhiễu. @param {number} lean độ vươn cổ về trước (tỉ lệ S).
   */
  function rock(H, S, seed, lean) {
    const segA = isMobile ? 56 : 104, segY = isMobile ? 50 : 96;
    const g = new THREE.CylinderGeometry(1, 1, 1, segA, segY, false); g.translate(0, 0.5, 0);
    const p = g.attributes.position, wet = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = Math.min(1, Math.max(0, p.getY(i))), z = p.getZ(i);
      const ang = Math.atan2(z, x), ca = Math.cos(ang), sa = Math.sin(ang), rad = Math.hypot(x, z);
      const n = fbm3(ca * 1.7 + seed, y * 3, sa * 1.7) - 0.47;
      const ridge = 1 - Math.abs(2 * fbm3(ca * 8 + seed, y * 1.6, sa * 8) - 1);
      const fine = fbm3(ca * 6 + seed, y * 14, sa * 6) - 0.47;
      let r = profAt(y);
      // mỏ: nhô ra phía trước ở tầm đầu, chúc nhẹ xuống
      r += 0.46 * Math.exp(-Math.pow((y - 0.83) / 0.032, 2)) * Math.pow(Math.max(0, ca), 10);
      // ức gà ưỡn ra phía trước, đuôi gà vểnh ở phía sau lưng
      r += 0.1 * Math.exp(-Math.pow((y - 0.3) / 0.12, 2)) * Math.max(0, ca);
      r += 0.2 * Math.exp(-Math.pow((y - 0.6) / 0.08, 2)) * Math.pow(Math.max(0, -ca), 3);
      // mào: gờ răng cưa nhỏ chạy dọc đỉnh đầu
      r += 0.06 * smooth(0.9, 0.97, y) * (1 - smooth(0.97, 1, y)) * Math.abs(Math.sin(ca * 9)) * (1 - Math.abs(sa));
      const notch = 1 - 0.16 * Math.exp(-Math.pow((y - 0.03) / 0.025, 2));       // sóng khoét chân
      const rr = Math.max(0, r * notch * (1 + n * 0.32 + (ridge - 0.7) * 0.2 + fine * 0.09)) * rad;
      const cx = lean * Math.pow(smooth(0.3, 1, y), 1.25);                          // cổ vươn về phía đối thủ
      p.setXYZ(i, (ca * rr + cx) * S, y * H * (1 + 0.04 * n), sa * rr * 0.74 * S);
      wet[i] = y;
    }
    g.computeVertexNormals();
    const nrm = g.attributes.normal, col = [], spots = [];
    const cRock = new THREE.Color(0xe2d6b8), cDark = new THREE.Color(0x9e927a), cWet = new THREE.Color(0x3d3a31), cAlg = new THREE.Color(0x4a5634);
    const cG1 = new THREE.Color(0x5c8a36), cG2 = new THREE.Color(0x2b4a1f);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = wet[i], z = p.getZ(i);
      const c = cRock.clone().lerp(cDark, fbm3(x * 0.4, y * 9 + seed, z * 0.4) * 0.95);
      if (y < 0.07) c.lerp(y < 0.025 ? cAlg : cWet, 1 - y / 0.07);
      const veg = THREE.MathUtils.clamp((nrm.getY(i) - 0.3) * 2.4 + (fbm3(x * 0.35 + seed, y * 5, z * 0.35) - 0.5) * 3, 0, 1) * smooth(0.5, 0.7, y);
      c.lerp(cG1.clone().lerp(cG2, fbm3(x * 0.5, y * 7, z * 0.5 + seed)), veg * 0.9);
      col.push(c.r, c.g, c.b);
      if (veg > 0.45 && hash3(x * 3.1 + seed, y * 41, z * 2.7) < 0.08) spots.push(i);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const mesh = new THREE.Mesh(g, ROCK_MAT); mesh.castShadow = mesh.receiveShadow = true;
    const holder = new THREE.Group(); holder.add(mesh);
    // cây lưa thưa bám đỉnh
    const nT = Math.min(spots.length, isMobile ? 26 : 48);
    if (nT) {
      const trees = new THREE.InstancedMesh(TREE_GEO, TREE_MAT, nT), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3(), cc = new THREE.Color();
      for (let k = 0; k < nT; k++) {
        const i = spots[Math.floor(hash3(k * 1.3, seed, 7.7) * spots.length)];
        v.set(nrm.getX(i), nrm.getY(i), nrm.getZ(i)); q.setFromUnitVectors(up, v.lerp(up, 0.6).normalize());
        const sz = 0.7 + Math.pow(hash3(k, seed, 2.2), 2) * 1.3;
        s.set(sz * (1 + 0.5 * hash3(k, 1, seed)), sz * 0.9, sz * (1 + 0.5 * hash3(k, 2, seed)));
        M.compose(new THREE.Vector3(p.getX(i), p.getY(i) + sz * 0.3, p.getZ(i)), q, s); trees.setMatrixAt(k, M);
        trees.setColorAt(k, cc.setHex(0x3d6a2a).lerp(new THREE.Color(0x1d3a17), hash3(k, seed, 5.5)).lerp(new THREE.Color(0x7a9a42), hash3(seed, k, 1.1) * 0.4));
      }
      trees.castShadow = true; holder.add(trees);
    }
    return holder;
  }
  // khối trống (to, cao) và khối mái (nhỏ, thấp) đối mặt nhau dọc trục z
  const trong = rock(42, 8, 3.7, 0.36); trong.position.set(0, -1.5, -10.5); trong.rotation.y = -Math.PI / 2; grp.add(trong);
  const mai = rock(33, 6.5, 8.3, 0.36); mai.position.set(0, -1.5, 9); mai.rotation.y = Math.PI / 2; grp.add(mai);
  grp.userData.model = 'ga-choi';
  return { grp, cols: [{ ox: 0, oz: -10.5, R: 7.4 }, { ox: 0, oz: 9, R: 6 }] };
}
