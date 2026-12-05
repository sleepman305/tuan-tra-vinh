/**
 * Tàu hải tặc "Hắc Long" — bản 3 (by SirV). Dựng hoàn toàn bằng mã, vân vẽ bằng canvas:
 * vỏ đen than có tấm thép, sọc đỏ, đầu lâu sơn ở mũi, cờ đen đầu lâu bay, súng máy trên tháp xoay, giàn rốc-két.
 *  - 'xuong'   xuồng cao tốc  (dài 12 m)
 *  - 'vutrang' tàu vũ trang   (dài 20 m)
 *  - 'me'      tàu mẹ Hắc Long (dài 36 m ≈ 1,8 lần tàu vũ trang, 2 tháp súng, giàn 3 rốc-két)
 * Căn cứ chỉ số: docs/kich-ban-hai-chien.md mục 5.
 */
import * as THREE from 'three';
import { imgAI } from './anh-ai.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/** Đầu lâu xương chéo vẽ lên canvas tại (x, y) cỡ s. */
function skull(g, x, y, s, col = '#f1ece0') {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.fillStyle = col; g.strokeStyle = col;
  g.lineCap = 'round'; g.lineWidth = 14;
  for (const a of [0.7, -0.7]) { g.save(); g.rotate(a); g.beginPath(); g.moveTo(-62, 0); g.lineTo(62, 0); g.stroke();
    for (const e of [-62, 62]) { g.beginPath(); g.arc(e, -7, 9, 0, 7); g.arc(e, 7, 9, 0, 7); g.fill(); } g.restore(); }
  g.beginPath(); g.ellipse(0, -14, 36, 34, 0, 0, 7); g.fill(); g.fillRect(-20, 6, 40, 26);
  g.fillStyle = '#121316'; g.beginPath(); g.ellipse(-14, -14, 10, 11, 0, 0, 7); g.ellipse(14, -14, 10, 11, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(0, -2); g.lineTo(-5, 8); g.lineTo(5, 8); g.fill();
  for (let i = -2; i <= 2; i++) g.fillRect(i * 7 - 1.5, 20, 3, 12);
  g.restore();
}

const SKIN = {};
/**
 * Vân vỏ tàu hải tặc (u dọc thân đuôi→mũi, v đáy→mép mạn, khớp với vesselHull của main.js).
 * @param {string} type 'xuong' | 'vutrang' | 'me'.
 */
function hullSkin(type) {
  if (SKIN[type]) return SKIN[type];
  const W = 1024, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const wl = H * 0.62;
  g.fillStyle = '#262a30'; g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 58) { g.fillStyle = 'rgba(255,255,255,.035)'; g.fillRect(x, 0, 2, wl); }            // mối hàn tấm thép
  for (let y = 40; y < wl; y += 52) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y, W, 2); }
  for (let i = 0; i < 70; i++) { const x = Math.random() * W, l = 20 + Math.random() * 80, gr = g.createLinearGradient(0, 22, 0, 22 + l); gr.addColorStop(0, `rgba(140,60,30,${(0.25 + Math.random() * 0.3).toFixed(2)})`); gr.addColorStop(1, 'rgba(140,60,30,0)'); g.fillStyle = gr; g.fillRect(x, 22, 1 + Math.random() * 3, l); }
  g.fillStyle = '#9d0f16'; g.fillRect(0, 0, W, 16);   // mép mạn đỏ
  g.fillStyle = '#c4141d'; g.fillRect(0, 30, W, 12);  // sọc đỏ
  g.fillStyle = '#5a0a0e'; g.fillRect(0, wl - 6, W, 6);
  g.fillStyle = '#0b0c0e'; g.fillRect(0, wl, W, H);
  // nanh sơn đỏ trắng hai bên mũi + đầu lâu
  g.fillStyle = '#e8e2d2'; g.beginPath(); for (let k = 0; k < 6; k++) { const x = W * 0.8 + k * 30; g.moveTo(x, 48); g.lineTo(x + 15, 48); g.lineTo(x + 7.5, 48 + 26 - k * 2.5); } g.fill();
  skull(g, W * 0.89, 112, 90);
  if (type === 'me') {
    g.fillStyle = '#d61a22'; g.font = '900 54px "Be Vietnam Pro", Arial, sans-serif'; g.textBaseline = 'middle';
    g.fillText('HẮC LONG', W * 0.34, 96);
    g.strokeStyle = '#d61a22'; g.lineWidth = 6; g.beginPath(); // vây rồng uốn lượn dưới chữ
    for (let x = W * 0.12; x < W * 0.7; x += 4) g.lineTo(x, 140 + Math.sin(x * 0.03) * 10); g.stroke();
  }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${(0.015 + Math.random() * 0.03).toFixed(3)})`; g.fillRect(Math.random() * W, Math.random() * H, 3 + Math.random() * 25, 2 + Math.random() * 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  // phủ ảnh tôn gỉ do Flow vẽ (HT yêu cầu 05/12/2026): overlay giữ sơn đen-đỏ, thêm gỉ, đinh tán, mối hàn
  imgAI('thep-gi').then(im => { g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.75; for (let x = 0; x < W; x += W / 3) g.drawImage(im, x, 0, W / 3 + 1, H); g.restore(); t.needsUpdate = true; }).catch(() => {});
  return (SKIN[type] = t);
}
let FLAG_TEX = null;
/** Cờ đen đầu lâu xương chéo. */
function flagTex() {
  if (FLAG_TEX) return FLAG_TEX;
  const c = document.createElement('canvas'); c.width = 256; c.height = 170; const g = c.getContext('2d');
  g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, 256, 170);
  for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(255,255,255,${(Math.random() * 0.03).toFixed(3)})`; g.fillRect(Math.random() * 256, Math.random() * 170, 2 + Math.random() * 12, 1 + Math.random() * 3); }
  skull(g, 128, 88, 88);
  g.fillStyle = '#b3121b'; g.fillRect(0, 0, 256, 8); g.fillRect(0, 162, 256, 8);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (FLAG_TEX = t);
}

