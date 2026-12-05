/**
 * Mô hình tàu buôn lậu chở hàng và tàu cá Trung Quốc xâm phạm (lệnh HT 05/12/2026: "Thêm các tàu than lậu gỗ lậu nói chung
 * là các thứ lậu"; "tàu … xâm phạm vùng biển"). Trả về cùng dạng với makePirate() (hai-tac.js) để dùng chung hệ
 * địch của chien-dau.js: thanh máu, cháy, chìm.
 *
 * Bản 2 (HT duyệt "làm hết" 05/12/2026 — mục 1 "làm lại tàu lậu, tàu cá cho đẹp"):
 *  - vỏ vẽ canvas theo từng loại (thép gỉ, gỗ ván, xuồng composite, tàu cá vỏ xanh lam), vạch mớn nước, vệt gỉ chảy;
 *  - biển số sơn trên tấm riêng hai mạn (đọc xuôi ở cả hai bên, không bị ngược chữ như vẽ thẳng lên vỏ);
 *  - ca-bin bo cạnh, kính, lan can, lốp xe làm đệm mạn, phao tròn, ăng-ten, đèn pha, ống khói ám muội;
 *  - người trên boong cử động (thuyền viên tàu lậu đội nón lá, ngư dân tàu cá mặc áo mưa cam kéo lưới);
 *  - tàu cá có hai dàn đèn câu mực sáng rực về đêm.
 * Tàu cá xâm phạm treo quốc kỳ Trung Quốc, nhãn "Tàu cá Trung Quốc xâm phạm" (HT chốt 05/12/2026: "Cứ ghi bình thường chả sao").
 * Tàu buôn lậu treo cờ đuôi nheo xám (tàu lậu không treo cờ quốc gia).
 * Hàng trên boong khớp với tang vật rơi ra khi khống chế (khoang.js). Tàu gỗ trả về `logs` để chien-dau.js cho vứt từng cây xuống biển.
 */
import * as THREE from 'three';
import { imgAI } from './anh-ai.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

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

/** Vân bẩn dùng làm roughnessMap: mặt sơn không đều, chỗ bóng chỗ mờ. */
const grime = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) { const v = 120 + R() * 135 | 0; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(R() * 256, R() * 256, 2 + R() * 18, 1 + R() * 6); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
})();

const CM = {
  cabin: mat(0xe6e1d3, { roughness: 0.7, roughnessMap: grime }), cabinB: mat(0xcfd7dc, { roughness: 0.65, roughnessMap: grime }),
  dark: mat(0x23272c, { roughness: 0.55, metalness: 0.35 }), deck: mat(0x4a4237, { roughness: 0.9, roughnessMap: grime }),
  win: new THREE.MeshStandardMaterial({ color: 0x0c1218, emissive: 0xffc27a, emissiveIntensity: 0.18, roughness: 0.05, metalness: 0.7 }),
  steel: mat(0x9aa2a8, { roughness: 0.35, metalness: 0.85 }), rustM: mat(0x6b3a22, { roughness: 0.85, metalness: 0.3 }),
  tire: mat(0x121212, { roughness: 0.95 }), ring: mat(0xff6a13, { roughness: 0.5 }), ringW: mat(0xf2f2f2, { roughness: 0.5 }),
  soot: mat(0x151515, { roughness: 1 }),
  coal: mat(0x121212, { roughness: 0.95, flatShading: true }), log: mat(0x6a4426, { roughness: 0.9 }), logEnd: mat(0xc0905e, { roughness: 0.85 }),
  drumB: mat(0x1f4f9a, { roughness: 0.4, metalness: 0.55 }), drumR: mat(0xa8261e, { roughness: 0.4, metalness: 0.55 }), drumY: mat(0xd9a520, { roughness: 0.4, metalness: 0.5 }),
  carton: mat(0xb99568, { roughness: 0.9 }), tape: mat(0xdcc49a, { roughness: 0.8 }), tarp: mat(0x2f5f8f, { roughness: 0.95 }), tarpG: mat(0x3f5a2e, { roughness: 0.95 }),
  wrap: new THREE.MeshPhysicalMaterial({ color: 0x9fb2c4, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.82 }),
  white: mat(0xeeeeea, { roughness: 0.55, roughnessMap: grime }), net: mat(0x2f6a3a, { roughness: 1 }), netR: mat(0x8a2a24, { roughness: 1 }),
  float: mat(0xff7a1a, { roughness: 0.45 }), crate: mat(0x1f6fb5, { roughness: 0.5 }),
  bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff2c0).multiplyScalar(3) }),
  red: new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff2a2a).multiplyScalar(3) }), green: new THREE.MeshBasicMaterial({ color: new THREE.Color(0x2aff6a).multiplyScalar(3) }),
  flag: mat(0x9aa1a8, { side: THREE.DoubleSide, roughness: 0.85 }),
  // người
  skin: mat(0xb07a52, { roughness: 0.8 }), brown: mat(0x5b4632, { roughness: 0.95 }), navy: mat(0x26313f, { roughness: 0.95 }),
  orange: mat(0xff7a1a, { roughness: 0.6 }), yellow: mat(0xf2c21a, { roughness: 0.6 }), straw: mat(0xd9c48c, { roughness: 0.9 }), cap: mat(0x1d2a52, { roughness: 0.8 }),
  boot: mat(0x1a1a1a, { roughness: 0.7 }),
};

