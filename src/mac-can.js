/**
 * BÃI CẠN — MẮC CẠN — TÀU CỨU HỘ.
 *
 * Lệnh HT 06/12/2026 (nguyên văn): "Thêm cả khu cực gần bờ có thể dễ bị mắc cạn, phải mất tiền và chờ tàu cứu hộ ra kéo
 * mất 30 phút. Có cảnh báo bãi cạn."
 *
 * Cách làm:
 *  - Bãi cạn là dải nước nông men theo bờ tự nhiên: 70 m quanh khối đồi trụ sở, 30 m quanh mỗi núi đá (`shoalAt` trong
 *    dia-hinh.js). Luồng trước mặt kè cầu cảng đã nạo vét, không cạn.
 *  - Độ sâu giảm dần từ ~5,7 m ở mép ngoài dải về 0,3 m sát bờ. Tàu tuần tra mớn nước 2,4 m (tính cả chân vịt); chạy nhanh
 *    thì đuôi tàu "chìm xuống" thêm (hiệu ứng squat, ~0,055 m mỗi m/s) nên càng nhanh càng dễ cạn.
 *  - Cảnh báo: máy đo sâu dò trước mũi tàu, hiện dải cảnh báo vàng-đen + tiếng bíp; vào vùng nước nông thì hiện độ sâu.
 *    Phao báo bãi cạn vàng-đen quanh đồi và núi đá; radar + hải đồ tô dải bãi cạn màu cam.
 *  - Mắc cạn: tàu đứng im, trừ phí cứu hộ vào quỹ (khoang.js `spend`), trừ uy tín, gọi tàu cứu hộ của cảng. Đồng hồ trong
 *    game 1 phút = 1 giây thật (chờ 30 phút thật thì không ai chơi tiếp): 20 phút tàu cứu hộ chạy tới, 2 phút móc cáp,
 *    8 phút kéo tàu ra vùng nước sâu.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAND, SH_I, shoalAt, solid } from './dia-hinh.js';
import { BASE, HILL } from './tru-so.js';
import { fmtTien } from './khoang.js';
import { datNhan } from './nhan.js';

export const MON_NUOC = 2.4;   // mớn nước tàu tuần tra (m)
export const PHI_CUU_HO = 150; // phí cứu hộ kéo tàu (triệu đồng)
const GIAY_MOT_PHUT = 1;       // 1 phút trong game = 1 giây thật
const CHO = 30, TOI = 20, MOC = 22; // mốc thời gian (phút): tàu cứu hộ tới lúc 20, móc cáp xong lúc 22, kéo xong lúc 30

/** Độ sâu nước (m) theo mức nông k (0..1) của shoalAt. */
export const doSau = k => 0.3 + 5.4 * (1 - k);
/** Độ "chìm đuôi" khi chạy nhanh trong nước nông (m) theo tốc độ m/s. */
const squat = v => Math.abs(v) * 0.055;

/**
 * Khởi tạo bãi cạn + mắc cạn.
 * @param {object} ctx { scene, ship, fwd, game, towers, toast(msg, kind), beep(f, dur), waveH(x, z), cam, camera,
 *   kh (khoang: spend, tien), uyTin(dv, why), pilotCancel(), isMobile, isDead() }
 * @returns {{update(dt:number, t:number): boolean, list: number, radar: Function, map: Function, cancel(): void, state: object, _test: object}}
 *   update trả true khi tàu đang mắc cạn (main.js khoá ga, khoá lái).
 */