const PM = {
  // xám thép sẫm (không đen kịt): ngược sáng vẫn đọc được khối ca-bin
  dark: new THREE.MeshStandardMaterial({ color: 0x353a41, roughness: 0.5, metalness: 0.3 }),
  deck: new THREE.MeshStandardMaterial({ color: 0x2c2a27, roughness: 0.9 }),
  red: new THREE.MeshStandardMaterial({ color: 0xb3121b, roughness: 0.45, metalness: 0.2 }),
  gun: new THREE.MeshStandardMaterial({ color: 0x0f1012, roughness: 0.35, metalness: 0.85 }),
  rust: new THREE.MeshStandardMaterial({ color: 0x5a3220, roughness: 0.8, metalness: 0.3 }),
  // kính sẫm ánh đỏ (sáng gắt quá trông như dải đèn đồ chơi — chơi thử 03/12)
  win: new THREE.MeshStandardMaterial({ color: 0x0c0d10, emissive: 0xff3a1a, emissiveIntensity: 0.35, roughness: 0.08, metalness: 0.6 }),
  raft: new THREE.MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.55 }),
  tarp: new THREE.MeshStandardMaterial({ color: 0x3a3f2a, roughness: 0.95 }),
  lamp: new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff2a1a).multiplyScalar(5) }),
  tube: new THREE.MeshStandardMaterial({ color: 0x23252a, roughness: 0.7, metalness: 0.05 }),   // phao hơi cao su
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.3, metalness: 0.9 }),   // ống khung inox
  cloth: new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.95 }),
  skin: new THREE.MeshStandardMaterial({ color: 0x9a6a4a, roughness: 0.8 }),
  band: new THREE.MeshStandardMaterial({ color: 0xa3121a, roughness: 0.8 }),
};

/**
 * Một tên hải tặc đứng trên boong: thân áo đen, đầu khăn đỏ, tay cầm súng.
 * Chỉ để tàu có người, trông sống; không tham gia tính sát thương.
 * @param {THREE.Group} parent nhóm tàu. @param {number} x @param {number} y mặt boong. @param {number} z
 * @param {number} face góc quay (rad) quanh trục đứng.
 */