const SKIN = {};
/**
 * Vẽ vỏ tàu lên canvas (u dọc thân từ đuôi tới mũi, v từ đáy lên mép mạn — khớp vesselHull của main.js).
 * @param {'thep'|'go'|'compo'|'cn'|'dau'} k kiểu vỏ. @returns {THREE.CanvasTexture} (dùng chung theo kiểu)
 */
function hullSkin(k) {
  if (SKIN[k]) return SKIN[k];
  const W = 1024, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const wl = H * 0.62;
  const streaks = (n, col, y0) => { for (let i = 0; i < n; i++) { const x = R() * W, l = 20 + R() * 90, gr = g.createLinearGradient(0, y0, 0, y0 + l); gr.addColorStop(0, `rgba(${col},${(0.25 + R() * 0.35).toFixed(2)})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(x, y0, 1 + R() * 3, l); } };
  if (k === 'go') {
    const tones = ['#6e4526', '#5e3a20', '#7a4e2c', '#53331c'];
    for (let y = 0; y < H; y += 22) { g.fillStyle = tones[(y / 22 | 0) % 4]; g.fillRect(0, y, W, 22); g.fillStyle = 'rgba(20,10,4,.55)'; g.fillRect(0, y, W, 2); }
    for (let i = 0; i < 700; i++) { const y = R() * H; g.strokeStyle = `rgba(${R() < 0.5 ? '30,16,6' : '150,100,60'},${(0.08 + R() * 0.15).toFixed(2)})`; g.lineWidth = 1 + R(); g.beginPath(); g.moveTo(R() * W, y); g.lineTo(R() * W, y + (R() - 0.5) * 4); g.stroke(); }
    g.fillStyle = '#2b6a3a'; g.fillRect(0, 0, W, 16); g.fillStyle = '#e2dccb'; g.fillRect(0, 16, W, 4);
    g.fillStyle = 'rgba(25,30,20,.6)'; g.fillRect(0, wl + 8, W, H);
  } else if (k === 'compo') {
    g.fillStyle = '#1c1f24'; g.fillRect(0, 0, W, H); g.fillStyle = '#0b0c0e'; g.fillRect(0, wl - 10, W, H);
    g.fillStyle = '#5d6670'; g.fillRect(0, 28, W, 5); g.fillStyle = '#a4aab0'; g.fillRect(0, 0, W, 8);
  } else if (k === 'cn') {
    // tàu cá vỏ thép: mạn trên xanh lam, dải trắng, đáy đỏ, vết gỉ
    g.fillStyle = '#1d4f8f'; g.fillRect(0, 0, W, wl); g.fillStyle = '#f0f0ea'; g.fillRect(0, 0, W, 12); g.fillRect(0, wl - 22, W, 8);
    g.fillStyle = '#8d2418'; g.fillRect(0, wl - 14, W, H);
    for (let x = 0; x < W; x += 60) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 12, 2, wl - 34); }
    streaks(110, '150,75,35', 12);
  } else {
    const top = k === 'dau' ? '#2a3550' : '#3b4240';
    g.fillStyle = top; g.fillRect(0, 0, W, wl); g.fillStyle = '#7a2a1e'; g.fillRect(0, wl, W, H);
    g.fillStyle = '#e7e7e2'; g.fillRect(0, wl - 5, W, 4); g.fillStyle = '#c9c4b6'; g.fillRect(0, 0, W, 10);
    for (let x = 0; x < W; x += 64) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, 10, 2, wl - 15); }
    for (let y = 50; y < wl; y += 46) { g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, y, W, 2); }
    streaks(160, '150,75,35', 10);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${110 + R() * 50 | 0},${55 + R() * 20 | 0},25,${(0.25 + R() * 0.4).toFixed(2)})`; g.beginPath(); g.ellipse(R() * W, 10 + R() * (wl - 20), 4 + R() * 16, 3 + R() * 10, 0, 0, 7); g.fill(); }
    // vạch mớn nước ở mũi
    g.fillStyle = '#f0f0ea'; g.font = '700 16px Arial'; for (let i = 0; i < 4; i++) g.fillText(String(4 - i), W * 0.955, wl - 70 + i * 22);
  }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${R() < 0.5 ? '255,255,255' : '0,0,0'},${(0.015 + R() * 0.03).toFixed(3)})`; g.fillRect(R() * W, R() * H, 3 + R() * 25, 2 + R() * 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  // phủ ảnh chất liệu Flow vẽ (ván gỗ / tôn gỉ — HT yêu cầu 05/12/2026) lên lớp sơn: chế độ overlay giữ màu sơn, thêm vân gỗ, gỉ, vết mối hàn
  imgAI(k === 'go' ? 'go-than' : 'thep-gi').then(im => {
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = k === 'go' ? 0.95 : k === 'compo' ? 0.3 : 0.7;
    for (let x = 0; x < W; x += W / 3) g.drawImage(im, x, 0, W / 3 + 1, H);
    g.restore(); t.needsUpdate = true;
  }).catch(() => {});
  return (SKIN[k] = t);
}

/**
 * Tấm biển số sơn trên mạn (một mặt, chữ đọc xuôi). Chữ Trung dùng phông hệ thống của máy (iPhone có sẵn).
 * @param {string} txt @param {string} fg màu chữ @param {string} bg màu nền ('' = trong suốt)
 */
function plateTex(txt, fg, bg) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, 512, 96); }
  g.fillStyle = fg; g.font = '800 62px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC","Be Vietnam Pro",Arial,sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center';
  g.fillText(txt, 256, 52, 496);
  for (let i = 0; i < 120; i++) { g.clearRect(R() * 512, R() * 96, 2 + R() * 10, 1 + R() * 3); } // sơn tróc
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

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

/**
 * Một người trên boong có khớp vai để cử động (chỉ để tàu có sức sống, không tính va chạm).
 * @param {THREE.Group} parent @param {number} x @param {number} y mặt boong @param {number} z @param {number} face góc quay
 * @param {'lau'|'cn'} kieu thuyền viên tàu lậu (áo nâu, nón lá) hay ngư dân tàu cá (áo mưa cam/vàng, mũ lưỡi trai)
 * @returns {THREE.Group} userData: { arms:[L,R], ph, job } — job 'keo' kéo lưới, 'nhin' đứng nhìn, 'vat' vứt hàng
 */
function person(parent, x, y, z, face, kieu, job = 'nhin') {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = face;
  const coat = kieu === 'cn' ? (R() < 0.5 ? CM.orange : CM.yellow) : (R() < 0.5 ? CM.brown : CM.navy);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.58, 4, 10), coat); body.position.y = 0.98; body.castShadow = true; p.add(body);
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.5, 3, 8), kieu === 'cn' ? CM.boot : CM.navy); leg.position.set(0, 0.32, s * 0.11); p.add(leg);
  }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), CM.skin); head.position.y = 1.55; p.add(head);
  if (kieu === 'cn') { const c = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), CM.cap); c.position.y = 1.58; p.add(c);
    const bill = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.2), CM.cap); bill.position.set(0.17, 1.6, 0); p.add(bill); }
  else { const hat = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.2, 18, 1, true), CM.straw); hat.material.side = THREE.DoubleSide; hat.position.y = 1.72; p.add(hat); }
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(0, 1.28, s * 0.27); p.add(sh);
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.48, 3, 8), coat); a.position.y = -0.27; sh.add(a);
    arms.push(sh);
  }
  p.userData = { arms, ph: R() * 6, job, body, y0: y };
  parent.add(p); return p;
}

/**
 * Dựng tàu buôn lậu / tàu cá xâm phạm.
 * @param {object} H { vesselHull(L,B,mat,rise), shadowy(m) }.
 * @param {'lau'|'xam'} type 'lau' tàu buôn lậu chở hàng, 'xam' tàu cá Trung Quốc khai thác trái phép.
 * @param {string} [cargo] loại hàng (CARGO_KIND) khi type = 'lau'.
 * @returns {{g, L, B, guns: [], pods: [], flag, hp, vmax, logs: THREE.Object3D[], crew: THREE.Group[], anim(t:number, dt:number, run:boolean):void}}
 *   logs = các cây gỗ trên boong (tàu gỗ; cây trên cùng ở đầu mảng) để chien-dau.js vứt dần xuống biển khi bỏ chạy.
 */
export function makeCargoShip(H, type, cargo = 'than') {
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const sh = m => H.shadowy(m);
  const put = (m, x, y, z, p = g) => { m.position.set(x, y, z); p.add(m); return sh(m); };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const rbox = (w, h, d, m, r = 0.12) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)), m);
  const cyl = (a, b, h, m, s = 14) => new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, s), m);
  const tube = (a, b, r, m) => { const d = new THREE.Vector3().subVectors(b, a), t = cyl(r, r, d.length(), m, 6); t.position.copy(a).addScaledVector(d, 0.5); t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(t); return t; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bulb = (m, x, y, z, r = 0.12) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), m); b.position.set(x, y, z); b.userData.lamp = true; g.add(b); return b; };
  const cn = type === 'xam', fast = type === 'lau' && cargo === 'dientu';
  const L = cn ? 19 : fast ? 12 : cargo === 'go' ? 17 : 16, B = cn ? 5.2 : fast ? 3.4 : 4.6;
  const skinK = cn ? 'cn' : fast ? 'compo' : cargo === 'go' ? 'go' : cargo === 'xang' ? 'dau' : 'thep';
  const hull = sh(H.vesselHull(L, B, new THREE.MeshStandardMaterial({ map: hullSkin(skinK), roughness: fast ? 0.3 : 0.75, metalness: skinK === 'go' ? 0 : 0.3, roughnessMap: fast ? null : grime }), fast ? 0.45 : 0.75));
  if (fast) hull.scale.y = 0.65; g.add(hull);
  const dy = fast ? 0.85 : 1.25;
  put(box(L * 0.88, 0.06, B * 0.82, CM.deck), 0, dy, 0).receiveShadow = true;
  const crew = [], logs = [], lampsCN = [];

  // biển số hai mạn gần mũi (tấm riêng để chữ đọc xuôi cả hai bên)
  const plate = (txt, fg, bg, w = 3.2) => {
    const tex = plateTex(txt, fg, bg), m = new THREE.MeshStandardMaterial({ map: tex, transparent: !bg, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 });
    const xp = L * 0.2, zp = B / 2 * 0.97 + 0.03, yp = dy - (fast ? 0.15 : 0.35);
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 96 / 512), m); p.position.set(xp, yp, s * zp); p.rotation.y = s > 0 ? 0 : Math.PI; g.add(p); }
  };
  if (cn) plate(`琼三沙渔${String(10000 + (R() * 89999 | 0)).slice(0, 5)}`, '#ffffff', '', 4.2);
  else if (!fast && R() < 0.55) plate(`QN-${9000 + (R() * 999 | 0)}-TS`, '#efeee6', '', 3);   // nửa số tàu lậu cạo mất số hiệu

  // lan can + lốp xe đệm mạn + phao tròn (tàu thép, tàu cá)
  if (!fast) {
    const yR = dy + 0.85, x0 = -L * 0.42, x1 = L * 0.3;
    for (const s of [-1, 1]) {
      const zz = s * B * 0.4;
      tube(V(x0, yR, zz), V(x1, yR, zz * 0.92), 0.03, CM.steel);
      for (let x = x0; x <= x1; x += 1.6) tube(V(x, dy, zz), V(x, yR, zz), 0.025, CM.steel);
      for (let k = 0; k < 4; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.1, 8, 16), CM.tire); t.position.set(-L * 0.3 + k * L * 0.18, dy - 0.3, s * (B / 2 * 0.9 + 0.05)); g.add(t); }
    }
  }

  if (cn) {
    // ---- tàu cá: ca-bin trắng phía trước, giàn chữ A kéo lưới phía lái, hai dàn đèn câu mực, lưới, phao, thùng cá ----
    const cx = L * 0.14;
    put(rbox(4.6, 2.3, B * 0.72, CM.white, 0.16), cx, dy + 1.15, 0);
    put(rbox(3.0, 1.4, B * 0.56, CM.white, 0.14), cx + 0.5, dy + 2.95, 0);
    put(box(0.05, 0.55, B * 0.48, CM.win), cx + 2.02, dy + 3.05, 0);
    for (const s of [-1, 1]) { for (let k = 0; k < 3; k++) put(box(0.9, 0.55, 0.05, CM.win), cx - 1.4 + k * 1.3, dy + 1.5, s * (B * 0.36 + 0.02)); put(box(2.2, 0.45, 0.05, CM.win), cx + 0.5, dy + 3.05, s * (B * 0.28 + 0.02)); }
    put(rbox(3.2, 0.12, B * 0.6, CM.dark, 0.05), cx + 0.5, dy + 3.72, 0);
    put(cyl(0.3, 0.36, 1.6, CM.white, 12), cx - 1.6, dy + 3.1, 0); put(cyl(0.31, 0.31, 0.3, CM.soot, 12), cx - 1.6, dy + 4.0, 0);
    // cột chính + ăng-ten + ra-đa
    put(cyl(0.08, 0.1, 4.5, CM.steel, 8), cx + 0.6, dy + 5.9, 0);
    put(rbox(0.2, 0.15, 1.8, CM.dark, 0.05), cx + 0.6, dy + 4.6, 0);
    for (const z of [-0.6, 0.6]) put(cyl(0.015, 0.015, 2.4, CM.steel, 4), cx + 0.2, dy + 5.0, z);
    // giàn chữ A phía lái
    const gx = -L * 0.4;
    for (const s of [-1, 1]) tube(V(gx, dy, s * 1.9), V(gx + 0.4, dy + 4.6, 0), 0.13, CM.rustM);
    tube(V(gx + 0.4, dy + 4.6, -1.0), V(gx + 0.4, dy + 4.6, 1.0), 0.14, CM.rustM);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.5, 14), CM.dark); w.rotation.x = Math.PI / 2; w.position.set(gx + 2.2, dy + 0.5, s * 1.1); g.add(w); }
    // lưới, phao, thùng cá
    for (let k = 0; k < 4; k++) { const n = put(new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 2), k % 2 ? CM.net : CM.netR), -L * 0.28 + k * 1.2, dy + 0.42, (k % 2 - 0.5) * 1.6); n.scale.set(1, 0.42, 1.1); }
    for (let k = 0; k < 10; k++) put(new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), CM.float), -L * 0.32 + R() * 4, dy + 0.75, (R() - 0.5) * 3);
    for (let k = 0; k < 6; k++) put(rbox(0.8, 0.4, 0.55, CM.crate, 0.05), L * 0.34 + (k % 3) * 0.85, dy + 0.2 + (k > 2 ? 0.42 : 0), k > 2 ? 0.3 : -0.3);
    // hai dàn đèn câu mực: dây từ cột mũi tới giàn lái, mỗi bên 12 bóng
    const mx = L * 0.4;
    put(cyl(0.06, 0.08, 3.6, CM.steel, 8), mx, dy + 1.8, 0);
    for (const s of [-1, 1]) {
      tube(V(mx, dy + 3.4, s * 0.1), V(gx + 0.4, dy + 4.4, s * 0.9), 0.015, CM.dark);
      for (let k = 0; k < 12; k++) { const u = (k + 0.5) / 12, x = mx + (gx + 0.4 - mx) * u; const bb = bulb(CM.bulb, x, dy + 3.4 + u * 1.0 - Math.sin(u * Math.PI) * 0.35 - 0.22, s * (0.1 + u * 0.8) + s * 0.5, 0.15); lampsCN.push(bb); }
    }
    bulb(CM.red, cx + 1.4, dy + 3.75, -B * 0.3, 0.1); bulb(CM.green, cx + 1.4, dy + 3.75, B * 0.3, 0.1); bulb(CM.bulb, cx + 0.6, dy + 8.2, 0, 0.12);
    // ngư dân: hai người kéo lưới ở lái, một người đứng mũi
    crew.push(person(g, -L * 0.18, dy, 1.4, Math.PI * 0.9, 'cn', 'keo'), person(g, -L * 0.22, dy, -1.3, -Math.PI * 0.9, 'cn', 'keo'), person(g, L * 0.36, dy, 0.9, 0.3, 'cn', 'nhin'));
  } else {
    // ---- tàu buôn lậu: ca-bin lái phía đuôi, hàng trên boong theo loại ----
    const cw = fast ? 2.4 : 3.4, cxb = -L * 0.33;
    if (fast) {
      put(rbox(cw, 1.1, B * 0.66, CM.dark, 0.18), cxb + 1.2, dy + 0.55, 0);
      const ws = put(rbox(0.06, 0.6, B * 0.6, CM.win, 0.02), cxb + 2.45, dy + 1.25, 0); ws.rotation.z = -0.55;
      for (const z of [-0.8, 0, 0.8]) { put(rbox(0.62, 0.95, 0.46, CM.dark, 0.18), -L / 2 - 0.25, dy + 0.3, z); put(box(0.16, 1.0, 0.1, CM.dark), -L / 2 - 0.2, dy - 0.6, z); }
      bulb(CM.red, cxb + 2.2, dy + 1.0, -0.9, 0.07); bulb(CM.green, cxb + 2.2, dy + 1.0, 0.9, 0.07);
    } else {
      put(rbox(cw, 2.3, B * 0.72, CM.cabin, 0.14), cxb, dy + 1.15, 0);
      put(rbox(cw + 0.5, 0.14, B * 0.8, CM.dark, 0.05), cxb, dy + 2.36, 0);
      put(box(0.05, 0.6, B * 0.55, CM.win), cxb + cw / 2 + 0.01, dy + 1.75, 0);
      for (const s of [-1, 1]) for (let k = 0; k < 2; k++) put(box(0.8, 0.5, 0.05, CM.win), cxb - 0.7 + k * 1.3, dy + 1.75, s * (B * 0.36 + 0.02));
      put(cyl(0.22, 0.26, 1.7, CM.dark, 10), cxb - 1.0, dy + 3.1, 0); put(cyl(0.23, 0.23, 0.25, CM.soot, 10), cxb - 1.0, dy + 3.95, 0);
      const sl = put(cyl(0.18, 0.13, 0.32, CM.dark, 12), cxb + 1.2, dy + 2.6, 0); sl.rotation.z = Math.PI / 2;    // đèn pha
      for (const z of [-0.5, 0.5]) put(cyl(0.015, 0.015, 2.2, CM.steel, 4), cxb - 0.3, dy + 3.5, z);
      for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 8, 18), CM.ring); r.position.set(cxb + 0.4, dy + 1.4, s * (B * 0.36 + 0.09)); g.add(r); }
      bulb(CM.red, cxb + 1.5, dy + 2.45, -B * 0.37, 0.09); bulb(CM.green, cxb + 1.5, dy + 2.45, B * 0.37, 0.09);
    }
    const x0 = -L * 0.16, x1 = L * 0.34; // vùng hàng trên boong
    if (cargo === 'than') {
      for (let k = 0; k < 3; k++) { const geo = new THREE.IcosahedronGeometry(1.6, 3), p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * (1 + (R() - 0.5) * 0.22), Math.max(0, p.getY(i)) * (0.7 + R() * 0.2), p.getZ(i) * (1 + (R() - 0.5) * 0.22));
        geo.computeVertexNormals(); const m = put(new THREE.Mesh(geo, CM.coal), x0 + 1.5 + k * 2.6, dy, (R() - 0.5) * 0.5); m.scale.set(1, 0.85, B / 3.5); }
      for (const s of [-1, 1]) put(box(x1 - x0 + 1, 0.7, 0.12, CM.rustM), (x0 + x1) / 2, dy + 0.35, s * (B * 0.41));
      put(box(0.12, 0.7, B * 0.82, CM.rustM), x1 + 0.5, dy + 0.35, 0);
    } else if (cargo === 'go') {
      // các cây gỗ tròn xếp 3 tầng, chằng xích; logs[] xếp cây tầng trên trước để vứt dần
      const layers = [];
      for (let layer = 0; layer < 3; layer++) for (let k = 0; k < 4 - layer; k++) {
        const z = (k - (3 - layer) / 2) * 0.8, y = dy + 0.42 + layer * 0.7;
        const lg = new THREE.Group(); lg.position.set((x0 + x1) / 2, y, z); g.add(lg);
        const body = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.41, x1 - x0, 14), CM.log)); body.rotation.z = Math.PI / 2; lg.add(body);
        for (const e of [-1, 1]) { const end = new THREE.Mesh(new THREE.CircleGeometry(0.37, 14), CM.logEnd); end.position.x = e * ((x1 - x0) / 2 + 0.01); end.rotation.y = e * Math.PI / 2; lg.add(end); }
        layers.push([layer, lg]);
      }
      layers.sort((a, b) => b[0] - a[0]).forEach(([, lg]) => logs.push(lg));
      for (const xc of [x0 + 0.3, (x0 + x1) / 2, x1 - 0.3]) for (const zs of [-1, 1]) put(cyl(0.07, 0.08, 2.4, CM.rustM, 8), xc, dy + 1.2, zs * B * 0.38);   // cọc chắn gỗ hai mạn
      for (const zs of [-1, 1]) tube(V(x0 + 0.3, dy + 2.2, zs * B * 0.38), V(x1 - 0.3, dy + 2.2, zs * B * 0.38), 0.03, CM.dark);
    } else if (cargo === 'xang') {
      for (let a = 0; a < 6; a++) for (let b = 0; b < 3; b++) { const m = put(cyl(0.3, 0.3, 0.9, (a + b) % 3 === 0 ? CM.drumR : (a + b) % 3 === 1 ? CM.drumB : CM.drumY, 16), x0 + 0.5 + a * 0.72, dy + 0.45, (b - 1) * 0.72);
        put(cyl(0.31, 0.31, 0.04, CM.dark, 16), 0, 0.2, 0, m); put(cyl(0.31, 0.31, 0.04, CM.dark, 16), 0, -0.2, 0, m); }
      for (let a = 0; a < 3; a++) put(cyl(0.3, 0.3, 0.9, CM.drumB, 16), x0 + 1 + a * 1.3, dy + 1.35, (a % 2 - 0.5) * 0.7);
      put(cyl(0.05, 0.05, 2.5, CM.dark, 6), x1 - 0.3, dy + 1.0, 0.5).rotation.x = 1.2;   // vòi bơm
    } else if (cargo === 'thuoc') {
      for (let a = 0; a < 4; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) { put(rbox(0.95, 0.6, 1.1, CM.carton, 0.04), x0 + 0.8 + a * 1.05, dy + 0.3 + c * 0.62, (b - 0.5) * 1.2); put(box(0.97, 0.62, 0.12, CM.tape), x0 + 0.8 + a * 1.05, dy + 0.3 + c * 0.62, (b - 0.5) * 1.2); }
      const tp = put(rbox(2.6, 0.1, B * 0.72, CM.tarp, 0.04), x0 + 3.4, dy + 1.32, 0); tp.rotation.z = 0.1;
      const tp2 = put(rbox(1.8, 0.1, B * 0.7, CM.tarpG, 0.04), x0 + 1.2, dy + 1.3, 0); tp2.rotation.z = -0.08;
    } else {
      for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) put(rbox(1.0, 0.85, 1.0, CM.wrap, 0.06), x0 + 1.4 + a * 1.1, dy + 0.43, (b - 0.5) * 1.1);
    }
    // thuyền viên: một người lái trong ca-bin hở, một người đứng trông hàng (tàu gỗ: người vứt gỗ)
    if (fast) crew.push(person(g, cxb + 1.0, dy, 0.4, 0, 'lau', 'nhin'));
    else crew.push(person(g, cxb + 2.4, dy, -B * 0.25, 0.4, 'lau', 'nhin'), person(g, (x0 + x1) / 2 + 0.6, dy, B * 0.33, cargo === 'go' ? -Math.PI / 2 : 0.2, 'lau', cargo === 'go' ? 'vat' : 'nhin'));
  }

  // cột + cờ: tàu cá xâm phạm treo quốc kỳ (chữ nhật 3:2), tàu buôn lậu cờ đuôi nheo xám
  const mastX = cn ? L * 0.14 + 0.6 : -L * 0.33, mBase = dy + (cn ? 7.6 : fast ? 1.2 : 2.45), mastH = cn ? 1.2 : 3;
  if (!cn) put(cyl(0.05, 0.07, mastH, CM.dark, 8), mastX, mBase + mastH / 2, 0);
  const fw = cn ? 1.5 : 1.4, fh = cn ? 1.0 : 0.6, fgeo = new THREE.PlaneGeometry(fw, fh, 12, 4); fgeo.translate(-fw / 2, -fh / 2, 0);
  if (!cn) { const p = fgeo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (1 - (-p.getX(i) / fw) * 0.8) - fh * 0.1 * (-p.getX(i) / fw)); }
  if (cn) CM.cn ||= new THREE.MeshStandardMaterial({ map: cnFlagTex(), side: THREE.DoubleSide, roughness: 0.8 });
  const flagMesh = new THREE.Mesh(fgeo, cn ? CM.cn : CM.flag); flagMesh.position.set(mastX - 0.05, mBase + mastH, 0); g.add(flagMesh);
  const flag = { geo: fgeo, base: fgeo.attributes.position.array.slice(), mesh: flagMesh };
  const hp = cn ? 140 : fast ? 110 : 180, vmax = cn ? 8.5 : fast ? 13.5 : 7.5;

  /**
   * Cử động mỗi khung hình (chỉ gọi khi tàu gần máy quay).
   * @param {number} t giây @param {number} dt @param {boolean} run tàu đang bỏ chạy (người cuống, tay khua nhanh)
   */
  function anim(t, dt, run) {
    for (const p of crew) {
      const u = p.userData, w = run ? 7 : 2.2, s = Math.sin(t * w + u.ph);
      if (u.job === 'keo') { u.arms[0].rotation.z = -1.1 + s * 0.6; u.arms[1].rotation.z = -1.1 + s * 0.6; u.body.rotation.z = -0.25 + s * 0.15; }
      else if (u.job === 'vat') { const v = run ? Math.max(0, Math.sin(t * 3 + u.ph)) : 0; u.arms[0].rotation.z = u.arms[1].rotation.z = -0.4 - v * 2.2; u.body.rotation.z = -v * 0.4; }
      else { u.arms[0].rotation.z = s * (run ? 0.9 : 0.15); u.arms[1].rotation.z = -s * (run ? 0.9 : 0.15); if (run) { u.arms[0].rotation.x = -0.6; } }
      p.position.y = u.y0 + (run ? Math.abs(s) * 0.05 : 0);
    }
  }
  return { g, L, B, guns: [], pods: [], flag, hp, vmax, logs, crew, lamps: lampsCN, anim };
}