export function initMacCan(ctx) {
  const { scene, ship, fwd, game } = ctx;
  const st = { on: false, phase: '', m: 0, pos: new THREE.Vector3(), to: new THREE.Vector3(), dir: new THREE.Vector3(), tugFrom: new THREE.Vector3(), n: 0 };
  const api = { list: 0, state: st };

  // ---------- Phao báo bãi cạn (vàng-đen, hai nón chồng) — một khối gộp, một lần vẽ mỗi phao ----------
  const buoyGeo = (() => {
    const paint = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g.toNonIndexed(); };
    const Y = [0.95, 0.75, 0.05], K = [0.06, 0.06, 0.07];
    const p = [];
    const a = new THREE.CylinderGeometry(0.55, 0.75, 1.3, 14); a.translate(0, 0.35, 0); p.push(paint(a, Y));
    const b = new THREE.CylinderGeometry(0.5, 0.55, 1.0, 14); b.translate(0, 1.5, 0); p.push(paint(b, K));
    const c = new THREE.CylinderGeometry(0.42, 0.5, 1.0, 14); c.translate(0, 2.5, 0); p.push(paint(c, Y));
    const pole = new THREE.CylinderGeometry(0.06, 0.06, 1.4, 6); pole.translate(0, 3.7, 0); p.push(paint(pole, K));
    const c1 = new THREE.ConeGeometry(0.42, 0.6, 12); c1.translate(0, 4.15, 0); p.push(paint(c1, K));   // hai nón chồng
    const c2 = new THREE.ConeGeometry(0.42, 0.6, 12); c2.rotateX(Math.PI); c2.translate(0, 4.9, 0); p.push(paint(c2, K));
    return mergeGeometries(p.map(g => { const o = new THREE.BufferGeometry(); o.setAttribute('position', g.attributes.position); o.setAttribute('normal', g.attributes.normal); o.setAttribute('color', g.attributes.color); return o; }));
  })();
  const buoyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.1 });
  // biển chữ "BÃI CẠN" (vẽ canvas) gắn trên một số phao bờ đồi
  const signMat = (() => {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const g = cv.getContext('2d');
    g.fillStyle = '#ffd400'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#111';
    for (let i = -4; i < 18; i++) { g.beginPath(); g.moveTo(i * 20, 0); g.lineTo(i * 20 + 10, 0); g.lineTo(i * 20 - 6, 14); g.lineTo(i * 20 - 16, 14); g.fill(); g.beginPath(); g.moveTo(i * 20, 82); g.lineTo(i * 20 + 10, 82); g.lineTo(i * 20 - 6, 96); g.lineTo(i * 20 - 16, 96); g.fill(); }
    g.font = '900 46px "Be Vietnam Pro",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BÃI CẠN', 128, 50);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6, side: THREE.DoubleSide });
  })();
  const signGeo = new THREE.PlaneGeometry(3.2, 1.2);
  const buoys = []; // {m, base: Vector3 (toạ độ riêng của nhóm), grp}
  const addBuoy = (grp, x, z, sign) => {
    const m = new THREE.Mesh(buoyGeo, buoyMat); m.position.set(x, 0, z); m.castShadow = !ctx.isMobile;
    if (sign) { const s = new THREE.Mesh(signGeo, signMat); s.position.set(0, 3.2, 0.6); m.add(s); const s2 = s.clone(); s2.rotation.y = Math.PI; s2.position.z = -0.6; m.add(s2); }
    grp.add(m); buoys.push({ m, grp, sign, ph: Math.random() * 6 });
  };
  { // dọc dải bãi cạn quanh đồi (mép ngoài dải), cách nhau ~150 m; bỏ đoạn trước mặt sân cảng
    const land = new THREE.Group(); scene.add(land);
    for (const r of LAND) {
      if (!r.sh) continue;
      const o = r.sh * 0.85, run = (x0, z0, x1, z1) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 150)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; if (x > BASE.x0 - 30 && x < BASE.x1 + 30 && z > HILL.zFront) continue; addBuoy(land, x, z, i % 2 === 0); } };
      run(r.x0 - o, r.z1 + o, BASE.x0 - 40, r.z1 + o); run(BASE.x1 + 40, r.z1 + o, r.x1 + o, r.z1 + o); // mép trước hai cánh đồi
      run(r.x0 - o, r.z0 - o, r.x0 - o, r.z1 + o); run(r.x1 + o, r.z0 - o, r.x1 + o, r.z1 + o);         // hai sườn
      run(r.x0 - o, r.z0 - o, r.x1 + o, r.z0 - o);                                                      // phía sau
    }
  }
  // quanh núi đá: mỗi núi 2 phao ở mép ngoài dải bãi cạn, gắn vào nhóm đảo (đảo dời theo ô lưới thì phao dời theo)
  for (const tw of ctx.towers) {
    if (tw.land) continue;
    const a0 = Math.random() * 6.28;
    for (const a of [a0, a0 + Math.PI * (0.8 + Math.random() * 0.4)]) {
      const r = tw.R + SH_I * 0.85, x = tw.ox + Math.cos(a) * r, z = tw.oz + Math.sin(a) * r;
      if (solid(tw.grp.position.x + x, tw.grp.position.z + z, 2)) continue; // lỡ rơi vào núi bên cạnh
      addBuoy(tw.grp, x, z, false);
    }
  }
  const _w = new THREE.Vector3();
  let cullT = 0;
  /** Phao nhấp nhô theo sóng; xa quá 900 m thì ẩn cho nhẹ máy. */
  function updateBuoys(dt, t) {
    cullT -= dt; const cull = cullT <= 0; if (cull) cullT = 0.5;
    for (const b of buoys) {
      if (cull) { b.m.getWorldPosition(_w); b.m.visible = Math.hypot(_w.x - ship.pos.x, _w.z - ship.pos.z) < 900; }
      if (!b.m.visible) continue;
      b.m.getWorldPosition(_w);
      b.m.position.y = ctx.waveH(_w.x, _w.z) - 0.35;
      b.m.rotation.x = Math.sin(t * 1.3 + b.ph) * 0.07; b.m.rotation.z = Math.cos(t * 1.1 + b.ph) * 0.07;
    }
  }

  // ---------- Tàu cứu hộ (thân cam-trắng, cabin, ống khói, lốp chắn va, chữ CỨU HỘ) ----------
  const tug = (() => {
    const g = new THREE.Group(); g.visible = false; scene.add(g);
    const hullM = new THREE.MeshStandardMaterial({ color: 0xe8541c, roughness: 0.5 }), whiteM = new THREE.MeshStandardMaterial({ color: 0xf2f4f5, roughness: 0.45 });
    const darkM = new THREE.MeshStandardMaterial({ color: 0x1b1f24, roughness: 0.7 }), glassM = new THREE.MeshStandardMaterial({ color: 0x14324a, roughness: 0.15, metalness: 0.6 });
    const shape = new THREE.Shape(); // mặt bằng thân tàu (trục x = mũi), dài 16 m, rộng 5,6 m
    shape.moveTo(-8, -2.8); shape.lineTo(4, -2.8); shape.quadraticCurveTo(8, -2.4, 8.4, 0); shape.quadraticCurveTo(8, 2.4, 4, 2.8); shape.lineTo(-8, 2.8); shape.lineTo(-8, -2.8);
    const hg = new THREE.ExtrudeGeometry(shape, { depth: 2.6, bevelEnabled: false }); hg.rotateX(-Math.PI / 2); hg.translate(0, -1.2, 0);
    const hull = new THREE.Mesh(hg, hullM); g.add(hull);
    const band = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.35, bevelEnabled: false }), darkM); band.geometry.rotateX(-Math.PI / 2); band.position.y = 1.4; band.scale.set(1.01, 1, 1.01); g.add(band);
    const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
    box(6, 2.2, 4.2, whiteM, 0.5, 2.8, 0); box(3.6, 1.6, 3.6, whiteM, 1.2, 4.7, 0); box(3.7, 0.6, 3.7, glassM, 1.2, 4.9, 0);
    const fun = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 2.2, 12), hullM); fun.position.set(-1.4, 5, 0); g.add(fun);
    box(0.5, 1.2, 0.5, darkM, -6.2, 2.0, 0); // cọc kéo sau lái
    const tire = new THREE.TorusGeometry(0.42, 0.16, 8, 14);
    for (let i = -3; i <= 3; i++) for (const s of [-1, 1]) { const o = new THREE.Mesh(tire, darkM); o.position.set(i * 1.8 - 1, 0.9, s * 2.95); g.add(o); }
    // chữ CỨU HỘ hai mạn
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; const c = cv.getContext('2d');
    c.fillStyle = '#fff'; c.font = '900 64px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CỨU HỘ · SAR', 256, 50);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const lm = new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false });
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.5), lm); p.position.set(0, 0.4, s * 2.84); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
    // đèn xoay vàng trên nóc
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffb300 })); beacon.position.set(1.2, 5.75, 0); g.add(beacon);
    return { g, beacon, pos: new THREE.Vector3(), head: 0, L: 16 };
  })();
  // cáp kéo: đường võng 16 đoạn
  const rope = (() => {
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(17 * 3), 3));
    const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x222222 })); l.visible = false; l.frustumCulled = false; scene.add(l); return l;
  })();
  const tugEl = document.createElement('div'); tugEl.className = 'mk'; tugEl.style.borderLeftColor = '#ff8a3d'; tugEl.style.display = 'none'; document.getElementById('marks')?.appendChild(tugEl);

  // ---------- Giao diện: dải cảnh báo + bảng chờ cứu hộ ----------
  const css = document.createElement('style');
  css.textContent = `
  #canWarn{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 188px);transform:translateX(-50%);z-index:4;display:none;pointer-events:none;
    padding:6px 14px;border-radius:10px;font:900 13px var(--font);color:#1a1300;letter-spacing:.2px;white-space:nowrap;
    background:repeating-linear-gradient(-45deg,#ffd400 0 14px,#ffcc00 14px 28px);border:2px solid #111;box-shadow:0 6px 20px rgba(0,0,0,.4)}
  #canWarn.on{display:block} #canWarn.do{background:repeating-linear-gradient(-45deg,#ff5a36 0 14px,#ff3b30 14px 28px);color:#fff;animation:canBlink .5s steps(2) infinite}
  #canWarn small{display:block;font-weight:700;font-size:11px;opacity:.85}
  @keyframes canBlink{50%{filter:brightness(1.35)}}
  #cuuHo{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 150px);transform:translateX(-50%);z-index:5;display:none;width:min(360px,86vw);padding:14px 16px;border-radius:16px;
    color:var(--ink,#fff);font:600 13px var(--font);text-align:center;border:1px solid rgba(255,138,61,.6)}
  #cuuHo.on{display:block} #cuuHo h3{margin:0 0 4px;font:900 17px var(--font);color:#ff8a3d;letter-spacing:.4px}
  #cuuHo .bar{height:8px;border-radius:5px;background:rgba(255,255,255,.12);margin:10px 0 6px;overflow:hidden}
  #cuuHo .bar u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff8a3d,#ffd54a)}
  #cuuHo b{color:#ffd54a} #cuuHo small{display:block;color:var(--mute,#9fb3c8);font-size:11px;margin-top:4px}`;
  document.head.appendChild(css);
  const warnEl = document.createElement('div'); warnEl.id = 'canWarn'; document.body.appendChild(warnEl);
  const hoEl = document.createElement('div'); hoEl.id = 'cuuHo'; hoEl.className = 'panel';
  hoEl.innerHTML = '<h3>⛔ TÀU MẮC CẠN</h3><div id="chTxt"></div><div class="bar"><u></u></div><div id="chPhi"></div><small>Lần sau: để ý dải cảnh báo vàng – đen và phao bãi cạn, giảm tốc khi vào gần bờ.</small>';
  hoEl.style.padding = '10px 14px';
  document.body.appendChild(hoEl);
  const chTxt = hoEl.querySelector('#chTxt'), chBar = hoEl.querySelector('.bar u'), chPhi = hoEl.querySelector('#chPhi');

  // ---------- Dò bãi cạn mỗi khung hình ----------
  let warnTxt = '', beepT = 0, toastT = -99, tt = 0;
  const hullPts = [9, 0, -10];
  /** Hiện/ẩn dải cảnh báo (chỉ ghi DOM khi đổi chữ). */
  function setWarn(html, red) {
    if (html !== warnTxt) { warnTxt = html; warnEl.innerHTML = html; warnEl.classList.toggle('on', !!html); }
    warnEl.classList.toggle('do', !!red);
  }
  /**
   * Hướng ra nước sâu gần nhất: dò 24 hướng, mỗi hướng bước 8 m tới 300 m, lấy hướng sớm hết bãi cạn nhất.
   * @returns {{dir: THREE.Vector3, d: number}} d = quãng phải kéo (m) để tâm tàu ra khỏi dải cạn + 30 m
   */
  function escapeDir() {
    let best = null, bd = Infinity;
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a);
      for (let s = 8; s <= 300; s += 8) {
        const x = ship.pos.x + dx * s, z = ship.pos.z + dz * s;
        if (solid(x, z, 6)) break;
        if (shoalAt(x, z, 12) === 0) { if (s < bd) { bd = s; best = new THREE.Vector3(dx, 0, dz); } break; }
      }
    }
    if (!best) { best = fwd.clone().multiplyScalar(-1); bd = 80; }
    return { dir: best, d: bd + 30 };
  }
  /** Mắc cạn: khoá tàu, trừ tiền, gọi tàu cứu hộ. */
  function ground(depth) {
    st.on = true; st.phase = 'toi'; st.m = 0; st.n++;
    st.pos.copy(ship.pos); st.head = ship.head;
    const e = escapeDir(); st.dir.copy(e.dir); st.to.copy(ship.pos).addScaledVector(e.dir, e.d);
    // tàu cứu hộ xuất phát ở nước sâu phía ngoài, cách chỗ tàu kéo ra ~320 m (không rơi vào núi/bờ)
    let sd = 320; while (sd > 60 && (solid(st.to.x + e.dir.x * sd, st.to.z + e.dir.z * sd, 20) || shoalAt(st.to.x + e.dir.x * sd, st.to.z + e.dir.z * sd) > 0)) sd -= 20;
    st.tugFrom.copy(st.to).addScaledVector(e.dir, sd);
    tug.pos.copy(st.tugFrom); tug.head = Math.atan2(e.dir.z, -e.dir.x); tug.g.visible = true; // mũi hướng về tàu ta
    ctx.kh.spend(PHI_CUU_HO);
    ctx.uyTin?.(-3);
    ctx.cam.shake = 1; ctx.pilotCancel();
    ctx.onFocus?.(tug, 4, CHO * GIAY_MOT_PHUT + 2); // máy quay quay về phía tàu cứu hộ đang tới
    ctx.beep(70, 0.6); setTimeout(() => ctx.beep(55, 0.5), 160);
    const q = ctx.kh.tien();
    chPhi.innerHTML = `Phí cứu hộ kéo tàu <b>−${fmtTien(PHI_CUU_HO)}</b> · quỹ ${q < 0 ? `âm ${fmtTien(-q)}` : `còn ${fmtTien(q)}`} · −3 uy tín`;
    hoEl.classList.add('on'); setWarn('');
    ctx.toast(`Tàu mắc cạn (độ sâu ${depth.toFixed(1).replace('.', ',')} m, mớn nước ${String(MON_NUOC).replace('.', ',')} m)! Đã gọi tàu cứu hộ của cảng — chờ ${CHO} phút, phí ${fmtTien(PHI_CUU_HO)}.`, 'bad');
  }
  /** Kết thúc cứu hộ: thả tàu ở nước sâu. */
  function release() {
    st.on = false; st.phase = 've'; hoEl.classList.remove('on'); rope.visible = false; api.list = 0;
    ship.v = 0; ship.throttle = 0; ctx.pilotCancel();
    ctx.toast('Tàu cứu hộ đã kéo tàu ra vùng nước sâu. Tiếp tục tuần tra — tránh xa phao bãi cạn vàng – đen!', 'info');
  }
  /** Cập nhật cáp kéo võng giữa cọc kéo tàu cứu hộ và mũi/lái tàu ta. */
  function updateRope() {
    const k = fwd.x * st.dir.x + fwd.z * st.dir.z >= 0 ? 10 : -10.5; // móc vào đầu tàu quay về phía kéo
    const ax = ship.pos.x + fwd.x * k, az = ship.pos.z + fwd.z * k, ay = 2.2;
    const tc = Math.cos(tug.head), ts = -Math.sin(tug.head), bx = tug.pos.x - tc * 6.2, bz = tug.pos.z - ts * 6.2, by = tug.g.position.y + 2.4;
    const p = rope.geometry.attributes.position, len = Math.hypot(bx - ax, bz - az), sag = Math.max(0.3, 3.2 - len * 0.05);
    for (let i = 0; i <= 16; i++) { const u = i / 16; p.setXYZ(i, ax + (bx - ax) * u, ay + (by - ay) * u - Math.sin(u * Math.PI) * sag, az + (bz - az) * u); }
    p.needsUpdate = true; rope.visible = true;
  }

  /**
   * Mỗi khung hình (gọi SAU khi main.js đã cho tàu chạy + đẩy va chạm).
   * @param {number} dt giây @param {number} t thời gian cảnh (giây)
   * @returns {boolean} true = tàu đang mắc cạn, main.js không cho lái/ga
   */
  api.update = (dt, t) => {
    tt += dt; updateBuoys(dt, t);
    // tàu cứu hộ nhấp nhô + đèn xoay
    if (tug.g.visible) {
      tug.g.position.set(tug.pos.x, ctx.waveH(tug.pos.x, tug.pos.z) - 0.2, tug.pos.z); tug.g.rotation.set(0, tug.head, 0);
      tug.beacon.material.color.setHex(Math.sin(t * 9) > 0 ? 0xffd000 : 0x553300);
      const d = Math.hypot(tug.pos.x - ship.pos.x, tug.pos.z - ship.pos.z);
      _w.set(tug.pos.x, tug.g.position.y + 9, tug.pos.z).project(ctx.camera);
      if (_w.z < 1 && Math.abs(_w.x) < 1.05 && Math.abs(_w.y) < 1.05) {
        tugEl.textContent = `Tàu cứu hộ cảng · ${Math.round(d)} m`; tugEl.style.display = '';
        tugEl.style.transform = `translate(${((_w.x * 0.5 + 0.5) * innerWidth) | 0}px,${((-_w.y * 0.5 + 0.5) * innerHeight) | 0}px) translate(-50%,-100%)`;
        datNhan(tugEl, d, st.on, '#ff8a3d');
      } else tugEl.style.display = 'none';
    } else tugEl.style.display = 'none';

    if (st.phase === 've') { // tàu cứu hộ quay về, khuất thì ẩn
      st.m += dt / GIAY_MOT_PHUT; tug.pos.addScaledVector(st.dir, dt * 9); tug.head = Math.atan2(-st.dir.z, st.dir.x);
      if (st.m > CHO + 25) { st.phase = ''; tug.g.visible = false; }
    }
    if (st.on) {
      st.m += dt / GIAY_MOT_PHUT;
      const L = 16 + 22 / 2 + 14; // khoảng tàu cứu hộ đứng trước tàu ta khi móc cáp
      const hook = _w.copy(st.pos).addScaledVector(st.dir, L);
      if (st.m < TOI) { // chạy tới, giảm tốc khi gần
        const u = st.m / TOI, e = 1 - (1 - u) * (1 - u);
        tug.pos.lerpVectors(st.tugFrom, hook, e); tug.head = Math.atan2(st.dir.z, -st.dir.x);
        chTxt.innerHTML = `Tàu cứu hộ đang tới: còn <b>${Math.ceil(TOI - st.m)} phút</b> · kéo ra nước sâu thêm ${CHO - MOC} phút`;
      } else if (st.m < MOC) { // quay đầu, móc cáp
        const u = (st.m - TOI) / (MOC - TOI);
        tug.pos.copy(hook); tug.head = Math.atan2(st.dir.z, -st.dir.x) + Math.PI * u;
        if (u > 0.5) updateRope();
        chTxt.innerHTML = `Tàu cứu hộ quay đầu, móc cáp kéo… còn <b>${Math.ceil(CHO - st.m)} phút</b>`;
      } else { // kéo
        const u = Math.min(1, (st.m - MOC) / (CHO - MOC)), e = u * u * (3 - 2 * u);
        ship.pos.lerpVectors(st.pos, st.to, e);
        tug.pos.copy(ship.pos).addScaledVector(st.dir, L); tug.head = Math.atan2(-st.dir.z, st.dir.x);
        updateRope();
        ctx.emitW?.(tug.pos.x - Math.cos(tug.head) * 8, 0.4, tug.pos.z + Math.sin(tug.head) * 8, -st.dir.x * 2, 0.8, -st.dir.z * 2, 3, 1.2); // nước sủi sau chân vịt
        chTxt.innerHTML = `Đang kéo tàu ra vùng nước sâu: còn <b>${Math.ceil(CHO - st.m)} phút</b>`;
        if (u >= 1) { release(); return false; }
      }
      chBar.style.width = Math.min(100, st.m / CHO * 100).toFixed(1) + '%';
      // tàu nằm im trên bãi, hơi nghiêng một mạn (nhả dần khi bắt đầu kéo)
      if (st.m < MOC) ship.pos.copy(st.pos);
      ship.head = st.head; ship.v = 0; ship.throttle = 0; ship.rudder = 0; ship.yawRate = 0;
      api.list = 0.075 * (st.m < MOC ? Math.min(1, st.m * 2) : Math.max(0, 1 - (st.m - MOC) / 2));
      return true;
    }

    // ---------- chưa mắc cạn: đo sâu, cảnh báo, xét mắc cạn ----------
    if (!game.started || game.over || ctx.isDead() || api._test.off) { setWarn(''); return false; }
    let k = 0; for (const lx of hullPts) k = Math.max(k, shoalAt(ship.pos.x + fwd.x * lx, ship.pos.z + fwd.z * lx));
    const sp = Math.max(0, ship.v), look = 18 + sp * 4;
    let kA = 0; for (const a of [look * 0.5, look]) kA = Math.max(kA, shoalAt(ship.pos.x + fwd.x * (9 + a), ship.pos.z + fwd.z * (9 + a)));
    const depth = doSau(k), need = MON_NUOC + squat(ship.v);
    if (k > 0 && depth < need) { ground(depth); return true; }
    beepT -= dt;
    const fmt = v => v.toFixed(1).replace('.', ',');
    if (k > 0) {
      const red = depth < need + 1;
      setWarn(`⚠ VÙNG NƯỚC NÔNG — ĐỘ SÂU ${fmt(depth)} m<small>Mớn nước ${fmt(MON_NUOC)} m${sp > 4 ? ` · chạy nhanh tàu chìm đuôi thêm ${fmt(squat(sp))} m` : ''} · giảm tốc, bẻ lái ra xa bờ</small>`, red);
      if (beepT <= 0) { beepT = red ? 0.45 : 0.9; ctx.beep(red ? 1250 : 990, 0.07); }
    } else if (kA > 0 && sp > 1) {
      setWarn(`⚠ CẢNH BÁO BÃI CẠN PHÍA TRƯỚC<small>Độ sâu phía trước ${fmt(doSau(kA))} m · mớn nước ${fmt(MON_NUOC)} m</small>`, doSau(kA) < need);
      if (beepT <= 0) { beepT = 1.3; ctx.beep(880, 0.08); }
      if (tt - toastT > 25) { toastT = tt; ctx.toast('Máy đo sâu: bãi cạn phía trước mũi tàu — giảm tốc hoặc đổi hướng kẻo mắc cạn!', 'bad'); }
    } else setWarn('');
    return false;
  };

  /** Huỷ mắc cạn (hồi sinh về trụ sở, chơi lại). */
  api.cancel = () => { st.on = false; st.phase = ''; hoEl.classList.remove('on'); tug.g.visible = false; rope.visible = false; api.list = 0; setWarn(''); };

  /** Tô dải bãi cạn lên radar mũi-lên (P đổi toạ độ thế giới → điểm ảnh, k = điểm ảnh/m). */
  api.radar = (c, P, R, k) => {
    c.save(); c.strokeStyle = 'rgba(255,170,40,.55)'; c.setLineDash([3, 3]); c.lineWidth = 1;
    for (const tw of ctx.towers) {
      if (tw.land) continue; const [x, y] = P(tw.grp.position.x + tw.ox, tw.grp.position.z + tw.oz);
      const r = (tw.R + SH_I) * k; if (Math.hypot(x - R, y - R) - r > R) continue;
      c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
    }
    for (const r of LAND) if (r.sh) { const pts = [[r.x0 - r.sh, r.z1 + r.sh], [r.x1 + r.sh, r.z1 + r.sh], [r.x1 + r.sh, r.z0 - r.sh], [r.x0 - r.sh, r.z0 - r.sh]]; c.beginPath(); pts.forEach(([x, z], i) => { const [a, b] = P(x, z); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); c.stroke(); }
    if (tug.g.visible) { const [x, y] = P(tug.pos.x, tug.pos.z); c.setLineDash([]); c.fillStyle = '#ff8a3d'; c.fillRect(x - 3, y - 3, 6, 6); }
    c.restore();
  };
  /** Tô dải bãi cạn lên hải đồ (P đổi toạ độ thế giới → điểm ảnh, k = điểm ảnh/m). */
  api.map = (c, P, k) => {
    c.save(); c.fillStyle = 'rgba(255,170,40,.16)'; c.strokeStyle = 'rgba(255,170,40,.6)'; c.setLineDash([4, 4]); c.lineWidth = 1;
    for (const tw of ctx.towers) { if (tw.land) continue; const [x, y] = P(tw.grp.position.x + tw.ox, tw.grp.position.z + tw.oz); c.beginPath(); c.arc(x, y, (tw.R + SH_I) * k, 0, 7); c.fill(); c.stroke(); }
    for (const r of LAND) if (r.sh) { const [a, b] = P(r.x0 - r.sh, r.z0 - r.sh), [a2, b2] = P(r.x1 + r.sh, r.z1 + r.sh); c.fillRect(a, b, a2 - a, b2 - b); c.strokeRect(a, b, a2 - a, b2 - b); }
    c.setLineDash([]); c.fillStyle = 'rgba(255,200,80,.9)'; c.font = '700 11px -apple-system,Segoe UI,Roboto,Arial'; c.textAlign = 'center';
    for (const r of LAND) if (r.sh) { const [a, b] = P(r.x1 + r.sh * 0.5, r.z1 + r.sh * 0.5); c.fillText('bãi cạn', a, b); }
    if (tug.g.visible) { const [x, y] = P(tug.pos.x, tug.pos.z); c.fillStyle = '#ff8a3d'; c.fillRect(x - 4, y - 4, 8, 8); c.fillText('Tàu cứu hộ', x, y - 8); }
    c.restore();
  };
  /** Cầu nối chơi thử: đưa tàu tới sát một núi đá / bờ đồi để thử mắc cạn. */
  api._test = { ground: () => { if (!st.on) ground(1.2); }, tug, buoys: () => buoys.length, off: false }; // off: tắt xét mắc cạn (thử va chạm bờ)
  return api;
}
