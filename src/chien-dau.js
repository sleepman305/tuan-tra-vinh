/**
 * Hải chiến Hắc Long — bản 3 của "Tuần tra vịnh" (by SirV).
 * Mô-đun riêng, chỉ móc vào main.js ở vài chỗ: chỉ số tàu Hải quan (thân tàu, giáp, hoả lực, tốc độ, lái), vũ khí
 * (tiểu liên chiến sĩ, súng máy 12,7 mm, pháo nước, tên lửa), cháy/nổ/chìm/hồi sinh, hải tặc Hắc Long, các chương,
 * giao diện chiến đấu và âm thanh tổng hợp.
 * Căn cứ toàn bộ con số: docs/kich-ban-hai-chien.md (mục 2, 3, 5, 6, 8).
 */
import * as THREE from 'three';
import { createFx } from './hieu-ung.js';
import { createVatPham, ITEMS, paintIcon } from './vat-pham.js';
import { makePirate, waveFlag } from './hai-tac.js';
import { datNhan } from './nhan.js';
import { makeCargoShip, CARGO_KIND } from './tau-lau.js';
import { createKhoang, LOOT_OF } from './khoang.js';
import { createEscorts } from './xuong-ho-tong.js';
import { ganBxh } from './xep-hang.js';
import { solid, pushHull, repelLand } from './dia-hinh.js';

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
const nf1 = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
const pct = v => `${nf1(v * 100)} %`;
const LA_MA = ['', 'I', 'II', 'III'];

/** Thông số hải tặc theo kịch bản mục 5 (máu, tốc độ lấy trong makePirate). R = bán kính lượn quanh tàu HQ. */
const FOE = {
  xuong: { ten: 'Xuồng Hắc Long', R: 85, turn: 1.15, gun: { range: 170, dmg: 2.5, rate: 6, acc: 0.34, on: 1.6, off: 1.4 }, drop: 0.45, score: 120, k: 2 },
  vutrang: { ten: 'Tàu vũ trang Hắc Long', R: 200, turn: 0.6, gun: { range: 220, dmg: 2.5, rate: 6, acc: 0.42, on: 2, off: 1.2 }, rocket: { every: 4.5, range: 340, n: 1 }, drop: 0.8, score: 250, k: 2.6 },
  // tàu mẹ có 2 tháp súng bắn độc lập → mỗi tháp nhẹ tay hơn (chơi thử 03/12: bản đầu ~20 sát thương/giây, tàu chìm sau 9 giây)
  // tàu không vũ trang (lệnh HT 05/12/2026): bỏ chạy khi bị áp sát, khống chế được thì rơi tang vật hàng lậu (khoang.js)
  lau: { ten: 'Tàu buôn lậu', passive: true, turn: 0.5, drop: 1, score: 200, k: 1.4 },
  xam: { ten: 'Tàu cá Trung Quốc xâm phạm', passive: true, turn: 0.45, drop: 1, score: 160, k: 1.4 },
  me: { ten: 'Tàu mẹ Hắc Long', R: 270, turn: 0.28, gun: { range: 260, dmg: 2.5, rate: 5, acc: 0.36, on: 2, off: 1.4 }, rocket: { every: 7, range: 400, n: 3 }, launch: 28, drop: 1, score: 1500, k: 4.2 },
};
/** Vũ khí tàu HQ (kịch bản mục 4–5). rate = phát/giây, speed = tốc độ đạn m/s. */
const WP = {
  smg: { range: 150, rate: 6, dmg: 1.6, speed: 420, acc: 0.7 },
  mg: { range: 270, rate: 9, dmg: 4.5, speed: 600, acc: 0.8 },
  water: { range: 85 },
  missile: { range: 500, dmg: 120, splash: 14 },
};
const CHAP = {
  1: ['CHƯƠNG 1', 'Tay trắng ra khơi', 'Trên tàu chỉ có loa và còi. Vớt thùng hàng trôi phía trước để trang bị cho tàu.'],
  2: ['CHƯƠNG 2', 'Tàu lậu có vũ trang', 'Tàu buôn lậu bỏ chạy sẽ bắn trả bằng súng trường. Giữ F (nút BẮN) để bắn hỏng máy chúng.'],
  3: ['CHƯƠNG 3', 'Hải tặc Hắc Long', 'Băng cướp biển kéo tới. Đánh chìm xuồng cướp, vớt chiến lợi phẩm.'],
  4: ['TRẬN CUỐI', 'Tàu mẹ Hắc Long', 'Tàu mẹ cùng hai xuồng hộ tống lao tới. Đánh chìm tàu mẹ, trả lại bình yên cho vịnh!'],
  5: ['TUẦN TRA VÔ TẬN', 'Tàn quân Hắc Long', 'Các đợt hải tặc mạnh dần. Giữ vững vùng biển!'],
};

/** Ảnh sáng tròn cộng sáng (lửa đuôi tên lửa). */
function glowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,200,120,.8)'); gr.addColorStop(1, 'rgba(255,120,40,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}

/**
 * Khởi tạo toàn bộ phần hải chiến. Gọi một lần từ main.js, trước vòng lặp.
 * @param {object} ctx các đối tượng của main.js: { scene, camera, renderer, boat, ship, fwd, shipVel, game, vessels, towers, cam, keys,
 *   waveH(x,z), emitW, toast, isMobile, vesselHull, shadowy, deckY, sailors, getAudio(), soundOn(), win(msg), QS, gaChoi }
 * @returns {object} { me, update(dt, now), start(), endless(), radar(c,P,R,k), map(c,P), obj(), endStats(), aoHide(), snap() }
 */