function crew(parent, x, y, z, face) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = face;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.62, 4, 10), PM.cloth); body.position.y = 0.95; body.castShadow = true; p.add(body);
  for (const s of [-1, 1]) { const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.5, 3, 8), PM.cloth); leg.position.set(0, 0.3, s * 0.11); p.add(leg); }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), PM.skin); head.position.y = 1.55; p.add(head);
  const band = new THREE.Mesh(new THREE.SphereGeometry(0.158, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), PM.band); band.position.y = 1.57; p.add(band);
  const gun = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.06), PM.gun); gun.position.set(0.3, 1.08, 0.16); gun.rotation.z = 0.35; p.add(gun);
  parent.add(p); return p;
}

/**
 * Dựng một tàu hải tặc.
 * @param {object} H { vesselHull(L,B,mat,rise), shadowy(m) } lấy từ main.js.
 * @param {'xuong'|'vutrang'|'me'} type kiểu tàu.
 * @returns {{g: THREE.Group, L: number, B: number, guns: {yaw: THREE.Object3D, muzzle: THREE.Vector3}[], pods: THREE.Vector3[], flag: object, hp: number, vmax: number}}
 */
export function makePirate(H, type) {
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const sh = m => H.shadowy(m);
  const put = (m, x, y, z, parent = g) => { m.position.set(x, y, z); parent.add(m); return m; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (a, b, h, m, s = 12) => new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, s), m);
  /** Khối bo cạnh (cạnh vuông sắc trông như đồ chơi; bo 8–20 cm bắt sáng viền như mô hình thương mại). */
  const rbox = (w, h, d, m, r = 0.14) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)), m);
  /** Ống thẳng nối hai điểm (khung mái, lan can). */
  const tube = (a, b, r, m, parent = g) => {
    const d = new THREE.Vector3().subVectors(b, a), t = cyl(r, r, d.length(), m, 8);
    t.position.copy(a).addScaledVector(d, 0.5); t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); parent.add(t); return t;
  };
  const L = type === 'xuong' ? 12 : type === 'vutrang' ? 20 : 36, B = type === 'xuong' ? 3.4 : type === 'vutrang' ? 5.2 : 8.6;
  const hull = sh(H.vesselHull(L, B, new THREE.MeshStandardMaterial({ map: hullSkin(type), roughness: 0.5, metalness: 0.35 }), type === 'xuong' ? 0.5 : 0.8));
  if (type === 'xuong') hull.scale.y = 0.7;
  if (type === 'me') hull.scale.y = 1.35;
  g.add(hull);
  const dy = type === 'xuong' ? 0.92 : type === 'vutrang' ? 1.4 : 1.95;
  put(box(L * 0.9, 0.06, B * 0.84, PM.deck), 0, dy, 0);
  const guns = [], pods = [];
  /** Súng máy trên tháp xoay: chân đế, khiên chắn đỏ, hai nòng. */
  const turret = (x, y, sc = 1) => {
    const yaw = new THREE.Group(); put(yaw, x, y, 0);
    sh(put(cyl(0.35 * sc, 0.45 * sc, 0.5 * sc, PM.dark), 0, 0.25 * sc, 0, yaw));
    const shield = sh(put(box(0.12 * sc, 0.75 * sc, 1.2 * sc, PM.red), 0.45 * sc, 0.75 * sc, 0, yaw)); shield.rotation.z = -0.15;
    for (const z of [-0.14, 0.14]) { const b = put(cyl(0.05 * sc, 0.06 * sc, 1.8 * sc, PM.gun, 8), 1.1 * sc, 0.72 * sc, z * sc, yaw); b.rotation.z = Math.PI / 2; }
    sh(put(box(0.6 * sc, 0.35 * sc, 0.5 * sc, PM.gun), 0.1 * sc, 0.7 * sc, 0, yaw));
    guns.push({ yaw, muzzle: new THREE.Vector3(2 * sc, 0.72 * sc, 0) });
    return yaw;
  };
  /** Giàn rốc-két: hộp nghiêng có các miệng ống tối. */
  const pod = (x, y, z, n) => {
    const p = new THREE.Group(); put(p, x, y, z); p.rotation.z = 0.35;
    sh(put(box(1.4, 0.7, 0.9, PM.dark), 0, 0, 0, p));
    for (let i = 0; i < n; i++) put(cyl(0.11, 0.11, 0.05, PM.red, 10), 0.71, (i % 2 - 0.5) * 0.3, (Math.floor(i / 2) - (Math.ceil(n / 2) - 1) / 2) * 0.28, p).rotation.z = Math.PI / 2;
    pods.push(new THREE.Vector3(x + 0.8, y + 0.4, z));
  };
  let mastX = 0, mastH = 4, radarG = null;
  if (type === 'xuong') {
    // xuồng kiểu RHIB: bàn lái giữa có kính chắn gió, mái chữ T khung ống, phao hơi hai mạn, 3 máy đuôi bo tròn
    const cx = -L * 0.12;
    sh(put(rbox(1.5, 0.95, 1.5, PM.dark, 0.18), cx, dy + 0.48, 0));
    const ws = put(rbox(0.06, 0.62, 1.4, PM.win, 0.02), cx + 0.86, dy + 1.15, 0); ws.rotation.z = -0.55;
    put(rbox(0.9, 0.5, 1.3, PM.red, 0.1), cx - 1.0, dy + 0.25, 0);            // ghế lái bọc da đỏ
    // mái chữ T: 4 cột ống inox, tấm mái đỏ bo cạnh, đèn pha đỏ
    const top = dy + 2.35;
    for (const [px, pz] of [[cx + 0.7, 0.75], [cx + 0.7, -0.75], [cx - 1.3, 0.75], [cx - 1.3, -0.75]]) sh(tube(new THREE.Vector3(px, dy + 0.05, pz), new THREE.Vector3(px - 0.1, top, pz * 0.92), 0.045, PM.steel));
    sh(put(rbox(2.4, 0.1, 1.85, PM.red, 0.05), cx - 0.35, top + 0.04, 0));
    for (const z of [-0.45, 0.45]) put(new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), PM.lamp), cx + 0.85, top - 0.05, z).userData.lamp = true;
    // phao hơi cao su chạy dọc hai mạn, vuốt nhọn về mũi
    for (const s of [-1, 1]) {
      const pts = []; for (let k = 0; k <= 10; k++) { const u = k / 10, x = -L / 2 + 0.3 + u * (L * 0.86); pts.push(new THREE.Vector3(x, dy - 0.05 + u * u * 0.35, s * (B / 2 - 0.05) * (1 - Math.pow(u, 3) * 0.75))); }
      const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.3, 10, false);
      sh(put(new THREE.Mesh(tg, PM.tube), 0, 0, 0));
      put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => p.clone().add(new THREE.Vector3(0, 0.02, s * 0.29)))), 40, 0.035, 6, false), PM.red), 0, 0, 0); // vạch đỏ trên phao
    }
    // 3 máy đuôi: nắp máy bo tròn, chân máy chìm xuống nước
    for (const z of [-0.7, 0, 0.7]) {
      sh(put(rbox(0.62, 0.9, 0.46, PM.gun, 0.2), -L / 2 - 0.25, dy + 0.3, z));
      put(rbox(0.5, 0.12, 0.48, PM.red, 0.05), -L / 2 - 0.25, dy + 0.55, z);
      put(box(0.16, 1.0, 0.1, PM.gun), -L / 2 - 0.2, dy - 0.6, z);
    }
    turret(L * 0.26, dy, 0.85);
    put(rbox(1.4, 0.55, 1.2, PM.tarp, 0.12), cx - 2.6, dy + 0.28, 0);
    crew(g, cx - 0.6, dy, 0.35, 0); crew(g, L * 0.16, dy, -0.7, 0.4);
    mastX = cx - 1.35; mastH = 2.6;
  } else if (type === 'vutrang') {
    const ax = -L * 0.12;
    sh(put(rbox(5.2, 1.9, B * 0.78, PM.dark, 0.2), ax, dy + 0.95, 0));
    sh(put(rbox(3.2, 1.3, B * 0.62, PM.dark, 0.2), ax + 0.4, dy + 2.55, 0));
    put(box(0.05, 0.5, B * 0.55, PM.win), ax + 2.02, dy + 2.65, 0);
    for (const s of [-1, 1]) put(box(2.4, 0.4, 0.05, PM.win), ax + 0.4, dy + 2.65, s * (B * 0.31 + 0.03));
    put(rbox(5.4, 0.18, B * 0.8, PM.red, 0.08), ax, dy + 1.95, 0);
    put(rbox(3.5, 0.12, B * 0.66, PM.red, 0.05), ax + 0.4, dy + 3.25, 0);
    // lan can ống inox quanh boong mũi
    for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const x = ax + 2.8 + k * 1.55; const zz = s * B * (0.4 - k * 0.018); tube(new THREE.Vector3(x, dy, zz), new THREE.Vector3(x, dy + 0.9, zz), 0.03, PM.steel); }
    for (const s of [-1, 1]) tube(new THREE.Vector3(ax + 2.8, dy + 0.9, s * B * 0.4), new THREE.Vector3(ax + 2.8 + 6.2, dy + 0.9, s * B * 0.328), 0.035, PM.steel);
    crew(g, ax + 3.4, dy, 1.3, -0.3); crew(g, ax - 2.9, dy, -1.2, Math.PI); crew(g, ax + 0.4, dy + 1.9, 1.85, 0.6);
    turret(L * 0.3, dy, 1.05);
    pod(ax - 1.6, dy + 2.1, 0, 6);
    sh(put(cyl(0.38, 0.45, 1.6, PM.gun, 12), ax - 2.0, dy + 3.6, 0));
    mastX = ax + 0.4; mastH = 6.5;
  } else {
    const ax = -L * 0.16;
    sh(put(rbox(11, 2.6, B * 0.8, PM.dark, 0.25), ax, dy + 1.3, 0));
    sh(put(rbox(7, 2.2, B * 0.66, PM.dark, 0.25), ax + 0.8, dy + 3.7, 0));
    sh(put(rbox(4.2, 1.7, B * 0.52, PM.dark, 0.22), ax + 1.4, dy + 5.65, 0));
    for (const [w, y, d] of [[11.2, dy + 2.65, 0.8], [7.2, dy + 4.85, 0.66], [4.4, dy + 6.55, 0.52]]) put(rbox(w, 0.2, B * d + 0.05, PM.red, 0.08), ax + (w > 10 ? 0 : w > 6 ? 0.8 : 1.4), y, 0);
    for (const s of [-1, 1]) for (let k = 0; k < 7; k++) { const x = ax + 5.8 + k * 1.7; tube(new THREE.Vector3(x, dy, s * B * 0.42), new THREE.Vector3(x, dy + 1.0, s * B * 0.42 * (1 - k * 0.05)), 0.035, PM.steel); }
    for (const s of [-1, 1]) tube(new THREE.Vector3(ax + 5.8, dy + 1.0, s * B * 0.42), new THREE.Vector3(ax + 5.8 + 10.2, dy + 1.0, s * B * 0.42 * 0.7), 0.04, PM.steel);
    // chi tiết thượng tầng: lan can mái, phao bè cứu sinh, đèn pha, cột ra-đa có thanh quét
    for (const [w, y, d, ox] of [[11, dy + 2.75, 0.8, 0], [7, dy + 4.95, 0.66, 0.8]]) for (const s of [-1, 1]) {
      const z = s * (B * d / 2 - 0.12), x0 = ax + ox - w / 2 + 0.2, x1 = ax + ox + w / 2 - 0.2;
      tube(new THREE.Vector3(x0, y + 0.75, z), new THREE.Vector3(x1, y + 0.75, z), 0.03, PM.steel);
      for (let x = x0; x <= x1 + 0.01; x += (x1 - x0) / 6) tube(new THREE.Vector3(x, y, z), new THREE.Vector3(x, y + 0.75, z), 0.025, PM.steel);
    }
    for (const s of [-1, 1]) for (const x of [ax - 2.2, ax - 0.6]) { const r = sh(put(new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.9, 4, 12), PM.raft), x, dy + 3.15, s * (B * 0.4 - 0.35))); r.rotation.z = Math.PI / 2; }
    for (const s of [-1, 1]) { const sl = put(cyl(0.22, 0.16, 0.36, PM.gun, 12), ax + 3.4, dy + 6.75, s * 0.9); sl.rotation.z = Math.PI / 2; put(new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), PM.lamp), ax + 3.59, dy + 6.75, s * 0.9).rotation.y = Math.PI / 2; }
    const rx = ax + 0.1, ry = dy + 6.5;   // lùi sau cột cờ (ax + 1.4) để thanh quét không cắt cột
    for (const [a, b] of [[[rx - 0.6, ry, -0.9], [rx, ry + 3.2, 0]], [[rx - 0.6, ry, 0.9], [rx, ry + 3.2, 0]], [[rx + 0.7, ry, 0], [rx, ry + 3.2, 0]]]) sh(tube(new THREE.Vector3(...a), new THREE.Vector3(...b), 0.06, PM.steel));
    const radar = put(new THREE.Group(), rx, ry + 3.35, 0); radarG = radar;
    sh(put(rbox(0.25, 0.2, 3.2, PM.dark, 0.06), 0, 0, 0, radar));
    put(cyl(0.18, 0.22, 0.3, PM.gun, 10), rx, ry + 3.15, 0);
    crew(g, ax + 7, dy, 2.2, 0.3); crew(g, ax + 9.5, dy, -2.0, -0.2); crew(g, ax - 6.5, dy, 1.8, Math.PI); crew(g, ax + 0.8, dy + 2.6, -3.1, 0.8);
    put(box(0.06, 0.6, B * 0.45, PM.win), ax + 3.52, dy + 5.8, 0);
    for (const s of [-1, 1]) { for (let k = 0; k < 4; k++) put(box(1.0, 0.45, 0.05, PM.win), ax - 4 + k * 2.6, dy + 1.6, s * (B * 0.4 + 0.03)); put(box(5, 0.45, 0.05, PM.win), ax + 0.8, dy + 3.9, s * (B * 0.33 + 0.03)); }
    turret(L * 0.3, dy, 1.4);
    turret(ax - 3.2, dy + 2.6, 1.2);
    pod(ax + 4.2, dy + 2.95, -1.4, 6); pod(ax + 4.2, dy + 2.95, 1.4, 6); pod(ax - 5.0, dy + 2.95, 0, 8);
    for (const z of [-1.4, 1.4]) sh(put(cyl(0.6, 0.7, 2.6, PM.gun, 14), ax - 1.5, dy + 6.0, z));
    for (let k = 0; k < 3; k++) put(box(2.4, 1.0, 1.6, PM.tarp), L * 0.06 + k * 2.6, dy + 0.5, (k % 2 - 0.5) * 2.2);
    mastX = ax + 1.4; mastH = 11;
  }
  // cột cờ + cờ đen đầu lâu
  const mBase = type === 'xuong' ? dy + 2.4 : type === 'vutrang' ? dy + 3.3 : dy + 6.6;
  sh(put(cyl(0.05, 0.08, mastH, PM.gun, 8), mastX, mBase + mastH / 2, 0));
  const fw = type === 'me' ? 4.2 : type === 'vutrang' ? 2.6 : 1.8, fh = fw * 0.66;
  const fgeo = new THREE.PlaneGeometry(fw, fh, 16, 8); fgeo.translate(-fw / 2, -fh / 2, 0);
  const flagMesh = put(new THREE.Mesh(fgeo, new THREE.MeshStandardMaterial({ map: flagTex(), side: THREE.DoubleSide, roughness: 0.8 })), mastX - 0.05, mBase + mastH, 0);
  const flag = { geo: fgeo, base: fgeo.attributes.position.array.slice(), mesh: flagMesh, radar: radarG };
  // đèn đỏ hành trình kiểu hải tặc
  for (const [x, y] of [[mastX, mBase + mastH + 0.15], [L * 0.42, dy + 0.4]]) { const m = put(new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), PM.lamp), x, y, 0); m.userData.lamp = true; }
  const hp = type === 'xuong' ? 90 : type === 'vutrang' ? 220 : 1400, vmax = type === 'xuong' ? 14 : type === 'vutrang' ? 9.5 : 7;
  return { g, L, B, guns, pods, flag, hp, vmax };
}

/** Phất cờ theo gió (gọi mỗi khung hình với tàu ở gần). */
export function waveFlag(flag, t, wind) {
  const p = flag.geo.attributes.position, b = flag.base;
  for (let i = 0; i < p.count; i++) { const bx = b[i * 3], by = b[i * 3 + 1], d = -bx; p.setZ(i, Math.sin(d * 3.4 - t * 8 * wind + by * 1.3) * 0.14 * d); }
  p.needsUpdate = true; flag.geo.computeVertexNormals();
  if (flag.radar) flag.radar.rotation.y = t * 2.4;   // ra-đa tàu mẹ quét vòng
}
