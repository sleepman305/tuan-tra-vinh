/**
 * Mô hình tàu buôn lậu chở hàng và tàu nước ngoài xâm phạm (lệnh HT 05/12/2026: "Thêm các tàu than lậu gỗ lậu nói chung
 * là các thứ lậu"; "tàu … xâm phạm vùng biển"). Trả về cùng dạng với makePirate() (hai-tac.js) để dùng chung hệ
 * địch của chien-dau.js: súng tự ngắm, thanh máu, cháy, chìm.
 *
 * Tàu cá xâm phạm treo quốc kỳ Trung Quốc, nhãn "Tàu cá Trung Quốc xâm phạm" (HT chốt 05/12/2026: "Cứ ghi bình thường chả sao").
 * Tàu buôn lậu vẫn treo cờ đuôi nheo xám (tàu lậu không treo cờ quốc gia).
 * Hàng trên boong nhìn thấy được, khớp với loại hàng lậu rơi ra khi bắn hạ (khoang.js).
 */
import * as THREE from 'three';

/** Các loại hàng lậu chở trên tàu buôn lậu: tên tàu hiện trên nhãn, mã hàng rơi ra (khoang.js LOOT). */
export const CARGO_KIND = {
  than: { ten: 'Tàu chở than lậu', loot: 'than' },
  go: { ten: 'Tàu chở gỗ lậu', loot: 'go' },
  xang: { ten: 'Tàu chở xăng dầu lậu', loot: 'xang' },
  thuoc: { ten: 'Tàu chở thuốc lá lậu', loot: 'thuoc' },
  dientu: { ten: 'Xuồng chở hàng điện tử lậu', loot: 'dientu' },
};

const R = Math.random;
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...o });
const CM = {
  rust: null, cabin: mat(0xd9d4c4, { roughness: 0.8 }), dark: mat(0x22262b, { roughness: 0.6, metalness: 0.3 }), win: mat(0x111820, { roughness: 0.15, metalness: 0.4 }),
  coal: mat(0x141414, { roughness: 0.95, flatShading: true }), log: mat(0x6a4426, { roughness: 0.9 }), logEnd: mat(0xb8875a, { roughness: 0.85 }),
  drumB: mat(0x1f4f9a, { roughness: 0.45, metalness: 0.5 }), drumR: mat(0xa8261e, { roughness: 0.45, metalness: 0.5 }),
  carton: mat(0xb99568, { roughness: 0.9 }), tape: mat(0xdcc49a, { roughness: 0.8 }), tarp: mat(0x2f5f8f, { roughness: 0.95 }),
  wrap: new THREE.MeshPhysicalMaterial({ color: 0x9fb2c4, roughness: 0.25, clearcoat: 1, transparent: true, opacity: 0.85 }),
  green: mat(0x2f5a46, { roughness: 0.7 }), white: mat(0xe8e8e2, { roughness: 0.6 }), net: mat(0x3d6f3a, { roughness: 1 }),
  bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff2c0).multiplyScalar(2.5) }), flag: mat(0x9aa1a8, { side: THREE.DoubleSide, roughness: 0.85 }),
};
/** Quốc kỳ Trung Quốc vẽ canvas (lưới 30×20: sao lớn tâm (5,5) bán kính 3; 4 sao nhỏ bán kính 1 hướng mũi về sao lớn). */
function cnFlagTex() {
  const c = document.createElement('canvas'); c.width = 300; c.height = 200; const g = c.getContext('2d');
  g.fillStyle = '#de2910'; g.fillRect(0, 0, 300, 200); g.fillStyle = '#ffde00';
  g.translate(300, 0); g.scale(-1, 1); // cờ bay về phía -x nên lật ngang để sao nằm sát cán
  const star = (cx, cy, r, rot) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, rr = i % 2 ? r * 0.382 : r; g.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } g.closePath(); g.fill(); };
  star(50, 50, 30, -Math.PI / 2);
  for (const [x, y] of [[10, 2], [12, 4], [12, 7], [10, 9]]) star(x * 10, y * 10, 10, Math.atan2(5 - y, 5 - x));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** Vân vỏ thép gỉ cho tàu hàng lậu (vẽ canvas một lần). */
function rustTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#3c3f3a'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#7a2a1e'; g.fillRect(0, 84, 512, 44);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${120 + R() * 60 | 0},${50 + R() * 30 | 0},20,${(0.1 + R() * 0.3).toFixed(2)})`; const x = R() * 512; g.fillRect(x, R() * 80, 1 + R() * 4, 6 + R() * 30); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/**
 * Dựng tàu buôn lậu / tàu xâm phạm.
 * @param {object} H { vesselHull(L,B,mat,rise), shadowy(m) }.
 * @param {'lau'|'xam'} type 'lau' tàu buôn lậu chở hàng, 'xam' tàu cá nước ngoài khai thác trái phép.
 * @param {string} [cargo] loại hàng (CARGO_KIND) khi type = 'lau'.
 * @returns {{g, L, B, guns: [], pods: [], flag, hp, vmax}}
 */
export function makeCargoShip(H, type, cargo = 'than') {
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const sh = m => H.shadowy(m);
  const put = (m, x, y, z, p = g) => { m.position.set(x, y, z); p.add(m); return sh(m); };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (a, b, h, m, s = 14) => new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, s), m);
  const fast = type === 'lau' && cargo === 'dientu';
  const L = type === 'xam' ? 18 : fast ? 12 : 16, B = type === 'xam' ? 5 : fast ? 3.4 : 4.6;
  CM.rust ||= new THREE.MeshStandardMaterial({ map: rustTex(), roughness: 0.8, metalness: 0.3 });
  const hullM = type === 'xam' ? CM.green : fast ? mat(0x2a2d33, { roughness: 0.35, metalness: 0.2 }) : CM.rust;
  const hull = sh(H.vesselHull(L, B, hullM, fast ? 0.45 : 0.7)); if (fast) hull.scale.y = 0.65; g.add(hull);
  const dy = fast ? 0.85 : 1.25;
  put(box(L * 0.86, 0.06, B * 0.82, CM.dark), 0, dy, 0);
  if (type === 'xam') {
    // tàu cá vỏ xanh: cabin trắng phía mũi, giàn chữ A phía lái kéo lưới, dàn bóng đèn câu mực
    put(box(4.2, 2.2, B * 0.7, CM.white), L * 0.18, dy + 1.1, 0);
    for (let k = 0; k < 3; k++) put(box(0.9, 0.5, 0.05, CM.win), L * 0.18 - 1.2 + k * 1.2, dy + 1.6, B * 0.35 + 0.01);
    for (const s of [-1, 1]) { const leg = put(cyl(0.12, 0.12, 4.2, CM.dark, 8), -L * 0.38, dy + 2, s * 1.6); leg.rotation.x = -s * 0.25; }
    put(cyl(0.12, 0.12, 3.4, CM.dark, 8), -L * 0.38, dy + 4, 0).rotation.x = Math.PI / 2;
    for (let k = 0; k < 3; k++) put(new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 1), CM.net), -L * 0.25 + k * 1.3, dy + 0.5, (k - 1) * 1.1).scale.set(1, 0.45, 1);
    const wire = put(cyl(0.04, 0.04, L * 0.7, CM.dark, 6), 0, dy + 3.6, 0); wire.rotation.z = Math.PI / 2;
    for (let k = 0; k < 9; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), CM.bulb); b.position.set(-L * 0.3 + k * 1.3, dy + 3.35, 0); g.add(b); b.userData.lamp = true; }
  } else {
    // cabin lái phía đuôi
    const cw = fast ? 2.4 : 3.2;
    put(box(cw, fast ? 1.2 : 2.4, B * 0.7, CM.cabin), -L * 0.33, dy + (fast ? 0.6 : 1.2), 0);
    put(box(0.05, 0.6, B * 0.55, CM.win), -L * 0.33 + cw / 2 + 0.01, dy + (fast ? 0.8 : 1.8), 0);
    if (!fast) put(cyl(0.2, 0.24, 1.6, CM.dark, 10), -L * 0.4, dy + 3.2, 0);
    const x0 = -L * 0.16, x1 = L * 0.32; // vùng hàng trên boong
    if (cargo === 'than') {
      for (let k = 0; k < 3; k++) { const geo = new THREE.IcosahedronGeometry(1.6, 2), p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * (1 + (R() - 0.5) * 0.25), Math.max(0, p.getY(i)) * (0.7 + R() * 0.2), p.getZ(i) * (1 + (R() - 0.5) * 0.25));
        geo.computeVertexNormals(); const m = put(new THREE.Mesh(geo, CM.coal), x0 + 1.4 + k * 2.6, dy, (R() - 0.5) * 0.6); m.scale.set(1, 0.8, B / 3.6); }
      for (const s of [-1, 1]) put(box(x1 - x0 + 1, 0.6, 0.12, CM.rust), (x0 + x1) / 2, dy + 0.3, s * (B * 0.41));
    } else if (cargo === 'go') {
      for (let layer = 0; layer < 3; layer++) for (let k = 0; k < 4 - layer; k++) {
        const z = (k - (3 - layer) / 2) * 0.78, y = dy + 0.4 + layer * 0.68;
        const lg = put(cyl(0.37, 0.4, x1 - x0, CM.log, 12), (x0 + x1) / 2, y, z); lg.rotation.z = Math.PI / 2;
        for (const e of [-1, 1]) { const end = put(cyl(0.36, 0.36, 0.02, CM.logEnd, 12), (x0 + x1) / 2 + e * (x1 - x0) / 2, y, z); end.rotation.z = Math.PI / 2; }
      }
    } else if (cargo === 'xang') {
      for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) { const m = put(cyl(0.3, 0.3, 0.9, (a + b) % 3 ? CM.drumB : CM.drumR, 14), x0 + 0.6 + a * 0.75, dy + 0.45, (b - 1) * 0.72);
        put(cyl(0.31, 0.31, 0.04, CM.dark, 14), 0, 0.2, 0, m); }
    } else if (cargo === 'thuoc') {
      for (let a = 0; a < 4; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) { put(box(0.95, 0.6, 1.1, CM.carton), x0 + 0.7 + a * 1.05, dy + 0.3 + c * 0.62, (b - 0.5) * 1.2); put(box(0.96, 0.62, 0.12, CM.tape), x0 + 0.7 + a * 1.05, dy + 0.3 + c * 0.62, (b - 0.5) * 1.2); }
      const tp = put(box(2.4, 0.08, B * 0.7, CM.tarp), x0 + 3.2, dy + 1.3, 0); tp.rotation.z = 0.12;
    } else {
      for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) put(box(1.0, 0.9, 1.0, CM.wrap), x0 + 0.8 + a * 1.1, dy + 0.45, (b - 0.5) * 1.1);
      for (const s of [-1, 1]) { const ob = put(box(0.6, 0.9, 0.5, CM.dark), -L * 0.5, dy - 0.2, s * 0.7); ob.rotation.z = 0.2; }
    }
  }
  // cột + cờ: tàu cá xâm phạm treo quốc kỳ (chữ nhật 3:2), tàu buôn lậu cờ đuôi nheo xám
  const mastX = type === 'xam' ? L * 0.18 : -L * 0.33, mBase = dy + (type === 'xam' ? 2.2 : fast ? 1.2 : 2.4), mastH = 3;
  put(cyl(0.05, 0.07, mastH, CM.dark, 8), mastX, mBase + mastH / 2, 0);
  const cn = type === 'xam', fw = cn ? 1.5 : 1.4, fh = cn ? 1.0 : 0.6, fgeo = new THREE.PlaneGeometry(fw, fh, 12, 4); fgeo.translate(-fw / 2, -fh / 2, 0);
  if (!cn) { const p = fgeo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (1 - (-p.getX(i) / fw) * 0.8) - fh * 0.1 * (-p.getX(i) / fw)); }
  if (cn) CM.cn ||= new THREE.MeshStandardMaterial({ map: cnFlagTex(), side: THREE.DoubleSide, roughness: 0.8 });
  const flagMesh = new THREE.Mesh(fgeo, cn ? CM.cn : CM.flag); flagMesh.position.set(mastX - 0.05, mBase + mastH, 0); g.add(flagMesh);
  const flag = { geo: fgeo, base: fgeo.attributes.position.array.slice(), mesh: flagMesh };
  const hp = type === 'xam' ? 130 : fast ? 110 : 180, vmax = type === 'xam' ? 8.5 : fast ? 13 : 7.5;
  return { g, L, B, guns: [], pods: [], flag, hp, vmax };
}