export function initHaiChien(ctx) {
  const { scene, camera, boat, ship, game, vessels, towers, cam, keys, isMobile } = ctx;
  const W = (x, z) => ctx.waveH(x, z);
  const $ = id => document.getElementById(id);
  const V = () => new THREE.Vector3();
  const _a = V(), _b = V(), _c = V();

  const fx = createFx({ scene, camera, waveH: W, emitW: ctx.emitW, isMobile });

  // ---------- Chỉ số tàu Hải quan (kịch bản mục 3) ----------
  const me = {
    hp: 100, hpMax: 100, armor: 0, fire: 1, spd: 1, lai: 1, tam: 1, radar: false,
    wp: { smg: 0, mg: 0, water: 0, missile: false }, ammo: 0, missiles: 0, items: { ext: 0, rep: 0, smoke: 0 },
    burning: 0, fireproof: 0, smokeT: 0, inv: 0, dead: false, deadT: 0, firing: false, btnFire: false, autoFire: false, autoOn: false,
    ups: [], kills: 0, picked: 0, dealt: 0, taken: 0, flash: 0, hpShow: 100, deaths: 0,
  };
  /** Tầm bắn thực của vũ khí w = tầm gốc × hệ số kính ngắm me.tam (vật phẩm 'kinh-ngam', HT yêu cầu 05/12/2026). */
  const rng = w => WP[w].range * me.tam;
  const AUTO = ctx.QS.get('tudong') === '1';
  let chap = 0, waveN = 0, waveT = 0, endlessOn = false, boss = null, misCd = 0, gaSeen = false;
  // Chế độ VÔ TẬN chọn từ màn bắt đầu (lệnh HT 05/12/2026): vào thẳng các đợt hải tặc mạnh dần, cứ 5 đợt có một tàu mẹ,
  // 3 mạng — hết mạng thì kết thúc, lưu kỷ lục vào localStorage. Chế độ cốt truyện vẫn hồi sinh không giới hạn.
  let mode = 'truyen', lives = 3, bossN = 0;
  const BEST_KEY = 'tuantravinh.votan.kyluc';
  const best = () => { try { return JSON.parse(localStorage.getItem(BEST_KEY)) || { diem: 0, dot: 0 }; } catch { return { diem: 0, dot: 0 }; } };

  // ---------- Vũ khí gắn trên tàu (ẩn tới khi vớt được) ----------
  const M = {
    gun: new THREE.MeshStandardMaterial({ color: 0x2a2f35, roughness: 0.4, metalness: 0.8 }),
    gunL: new THREE.MeshStandardMaterial({ color: 0x5b6670, roughness: 0.5, metalness: 0.6 }),
    olive: new THREE.MeshStandardMaterial({ color: 0x4b5536, roughness: 0.8 }),
    red: new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.45, metalness: 0.2 }),
    white: new THREE.MeshStandardMaterial({ color: 0xe8ecef, roughness: 0.4, metalness: 0.25 }),
    hole: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.9 }),
  };
  const sh = m => ctx.shadowy(m);
  const put = (m, x, y, z, parent) => { m.position.set(x, y, z); parent.add(m); return m; };
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (a, b, h, m, s = 12) => new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, s), m);
  const alongX = m => { m.rotation.z = -Math.PI / 2; return m; };

  // súng máy 12,7 mm trên bệ xoay ở mũi
  const mgBase = new THREE.Group(); mgBase.position.set(8.55, ctx.deckY(8.55) - 0.02, 0); boat.add(mgBase); mgBase.visible = false;
  sh(put(cyl(0.2, 0.3, 0.6, M.gun), 0, 0.3, 0, mgBase));
  const mgYaw = new THREE.Group(); mgYaw.position.y = 0.62; mgBase.add(mgYaw);
  sh(put(box(0.55, 0.22, 0.34, M.gun), 0.05, 0.15, 0, mgYaw));
  sh(put(alongX(cyl(0.035, 0.045, 1.5, M.gun, 10)), 0.98, 0.17, 0, mgYaw));
  put(alongX(cyl(0.06, 0.06, 0.2, M.gun, 10)), 1.66, 0.17, 0, mgYaw);
  sh(put(box(0.05, 0.62, 0.95, M.gunL), 0.38, 0.22, 0, mgYaw)).rotation.z = 0.12;
  sh(put(box(0.3, 0.2, 0.18, M.olive), -0.04, 0.06, 0.27, mgYaw));
  put(box(0.24, 0.05, 0.05, M.gun), -0.34, 0.17, 0, mgYaw);
  const mgMuz = new THREE.Vector3(1.78, 0.17, 0);
  // pháo nước trên trụ đỏ trước thượng tầng
  const wBase = new THREE.Group(); wBase.position.set(4.15, ctx.deckY(4.15), 0); boat.add(wBase); wBase.visible = false;
  sh(put(cyl(0.11, 0.17, 0.95, M.red), 0, 0.47, 0, wBase));
  const wYaw = new THREE.Group(); wYaw.position.y = 1.0; wBase.add(wYaw);
  sh(put(new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), M.red), 0, 0, 0, wYaw));
  const wPitch = new THREE.Group(); wPitch.rotation.z = 0.22; wYaw.add(wPitch);
  sh(put(alongX(cyl(0.05, 0.1, 0.9, M.gunL, 12)), 0.45, 0, 0, wPitch));
  const wMuz = new THREE.Vector3(0.92, 0, 0);
  // bệ phóng tên lửa 4 ống trên nóc thượng tầng
  const lBase = new THREE.Group(); lBase.position.set(-3.05, 4.82, -1.0); boat.add(lBase); lBase.visible = false;
  sh(put(box(1.3, 0.16, 0.9, M.gun), 0, 0.08, 0, lBase));
  sh(put(cyl(0.12, 0.16, 0.3, M.gun), 0, 0.3, 0, lBase));
  const rack = new THREE.Group(); rack.position.y = 0.55; rack.rotation.z = 0.32; lBase.add(rack);
  const TUBES = [];
  for (const y of [-0.15, 0.15]) for (const z of [-0.18, 0.18]) {
    sh(put(alongX(cyl(0.13, 0.13, 1.35, M.white, 14)), 0, y, z, rack));
    put(alongX(cyl(0.1, 0.1, 0.02, M.hole, 12)), 0.68, y, z, rack);
    TUBES.push(new THREE.Vector3(0.75, y, z));
  }
  sh(put(box(1.2, 0.08, 0.7, M.olive), 0, -0.3, 0, rack));
  // tiểu liên cho 3 thuỷ thủ ở mũi
  const rifles = ctx.sailors.map(s => {
    const r = new THREE.Group(); r.position.set(0.22, 0.53, -0.06); r.visible = false; (s.userData.torso || s).add(r); s.userData.rifle = r; // gắn vào thân để giật theo người
    put(box(0.26, 0.09, 0.05, M.olive), 0.02, -0.02, 0, r); put(alongX(cyl(0.018, 0.018, 0.5, M.gun, 8)), 0.38, 0.01, 0, r);
    put(box(0.06, 0.16, 0.04, M.gun), 0.22, -0.1, 0, r); s.userData.ry0 = s.rotation.y; return r;
  });
  // ---------- Vật phẩm hiện lên thân tàu (lệnh HT 05/12/2026: "tàu ăn được vật phẩm nào thì vật phẩm đó hiển thị lên trên hình ảnh của tàu") ----------
  // Mỗi món một nhóm hình gắn vào tàu, hiện theo mức đã vớt: giáp → tấm thép treo mạn; hoả lực → hòm đạn ở mũi;
  // động cơ → vòi phun nước + ống xả mạ crôm; lái → cánh flap đuôi; thân tàu → đai cao su chắn va; radar → vòm radar lớn;
  // bình chữa cháy / bộ sửa chữa / lựu đạn khói → bày đúng số lượng đang có; súng máy cấp II có tấm chắn, cấp III nòng đôi.
  const GM = {
    armor: new THREE.MeshPhysicalMaterial({ color: 0x4e565f, roughness: 0.38, metalness: 0.85, clearcoat: 0.4 }),
    ammo: new THREE.MeshStandardMaterial({ color: 0x4f5a34, roughness: 0.75 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe6ebef, roughness: 0.12, metalness: 1 }),
    yellow: new THREE.MeshPhysicalMaterial({ color: 0xf2b705, roughness: 0.35, clearcoat: 0.8 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.85 }),
    ext: new THREE.MeshPhysicalMaterial({ color: 0xd81b1b, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 }),
  };
  const gear = {};
  const grp = (name) => { const g = new THREE.Group(); g.name = 'gear-' + name; g.visible = false; boat.add(g); return g; };
  const dY = x => ctx.deckY(x), hw = x => (ctx.halfW ? ctx.halfW(x) : 2.9);
  // giáp: 3 cặp tấm thép (mỗi cấp thêm một cặp) treo ngoài lan can boong sau + đinh tán
  gear.armor = [0, 1, 2].map(k => { const g = grp('giap' + k); const x = -9.6 + k * 1.45;
    for (const sd of [1, -1]) { const pl = sh(put(box(1.3, 0.72, 0.06, GM.armor), x, dY(x) + 0.5, sd * (hw(x) + 0.08), g));
      for (const dx of [-0.55, 0.55]) for (const dy of [-0.28, 0.28]) put(cyl(0.025, 0.025, 0.03, M.gunL, 6), dx, dy, sd * 0.04, pl).rotation.x = Math.PI / 2; }
    return g; });
  // hoả lực: hòm đạn xanh rêu có chữ vàng trước buồng lái
  gear.fire = [0, 1, 2, 3].map(k => { const g = grp('hl' + k); const x = 3.25 + (k % 2) * 0.55, z = (k < 2 ? 1 : -1) * 1.55;
    sh(put(box(0.5, 0.3, 0.34, GM.ammo), x, dY(x) + 0.15, z, g)); put(box(0.3, 0.04, 0.02, GM.yellow), x, dY(x) + 0.2, z + Math.sign(z) * 0.175, g); return g; });
  // động cơ: cấp 1 hai vòi phun nước ở vách đuôi; cấp 2 thêm hai ống xả crôm sau thượng tầng
  gear.spd = [grp('dc1'), grp('dc2')];
  for (const sd of [1, -1]) {
    sh(put(alongX(cyl(0.28, 0.22, 0.7, GM.chrome, 18)), -11.25, 0.25, sd * 1.0, gear.spd[0])).rotation.z = Math.PI / 2;
    put(alongX(cyl(0.2, 0.2, 0.02, M.hole, 16)), -11.6, 0.25, sd * 1.0, gear.spd[0]).rotation.z = Math.PI / 2;
    sh(put(cyl(0.12, 0.14, 1.1, GM.chrome, 16), -6.3, 3.85, sd * 1.75, gear.spd[1])); put(cyl(0.13, 0.13, 0.05, M.hole, 16), -6.3, 4.41, sd * 1.75, gear.spd[1]);
  }
  // lái: hai cánh flap ở chân vách đuôi
  gear.lai = grp('lai');
  for (const sd of [1, -1]) sh(put(box(0.55, 0.05, 0.7, GM.armor), -11.25, -0.25, sd * 1.75, gear.lai)).rotation.z = 0.25;
  // thân tàu: đai cao su chắn va chạy dọc hai mạn
  gear.hull = grp('than');
  for (const sd of [1, -1]) { const pts = []; for (let x = -10.6; x <= 9.6; x += 0.5) pts.push(new THREE.Vector3(x, dY(x) - 0.32, sd * (hw(x) * 1.03 + 0.07)));
    sh(put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.1, 10), GM.rubber), 0, 0, 0, gear.hull)); }
  // radar cải tiến: vòm radar lớn + mâm anten trên nóc
  gear.radar = grp('radar');
  sh(put(new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 20), M.white), -3.0, 5.6, -1.05, gear.radar)); sh(put(cyl(0.3, 0.36, 0.6, M.white, 18), -3.0, 5.1, -1.05, gear.radar));
  // bình chữa cháy (đỏ) treo vách sau thượng tầng; bộ sửa chữa (hộp vàng) trên boong sau; ống phóng lựu đạn khói trên nóc
  gear.ext = [0, 1, 2].map(k => { const g = grp('bcc' + k); sh(put(cyl(0.09, 0.09, 0.46, GM.ext, 14), -6.74, 1.78, -0.35 - k * 0.32, g)); put(cyl(0.03, 0.03, 0.08, M.gun, 8), -6.74, 2.05, -0.35 - k * 0.32, g); return g; });
  gear.rep = [0, 1, 2].map(k => { const g = grp('sc' + k); const x = -10.3 + (k % 2) * 0.6, z = k < 2 ? -1.9 : 1.9; sh(put(box(0.5, 0.26, 0.3, GM.yellow), x, dY(x) + 0.13, z, g)); put(box(0.3, 0.04, 0.05, M.gun), x, dY(x) + 0.29, z, g); return g; });
  gear.smoke = [grp('khoi')];
  for (const sd of [1, -1]) for (let k = 0; k < 4; k++) { const t = sh(put(cyl(0.06, 0.06, 0.34, M.olive, 10), 0.9, 4.98, sd * (1.35 + k * 0.1), gear.smoke[0])); t.rotation.x = sd * 0.6; t.rotation.z = -0.4; }
  // súng máy cấp II: tấm chắn đạn; cấp III: thêm nòng thứ hai
  const mgShield = put(box(0.05, 0.55, 0.95, GM.armor), 0.32, 0.1, 0, mgYaw); sh(mgShield); mgShield.visible = false;
  const mgTwin = put(alongX(cyl(0.035, 0.035, 1.2, M.gun, 10)), 0.75, 0.02, 0.14, mgYaw); sh(mgTwin); mgTwin.visible = false;
  /** Bật/tắt các món đồ trên tàu theo trạng thái hiện có (gọi khi HUD đổi). */
  function showGear() {
    const lvA = me.armor >= 0.4 ? 3 : me.armor >= 0.18 ? 2 : me.armor > 0.001 ? 1 : 0;
    gear.armor.forEach((g, i) => (g.visible = i < lvA));
    const lvF = Math.min(4, Math.round((me.fire - 1) / 0.1)); gear.fire.forEach((g, i) => (g.visible = i < lvF));
    gear.spd[0].visible = me.spd > 1.001; gear.spd[1].visible = me.spd >= 1.18;
    gear.lai.visible = me.lai > 1.001; gear.hull.visible = me.hpMax > 100; gear.radar.visible = !!me.radar;
    gear.ext.forEach((g, i) => (g.visible = i < me.items.ext)); gear.rep.forEach((g, i) => (g.visible = i < me.items.rep));
    gear.smoke[0].visible = me.items.smoke > 0;
    mgShield.visible = me.wp.mg >= 2; mgTwin.visible = me.wp.mg >= 3;
  }
  const showGuns = () => { mgBase.visible = me.wp.mg > 0; wBase.visible = me.wp.water > 0; lBase.visible = me.wp.missile; rifles.forEach(r => (r.visible = me.wp.smg > 0)); showGear(); };

  // ---------- Âm thanh tổng hợp (WebAudio, không cần tệp) ----------
  let bus = null; const lastS = {};
  const GAP = { smg: 0.05, mg: 0.07, foe: 0.06, thep: 0.07, nuoc: 0.2, no: 0.05, nhat: 0.1 };
  /** Nhiễu trắng qua bộ lọc, có bao hình. */
  function nz(a, out, type, f0, f1, q, vol, dur, when, att = 0.002) {
    const c = a.ctx, s = c.createBufferSource(); s.buffer = a.buf; s.loop = true; s.playbackRate.value = 0.8 + Math.random() * 0.4;
    const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f0, when); if (f1 !== f0) fl.frequency.exponentialRampToValueAtTime(f1, when + dur); fl.Q.value = q;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol, when + att); g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    s.connect(fl).connect(g).connect(out); s.start(when, Math.random() * 1.5); s.stop(when + dur + 0.05);
  }
  /** Một nốt dao động có trượt cao độ. */
  function tn(a, out, type, f0, f1, vol, dur, when) {
    const c = a.ctx, o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, when); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, when + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol, when + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g).connect(out); o.start(when); o.stop(when + dur + 0.05);
  }
  /**
   * Phát một tiếng hiệu ứng.
   * @param {string} name smg | mg | foe | mis | no | thep | nhat | xit | nuoc | canh
   * @param {number} [k] độ to (0..1, theo khoảng cách) hoặc độ hiếm (với 'nhat').
   */
  function sfx(name, k = 1) {
    const a = ctx.getAudio(); if (!a || !ctx.soundOn() || k <= 0.01) return;
    const c = a.ctx, w = c.currentTime;
    if (GAP[name] && (lastS[name] || 0) > w - GAP[name]) return; lastS[name] = w;
    if (!bus || bus.c !== c) { const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 6; comp.connect(c.destination); const g = c.createGain(); g.gain.value = 0.9; g.connect(comp); bus = { c, g }; }
    const o = bus.g;
    if (name === 'smg') { nz(a, o, 'bandpass', 2200, 1400, 0.9, 0.22, 0.06, w); nz(a, o, 'lowpass', 700, 300, 0.7, 0.16, 0.05, w); }
    else if (name === 'mg') { nz(a, o, 'lowpass', 1300, 380, 0.8, 0.42, 0.13, w); tn(a, o, 'sine', 120, 45, 0.35, 0.11, w); nz(a, o, 'bandpass', 3200, 3200, 1, 0.1, 0.03, w); }
    else if (name === 'foe') { nz(a, o, 'bandpass', 1500, 900, 0.9, 0.2 * k, 0.07, w); }
    else if (name === 'mis') { nz(a, o, 'bandpass', 420, 2600, 1.2, 0.34, 0.95, w, 0.03); tn(a, o, 'sawtooth', 190, 80, 0.05, 0.7, w); }
    else if (name === 'no') { nz(a, o, 'lowpass', 700, 110, 0.7, 0.95 * k, 1.7, w); tn(a, o, 'sine', 75, 26, 0.8 * k, 0.9, w); nz(a, o, 'bandpass', 2600, 1200, 0.8, 0.3 * k, 0.16, w); }
    else if (name === 'thep') { tn(a, o, 'triangle', 1250, 1180, 0.12 * k, 0.3, w); tn(a, o, 'triangle', 1810, 1700, 0.08 * k, 0.24, w); nz(a, o, 'highpass', 4000, 4000, 0.7, 0.16 * k, 0.04, w); }
    else if (name === 'nhat') { const base = [0, 4, 7, 12, 16, 19]; for (let i = 0; i < 3 + k; i++) { tn(a, o, 'sine', 880 * Math.pow(2, base[i] / 12), 880 * Math.pow(2, base[i] / 12), 0.12, 0.55, w + i * 0.07); tn(a, o, 'triangle', 1760 * Math.pow(2, base[i] / 12), 1760 * Math.pow(2, base[i] / 12), 0.03, 0.3, w + i * 0.07); } }
    else if (name === 'xit') { nz(a, o, 'highpass', 2600, 1800, 0.6, 0.32, 1.3, w, 0.05); }
    else if (name === 'nuoc') { nz(a, o, 'bandpass', 900, 700, 0.8, 0.09, 0.3, w, 0.03); }
    else if (name === 'canh') { for (let i = 0; i < 3; i++) { tn(a, o, 'square', 660, 660, 0.05, 0.16, w + i * 0.38); tn(a, o, 'square', 880, 880, 0.05, 0.16, w + i * 0.38 + 0.18); } }
  }
  /** Độ to theo khoảng cách tới tàu HQ. */
  const volAt = d => clamp(1.15 - d / 450, 0, 1);

  // ---------- Vật phẩm ----------
  /**
   * Áp hiệu ứng khi nhặt một vật phẩm (kịch bản mục 4). Nâng cấp và vũ khí được ghi vào me.ups để khi hồi sinh
   * có thể rút lại một món ngẫu nhiên.
   * @param {string} id mã vật phẩm. @param {number} ri độ hiếm. @param {number} k hệ số độ hiếm.
   * @returns {string} dòng hiệu ứng hiện trên thẻ vật phẩm.
   */
  function onPickup(id, ri, k) {
    me.picked++;
    if (ITEMS[id] && ITEMS[id].loai === 'hang-lau') return kh.add(id, ri);
    const up = (ten, undo) => me.ups.push({ id, ten, undo });
    let s = '';
    if (id === 'giap') { const o = me.armor; me.armor = Math.min(0.6, o + 0.05 * k); const d = me.armor - o; up('Giáp', () => (me.armor = Math.max(0, me.armor - d))); s = `Giáp +${pct(d)} → ${pct(me.armor)}`; }
    else if (id === 'hoa-luc') { const d = 0.1 * k; me.fire += d; up('Hoả lực', () => (me.fire -= d)); s = `Hoả lực +${pct(d)} → ×${nf1(me.fire)}`; }
    else if (id === 'dong-co') { const o = me.spd; me.spd = Math.min(1.6, o + 0.06 * k); const d = me.spd - o; up('Tốc độ', () => (me.spd -= d)); s = `Tốc độ +${pct(d)} → ×${nf1(me.spd)}`; }
    else if (id === 'banh-lai') { const d = 0.12 * k; me.lai += d; up('Lái', () => (me.lai -= d)); s = `Lái +${pct(d)} → ×${nf1(me.lai)}`; }
    else if (id === 'than-tau') { const d = Math.round(20 * k); me.hpMax += d; me.hp = Math.min(me.hpMax, me.hp + d); up('Thân tàu', () => { me.hpMax -= d; me.hp = Math.min(me.hp, me.hpMax); }); s = `Thân tàu tối đa +${d} (hồi ${d})`; fx.number(numAt(), '+' + d, 'heal'); }
    else if (id === 'kinh-ngam') { const o = me.tam; me.tam = Math.min(1.6, o + 0.12 * k); const d = me.tam - o; up('Kính ngắm', () => (me.tam -= d)); s = `Tầm bắn +${pct(d)} → súng máy ${Math.round(rng('mg'))} m, tên lửa ${Math.round(rng('missile'))} m`; }
    else if (id === 'ban-tu-dong') { me.autoFire = true; up('Tự động bắn', () => (me.autoFire = false)); s = 'Súng tự bắn khi hải tặc vào tầm · vẫn giữ BẮN được để bắn tay'; }
    else if (id === 'radar') { me.radar = true; up('Radar cải tiến', () => (me.radar = false)); s = 'Radar hiện mọi thùng hàng và hải tặc ở xa'; }
    else if (id === 'sung-tieu-lien') { me.wp.smg = Math.min(3, me.wp.smg + 1); up('Tiểu liên', () => (me.wp.smg = Math.max(0, me.wp.smg - 1))); s = `Ba chiến sĩ ở mũi tàu · cấp ${LA_MA[me.wp.smg]} · tầm ${Math.round(rng('smg'))} m`; }
    else if (id === 'sung-may') { me.wp.mg = Math.min(3, me.wp.mg + 1); me.ammo += 200; up('Súng máy', () => (me.wp.mg = Math.max(0, me.wp.mg - 1))); s = `Súng máy cấp ${LA_MA[me.wp.mg]} · +200 viên (${me.ammo})`; }
    else if (id === 'phao-nuoc') { me.wp.water = Math.min(3, me.wp.water + 1); up('Pháo nước', () => (me.wp.water = Math.max(0, me.wp.water - 1))); s = `Pháo nước cấp ${LA_MA[me.wp.water]} · tầm ${Math.round(rng('water'))} m`; }
    else if (id === 'ten-lua') { const n = Math.round(3 * k); me.wp.missile = true; me.missiles += n; up('Bệ phóng tên lửa', () => (me.wp.missile = false)); s = `+${n} quả tên lửa (${me.missiles}) · phím R`; }
    else if (id === 'hop-dan') { const n = Math.round(150 * k); me.ammo += n; s = `+${n} viên 12,7 mm (${me.ammo})`; }
    else if (id === 'binh-chua-chay') { me.items.ext++; s = `Bình chữa cháy: ${me.items.ext} · phím Z`; }
    else if (id === 'bo-sua-chua') { me.items.rep++; s = `Bộ sửa chữa: ${me.items.rep} · phím X`; }
    else if (id === 'man-khoi') { me.items.smoke++; s = `Lựu đạn khói: ${me.items.smoke} · phím V`; }
    showGuns(); hudDirty = true;
    return s;
  }
  /** Vật phẩm còn có ích không (đã đạt trần thì thôi rơi loại đó). */
  function itemOk(id) {
    if (id === 'giap') return me.armor < 0.6;
    if (id === 'dong-co') return me.spd < 1.6;
    if (id === 'radar') return !me.radar;
    if (id === 'ban-tu-dong') return !me.autoFire;
    if (id === 'kinh-ngam') return me.tam < 1.6;
    if (id === 'sung-tieu-lien') return me.wp.smg < 3;
    if (id === 'sung-may') return me.wp.mg < 3;
    if (id === 'phao-nuoc') return me.wp.water < 3;
    if (id === 'hop-dan') return me.wp.mg > 0;
    return true;
  }
  const inIsland = (x, z, pad) => solid(x, z, pad); // núi đá + đất liền trụ sở (dia-hinh.js)
  const vp = createVatPham({
    scene, camera, ship, game, towers, waveH: W, fx, isMobile, onPickup, itemOk, sfx,
    avoid: (x, z) => inIsland(x, z, 30), canPick: () => !me.dead,
  });
  const numAt = () => _c.set(ship.pos.x, boat.position.y + 6, ship.pos.z).clone();

  // ---------- Giao diện ----------
  const ui = document.createElement('div'); ui.id = 'cd';
  ui.innerHTML = `
  <div id="cdHud" class="panel" title="Chạm để xem chi tiết">
    <div class="cdtop"><div class="cdbar"><s id="cdHpS"></s><u id="cdHpU"></u></div><i id="cdBurn" title="Đang cháy">🔥</i></div>
    <div id="cdRow"></div>
    <div id="cdMore">
    <div class="cdh1"><em>Thân tàu</em><b id="cdHpT">100/100</b></div>
    <div class="cdst">
      <span title="Giáp"><i class="ico" data-i="giap"></i><b id="cdA">0 %</b></span>
      <span title="Hoả lực"><i class="ico" data-i="hoa-luc"></i><b id="cdF">×1</b></span>
      <span title="Tốc độ"><i class="ico" data-i="dong-co"></i><b id="cdS">×1</b></span>
      <span title="Lái"><i class="ico" data-i="banh-lai"></i><b id="cdL">×1</b></span>
      <span title="Tầm bắn"><i class="ico" data-i="kinh-ngam"></i><b id="cdT">×1</b></span>
    </div>
    <div id="cdWps"></div>
    </div>
  </div>
  <div id="cdFire" class="off"><span>BẮN</span><em>F</em></div>
  <div id="cdMis" class="off"><i class="ico" data-i="ten-lua"></i><b>0</b><em>R</em></div>
  <div id="cdItems">
    <button data-k="ext" title="Bình chữa cháy (Z)"><i class="ico" data-i="binh-chua-chay"></i><b>0</b><em>Z</em></button>
    <button data-k="rep" title="Bộ sửa chữa (X)"><i class="ico" data-i="bo-sua-chua"></i><b>0</b><em>X</em></button>
    <button data-k="smoke" title="Lựu đạn khói (V)"><i class="ico" data-i="man-khoi"></i><b>0</b><em>V</em></button>
  </div>
  <div id="cdBanner"><i class="ico" data-i="co-hai-tac"></i><em></em><b></b><span></span></div>
  <div id="cdVig"><i class="r"></i><i class="o"></i><i class="w"></i></div>
  <div id="cdBoss" hidden><div class="bt"><i class="ico" data-i="co-hai-tac"></i><b>TÀU MẸ HẮC LONG</b><span></span></div><div class="cdbar"><s></s><u></u></div></div>
  <div id="cdAim"><i></i><i></i><i></i><i></i><b></b></div>
  <div id="cdDead" class="modal" hidden><div class="card">
    <div class="kicker">Báo cáo tổn thất · Vịnh Hạ Long</div>
    <h2>Tàu HQ 14&#8209;01&#8209;09 <span style="white-space:nowrap">bị đánh chìm</span> <small>by SirV</small></h2>
    <div id="cdDeadBody"></div>
    <button id="cdRevive">Hồi sinh tại chỗ (mất 1 nâng cấp ngẫu nhiên)</button>
    <button id="cdAgain" class="ghost">Chơi lại</button>
  </div></div>`;
  document.body.appendChild(ui);
  ui.querySelectorAll('.ico[data-i]').forEach(el => paintIcon(el, el.dataset.i));
  const hud = $('cdHud'), fireBtn = $('cdFire'), misBtn = $('cdMis'), banner = $('cdBanner'), aim = $('cdAim'), bossEl = $('cdBoss');
  const vig = { r: ui.querySelector('#cdVig .r'), o: ui.querySelector('#cdVig .o'), w: ui.querySelector('#cdVig .w') };
  let hudDirty = true, hudKey = '';

  hud.addEventListener('click', () => hud.classList.toggle('open')); // chạm bảng thân tàu để mở/thu chi tiết
  fireBtn.addEventListener('pointerdown', e => { fireBtn.setPointerCapture(e.pointerId); me.btnFire = true; });
  for (const ev of ['pointerup', 'pointercancel']) fireBtn.addEventListener(ev, () => (me.btnFire = false));
  misBtn.addEventListener('pointerdown', () => launchMissile());
  ui.querySelectorAll('#cdItems button').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); useItem(b.dataset.k); }));
  addEventListener('keydown', e => {
    if (e.repeat) return;
    if (e.code === 'KeyR') launchMissile();
    if (e.code === 'KeyZ') useItem('ext');
    if (e.code === 'KeyX') useItem('rep');
    if (e.code === 'KeyV') useItem('smoke');
  });
  $('cdRevive').onclick = revive;
  $('cdAgain').onclick = () => location.reload();

  let bannerT = 0;
  /** Băng-rôn chương kiểu điện ảnh giữa màn hình. */
  function showBanner(k, ttl, sub, pirate) {
    banner.querySelector('em').textContent = k; banner.querySelector('b').textContent = ttl; banner.querySelector('span').textContent = sub;
    banner.classList.toggle('pir', !!pirate); banner.classList.remove('in'); void banner.offsetWidth; banner.classList.add('in'); bannerT = 4.6;
  }
  /** Chuyển chương; chương 3 trở đi có hải tặc. */
  function setChap(n) {
    chap = n; const c = CHAP[n]; showBanner(c[0], c[1], c[2], n >= 3);
    if (n >= 3) sfx('canh');
    if (n === 2) ctx.toast('Tình báo: tàu buôn lậu có vũ khí. Chúng sẽ bắn trả khi bị áp sát!', 'bad');
    if (n === 3) { waveN = 0; spawnWave(0); waveT = 70; }
    if (n === 4) spawnBoss();
    if (n === 5) waveT = 25;
  }

  /** Cập nhật bảng thân tàu, vũ khí, nút đồ dùng (chỉ đổi DOM khi giá trị đổi). */
  function updateHud(dt) {
    hud.classList.toggle('on', game.started); fireBtn.classList.toggle('on', game.started); misBtn.classList.toggle('on', game.started && me.wp.missile);
    $('cdItems').classList.toggle('on', game.started);
    me.hpShow += (me.hp - me.hpShow) * (1 - Math.exp(-dt * 2.5));
    const f = clamp(me.hp / me.hpMax, 0, 1);
    $('cdHpU').style.width = (f * 100).toFixed(1) + '%'; $('cdHpS').style.width = (clamp(me.hpShow / me.hpMax, 0, 1) * 100).toFixed(1) + '%';
    $('cdHpU').style.background = f > 0.5 ? '' : f > 0.25 ? 'linear-gradient(90deg,#ff9a3c,#ffc24a)' : 'linear-gradient(90deg,#ff3b30,#ff7a5a)';
    const key = [Math.ceil(me.hp), me.hpMax, me.burning > 0, me.armor, me.fire, me.spd, me.lai, me.wp.smg, me.wp.mg, me.wp.water, me.wp.missile, me.ammo, me.missiles, me.items.ext, me.items.rep, me.items.smoke].join('|');
    if (key === hudKey && !hudDirty) return; hudKey = key; hudDirty = false; showGear();
    $('cdHpT').textContent = `${Math.max(0, Math.ceil(me.hp))}/${me.hpMax}`;
    $('cdBurn').style.display = me.burning > 0 ? 'block' : 'none';
    $('cdA').textContent = pct(me.armor); $('cdF').textContent = '×' + nf1(me.fire); $('cdS').textContent = '×' + nf1(me.spd); $('cdL').textContent = '×' + nf1(me.lai); $('cdT').textContent = '×' + nf1(me.tam);
    const rows = [];
    if (me.wp.smg) rows.push(['sung-tieu-lien', 'Tiểu liên', me.wp.smg, '∞']);
    if (me.wp.mg) rows.push(['sung-may', 'Súng máy 12,7', me.wp.mg, `${me.ammo} viên`]);
    if (me.wp.water) rows.push(['phao-nuoc', 'Pháo nước', me.wp.water, '∞']);
    if (me.wp.missile || me.missiles) rows.push(['ten-lua', 'Tên lửa', 0, `${me.missiles} quả`]);
    const wps = $('cdWps');
    wps.innerHTML = rows.length ? rows.map(r => `<div class="wp"><i class="ico" data-i="${r[0]}"></i><b>${r[1]}</b>${r[2] ? `<em>${LA_MA[r[2]]}</em>` : ''}<span${r[0] === 'sung-may' && me.ammo === 0 ? ' class="out"' : ''}>${r[3]}</span></div>`).join('')
      : '<p class="none">Chưa có vũ khí — vớt thùng hàng có cột sáng</p>';
    wps.querySelectorAll('.ico[data-i]').forEach(el => paintIcon(el, el.dataset.i));
    // hàng biểu tượng gọn: vũ khí (ảnh + số đạn) + giáp nếu đã có; chi tiết nằm trong #cdMore
    const ammo = r => r[0] === 'sung-may' ? String(me.ammo) : r[0] === 'ten-lua' ? String(me.missiles) : '∞';
    const cells = rows.map(r => `<span title="${r[1]}"><i class="ico" data-i="${r[0]}"></i><b${r[0] === 'sung-may' && me.ammo === 0 ? ' class="out"' : ''}>${ammo(r)}</b></span>`);
    if (me.armor > 0) cells.push(`<span title="Giáp"><i class="ico" data-i="giap"></i><b>${pct(me.armor)}</b></span>`);
    const row = $('cdRow');
    row.innerHTML = cells.length ? cells.join('') : '<span class="none">Chưa có vũ khí</span>';
    row.querySelectorAll('.ico[data-i]').forEach(el => paintIcon(el, el.dataset.i));
    misBtn.querySelector('b').textContent = me.missiles;
    for (const b of ui.querySelectorAll('#cdItems button')) { const n = me.items[b.dataset.k]; b.querySelector('b').textContent = n; b.classList.toggle('none', !n); }
  }

  // ---------- Mục tiêu ----------
  const foes = [];
  /** Tàu có thể nhắm: hải tặc còn nổi + tàu lậu ĐANG BỎ CHẠY. Không bao giờ nhắm tàu cá hợp lệ (kịch bản mục 5). */
  function pick(range) {
    let best = null, bd = range;
    for (const f of foes) if (!f.dead && f.d < bd && !f.passive) { bd = f.d; best = f; }
    if (!best) for (const f of foes) if (!f.dead && !f.hid && f.d < bd) { bd = f.d; best = f; } // không còn hải tặc mới bắn tàu không vũ trang
    for (const s of vessels) if (s.lau && s.state === 'chay' && s.d < bd) { bd = s.d; best = s; }
    return best;
  }
  const velOf = (o, out) => out.set(Math.cos(o.head) * o.v, 0, -Math.sin(o.head) * o.v);
  const maxRange = () => Math.max(me.wp.smg ? rng('smg') : 0, me.wp.mg ? rng('mg') : 0, me.wp.water ? rng('water') : 0, me.wp.missile && me.missiles ? rng('missile') : 0);

  // ---------- Đạn ----------
  const bullets = [];
  /**
   * Bắn một viên đạn có vệt sáng. Trúng hay trượt quyết định lúc bắn (theo độ chính xác), điểm ngắm có tính đón đầu.
   * @param {THREE.Vector3} p0 đầu nòng. @param {object|null} tgt mục tiêu (null = tàu HQ). @param {number} acc xác suất trúng.
   * @param {number} sp tốc độ đạn. @param {number} dmg sát thương. @param {number[]} col màu vệt. @param {number} fireCh xác suất gây cháy (đạn địch).
   */
  function shoot(p0, tgt, acc, sp, dmg, col, fireCh = 0) {
    const mine = !!tgt;
    const tp = mine ? _a.set(tgt.pos.x, tgt.g.position.y + 1.4, tgt.pos.z) : _a.set(ship.pos.x, boat.position.y + 2, ship.pos.z);
    const T = p0.distanceTo(tp) / sp;
    const hit = Math.random() < acc;
    let aimP;
    if (hit) {
      if (mine) aimP = tp.clone().add(velOf(tgt, _b).multiplyScalar(T)).add(_b.set(rand(-1.5, 1.5), rand(-0.6, 1.2), rand(-1.5, 1.5)));
      else { aimP = boat.localToWorld(_b.set(rand(-9, 8), rand(1.6, 4.2), rand(-1.6, 1.6))).clone().addScaledVector(ctx.shipVel, T); }
    } else {
      const a = Math.random() * 6.283, r = rand(3, 11);
      aimP = tp.clone().add(mine ? velOf(tgt, _b).multiplyScalar(T) : _b.copy(ctx.shipVel).multiplyScalar(T)); aimP.x += Math.cos(a) * r; aimP.z += Math.sin(a) * r; aimP.y = W(aimP.x, aimP.z);
    }
    const d = aimP.clone().sub(p0), L = d.length(); d.divideScalar(Math.max(L, 1e-3));
    const crit = mine && Math.random() < 0.1;
    bullets.push({ p: p0.clone(), d, sp, left: L, hit, tgt, mine, dmg: crit ? dmg * 1.8 : dmg, crit, col, fireCh });
    return d;
  }
  /**
   * Đạn địch bắn vào xuồng hộ tống (mục 7): trúng/trượt quyết định lúc bắn như shoot().
   * @param {THREE.Vector3} p0 đầu nòng @param {object} e xuồng @param {number} acc @param {number} sp @param {number} dmg @param {number[]} col
   */
  function shootEsc(p0, e, acc, sp, dmg, col) {
    const tp = _a.set(e.pos.x, e.g.position.y + 1, e.pos.z), T = p0.distanceTo(tp) / sp, hit = Math.random() < acc;
    const aimP = tp.clone().add(_b.set(Math.cos(e.head) * e.v * T, 0, -Math.sin(e.head) * e.v * T));
    if (hit) aimP.add(_b.set(rand(-1.5, 1.5), rand(-0.3, 0.8), rand(-1, 1))); else { const a = Math.random() * 6.283, r = rand(3, 9); aimP.x += Math.cos(a) * r; aimP.z += Math.sin(a) * r; aimP.y = W(aimP.x, aimP.z); }
    const d = aimP.clone().sub(p0), L = d.length(); d.divideScalar(Math.max(L, 1e-3));
    bullets.push({ p: p0.clone(), d, sp, left: L, hit, esc: e, mine: false, dmg, col, fireCh: 0 });
    return d;
  }
  /** Bay đạn, xử lý trúng/trượt, vẽ vệt. */
  function updateBullets(dt) {
    let slot = 0;
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i], st = b.sp * dt;
      if (st >= b.left) {
        b.p.addScaledVector(b.d, b.left);
        if (b.hit) {
          if (b.mine) { if (!b.tgt.dead) { hurtTarget(b.tgt, b.dmg, b.p, b.crit); fx.sparks(b.p, 5); } else fx.splash(b.p, 0.5); }
          else if (b.esc) { if (Math.hypot(b.esc.pos.x - b.p.x, b.esc.pos.z - b.p.z) < 5) esc.hurt(b.esc, b.dmg, b.p); else fx.splash(b.p, 0.55); }
          else if (onHull(b.p, 1.2)) hurtMe(b.dmg, b.p, b.fireCh);
          else fx.splash(b.p, 0.55); // tàu đã chạy khỏi điểm đón đầu → đạn rơi xuống biển, không trừ máu
        } else fx.splash(b.p, 0.55);
        bullets.splice(i, 1); continue;
      }
      b.p.addScaledVector(b.d, st); b.left -= st;
      if (slot < fx.NTR) fx.tracer(slot++, b.p, _a.copy(b.p).addScaledVector(b.d, -Math.min(7, b.sp * 0.016)), b.col);
    }
    fx.tracerEnd(slot);
  }

  // ---------- Sát thương ----------
  /**
   * Điểm p (toạ độ thế giới) có nằm trên thân tàu HQ ĐÚNG LÚC NÀY không — đổi sang toạ độ riêng của tàu
   * (dài −11…11 m, rộng ~±2,8 m). HT báo 05/12: tàu né rồi mà đạn/rốc-két rơi xuống biển vẫn trừ máu → mọi
   * phát của địch phải xét va chạm thật ở điểm rơi, không quyết định trúng/trượt từ lúc bắn.
   * @param {THREE.Vector3} p @param {number} pad lề cộng thêm hai mạn (m) @returns {boolean}
   */
  const _hl = new THREE.Vector3();
  function onHull(p, pad) {
    boat.worldToLocal(_hl.copy(p));
    return Math.abs(_hl.x) < 11.5 + pad * 0.5 && Math.abs(_hl.z) < 2.8 + pad && _hl.y > -2.5 && _hl.y < 7.5;
  }
  /** Gây sát thương lên hải tặc hoặc tàu lậu đang bỏ chạy. */
  function hurtTarget(t, dmg, p, crit) {
    me.dealt += dmg;
    fx.number(p, Math.round(dmg).toString(), crit ? 'crit' : '');
    if (t.isFoe) hurtFoe(t, dmg);
    else hurtLau(t, dmg);
    sfx('thep', 0.35 * volAt(t.d));
  }
  /**
   * Tàu lậu không bao giờ chìm: xuống 25 % thân tàu thì hỏng máy, buộc phải dừng (kịch bản mục 5).
   * @param {object} s tàu lạ của main.js. @param {number} dmg
   */
  function hurtLau(s, dmg) {
    if (s.hp === undefined) { s.hp = s.hpMax = 160; }
    if (s.state !== 'chay') return;
    s.hp = Math.max(s.hpMax * 0.25, s.hp - dmg);
    if (s.hp <= s.hpMax * 0.25 + 0.01) {
      s.state = 'dung'; s.prog = 0; game.score += 50;
      ctx.toast(`Tàu ${s.name} trúng đạn, hỏng máy, buộc phải dừng! Áp sát để kiểm tra.`, 'good');
    }
  }
  function hurtFoe(f, dmg) {
    if (f.dead) return;
    f.hp -= dmg; f.hitT = 0.12;
    if (f.hp <= 0) killFoe(f);
  }
  /** Tàu HQ trúng đạn: trừ theo giáp, rung máy quay, viền đỏ, tiếng thép; có thể bốc cháy. */
  function hurtMe(dmg, p, fireCh = 0) {
    if (me.dead || me.inv > 0 || (game.over && !endlessOn)) return;
    const d = dmg * (1 - me.armor); me.hp -= d; me.taken += d;
    me.flash = Math.min(1, me.flash + 0.3 + d / 25);
    cam.shake = Math.max(cam.shake, Math.min(0.85, 0.12 + d / 28));
    if (p) { fx.sparks(p, 7); fx.number(p, '-' + nf1(d), 'me'); }
    sfx('thep');
    if (fireCh && me.fireproof <= 0 && Math.random() < fireCh) ignite();
    if (me.hp <= 0) die();
  }
  function ignite() {
    if (me.burning <= 0) ctx.toast('Tàu bốc cháy! Bấm Z dùng bình chữa cháy (hoặc pháo nước).', 'bad');
    me.burning = 30;
  }
  /** Đánh chìm một tàu hải tặc: nổ, mảnh vỡ, cộng điểm, rơi thùng. */
  const HT_LOOT = ['lau-thuoc', 'lau-phao', 'lau-dientu']; // hàng lậu hải tặc chở
  function killFoe(f) {
    f.dead = true; f.sinkT = 0; f.hp = 0; if (!f.passive) me.kills++; else me.seized = (me.seized || 0) + 1;
    const sp = FOE[f.type]; game.score += sp.score;
    const p = _b.set(f.pos.x, f.g.position.y + 1, f.pos.z);
    fx.explode(p, sp.k); setTimeout(() => !f.gone && fx.explode(_c.set(f.pos.x + rand(-3, 3), f.g.position.y + 2, f.pos.z + rand(-3, 3)), sp.k * 0.6), 280);
    sfx('no', volAt(f.d) * (f.type === 'me' ? 1 : 0.8)); cam.shake = Math.max(cam.shake, clamp(sp.k / (1 + f.d / 60), 0.1, 0.9));
    if (f.passive) { // tàu không vũ trang: 2 kiện tang vật đúng loại hàng chở
      if (f.cargo === 'xang') addOil(f.pos.x, f.pos.z, 12, true); // tàu xăng dầu chìm: vệt dầu lớn bốc cháy
      for (let k = 0; k < (f.dumped >= 6 ? 1 : 2); k++) vp.drop(f.pos.x + rand(-9, 9), f.pos.z + rand(-9, 9), f.loot, Math.random() < 0.25 ? 2 : Math.random() < 0.5 ? 1 : 0, 'haitac');
      ctx.toast(`Đã khống chế ${f.ten.toLowerCase()}! Tang vật trôi trên biển — vớt về khoang.`, 'good');
      (me.khongChe ||= []).push(f.ten);
      return;
    }
    if (f.type === 'me') { vp.dropFrom(f.pos.x, f.pos.z, 'trum'); for (let k = 0; k < 3; k++) vp.drop(f.pos.x + rand(-20, 20), f.pos.z + rand(-20, 20), HT_LOOT[k], 3, 'trum'); }
    else if (Math.random() < sp.drop) vp.dropFrom(f.pos.x, f.pos.z, 'haitac');
    if (f.type !== 'me' && Math.random() < 0.5) vp.drop(f.pos.x + rand(-8, 8), f.pos.z + rand(-8, 8), HT_LOOT[Math.floor(Math.random() * 3)], undefined, 'haitac'); // hải tặc chở hàng lậu
    if (f.type === 'vutrang') ctx.toast('Đã đánh chìm tàu vũ trang Hắc Long!', 'good');
    if (f === boss && endlessOn) {
      bossEl.hidden = true; boss = null; game.score += 1000;
      ctx.toast('Đã đánh chìm tàu mẹ Hắc Long! +1000 điểm. Đợt sau còn mạnh hơn…', 'good');
    } else if (f === boss) {
      bossEl.hidden = true; boss = null;
      foes.forEach(o => { if (!o.dead) o.flee = true; });
      setTimeout(() => ctx.win('Tàu mẹ Hắc Long đã bị đánh chìm! Tàn quân tháo chạy, mây tan, trời quang dần trên vịnh…'), 2600);
      chap = 4.5;
    }
  }
  /** Tàu HQ hết thân tàu: nổ lớn, cháy, chìm dần, hiện màn tổn thất. */
  function die() {
    me.dead = true; me.deadT = 0; me.hp = 0; me.burning = 0; me.deaths++; me.btnFire = false;
    if (mode === 'votan') lives--;
    const p = _b.set(ship.pos.x, boat.position.y + 2, ship.pos.z);
    fx.explode(p, 3.2); setTimeout(() => fx.explode(_c.set(ship.pos.x + rand(-5, 5), boat.position.y + 3, ship.pos.z + rand(-3, 3)), 2), 450);
    sfx('no', 1); cam.shake = 1;
    ctx.toast('Tàu HQ 14-01-09 trúng đòn chí mạng, nổ tung và đang chìm!', 'bad');
  }
  function showDead() {
    const secs = performance.now() / 1000 - game.t0;
    $('cdDeadBody').innerHTML = `<div class="stats">
      <div class="stat"><i>Thời gian trụ lại</i><b>${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}</b></div>
      <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${me.kills}</b></div>
      <div class="stat"><i>Tàu lậu bắt giữ</i><b>${game.caught}/3</b></div>
      <div class="stat"><i>Vật phẩm đã vớt</i><b>${me.picked}</b></div>
      <div class="stat total"><i>Sát thương gây ra</i><b>${Math.round(me.dealt)}</b></div></div>
      <p>${me.ups.length ? 'Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử, nhưng mất ngẫu nhiên một nâng cấp.' : 'Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử.'}</p>`;
    if (mode === 'votan') {
      const b = best(), rec = game.score > b.diem || waveN > b.dot;
      if (lives <= 0) {
        const nb = { diem: Math.max(b.diem, game.score), dot: Math.max(b.dot, waveN) };
        try { localStorage.setItem(BEST_KEY, JSON.stringify(nb)); } catch {}
        $('cdDeadBody').innerHTML = `<div class="stats">
          <div class="stat"><i>Đợt trụ được</i><b>${waveN}</b></div>
          <div class="stat"><i>Thời gian</i><b>${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}</b></div>
          <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${me.kills}</b></div>
          <div class="stat"><i>Tàu mẹ bị đánh chìm</i><b>${bossN - (boss ? 1 : 0)}</b></div>
          <div class="stat total"><i>Điểm</i><b>${game.score}${rec ? ' · KỶ LỤC MỚI!' : ''}</b></div>
          <div class="stat"><i>Kỷ lục</i><b>${nb.dot} đợt · ${nb.diem} đ</b></div></div>
          <p>Hết 3 mạng. Chế độ vô tận kết thúc.</p><button id="cdBB" class="ghost">Xem biên bản thu giữ</button>`;
        $('cdBB').onclick = () => ctx.moBienBan && ctx.moBienBan();
        ganBxh($('cdDeadBody'), { mode: 'votan', diem: game.score, uytin: game.uytin, dot: waveN });
        $('cdRevive').hidden = true;
      } else {
        $('cdDeadBody').innerHTML += `<p><b>Còn ${lives} mạng.</b> Tàu được kéo về cầu cảng trụ sở Chi cục, sửa đầy thân tàu.</p>`;
        $('cdRevive').textContent = `Hồi sinh tại trụ sở (còn ${lives} mạng)`;
      }
    }
    $('cdDead').hidden = false;
  }
  /** Hồi sinh tại chỗ: 60 % thân tàu, 5 giây bất tử, mất 1 nâng cấp ngẫu nhiên (kịch bản mục 3). */
  function revive() {
    let lost = '';
    if (mode === 'votan') { // vô tận: mất 1 mạng thay cho mất nâng cấp, kéo về cầu cảng trụ sở, đầy thân tàu
      me.dead = false; me.deadShown = false; me.deadT = 0; me.hp = me.hpShow = me.hpMax; me.inv = 5; me.burning = 0; me.fireproof = 3;
      boat.visible = true; showGuns(); hudDirty = true; $('cdDead').hidden = true;
      if (ctx.toBase) ctx.toBase();
      ctx.toast(`Tàu HQ 14-01-09 đã sửa xong tại cầu cảng trụ sở. Còn ${lives} mạng.`, 'info'); return;
    }
    if (me.ups.length) { const i = Math.floor(Math.random() * me.ups.length), u = me.ups.splice(i, 1)[0]; u.undo(); lost = u.ten; }
    me.dead = false; me.deadShown = false; me.deadT = 0; me.hp = Math.round(me.hpMax * 0.6); me.hpShow = me.hp; me.inv = 5; me.burning = 0; me.fireproof = 3;
    boat.visible = true; showGuns(); hudDirty = true;
    ship.throttle = Math.max(ship.throttle, 0.5); // lúc chìm ga bị kéo về 0; trả lại nửa ga để tàu chạy tiếp ngay
    $('cdDead').hidden = true;
    ctx.toast(lost ? `Tàu HQ 14-01-09 trở lại chiến đấu. Mất nâng cấp: ${lost}.` : 'Tàu HQ 14-01-09 trở lại chiến đấu.', 'info');
  }
  /** Dùng đồ: ext = bình chữa cháy, rep = bộ sửa chữa, smoke = lựu đạn khói. */
  function useItem(k) {
    if (!game.started || me.dead || !me.items[k]) return;
    if (k === 'ext') { me.items.ext--; me.burning = 0; me.fireproof = 10; sfx('xit'); for (let i = 0; i < 40; i++) { const lx = rand(-8, 7), lz = rand(-1.8, 1.8); boat.localToWorld(_a.set(lx, 3.4, lz)); ctx.emitW(_a.x, _a.y, _a.z, rand(-2, 2), rand(1, 4), rand(-2, 2), rand(0.6, 1.2), rand(0.4, 0.8)); } ctx.toast('Đã dập lửa! Chống cháy 10 giây.', 'good'); }
    if (k === 'rep') { if (me.hp >= me.hpMax) return; me.items.rep--; const h = Math.min(40, me.hpMax - me.hp); me.hp += h; fx.number(numAt(), '+' + Math.round(h), 'heal'); sfx('nhat', 0); }
    if (k === 'smoke') { me.items.smoke--; me.smokeT = 8; sfx('xit'); ctx.toast('Thả màn khói! Địch khó ngắm trong 8 giây.', 'info'); }
    hudDirty = true;
  }

  // ---------- Tên lửa ----------
  const glow = glowTex();
  const misGeo = { body: new THREE.CylinderGeometry(0.09, 0.09, 1.1, 10), nose: new THREE.ConeGeometry(0.09, 0.3, 10), fin: new THREE.BoxGeometry(0.22, 0.02, 0.36) };
  const misMat = { mine: new THREE.MeshStandardMaterial({ color: 0xe8ecef, roughness: 0.35, metalness: 0.4 }), foe: new THREE.MeshStandardMaterial({ color: 0x3a1a1a, roughness: 0.5, metalness: 0.4 }), tip: new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.4 }) };
  /** Dựng một quả tên lửa/rốc-két (trục dọc +x) có lửa đuôi phát sáng. */
  function makeMissile(mine) {
    const g = new THREE.Group();
    const b = new THREE.Mesh(misGeo.body, mine ? misMat.mine : misMat.foe); b.rotation.z = -Math.PI / 2; g.add(b);
    const n = new THREE.Mesh(misGeo.nose, misMat.tip); n.rotation.z = -Math.PI / 2; n.position.x = 0.7; g.add(n);
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(misGeo.fin, mine ? misMat.mine : misMat.foe); f.position.x = -0.45; f.rotation.x = i * Math.PI / 4 * 2; g.add(f); }
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: new THREE.Color(4, 2.4, 1), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    s.position.x = -0.75; s.scale.setScalar(mine ? 1.6 : 1.3); g.add(s);
    scene.add(g); return g;
  }
  const missiles = [], rockets = [];
  /**
   * Chọn mục tiêu cho tên lửa trong tầm 500 m.
   * Thứ tự: (1) tàu mẹ nếu đang trong tầm — tên lửa là vũ khí phá giáp, để dành cho trùm;
   * (2) hải tặc gần nhất CHƯA bị tên lửa khác đang bay tới đủ sức đánh chìm (tránh phí 2 quả vào 1 xuồng);
   * (3) hải tặc gần nhất bất kỳ; (4) mục tiêu ngắm thường (pick).
   * @returns {object|null} hải tặc/tàu lạ được chọn, null nếu không có gì trong tầm.
   */
  function missileTarget() {
    const R = rng('missile');
    if (boss && !boss.dead && boss.d < R) return boss;
    const pending = f => missiles.reduce((s, o) => s + (o.tgt === f ? WP.missile.dmg * me.fire : 0), 0);
    let best = null, bd = R, any = null, ad = R;
    for (const f of foes) {
      if (f.dead || f.d >= R) continue;
      if (f.d < ad) { ad = f.d; any = f; }
      if (f.d < bd && pending(f) < f.hp) { bd = f.d; best = f; }
    }
    return best || any || pick(R);
  }
  /** Phóng một tên lửa tự dẫn (phím R / nút TÊN LỬA); mục tiêu do missileTarget() chọn. */
  function launchMissile() {
    if (!game.started || me.dead || misCd > 0) return;
    if (!me.wp.missile) { if (game.started) ctx.toast('Chưa có bệ phóng tên lửa — vớt thùng "Tên lửa".', 'info'); return; }
    if (me.missiles <= 0) { ctx.toast('Hết tên lửa.', 'info'); return; }
    const tgt = missileTarget();
    if (!tgt) { ctx.toast('Không có mục tiêu trong tầm 500 m.', 'info'); return; }
    me.missiles--; misCd = 0.5; hudDirty = true;
    rack.updateMatrixWorld(true);
    const tube = TUBES[(me.missiles) % 4], p = rack.localToWorld(tube.clone());
    const dir = rack.localToWorld(tube.clone().add(_b.set(1, 0, 0))).sub(p).normalize();
    const m = makeMissile(true); m.position.copy(p);
    missiles.push({ m, p, v: dir.clone().multiplyScalar(26), t: 0, tgt });
    fx.muzzle(p, dir, 1.6); sfx('mis');
  }
  /** Nổ: sát thương lan 14 m cho hải tặc (tên lửa của ta) hoặc trúng tàu HQ (rốc-két địch). */
  function boom(p, k, mine, dmg, direct) {
    fx.explode(p, k); const d = Math.hypot(p.x - ship.pos.x, p.z - ship.pos.z);
    sfx('no', volAt(d) * 0.85); cam.shake = Math.max(cam.shake, clamp(k * 0.9 / (1 + d / 50), 0, 0.8));
    if (mine) {
      if (direct) hurtTarget(direct, dmg, _c.set(p.x, p.y + 2, p.z), Math.random() < 0.15);
      for (const f of foes) { if (f.dead || f === direct) continue; const e = Math.hypot(f.pos.x - p.x, f.pos.z - p.z); if (e < WP.missile.splash) hurtTarget(f, dmg * 0.5 * (1 - e / WP.missile.splash), _c.set(f.pos.x, f.g.position.y + 2, f.pos.z), false); }
      if (direct && direct.isFoe && !direct.dead) direct.burn = 6;
    }
  }
  function updateMissiles(dt) {
    for (let i = missiles.length - 1; i >= 0; i--) {
      const o = missiles[i]; o.t += dt;
      const t = o.tgt, alive = t && !(t.isFoe ? t.dead : t.state !== 'chay');
      const sp = Math.min(135, 26 + o.t * 140);
      if (alive && o.t > 0.25) {
        const want = _a.set(t.pos.x, t.g.position.y + 1.2, t.pos.z).sub(o.p).normalize();
        const cur = _b.copy(o.v).normalize(); cur.lerp(want, 1 - Math.exp(-dt * 5)).normalize(); o.v.copy(cur).multiplyScalar(sp);
      } else o.v.setLength(sp);
      o.p.addScaledVector(o.v, dt); o.m.position.copy(o.p);
      o.m.quaternion.setFromUnitVectors(_a.set(1, 0, 0), _b.copy(o.v).normalize());
      fx.rocketTrail(o.p, _b, dt, 1.1);
      const hitT = alive && Math.hypot(t.pos.x - o.p.x, t.pos.z - o.p.z) < (t.isFoe ? t.m.L * 0.45 + 2 : 6) && o.p.y < t.g.position.y + 7;
      if (hitT || o.t > 7 || o.p.y < W(o.p.x, o.p.z) - 0.3) {
        boom(o.p, 1.2, true, WP.missile.dmg * me.fire, hitT ? t : null);
        scene.remove(o.m); missiles.splice(i, 1);
      }
    }
    for (let i = rockets.length - 1; i >= 0; i--) {
      const o = rockets[i]; o.u += o.sp * dt / o.L;
      const u = Math.min(1, o.u);
      _a.lerpVectors(o.a, o.b, u); _a.y += Math.sin(u * Math.PI) * o.L * 0.07;
      _b.copy(_a).sub(o.m.position).normalize(); o.m.position.copy(_a);
      if (_b.lengthSq() > 0.5) o.m.quaternion.setFromUnitVectors(_c.set(1, 0, 0), _b);
      fx.rocketTrail(_a, _b, dt, 0.8);
      if (o.u >= 1) {
        // trúng nếu điểm rơi nằm trên thân tàu HQ (đoạn mũi–lái) — tàu đổi hướng kịp thì né được
        const trung = onHull(_c.set(_a.x, boat.position.y + 1.5, _a.z), 0.6);
        boom(_a, trung ? 1.1 : 0.8, false);
        if (trung) hurtMe(16, _c.set(_a.x, boat.position.y + 3, _a.z), 0.35);
        scene.remove(o.m); rockets.splice(i, 1);
      }
    }
  }
  /** Hải tặc phóng rốc-két: bay thẳng vào chỗ tàu HQ sẽ tới (đón đầu), không tự dẫn → né được. */
  function fireRocket(f, from) {
    const d = Math.hypot(ship.pos.x - from.x, ship.pos.z - from.z), sp = 72, T = d / sp;
    const b = new THREE.Vector3(ship.pos.x + ctx.shipVel.x * T + rand(-3, 3), 0, ship.pos.z + ctx.shipVel.z * T + rand(-3, 3)); b.y = W(b.x, b.z) + 1.2;
    const m = makeMissile(false); m.position.copy(from);
    rockets.push({ m, a: from.clone(), b, L: Math.max(10, from.distanceTo(b)), u: 0, sp });
    fx.muzzle(from, _a.copy(b).sub(from).normalize(), 1.4); sfx('mis');
  }

  // ---------- Hải tặc ----------
  const H = { vesselHull: ctx.vesselHull, shadowy: ctx.shadowy };
  let foeId = 0;
  /** Thả một tàu hải tặc tại (x, z), mũi hướng về tàu HQ. */
  /** @param {string} [cargo] loại hàng (CARGO_KIND) cho tàu buôn lậu 'lau'. */
  function spawnFoe(type, x, z, cargo) {
    const passive = !!FOE[type].passive;
    const m = passive ? makeCargoShip(H, type, cargo) : makePirate(H, type); scene.add(m.g);
    const el = document.createElement('div'); el.className = 'mk foe' + (type === 'me' ? ' boss' : '') + (passive ? ' lau' : '');
    el.innerHTML = `<i class="ico"></i><span></span><div class="hpb"><u></u></div>`;
    const loot = type === 'xam' ? LOOT_OF.xam : LOOT_OF[cargo];
    paintIcon(el.querySelector('.ico'), passive ? loot : 'co-hai-tac');
    $('marks').appendChild(el);
    const f = {
      isFoe: true, id: ++foeId, type, m, g: m.g, pos: new THREE.Vector3(x, 0, z), head: Math.atan2(-(ship.pos.z - z), ship.pos.x - x), v: m.vmax * 0.6,
      hp: m.hp, hpMax: m.hp, vmax: m.vmax, d: 1e9, dead: false, sinkT: 0, gone: false, el, txt: '', orbit: Math.random() < 0.5 ? -1 : 1,
      gunT: m.guns.map(() => rand(0, 0.5)), burst: rand(0, 1), burstOn: false, rocketT: rand(1.5, 3), salvo: 0, salvoT: 0, launchT: FOE[type].launch || 0,
      slow: 0, burn: 0, bumpT: 0, flee: false, hitT: 0, wobble: rand(0, 100),
      passive, loot, ten: passive && type === 'lau' ? CARGO_KIND[cargo].ten : FOE[type].ten, cargo: type === 'lau' ? cargo : null, dumped: 0, dumpT: 1.5, oilT: 0, hid: false, hideT: 0,
    };
    foes.push(f); return f;
  }
  /** Một chỗ trống trên biển cách tàu HQ dist m, lệch hướng mũi tàu trong ±spread rad. */
  function spot(dist, spread) {
    for (let k = 0; k < 40; k++) {
      const a = ship.head + rand(-spread, spread), r = dist + rand(-60, 60);
      const x = ship.pos.x + Math.cos(a) * r, z = ship.pos.z - Math.sin(a) * r;
      if (!inIsland(x, z, 60)) return [x, z];
    }
    return [ship.pos.x + Math.cos(ship.head) * dist, ship.pos.z - Math.sin(ship.head) * dist];
  }
  const sideName = (x, z) => { const a = wrapA(Math.atan2(-(z - ship.pos.z), x - ship.pos.x) - ship.head); return Math.abs(a) < 0.6 ? 'phía trước mũi tàu' : Math.abs(a) > 2.5 ? 'phía sau lái' : a > 0 ? 'mạn trái' : 'mạn phải'; };
  /** Một đợt hải tặc, mạnh dần theo n; tối đa 6 tàu địch cùng lúc (kịch bản mục 2). */
  function spawnWave(n, dist = 650) {
    const alive = foes.filter(f => !f.dead).length, room = Math.max(0, 6 - alive);
    let nx = n === 0 ? 2 : Math.min(4, 2 + Math.floor(n / 2)), nv = n === 0 ? 0 : Math.min(3, Math.floor((n + 1) / 2));
    while (nx + nv > room && nx > 1) nx--; while (nx + nv > room && nv > 0) nv--;
    if (nx + nv === 0 || room === 0) return;
    const [cx, cz] = spot(dist, 1.5);
    for (let i = 0; i < nx + nv; i++) spawnFoe(i < nv ? 'vutrang' : 'xuong', cx + rand(-45, 45), cz + rand(-45, 45));
    ctx.toast(`Hải tặc Hắc Long: ${nx} xuồng cao tốc${nv ? ` + ${nv} tàu vũ trang` : ''} đang lao tới từ ${sideName(cx, cz)}!`, 'bad');
    if (n > 0) sfx('canh');
  }
  /** Trận cuối: tàu mẹ + 2 xuồng hộ tống; thanh máu trùm ở đỉnh màn hình. */
  function spawnBoss(dist = 620) {
    const [x, z] = spot(dist, 1.2);
    boss = spawnFoe('me', x, z);
    spawnFoe('xuong', x + 30, z + 25); spawnFoe('xuong', x - 30, z - 25);
    bossEl.hidden = false;
    ctx.toast(`Tàu mẹ Hắc Long xuất hiện ${sideName(x, z)}! Đánh chìm nó!`, 'bad');
  }
  /**
   * Điều khiển một tàu hải tặc mỗi khung hình: lượn vòng quanh tàu HQ ở bán kính riêng, né đảo, giãn cách nhau,
   * nổi theo sóng, xoay tháp súng, bắn theo loạt, phóng rốc-két, tàu mẹ thả xuồng. Chìm dần khi hết máu.
   */
  function updateFoe(f, dt, t) {
    const sp = FOE[f.type], x0 = f.pos.x, z0 = f.pos.z;
    const dx = ship.pos.x - x0, dz = ship.pos.z - z0, d = Math.hypot(dx, dz) || 1; f.d = d;
    if (f.dead) {
      f.sinkT += dt;
      if (f.sinkT < 6) fx.burn(_a.set(f.pos.x, f.g.position.y + 1.5, f.pos.z), f.type === 'me' ? 2 : 1.2, dt);
      f.v *= Math.exp(-dt * 0.8);
    } else {
      // lái: tiếp tuyến vòng tròn quanh tàu HQ + kéo về bán kính R
      const tx = dx / d, tz = dz / d;
      let ux, uz;
      if (sp.passive) {
        f.run = d < 330 || f.hp < f.hpMax;
        if (f.run && !f.camSeen && game.started) { f.camSeen = true; ctx.onSpot?.(f, 2, 8); } // tàu lậu bỏ chạy: máy quay xoay cho thấy tàu
        if (f.run) { ux = -tx; uz = -tz; f.v = Math.max(f.v, 2); } // bỏ chạy
        else { f.baseH ??= f.head; const a = f.baseH + Math.sin(t * 0.07 + f.wobble) * 0.6; ux = Math.cos(a); uz = -Math.sin(a); }
        const u = tacticPassive(f, dt, d); if (u) { ux = u[0]; uz = u[1]; }
        if (d > 1700) f.gone = true;
      } else if (f.flee || (game.over && !endlessOn)) { ux = -tx; uz = -tz; if (d > 950) f.gone = true; }
      else {
        if (!f.camSeen && d < 520 && game.started) { f.camSeen = true; ctx.onSpot?.(f, 3, 7); } // phát hiện tàu tấn công mình: máy quay xoay về phía nó
        const R = sp.R + Math.sin(t * 0.13 + f.wobble) * sp.R * 0.2, rr = clamp((d - R) / 60, -1.6, 1.6);
        ux = -tz * f.orbit + tx * rr; uz = tx * f.orbit + tz * rr;
      }
      for (const o of foes) { if (o === f || o.dead) continue; const ex = x0 - o.pos.x, ez = z0 - o.pos.z, e = Math.hypot(ex, ez); if (e < 45 && e > 0.1) { ux += ex / e * (45 - e) / 25; uz += ez / e * (45 - e) / 25; } }
      for (const tw of towers) {
        const ex = x0 - tw.grp.position.x - tw.ox, ez = z0 - tw.grp.position.z - tw.oz, e = Math.hypot(ex, ez) || 1, m = tw.R + (f.hideTw ? 22 : 70) - e;
        if (m > 0) { ux += (ex / e) * m / 28; uz += (ez / e) * m / 28; }
      }
      { const rl = repelLand(x0, z0, f.hideTw ? 40 : 110, 28); ux += rl[0]; uz += rl[1]; } // không lấn lên bờ, sân cảng trụ sở
      const want = Math.atan2(-uz, ux), dh = wrapA(want - f.head);
      f.head += clamp(dh, -sp.turn * dt, sp.turn * dt);
      const vT = f.vmax * (f.slow > 0 ? 0.45 : 1) * (Math.abs(dh) > 1.2 ? 0.75 : 1);
      f.v += (vT - f.v) * (1 - Math.exp(-dt * 0.8));
    }
    const hx = Math.cos(f.head), hz = -Math.sin(f.head);
    f.pos.x += hx * f.v * dt; f.pos.z += hz * f.v * dt;
    if (pushHull(f.pos, f.head, f.m.L, (f.m.B || 5) / 2 + 1.5)) f.v *= 0.92; // mũi/lái chạm núi, bờ kè: dời cả thân ra, không xuyên qua
    // đâm vào tàu HQ: cả hai mất máu
    const rr = f.m.L * 0.45 + 9;
    if (!f.dead && !me.dead && d < rr) {
      const nx = -dx / d, nz = -dz / d, o = rr - d;
      f.pos.x += nx * o * 0.6; f.pos.z += nz * o * 0.6; ship.pos.x -= nx * o * 0.4; ship.pos.z -= nz * o * 0.4;
      if (f.bumpT <= 0) { f.bumpT = 1.2; const rv = Math.abs(ship.v) + f.v * 0.6, dm = 5 + rv * 1.1; hurtMe(dm, _a.set(ship.pos.x - nx * 6, boat.position.y + 2, ship.pos.z - nz * 6)); hurtTarget(f, dm * 2, _b.set(f.pos.x, f.g.position.y + 2, f.pos.z), false); }
    }
    f.bumpT -= dt; f.slow -= dt; f.hitT -= dt;
    // nổi theo sóng
    const x = f.pos.x, z = f.pos.z, hl = f.m.L * 0.35, bw = f.m.B * 0.45;
    const hB = W(x + hx * hl, z + hz * hl), hS = W(x - hx * hl, z - hz * hl), hR = W(x - hz * bw, z + hx * bw), hL = W(x + hz * bw, z - hx * bw);
    const sink = f.dead ? Math.pow(f.sinkT, 1.4) * 0.55 : 0;
    f.g.position.set(x, (hB + hS + hR + hL) / 4 - (f.type === 'me' ? 0.35 : 0.15) - sink, z);
    f.g.rotation.set(-Math.atan2(hR - hL, bw * 2) * 0.7 + (f.dead ? Math.min(0.5, f.sinkT * 0.07) : 0), f.head, Math.atan2(hB - hS, hl * 2) * 0.8 + (f.v > 8 ? 0.05 : 0) - (f.dead ? Math.min(0.35, f.sinkT * 0.05) : 0));
    f.g.updateMatrixWorld(true);
    if (f.dead) { if (f.sinkT > 9) f.gone = true; return; }
    // vệt bọt, cờ bay
    if (d < 800 && f.v > 2) {
      const k = 50 * Math.min(1, f.v / 10) * dt;
      for (let n = k; n > 0; n -= 1) if (n >= 1 || Math.random() < n) {
        const bx = x - hx * f.m.L * 0.48, bz = z - hz * f.m.L * 0.48;
        ctx.emitW(bx + rand(-1, 1), f.g.position.y + 0.1, bz + rand(-1, 1), -hx * 1.5, 0.4 + Math.random() * 1.4, -hz * 1.5, 2 + Math.random() * 2, 0.5 + Math.random() * 0.6 * (f.m.B / 4));
        if (f.v > 7) { const s = Math.random() < 0.5 ? -1 : 1, fx_ = x + hx * f.m.L * 0.38, fz_ = z + hz * f.m.L * 0.38; ctx.emitW(fx_ - hz * s * f.m.B * 0.5, f.g.position.y + 0.2, fz_ + hx * s * f.m.B * 0.5, -hz * s * 2.6, 1 + Math.random() * 2, hx * s * 2.6, 0.7, 0.4); }
      }
    }
    if (d < 420) waveFlag(f.m.flag, t, 1 + f.v / 10);
    if (f.m.anim && d < 360) f.m.anim(t, dt, !!f.run);
    // khói/lửa khi hỏng nặng
    const hpF = f.hp / f.hpMax;
    if (hpF < 0.4) fx.blackSmoke(_a.set(x, f.g.position.y + 2.5, z), f.type === 'me' ? 1.6 : 1, dt, hx * f.v, hz * f.v);
    if (f.burn > 0) { f.burn -= dt; fx.burn(_a.set(x + rand(-1, 1), f.g.position.y + 1.6, z + rand(-1, 1)), f.type === 'me' ? 1.6 : 1, dt, hx * f.v, hz * f.v); hurtFoe(f, 4 * dt); if (f.dead) return; }
    // tháp súng quay theo tàu HQ
    const angW = Math.atan2(-dz, dx);
    for (const gn of f.m.guns) gn.yaw.rotation.y += (wrapA(angW - f.head - gn.yaw.rotation.y)) * (1 - Math.exp(-dt * 4));
    if (me.dead || f.flee || (game.over && !endlessOn) || !game.started || !sp.gun) return;
    // súng máy: bắn theo loạt
    f.burst -= dt; if (f.burst <= 0) {
      f.burstOn = !f.burstOn; f.burst = f.burstOn ? sp.gun.on : sp.gun.off;
      // đầu mỗi loạt: có xuồng hộ tống trong tầm, gần hơn tàu HQ (hoặc 35 % ngẫu nhiên) thì loạt này nhắm xuồng
      f.tE = null;
      if (f.burstOn) for (const e of esc.list) { if (e.down) continue; const de = Math.hypot(e.pos.x - x, e.pos.z - z); if (de < sp.gun.range && (de < d || Math.random() < 0.35)) { f.tE = e; break; } }
    }
    const dAim = f.tE && !f.tE.down ? Math.hypot(f.tE.pos.x - x, f.tE.pos.z - z) : d;
    if (f.burstOn && dAim < sp.gun.range) {
      f.m.guns.forEach((gn, i) => {
        f.gunT[i] -= dt;
        while (f.gunT[i] <= 0) {
          f.gunT[i] += 1 / sp.gun.rate;
          const p0 = gn.yaw.localToWorld(gn.muzzle.clone());
          const acc = sp.gun.acc * (me.smokeT > 0 ? 0.25 : 1) * (1 - 0.35 * d / sp.gun.range) * (1 - Math.min(0.35, Math.abs(ship.v) / 40));
          const dir = f.tE && !f.tE.down ? shootEsc(p0, f.tE, sp.gun.acc * 0.8, 380, sp.gun.dmg, [3.2, 0.7, 0.4]) : shoot(p0, null, acc, 380, sp.gun.dmg, [3.2, 0.7, 0.4], 0.03);
          fx.muzzle(p0, dir, f.type === 'xuong' ? 0.8 : 1); sfx('foe', volAt(d));
        }
      });
    }
    // rốc-két
    if (sp.rocket) {
      f.rocketT -= dt;
      if (f.rocketT <= 0 && d < sp.rocket.range && d > 40) { f.rocketT = sp.rocket.every; f.salvo = sp.rocket.n; f.salvoT = 0; }
      if (f.salvo > 0) { f.salvoT -= dt; if (f.salvoT <= 0) { f.salvo--; f.salvoT = 0.28; const pd = f.m.pods[f.salvo % f.m.pods.length]; fireRocket(f, f.g.localToWorld(pd.clone())); } }
    }
    // tàu mẹ thả xuồng hộ tống
    if (sp.launch) { f.launchT -= dt; if (f.launchT <= 0) { f.launchT = sp.launch; if (foes.filter(o => !o.dead).length < 6) { spawnFoe('xuong', x - hx * 22, z - hz * 22); ctx.toast('Tàu mẹ Hắc Long thả thêm một xuồng cướp!', 'bad'); } } }
  }

  // ---------- Vũ khí tàu HQ ----------
  let smgT = 0, mgT = 0, nuocT = 0, soldier = 0;
  /** Góc xoay cục bộ (trên tàu HQ) của một bộ phận đặt tại (lx, lz) để chĩa vào điểm thế giới p. */
  const localYaw = (p, lx, lz) => { boat.worldToLocal(_c.copy(p)); return Math.atan2(-(_c.z - lz), _c.x - lx); };
  function updateMyGuns(dt) {
    const firing = me.firing && !me.dead && game.started;
    // tiểu liên: ba chiến sĩ thay nhau bắn
    const tS = me.wp.smg ? pick(rng('smg')) : null;
    ctx.sailors.forEach(s => { s.userData.aim = tS ? 1 : 0; const want = tS ? localYaw(_a.set(tS.pos.x, tS.g.position.y + 1, tS.pos.z), s.position.x, s.position.z) : s.userData.ry0; s.rotation.y += wrapA(want - s.rotation.y) * (1 - Math.exp(-dt * 8)); });
    if (firing && tS) {
      smgT -= dt;
      while (smgT <= 0) {
        smgT += 1 / (WP.smg.rate * (1 + 0.25 * (me.wp.smg - 1)));
        const s = ctx.sailors[soldier++ % ctx.sailors.length]; s.updateMatrixWorld(true);
        const p0 = (s.userData.rifle ? s.userData.rifle.localToWorld(_b.set(0.64, 0.01, 0)) : s.localToWorld(_b.set(0.85, 1.34, -0.06))).clone(); // đầu nòng thật (súng giật theo người)
        const dir = shoot(p0, tS, WP.smg.acc, WP.smg.speed, WP.smg.dmg * me.fire * (1 + 0.5 * (me.wp.smg - 1)), [3.2, 2.6, 1.2]);
        fx.muzzle(p0, dir, 0.45); sfx('smg'); s.userData.kick = 1;
      }
    } else smgT = Math.max(smgT, 0);
    // súng máy
    const tM = me.wp.mg ? pick(rng('mg')) : null;
    if (me.wp.mg) {
      const want = tM ? localYaw(_a.set(tM.pos.x, tM.g.position.y + 1, tM.pos.z), mgBase.position.x, 0) : 0;
      mgYaw.rotation.y += wrapA(want - mgYaw.rotation.y) * (1 - Math.exp(-dt * 6));
      if (firing && tM && me.ammo > 0) {
        mgT -= dt;
        while (mgT <= 0 && me.ammo > 0) {
          mgT += 1 / WP.mg.rate; me.ammo--;
          mgYaw.updateMatrixWorld(true); const p0 = mgYaw.localToWorld(mgMuz.clone());
          const dir = shoot(p0, tM, WP.mg.acc, WP.mg.speed, WP.mg.dmg * me.fire * (1 + 0.35 * (me.wp.mg - 1)), [4, 2.6, 0.9]);
          fx.muzzle(p0, dir, 1.1); sfx('mg'); cam.shake = Math.max(cam.shake, 0.06);
          if (me.ammo === 0) ctx.toast('Súng máy hết đạn! Vớt thùng "Hộp đạn".', 'bad');
        }
      } else mgT = Math.max(mgT, 0);
    }
    // pháo nước: tia nước bay theo đường đạn đạo, làm chậm, dập lửa, hạ máy tàu lậu
    if (me.wp.water) {
      const range = rng('water'), tW = pick(range);
      const self = !tW && me.burning > 0;
      const want = tW ? localYaw(_a.set(tW.pos.x, 0, tW.pos.z), wBase.position.x, 0) : self ? Math.PI : 0;
      wYaw.rotation.y += wrapA(want - wYaw.rotation.y) * (1 - Math.exp(-dt * 5));
      if (firing && (tW || self)) {
        wPitch.updateMatrixWorld(true); const p0 = wPitch.localToWorld(wMuz.clone());
        const tp = tW ? _a.set(tW.pos.x, tW.g.position.y + 1.5, tW.pos.z) : boat.localToWorld(_a.set(-3, 3.5, 0));
        const hx = tp.x - p0.x, hz = tp.z - p0.z, hd = Math.hypot(hx, hz) || 1, vh = 34, T = hd / vh, vy = (tp.y - p0.y + 4.9 * T * T) / T;
        let n = 120 * dt * (isMobile ? 0.6 : 1);
        for (; n > 0; n -= 1) if (n >= 1 || Math.random() < n) ctx.emitW(p0.x, p0.y, p0.z, hx / hd * vh * rand(0.95, 1.05) + ctx.shipVel.x, vy * rand(0.95, 1.05), hz / hd * vh * rand(0.95, 1.05) + ctx.shipVel.z, T + rand(0.2, 0.6), rand(0.3, 0.6));
        nuocT -= dt; if (nuocT <= 0) { nuocT = 0.25; sfx('nuoc'); }
        if (tW && T < 4) {
          const dps = (tW.isFoe ? 4 : 10) * me.fire * (1 + 0.4 * (me.wp.water - 1));
          if (tW.isFoe) { tW.slow = 1.2; tW.burn = 0; hurtFoe(tW, dps * dt); me.dealt += dps * dt; }
          else hurtLau(tW, dps * dt);
        }
        if (me.burning > 0) me.burning = Math.max(0, me.burning - dt * (self ? 6 : 2));
      }
    }
    misCd -= dt;
  }
  /** Tàu lậu đang bỏ chạy bắn trả bằng súng trường trong 150 m (từ chương 2). */
  function updateLau(dt) {
    for (const s of vessels) {
      if (s.hp !== undefined && s.hp < s.hpMax * 0.5 && s.d < 900) fx.blackSmoke(_a.set(s.pos.x, s.g.position.y + 2.2, s.pos.z), 0.7, dt, Math.cos(s.head) * s.v, -Math.sin(s.head) * s.v);
      if (chap < 2 || !s.lau || s.state !== 'chay' || s.d > 150 || me.dead || !game.started || game.over) continue;
      s.gunT = (s.gunT ?? rand(0, 1)) - dt;
      if (s.gunT <= 0) {
        s.gunT = rand(0.35, 0.8);
        const p0 = _b.set(s.pos.x - Math.cos(s.head) * 2, s.g.position.y + 2.2, s.pos.z + Math.sin(s.head) * 2).clone();
        const dir = shoot(p0, null, 0.3 * (me.smokeT > 0 ? 0.25 : 1), 360, 1.5, [3, 1.6, 0.6]);
        fx.muzzle(p0, dir, 0.4); sfx('foe', volAt(s.d) * 0.7);
      }
    }
  }

  // ---------- Nhãn, khung ngắm, thanh máu trùm, viền màn hình ----------
  function updateUi(dt, t) {
    const Wd = innerWidth, Hd = innerHeight;
    const mr = maxRange(), tg = mr && !me.dead && game.started ? pick(mr) : null; // mục tiêu đang khoá
    for (const f of foes) {
      const el = f.el;
      if (f.dead || f.d > 1200 || f.hid) { el.style.display = 'none'; continue; }
      _a.set(f.pos.x, f.g.position.y + (f.type === 'me' ? 15 : f.type === 'vutrang' ? 10 : 6.5), f.pos.z).project(camera);
      if (_a.z > 1 || Math.abs(_a.x) > 1.05 || Math.abs(_a.y) > 1.05) { el.style.display = 'none'; continue; }
      const txt = `${f.ten} · ${Math.round(f.d)} m`;
      if (txt !== f.txt) { f.txt = txt; el.querySelector('span').textContent = txt; }
      el.querySelector('u').style.width = (clamp(f.hp / f.hpMax, 0, 1) * 100).toFixed(1) + '%';
      el.style.display = ''; el.classList.toggle('hit', f.hitT > 0);
      const hw = (el.offsetWidth || 20) / 2 + 4, sx = clamp((_a.x * 0.5 + 0.5) * Wd, hw, Wd - hw); // kẹp nhãn trong màn hình
      el.style.transform = `translate(${sx | 0}px,${((-_a.y * 0.5 + 0.5) * Hd) | 0}px) translate(-50%,-100%)`;
      datNhan(el, f.d, f === tg, '#ff3b30'); // xa thì thu thành biểu tượng nhỏ (src/nhan.js)
    }
    // khung ngắm đỏ trên mục tiêu chính
    if (tg) {
      _a.set(tg.pos.x, tg.g.position.y + 2, tg.pos.z).project(camera);
      if (_a.z < 1) {
        const sz = clamp(2600 / Math.max(tg.d, 20), 34, 110) * (tg.isFoe && tg.type === 'me' ? 1.6 : 1);
        aim.style.display = ''; aim.style.width = aim.style.height = sz + 'px';
        aim.style.transform = `translate(${((_a.x * 0.5 + 0.5) * Wd) | 0}px,${((-_a.y * 0.5 + 0.5) * Hd) | 0}px) translate(-50%,-50%) rotate(${(Math.sin(t * 2) * 6).toFixed(1)}deg)`;
        aim.classList.toggle('fire', me.firing);
        aim.querySelector('b').textContent = `${Math.round(tg.d)} m`;
      } else aim.style.display = 'none';
    } else aim.style.display = 'none';
    fireBtn.classList.toggle('ready', !!tg); fireBtn.classList.toggle('down', me.firing);
    if (boss) { bossEl.querySelector('u').style.width = (clamp(boss.hp / boss.hpMax, 0, 1) * 100).toFixed(1) + '%'; bossEl.querySelector('span').textContent = `${Math.max(0, Math.ceil(boss.hp))}/${boss.hpMax} · ${Math.round(boss.d)} m`; }
    // viền đỏ khi trúng đạn / máu thấp, cam khi cháy, trắng mờ khi bất tử
    me.flash *= Math.exp(-dt * 3.2);
    const low = me.dead ? 0 : clamp(1 - me.hp / (me.hpMax * 0.3), 0, 1) * (0.55 + 0.45 * Math.sin(t * 6));
    vig.r.style.opacity = Math.min(1, me.flash + low * 0.7).toFixed(3);
    vig.o.style.opacity = me.burning > 0 ? (0.55 + 0.35 * Math.sin(t * 9)).toFixed(3) : 0;
    vig.w.style.opacity = me.inv > 0 ? (0.35 + 0.25 * Math.sin(t * 12)).toFixed(3) : 0;
    $('cdItems').querySelector('[data-k="ext"]').classList.toggle('blink', me.burning > 0 && me.items.ext > 0);
    if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) banner.classList.remove('in'); }
  }

  // ---------- Vòng cập nhật chính ----------
  const firePts = [new THREE.Vector3(-1.5, 3.45, 0.8), new THREE.Vector3(5.2, ctx.deckY(5.2) + 0.1, -0.4), new THREE.Vector3(-7, ctx.deckY(-7) + 0.1, 0.5)];
  /**
   * Một nhịp hải chiến mỗi khung hình (gọi sau gameTick của main.js, trước khi dựng hình).
   * @param {number} dt giây. @param {number} now giờ thực (giây). @param {number} t thời gian trò chơi (giây).
   */
  function update(dt, now, t) {
    // Vật phẩm "Bộ điều khiển hoả lực tự động" (lệnh HT 06/12/2026 "Thêm item tự động bắn khi gần địch"): có địch trong tầm
    // súng (tiểu liên, súng máy, pháo nước — không tự phóng tên lửa) thì tự bóp cò. Chỉ nhắm hải tặc và tàu lậu ĐANG bỏ chạy;
    // tàu lậu chưa chạy, tàu dân sự không bị tự bắn.
    let autoT = null;
    if (me.autoFire && !me.dead && game.started) {
      const gr = Math.max(me.wp.smg ? rng('smg') : 0, me.wp.mg && me.ammo > 0 ? rng('mg') : 0, me.wp.water ? rng('water') : 0);
      if (gr > 0) { autoT = pick(gr); if (autoT && autoT.isFoe && (autoT.hid || (autoT.passive && !autoT.run))) autoT = null; }
    }
    if (!!autoT !== me.autoOn) { me.autoOn = !!autoT; fireBtn.classList.toggle('auto', me.autoOn); }
    if (fireBtn.dataset.auto !== String(me.autoFire)) { fireBtn.dataset.auto = String(me.autoFire); fireBtn.querySelector('em').textContent = me.autoFire ? 'TỰ ĐỘNG' : 'F'; }
    me.firing = !!((keys.KeyF || me.btnFire || AUTO || autoT) && game.started); // AUTO: ?tudong=1 chỉ dùng khi chơi thử tự động
    // chương
    if (game.started && !game.over) {
      const el = now - game.t0;
      if (chap === 1 && (game.caught >= 1 || el > 180)) setChap(2);
      if (chap === 2 && (game.caught >= 2 || el > 330)) setChap(3);
      if (chap === 3 && game.caught >= 3) setChap(4);
      if (chap === 3 || chap === 5) {
        waveT -= dt;
        if (waveT <= 0) {
          waveN++;
          waveT = chap === 5 ? Math.max(32, 60 - waveN * 2) : 70;
          if (chap === 5 && waveN % 5 === 0 && !boss) { bossN++; spawnBoss(650); ctx.toast(`Đợt ${waveN}: tàu mẹ Hắc Long thứ ${bossN} kéo tới!`, 'bad'); }
          else spawnWave(waveN);
          if (chap === 5) showBanner(`ĐỢT ${waveN}`, waveN % 5 === 0 ? 'Tàu mẹ Hắc Long' : 'Hải tặc Hắc Long', mode === 'votan' ? `Còn ${lives} mạng · kỷ lục ${best().dot} đợt` : 'Các đợt hải tặc mạnh dần. Giữ vững vùng biển!', true);
        }
      }
    }
    // sửa tàu tại cầu cảng trụ sở (lệnh HT 05/12/2026): vào trong 46 m, chạy chậm dưới 6 m/s → hồi đầy thân tàu trong ~3 giây, dập cháy
    if (game.started && !me.dead && ctx.baseDist && ctx.baseDist() < 46 && Math.abs(ship.v) < 6) {
      if (me.hp < me.hpMax - 0.5 || me.burning > 0) {
        if (!me.healing) { me.healing = true; ctx.toast('Cập cầu cảng trụ sở: tổ kỹ thuật đang sửa tàu…', 'info'); }
        me.burning = 0; me.hp = Math.min(me.hpMax, me.hp + me.hpMax * 0.34 * dt); hudDirty = true;
        if (me.hp >= me.hpMax - 0.5) { me.hp = me.hpMax; me.healing = false; ctx.toast('Đã sửa đầy thân tàu. Ra khơi!', 'good'); sfx('nhat', 0); }
      }
    } else if (me.healing) me.healing = false;
    // thân tàu yếu: nhắc về trụ sở (nhiều nhất 45 giây một lần)
    if (game.started && !me.dead && me.hp < me.hpMax * 0.3 && ctx.baseDist && ctx.baseDist() > 120 && t - (me.hintT || -99) > 45) { me.hintT = t; ctx.toast('Thân tàu yếu! Về cầu cảng trụ sở (⌂ trên radar, hải đồ) để sửa đầy.', 'bad'); }
    // tàu HQ: cháy, khói, bất tử, chìm
    if (!me.dead) {
      if (me.burning > 0) {
        me.burning -= dt; me.hp -= 2.5 * dt;
        if (me.burning <= 0) ctx.toast('Thuỷ thủ đã dập được đám cháy.', 'info');
        for (let i = 0; i < 2; i++) fx.burn(boat.localToWorld(_a.copy(firePts[i])), 1.1, dt, ctx.shipVel.x, ctx.shipVel.z);
        if (me.hp <= 0) die();
      } else if (me.hp < me.hpMax * 0.4) fx.blackSmoke(boat.localToWorld(_a.copy(firePts[0])), 1.1, dt, ctx.shipVel.x, ctx.shipVel.z);
      me.fireproof -= dt; me.smokeT -= dt;
      if (me.smokeT > 0) fx.whiteScreen(ship.pos, dt);
      if (me.inv > 0) { me.inv -= dt; boat.visible = me.inv <= 0 || Math.sin(t * 30) > -0.3; }
    } else {
      me.deadT += dt;
      ship.throttle = 0; ship.v *= Math.exp(-dt * 1.2);
      boat.position.y -= Math.min(6.5, Math.pow(me.deadT, 1.5) * 0.45);
      boat.rotation.x += Math.min(0.32, me.deadT * 0.06); boat.rotation.z -= Math.min(0.2, me.deadT * 0.03);
      if (me.deadT < 9) for (let i = 0; i < 3; i++) fx.burn(boat.localToWorld(_a.copy(firePts[i])), 1.5, dt);
      boat.updateMatrixWorld();
      if (me.deadT > 3.2 && !me.deadShown) { me.deadShown = true; showDead(); }
    }
    // hải tặc
    for (let i = foes.length - 1; i >= 0; i--) {
      const f = foes[i]; updateFoe(f, dt, t);
      if (f.gone) { scene.remove(f.g); f.el.remove(); f.g.traverse(o => { if (o.isMesh && o.geometry) o.geometry.dispose(); }); foes.splice(i, 1); if (f === boss) { boss = null; bossEl.hidden = true; } }
    }
    updateLau(dt);
    updatePassive(dt);
    updateHazards(dt);
    esc.update(dt, t);
    updateMyGuns(dt);
    updateBullets(dt);
    updateMissiles(dt);
    vp.update(dt, t);
    fx.update(dt, ctx.renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))));
    // nhạc chuyển giọng "đuổi" khi hải tặc trong 600 m
    if (!game.over && foes.some(f => !f.dead && !f.passive && f.d < 600)) game.mood = 'duoi';
    // Hòn Gà Chọi: lần đầu đi qua trong 250 m
    if (ctx.gaChoi && !gaSeen && game.started && Math.hypot(ship.pos.x - ctx.gaChoi.position.x, ship.pos.z - ctx.gaChoi.position.z) < 250) {
      gaSeen = true; ctx.toast('Hòn Gà Chọi — biểu tượng của vịnh Hạ Long, Di sản thiên nhiên thế giới.', 'info');
    }
    updateHud(dt); updateUi(dt, t);
  }

  // ---------- Tàu lậu biết đối phó (HT duyệt "làm hết" 05/12/2026, mục 2) ----------
  // - tàu gỗ lậu bị đuổi gắt (< 280 m) vứt từng cây gỗ xuống biển cho nhẹ, chạy nhanh dần; gỗ trôi là chướng ngại: đâm vào mất máu, tụt tốc;
  // - tàu xăng dầu trúng đạn thì rò dầu thành vệt loang sau lái; đang cháy hoặc hỏng nặng thì vệt dầu bốc cháy, chạy qua là bén lửa;
  // - xuồng hàng điện tử lậu chạy tới đảo đá gần nhất, nấp sau đảo: khuất tầm nhìn thì mất dấu trên ra-đa, nhãn, khung ngắm.
  const hzLogs = [], hzOil = [];
  let hzToast = {};
  const tip = (k, msg) => { if (!hzToast[k]) { hzToast[k] = 1; ctx.toast(msg, 'bad'); } };
  /** Khoảng cách từ điểm (px,pz) tới đoạn thẳng (ax,az)–(bx,bz). */
  const segD = (px, pz, ax, az, bx, bz) => { const vx = bx - ax, vz = bz - az, l2 = vx * vx + vz * vz || 1, u = clamp(((px - ax) * vx + (pz - az) * vz) / l2, 0, 1); return Math.hypot(px - ax - vx * u, pz - az - vz * u); };
  /**
   * Chiến thuật riêng của từng loại tàu lậu khi đang bị đuổi. Gọi trong updateFoe với tàu passive.
   * @returns {number[]|null} hướng lái mới [ux, uz] (xuồng trốn đảo) hoặc null để giữ hướng bỏ chạy thường.
   */
  function tacticPassive(f, dt, d) {
    if (f.cargo === 'go' && f.run && d < 280 && f.m.logs.length) {
      f.dumpT -= dt;
      if (f.dumpT <= 0) { f.dumpT = rand(2.6, 4); dumpLog(f); }
    }
    if (f.cargo === 'xang' && f.hp < f.hpMax * 0.85) {
      f.oilT -= dt;
      if (f.oilT <= 0) { f.oilT = 0.8; const hx = Math.cos(f.head), hz = -Math.sin(f.head); addOil(f.pos.x - hx * f.m.L * 0.55, f.pos.z - hz * f.m.L * 0.55, rand(4, 6.5), f.burn > 0 || f.hp < f.hpMax * 0.45); }
    }
    if (f.cargo === 'dientu') {
      // khuất sau đảo: đường ngắm tàu HQ → xuồng cắt qua thân đảo
      f.hornT = (f.hornT || 0) - dt;
      f.hid = !f.dead && d > 60 && !(f.hornT > 0) && towers.some(tw => segD(tw.grp.position.x + tw.ox, tw.grp.position.z + tw.oz, ship.pos.x, ship.pos.z, f.pos.x, f.pos.z) < tw.R * 0.8);
      if (f.hid) { f.hideT += dt; tip('nap', 'Xuồng điện tử lậu nấp sau đảo đá — mất dấu trên ra-đa! Vòng qua đảo để tìm.'); }
      if (f.run && !f.hideTw && f.hideT < 40) {
        let best = null, bd = 750; for (const tw of towers) { const e = Math.hypot(tw.grp.position.x + tw.ox - f.pos.x, tw.grp.position.z + tw.oz - f.pos.z); if (e < bd) { bd = e; best = tw; } }
        f.hideTw = best;
      }
      if (f.hideTw && f.hideT < 40) {
        const tw = f.hideTw, cx = tw.grp.position.x + tw.ox, cz = tw.grp.position.z + tw.oz;
        let ax = cx - ship.pos.x, az = cz - ship.pos.z; const al = Math.hypot(ax, az) || 1;
        const gx = cx + ax / al * (tw.R + 30), gz = cz + az / al * (tw.R + 30), ex = gx - f.pos.x, ez = gz - f.pos.z, e = Math.hypot(ex, ez) || 1;
        if (e < 18) f.v *= Math.exp(-dt * 1.5);
        return [ex / e, ez / e];
      }
      if (f.hideT >= 40) f.hideTw = null; // nấp lâu không ai tìm → bỏ đi
    }
    return null;
  }
  const LOG_LEN = 6;
  /** Tàu gỗ vứt cây gỗ trên cùng xuống mạn: tách khỏi tàu thành vật trôi, tàu nhẹ đi chạy nhanh hơn. */
  function dumpLog(f) {
    const lg = f.m.logs.shift(); if (!lg) return;
    scene.attach(lg); f.dumped++; f.vmax = Math.min(f.m.vmax * 1.45, f.vmax * 1.05);
    const hx = Math.cos(f.head), hz = -Math.sin(f.head), side = Math.random() < 0.5 ? -1 : 1;
    const o = { o: lg, x: lg.position.x, z: lg.position.z, yaw: f.head + rand(-0.5, 0.5), vx: hz * side * -3.5 + hx * f.v * 0.3, vz: -hx * side * -3.5 + hz * f.v * 0.3, life: 75, hitT: 0, spin: rand(-0.4, 0.4) };
    o.o.rotation.set(0, o.yaw, 0); hzLogs.push(o);
    fx.splash(_a.set(o.x, W(o.x, o.z), o.z), 1.3); sfx('nuoc', volAt(f.d) * 0.5);
    tip('go', 'Tàu gỗ lậu vứt hàng xuống biển để chạy cho nhanh — tránh gỗ trôi! (Tẩu tán, vứt bỏ hàng để trốn kiểm soát: phạt 40–60 triệu đồng với tổ chức — điểm d khoản 5 Điều 14 NĐ 169/2026)');
  }
  /** Thêm một vệt dầu loang (r: bán kính đầy đủ, m; burning: đang cháy). Tối đa 28 vệt, vệt cũ nhất bị thay. */
  const OIL_G = new THREE.PlaneGeometry(2, 2, 6, 6); OIL_G.rotateX(-Math.PI / 2);
  const oilTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(14,12,10,.92)'); gr.addColorStop(0.55, 'rgba(22,18,16,.8)'); gr.addColorStop(0.8, 'rgba(70,40,90,.45)'); gr.addColorStop(0.9, 'rgba(40,110,120,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  function addOil(x, z, r, burning) {
    if (hzOil.length >= 28) { const old = hzOil.shift(); scene.remove(old.m); old.m.geometry.dispose(); old.m.material.dispose(); }
    const m = new THREE.Mesh(OIL_G.clone(), new THREE.MeshStandardMaterial({ map: oilTex, transparent: true, depthWrite: false, roughness: 0.05, metalness: 0.6, polygonOffset: true, polygonOffsetFactor: -4 }));
    m.renderOrder = 2; m.frustumCulled = false; m.position.set(x, 0, z); m.rotation.y = rand(0, 6); scene.add(m);
    hzOil.push({ m, x, z, r: r * 0.35, rMax: r, life: 50, burn: burning ? rand(16, 24) : 0, base: OIL_G.attributes.position.array.slice() });
  }
  /** Cập nhật gỗ trôi (trôi, nổi theo sóng, va chạm tàu HQ) và vệt dầu (loang rộng, phủ theo sóng, cháy, bén lửa tàu HQ). */
  function updateHazards(dt) {
    for (let i = hzLogs.length - 1; i >= 0; i--) {
      const o = hzLogs[i]; o.life -= dt; o.hitT -= dt;
      o.vx *= Math.exp(-dt * 0.6); o.vz *= Math.exp(-dt * 0.6); o.x += o.vx * dt; o.z += o.vz * dt; o.yaw += o.spin * dt * 0.2;
      const sink = o.life < 3 ? (3 - o.life) * 0.4 : 0;
      o.o.position.set(o.x, W(o.x, o.z) - 0.05 - sink, o.z); o.o.rotation.set(Math.sin(o.life * 1.3) * 0.08, o.yaw, Math.sin(o.life * 0.9) * 0.05);
      const dx = Math.cos(o.yaw) * LOG_LEN / 2, dz = -Math.sin(o.yaw) * LOG_LEN / 2;
      if (o.hitT <= 0 && !me.dead && segD(ship.pos.x, ship.pos.z, o.x - dx, o.z - dz, o.x + dx, o.z + dz) < 4.2) {
        o.hitT = 2; const sp = Math.abs(ship.v);
        if (sp > 2.5) { hurtMe(3 + sp * 0.6, _a.set(o.x, W(o.x, o.z) + 1, o.z)); ship.v *= 0.45; tip('dam', 'Tàu HQ đâm phải gỗ trôi! Giảm tốc khi đi qua bãi gỗ.'); }
        const nx = o.x - ship.pos.x, nz = o.z - ship.pos.z, nl = Math.hypot(nx, nz) || 1; o.vx += nx / nl * 3; o.vz += nz / nl * 3; o.spin = rand(-2, 2);
      }
      if (o.life <= 0) { scene.remove(o.o); hzLogs.splice(i, 1); }
    }
    for (let i = hzOil.length - 1; i >= 0; i--) {
      const s = hzOil[i]; s.life -= dt; s.r += (s.rMax - s.r) * (1 - Math.exp(-dt * 0.5));
      const dd = Math.hypot(s.x - ship.pos.x, s.z - ship.pos.z);
      if (dd < 450) {
        const p = s.m.geometry.attributes.position, b = s.base, c = Math.cos(s.m.rotation.y), sn = Math.sin(s.m.rotation.y);
        for (let k = 0; k < p.count; k++) { const lx = b[k * 3] * s.r, lz = b[k * 3 + 2] * s.r; p.setXYZ(k, lx, W(s.x + lx * c + lz * sn, s.z - lx * sn + lz * c) + 0.09, lz); }
        p.needsUpdate = true;
      }
      s.m.material.opacity = clamp(s.life / 8, 0, 1);
      if (s.burn > 0) {
        s.burn -= dt;
        if (dd < 600) for (let k = 0; k < 2; k++) { const a = rand(0, 6.28), rr = Math.sqrt(Math.random()) * s.r * 0.7; fx.burn(_a.set(s.x + Math.cos(a) * rr, W(s.x, s.z) + 0.4, s.z + Math.sin(a) * rr), 0.9, dt); }
        if (dd < s.r * 0.85 + 3 && !me.dead && me.fireproof <= 0 && me.burning <= 0) { ignite(); tip('dau', 'Chạy qua vệt dầu đang cháy — tàu HQ bén lửa!'); }
      }
      if (s.life <= 0) { scene.remove(s.m); s.m.geometry.dispose(); s.m.material.dispose(); hzOil.splice(i, 1); }
    }
  }

  // ---------- Khoang tang vật, nâng cấp sao, xuồng hộ tống (lệnh HT 05/12/2026; khoang.js, xuong-ho-tong.js) ----------
  /**
   * Áp hiệu quả nâng cấp sao vào tàu HQ (gọi khi mua, và lúc bắt đầu trận với số sao đã lưu).
   * @param {string} id hạng mục (khoang.js NANG_CAP). @param {number} from sao cũ. @param {number} to sao mới.
   */
  function applyStar(id, from, to) {
    const n = to - from; if (!n) return;
    if (id === 'than-tau') { me.hpMax += 30 * n; me.hp = Math.min(me.hpMax, me.hp + 30 * n); }
    else if (id === 'giap') me.armor = Math.min(0.78, me.armor + 0.06 * n);
    else if (id === 'hoa-luc') me.fire += 0.15 * n;
    else if (id === 'dong-co') me.spd = Math.min(1.85, me.spd + 0.06 * n);
    else if (id === 'sung-may') { me.wp.mg = Math.max(me.wp.mg, to); me.ammo += 200 * n; }
    else if (id === 'xuong') esc.setLevel(to);
    showGuns(); hudDirty = true;
  }
  const kh = createKhoang({ toast: ctx.toast, sfx, onStar: applyStar });
  const esc = createEscorts({
    scene, ship, boat, H, W, foes, vessels, towers, fx, sfx, shoot, emitW: ctx.emitW, inspect: (s, auto) => ctx.inspect(s, auto), toast: ctx.toast, camera, marks: $('marks'),
    fire: () => me.fire, started: () => game.started && !me.dead && !(game.over && !endlessOn),
  });
  let passT = 6;
  /** Giữ 2 (cốt truyện) hoặc 3 (vô tận) tàu không vũ trang lảng vảng cách 520–820 m: tàu chở than/gỗ/xăng dầu/thuốc lá/hàng điện tử lậu, tàu cá xâm phạm. */
  function updatePassive(dt) {
    if (!game.started || (game.over && !endlessOn) || me.dead) return;
    passT -= dt; if (passT > 0) return; passT = 18;
    if (foes.filter(f => f.passive && !f.dead).length >= (mode === 'votan' ? 3 : 2)) return;
    const [x, z] = spot(rand(520, 820), Math.PI);
    if (Math.random() < 0.3) spawnFoe('xam', x, z);
    else spawnFoe('lau', x, z, ['than', 'go', 'xang', 'thuoc', 'dientu'][Math.floor(Math.random() * 5)]);
  }

  /** Bắt đầu chuyến tuần tra: Chương 1, ba thùng trước mũi; áp tham số kiểm thử ?thu ?haitac ?trum. */
  /** @param {'truyen'|'votan'} [m] chế độ chơi chọn ở màn bắt đầu. */
  function start(m = 'truyen') {
    mode = m;
    for (const id of Object.keys(kh.stars)) applyStar(id, 0, kh.stars[id]); // nâng cấp sao đã mua ở các lần chơi trước
    kh.show();
    if (mode === 'votan') { endlessOn = true; vp.chapterOne(); setChap(5); waveT = 30; showBanner('VÔ TẬN', 'Tàn quân Hắc Long', `3 mạng · kỷ lục ${best().dot} đợt · ${best().diem} điểm`, true); return; }
    setChap(1); vp.chapterOne();
    const Q = ctx.QS;
    if (Q.get('thu') === '1') {
      Object.assign(me.wp, { smg: 2, mg: 2, water: 1, missile: true }); me.ammo = 800; me.missiles = 12; me.items = { ext: 3, rep: 3, smoke: 3 }; me.radar = true;
      // giống người chơi giữa trận (đã vớt vài thùng giáp/thân tàu) để thử được trận trùm
      me.armor = 0.3; me.hpMax = me.hp = me.hpShow = 150;
      showGuns(); hudDirty = true;
    }
    if (Q.get('haitac') === '1') { chap = 3; waveN = 1; waveT = 70; spawnWave(1, 320); }
    if (Q.get('trum') === '1') { chap = 4; spawnBoss(420); }
  }
  /** "Lái tiếp" sau khi thắng: chơi vô tận, các đợt hải tặc mạnh dần. */
  function endless() { if (chap < 4.5) return; endlessOn = true; game.over = false; setChap(5); }

  return {
    me, foes, fx, vp, update, start, endless, mode: () => mode,
    /** Vẽ hải tặc (tam giác đỏ) và thùng hàng (hình thoi) lên radar mũi-lên. */
    radar(c, P, R, k) {
      vp.radar(c, P, R, k, me.radar);
      for (const f of foes) {
        if (f.dead || f.hid) continue;
        let [x, y] = P(f.pos.x, f.pos.z); const out = Math.hypot(x - R, y - R) > R - 6;
        if (out) { if (!me.radar && f.type !== 'me') continue; const a = Math.atan2(y - R, x - R); x = R + Math.cos(a) * (R - 6); y = R + Math.sin(a) * (R - 6); }
        const [x2, y2] = P(f.pos.x + Math.cos(f.head) * 10, f.pos.z - Math.sin(f.head) * 10), a = Math.atan2(y2 - y, x2 - x), s = f.type === 'me' ? 7 : 5;
        c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#ff3b30'; c.shadowColor = '#ff3b30'; c.shadowBlur = 8; c.globalAlpha = out ? 0.7 : 1;
        c.beginPath(); c.moveTo(s, 0); c.lineTo(-s * 0.7, s * 0.65); c.lineTo(-s * 0.7, -s * 0.65); c.closePath(); c.fill(); c.restore();
      }
    },
    /** Vẽ hải tặc + thùng hàng lên hải đồ. */
    map(c, P) {
      vp.map(c, P);
      c.font = '700 12px -apple-system,Segoe UI,Roboto,Arial'; c.textAlign = 'center';
      for (const f of foes) { if (f.dead || f.hid) continue; const [x, y] = P(f.pos.x, f.pos.z); c.fillStyle = f.passive ? '#ff9f1a' : '#ff3b30'; c.beginPath(); c.moveTo(x, y - 7); c.lineTo(x + 6, y + 5); c.lineTo(x - 6, y + 5); c.fill(); c.fillText(f.ten, x, y - 11); }
      for (const e of esc.list) { const [x, y] = P(e.pos.x, e.pos.z); c.fillStyle = '#4fb3ff'; c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }
    },
    /** Phần thêm vào dòng mục tiêu đầu màn hình. */
    obj() {
      if (!game.started) return '';
      const n = foes.filter(f => !f.dead && !f.passive).length;
      if (mode === 'votan') return `Đợt <b>${waveN}</b> · ${'♥'.repeat(Math.max(0, lives))}${boss ? ` · <b>Tàu mẹ ${Math.round(100 * boss.hp / boss.hpMax)} %</b>` : n ? ` · Hải tặc <b>${n}</b>` : ''}`;
      if (boss) return ` · <b>Tàu mẹ ${Math.round(100 * boss.hp / boss.hpMax)} %</b>`;
      return n ? ` · Hải tặc <b>${n}</b>` : ''; // tên chương đã có ở băng-rôn, không nhắc lại
    },
    kh, esc, seize: (c, nguon, them) => kh.seize(c, nguon, them), spawnFoe,
    /**
     * Còi hiệu lệnh của tàu HQ (main.js horn): tàu lậu trong 320 m khựng lại 3 giây (chậm 55 %) và lộ diện 6 giây
     * kể cả xuồng đang nấp sau đảo. Hải tặc có vũ trang không sợ còi.
     * @returns {number} số tàu lậu bị ảnh hưởng
     */
    onHorn() {
      let n = 0;
      for (const f of foes) if (!f.dead && FOE[f.type].passive && f.d < 320) { f.slow = Math.max(f.slow, 3); f.hornT = 6; n++; }
      return n;
    },
    /** Số liệu cho biên bản thu giữ (bien-ban.js). */
    bienBan: () => ({ log: kh.log.slice(), khongChe: (me.khongChe || []).slice(), chim: me.kills, mode, dot: waveN }), // spawnFoe: cho cầu nối chơi thử gọi tàu lậu ra gần
    /** Hai ô thống kê hải chiến cho màn kết quả. */
    endStats: () => `<div class="stat"><i>Hải tặc bị đánh chìm</i><b>${me.kills}</b></div><div class="stat"><i>Vật phẩm đã vớt</i><b>${me.picked}</b></div>`,
    /** Các vật thể hiệu ứng cần ẩn khi tính bóng khe (GTAO). */
    aoHide: () => [...fx.objects, ...vp.objects(), ...hzOil.map(o => o.m), ...missiles.map(o => o.m), ...rockets.map(o => o.m)],
    /** Trạng thái cho cầu nối chơi thử. */
    snap: () => ({ chap, hp: Math.round(me.hp), hpMax: me.hpMax, armor: me.armor, fire: me.fire, spd: me.spd, lai: me.lai, burning: me.burning > 0, dead: me.dead,
      wp: { ...me.wp }, ammo: me.ammo, missiles: me.missiles, items: { ...me.items }, kills: me.kills, picked: me.picked,
      foes: foes.filter(f => !f.dead).map(f => [f.type, Math.round(f.d), Math.round(f.hp)]), crates: vp.crates.filter(c => !c.picked).map(c => [c.id, Math.round(Math.hypot(c.root.position.x - ship.pos.x, c.root.position.z - ship.pos.z))]) }),
  };
}
