/**
 * Tàu hàng hợp pháp đi đúng luồng, ống nhòm, bộ đàm điều phối từ trụ sở (HT duyệt "làm hết" 05/12/2026, mục 5 và 6).
 *
 * Mục 5 — tàu hàng hợp pháp:
 *  - Tàu container lớn (dài 64 m) chạy chậm, thẳng luồng, đi ngang vùng tuần tra; nhãn xanh "AIS · đã thông quan".
 *  - Không bắn được, không cần kiểm tra. Lảng vảng sát mạn (< 35 m, chạy chậm) quá 6 giây = cản trở luồng → −5 uy tín;
 *    va chạm → −8 uy tín. Uy tín hiện ở dòng mục tiêu và in vào biên bản.
 * Ống nhòm (phím N hoặc nút "Nhòm"): máy quay chuyển lên ca-bin, phóng to vào tàu gần hướng mũi nhất trong 1,2 km;
 *  soi 1,4 giây thì lộ dấu hiệu: tàu lậu "nghi vấn", tàu cá "không dấu hiệu", tàu hàng "đã thông quan". Soi trước rồi
 *  mới kiểm tra thì đỡ khám nhầm tàu hợp lệ (mất uy tín ở màn khám tàu).
 * Mục 6 — bộ đàm trụ sở: 50 giây sau khi ra khơi, rồi cứ 80–110 giây, trụ sở báo một vùng có tàu khả nghi (tàu lậu
 *  chưa phát hiện hoặc tàu vi phạm đang lảng vảng), khoanh vùng tròn 220 m trên hải đồ và ra-đa. Tới được vùng → +100 điểm.
 *  Bỏ lọt tàu lậu ở màn khám tàu thì trụ sở báo ngay vùng của tàu đó.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { datNhan } from './nhan.js';
import { BASE } from './tru-so.js';
import { pushHull, repelLand } from './dia-hinh.js';
/** Điểm (x, z) nằm trên bờ khu trụ sở (dải đất phía bắc cầu cảng) — cộng lề `pad` m. */
const onLand = (x, z, pad) => x > BASE.x0 - pad && x < BASE.x1 + pad && z < BASE.quayZ + pad;

const rand = (a, b) => a + Math.random() * (b - a);
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
const TEN_TAU = ['VIMC PIONEER', 'HẢI AN BELL', 'GREEN PACIFIC', 'VINAFCO 28', 'PACIFIC EXPRESS', 'TÂN CẢNG 268'];
const HUONG = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];

/** Cờ Việt Nam (đỏ, sao vàng 5 cánh) — lật ngang vì cờ bay về phía −x. */
function vnFlag() {
  const c = document.createElement('canvas'); c.width = 240; c.height = 160; const g = c.getContext('2d');
  g.fillStyle = '#da251d'; g.fillRect(0, 0, 240, 160); g.fillStyle = '#ffff00'; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 19 : 50; g.lineTo(120 + Math.cos(a) * r, 84 + Math.sin(a) * r); } g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Vân tôn sóng của công-te-nơ (trắng xám, nhân với màu từng chiếc). */
function corrTex() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, 128, 64);
  for (let x = 0; x < 128; x += 6) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 2, 64); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 3, 0, 1, 64); }
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, 128, 3); g.fillRect(0, 61, 128, 3); g.fillRect(0, 0, 3, 64); g.fillRect(125, 0, 3, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Vỏ tàu container: mạn xanh đen, đáy đỏ, tên tàu trắng ở mũi, vạch mớn nước. */
function hullTex(name) {
  const W = 1024, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), wl = H * 0.62;
  g.fillStyle = '#16263d'; g.fillRect(0, 0, W, wl); g.fillStyle = '#9b2a20'; g.fillRect(0, wl, W, H);
  g.fillStyle = '#f0f0ea'; g.fillRect(0, wl - 4, W, 3); g.fillRect(0, 0, W, 6);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(150,80,40,${(0.08 + Math.random() * 0.15).toFixed(2)})`; g.fillRect(Math.random() * W, 6, 1 + Math.random() * 2, 20 + Math.random() * 60); }
  g.fillStyle = '#f2f2ee'; g.font = '800 30px Arial'; g.textBaseline = 'middle'; g.fillText(name, W * 0.74, 60);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/**
 * @param {object} ctx { scene, camera, boat, ship, H:{vesselHull, shadowy}, W(x,z), towers, toast, uyTin(dv,why), emitW, game,
 *   vessels, foes(), marks, fovFor(), isMobile, score(n) }
 * @returns {{update(dt:number,t:number):void, camHook():boolean, radar(c,P,R,k):void, map(c,P):void, report(s:object):void, toggleNhom():void}}
 */
export function createLuong(ctx) {
  const { scene, ship, camera } = ctx;
  const _v = new THREE.Vector3(), _w = new THREE.Vector3();
  const M = {
    white: new THREE.MeshStandardMaterial({ color: 0xf1f1ec, roughness: 0.5 }), dark: new THREE.MeshStandardMaterial({ color: 0x20252b, roughness: 0.5, metalness: 0.3 }),
    deck: new THREE.MeshStandardMaterial({ color: 0x5a3a2a, roughness: 0.85 }), win: new THREE.MeshStandardMaterial({ color: 0x0b1218, emissive: 0xffd9a0, emissiveIntensity: 0.25, roughness: 0.05, metalness: 0.6 }),
    funnel: new THREE.MeshStandardMaterial({ color: 0x1d4f8f, roughness: 0.45 }), crane: new THREE.MeshStandardMaterial({ color: 0xd9a520, roughness: 0.5 }),
    lamp: new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3) }), red: new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff2a2a).multiplyScalar(3) }), green: new THREE.MeshBasicMaterial({ color: new THREE.Color(0x2aff6a).multiplyScalar(3) }),
  };
  const CORR = corrTex(), FLAG = vnFlag();
  const COLS = [0xb5452c, 0x2a6fa8, 0xc9a03a, 0x3c7d4a, 0x8a8f96, 0xe0e0da, 0x6b2f8a, 0x1f8a8a, 0xd06a20];

  /** Dựng tàu container: thân dài 64 m, 4 hàng công-te-nơ xếp 2–4 tầng, thượng tầng trắng ở lái, ống khói, cờ Việt Nam. */
  function build(name) {
    const g = new THREE.Group(); g.rotation.order = 'YXZ';
    const L = 64, B = 11, sh = m => ctx.H.shadowy(m);
    const hull = sh(ctx.H.vesselHull(L, B, new THREE.MeshStandardMaterial({ map: hullTex(name), roughness: 0.6, metalness: 0.3 }), 0.5)); hull.scale.y = 2.1; g.add(hull);
    const dy = 2.75;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(L * 0.9, 0.1, B * 0.88), M.deck); deck.position.y = dy; g.add(deck);
    // công-te-nơ: một InstancedMesh, mỗi chiếc một màu
    const bays = [], x0 = -L * 0.3, bw = 6.3; for (let x = x0; x < L * 0.36; x += bw) bays.push(x);
    const n = bays.length * 4 * 4, geo = new THREE.BoxGeometry(6.0, 2.5, 2.38);
    const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ map: CORR, roughness: 0.6, metalness: 0.2 }), n);
    let k = 0; const m4 = new THREE.Matrix4(), col = new THREE.Color();
    for (const bx of bays) for (let r = 0; r < 4; r++) {
      const tiers = 2 + Math.floor(Math.random() * 3) - (bx > L * 0.25 ? 1 : 0);
      for (let tr = 0; tr < tiers; tr++) { m4.makeTranslation(bx + bw / 2, dy + 1.3 + tr * 2.55, (r - 1.5) * 2.45); im.setMatrixAt(k, m4); im.setColorAt(k, col.setHex(COLS[Math.floor(Math.random() * COLS.length)])); k++; }
    }
    im.count = k; im.castShadow = true; im.receiveShadow = true; g.add(im);
    // thượng tầng + ống khói + cột cẩu
    const ax = -L * 0.4;
    const sup = sh(new THREE.Mesh(new RoundedBoxGeometry(7, 10, B * 0.86, 3, 0.25), M.white)); sup.position.set(ax, dy + 5, 0); g.add(sup);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.35, B * 1.08), M.white); wing.position.set(ax + 1.8, dy + 9.4, 0); g.add(wing);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, B * 0.8), M.win); strip.position.set(ax + 3.53, dy + 9.0, 0); g.add(strip);
    for (const s of [-1, 1]) for (let f = 0; f < 3; f++) { const w = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.6, 0.06), M.win); w.position.set(ax, dy + 2.4 + f * 2.4, s * (B * 0.43 + 0.04)); g.add(w); }
    const fun = sh(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.5, 4.5, 16), M.funnel)); fun.position.set(ax - 2.5, dy + 12.2, 0); g.add(fun);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.5, 16), M.dark); top.position.set(ax - 2.5, dy + 14.6, 0); g.add(top);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 5, 8), M.dark); mast.position.set(ax + 0.5, dy + 12.4, 0); g.add(mast);
    const bmast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 7, 8), M.crane); bmast.position.set(L * 0.44, dy + 3.5, 0); g.add(bmast);
    for (const [m, x, y, z] of [[M.lamp, ax + 0.5, dy + 15, 0], [M.lamp, L * 0.44, dy + 7.1, 0], [M.red, ax + 1.8, dy + 9.7, -B * 0.54], [M.green, ax + 1.8, dy + 9.7, B * 0.54]]) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), m); b.position.set(x, y, z); b.userData.lamp = true; g.add(b);
    }
    // cờ Việt Nam ở lái
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 4, 6), M.dark); pole.position.set(-L * 0.49, dy + 2, 0); g.add(pole);
    const fg = new THREE.PlaneGeometry(2.1, 1.4, 10, 4); fg.translate(-1.05, -0.7, 0);
    const flag = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: FLAG, side: THREE.DoubleSide, roughness: 0.8 })); flag.position.set(-L * 0.49 - 0.05, dy + 4, 0); g.add(flag);
    scene.add(g);
    return { g, L, B, fg, fgBase: fg.attributes.position.array.slice() };
  }

  // ---------- tàu hàng chạy luồng ----------
  const lane = { o: null, pos: new THREE.Vector3(), head: 0, v: 5.5, name: '', d: 1e9, near: 0, cdT: 0, bumpT: 0, age: 0, el: null, txt: '', soi: false, hop: true, isLane: true };
  let laneT = 25, tipLane = false;
  lane.el = document.createElement('div'); lane.el.className = 'mk'; lane.el.style.borderLeftColor = '#3ddc84'; lane.el.style.display = 'none'; ctx.marks.appendChild(lane.el);
  /** Thả tàu hàng ở 1,4 km, chạy cắt ngang cách tàu HQ 250–450 m. */
  function spawnLane() {
    const name = TEN_TAU[Math.floor(Math.random() * TEN_TAU.length)];
    if (!lane.o) lane.o = build(name); else { lane.o.g.visible = true; }
    lane.name = name; lane.o.g.userData.name = name;
    for (let k = 0; k < 30; k++) {
      const a = ship.head + rand(-1.2, 1.2), x = ship.pos.x + Math.cos(a) * 1400, z = ship.pos.z - Math.sin(a) * 1400;
      if (onLand(x, z, 200) || ctx.towers.some(tw => Math.hypot(x - tw.grp.position.x - tw.ox, z - tw.grp.position.z - tw.oz) < tw.R + 140)) continue;
      const off = rand(250, 450) * (Math.random() < 0.5 ? -1 : 1), px = ship.pos.x - Math.sin(a) * off, pz = ship.pos.z - Math.cos(a) * off;
      lane.pos.set(x, 0, z); lane.head = Math.atan2(-(pz - z), px - x); lane.age = 0; lane.near = 0; lane.soi = false; return true;
    }
    return false;
  }
  function updateLane(dt, t) {
    if (!lane.o || !lane.o.g.visible) {
      if (!ctx.game.started) return;
      laneT -= dt; if (laneT <= 0) { laneT = rand(25, 50); spawnLane(); }
      return;
    }
    const L = lane.o.L, B = lane.o.B; lane.age += dt;
    // giữ hướng; né đảo bằng véc-tơ đẩy
    let ux = Math.cos(lane.head), uz = -Math.sin(lane.head);
    for (const tw of ctx.towers) { const ex = lane.pos.x - tw.grp.position.x - tw.ox, ez = lane.pos.z - tw.grp.position.z - tw.oz, e = Math.hypot(ex, ez) || 1, m = tw.R + 160 - e; if (m > 0) { ux += ex / e * m / 60; uz += ez / e * m / 60; } }
    { const rl = repelLand(lane.pos.x, lane.pos.z, 220, 40); ux += rl[0]; uz += rl[1]; } // tránh bờ trụ sở
    const dh = wrapA(Math.atan2(-uz, ux) - lane.head); lane.head += Math.max(-0.08 * dt, Math.min(0.08 * dt, dh));
    const hx = Math.cos(lane.head), hz = -Math.sin(lane.head);
    lane.yieldT = (lane.yieldT || 0) - dt; const vL = lane.yieldT > 0 ? lane.v * 0.35 : lane.v; // nghe còi HQ: giảm máy nhường đường
    lane.pos.x += hx * vL * dt; lane.pos.z += hz * vL * dt;
    pushHull(lane.pos, lane.head, L, B / 2 + 1.5);
    const x = lane.pos.x, z = lane.pos.z, W = ctx.W;
    const hB = W(x + hx * L * 0.35, z + hz * L * 0.35), hS = W(x - hx * L * 0.35, z - hz * L * 0.35);
    lane.o.g.position.set(x, (hB + hS) / 2 - 0.9, z); lane.o.g.rotation.set(0, lane.head, Math.atan2(hB - hS, L * 0.7) * 0.5);
    // khoảng cách tới thân tàu (đoạn mũi–lái)
    const ax = x - hx * L / 2, az = z - hz * L / 2, vx = hx * L, vz = hz * L, u = Math.max(0, Math.min(1, ((ship.pos.x - ax) * vx + (ship.pos.z - az) * vz) / (L * L)));
    const px = ax + vx * u, pz = az + vz * u, dd = Math.hypot(ship.pos.x - px, ship.pos.z - pz); lane.d = Math.hypot(ship.pos.x - x, ship.pos.z - z);
    lane.cdT -= dt; lane.bumpT -= dt;
    if (dd < B / 2 + 6) { // va chạm: đẩy tàu HQ ra
      const nx = (ship.pos.x - px) / (dd || 1), nz = (ship.pos.z - pz) / (dd || 1), o = B / 2 + 6 - dd;
      ship.pos.x += nx * o; ship.pos.z += nz * o; ship.v *= 0.5;
      if (lane.bumpT <= 0) { lane.bumpT = 5; ctx.uyTin(-8, `Va chạm với tàu hàng hợp pháp ${lane.name}`); }
    }
    if (dd < B / 2 + 30 && Math.abs(ship.v) < 7 && ctx.game.started) {
      lane.near += dt;
      if (!tipLane && lane.near > 1.5) { tipLane = true; ctx.toast(`Tàu ${lane.name} đã làm thủ tục hải quan điện tử, AIS bật, đi đúng luồng — không cần chặn kiểm tra.`, 'info'); }
      if (lane.near > 6 && lane.cdT <= 0) { lane.cdT = 20; lane.near = 0; ctx.uyTin(-5, `Tàu ${lane.name} phản ánh bị cản trở luồng`); }
    } else lane.near = Math.max(0, lane.near - dt);
    // bọt mũi + vệt đuôi
    if (lane.d < 900) for (let k = 0; k < 2; k++) {
      ctx.emitW(x - hx * L * 0.5 + rand(-2, 2), lane.o.g.position.y + 0.3, z - hz * L * 0.5 + rand(-2, 2), -hx * 1.5, rand(0.4, 1.2), -hz * 1.5, rand(2.5, 4), rand(0.9, 1.4));
      const s = Math.random() < 0.5 ? -1 : 1; ctx.emitW(x + hx * L * 0.46 - hz * s * B * 0.4, lane.o.g.position.y + 0.4, z + hz * L * 0.46 + hx * s * B * 0.4, -hz * s * 2, rand(0.6, 1.4), hx * s * 2, 1.2, 0.7);
    }
    if (lane.d < 500) { const p = lane.o.fg.attributes.position, b = lane.o.fgBase; for (let i = 0; i < p.count; i++) { const bx = b[i * 3], d = -bx; p.setZ(i, Math.sin(d * 3 - t * 6 + b[i * 3 + 1]) * 0.12 * d); } p.needsUpdate = true; }
    // nhãn
    const el = lane.el;
    _v.set(x, lane.o.g.position.y + 20, z).project(camera);
    if (lane.d < 1600 && _v.z < 1 && Math.abs(_v.x) < 1.05 && Math.abs(_v.y) < 1.05) {
      const txt = `Tàu container ${lane.name} · AIS · đã thông quan · ${Math.round(lane.d)} m`;
      if (txt !== lane.txt) { lane.txt = txt; el.textContent = txt; }
      el.style.display = ''; el.style.transform = `translate(${((_v.x * 0.5 + 0.5) * innerWidth) | 0}px,${((-_v.y * 0.5 + 0.5) * innerHeight) | 0}px) translate(-50%,-100%)`;
      datNhan(el, lane.d, false, '#3ddc84');
    } else el.style.display = 'none';
    if (lane.age > 60 && lane.d > 1900) { lane.o.g.visible = false; el.style.display = 'none'; }
  }

  // ---------- ống nhòm ----------
  const nh = { on: false, tgt: null, t: 0, done: false };
  const ov = document.createElement('div'); ov.id = 'nhomOv'; ov.hidden = true;
  ov.innerHTML = '<svg width="100%" height="100%"><defs><mask id="nhomMask"><rect width="100%" height="100%" fill="#fff"/><circle id="nhC1" fill="#000"/><circle id="nhC2" fill="#000"/></mask></defs><rect width="100%" height="100%" fill="#000" mask="url(#nhomMask)"/></svg><div class="nhTx"></div>';
  document.body.appendChild(ov);
  const btn = document.createElement('button'); btn.id = 'nhomBtn'; btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="6.5" cy="15" r="4"/><circle cx="17.5" cy="15" r="4"/><path d="M10.5 14h3M4 12l2-7h3l1 7M20 12l-2-7h-3l-1 7"/></g></svg><span>Nhòm</span>';
  document.body.appendChild(btn);
  btn.addEventListener('click', () => toggleNhom());
  addEventListener('keydown', e => { if (e.code === 'KeyN' && !e.repeat && !document.body.classList.contains('kt-open')) toggleNhom(); });
  /** Danh sách thứ soi được: tàu lạ chưa kiểm tra, tàu vi phạm đang lảng vảng, tàu hàng luồng. */
  function soiDuoc() {
    const a = [];
    for (const s of ctx.vessels) if (s.state !== 'xong' && s.d < 1200) a.push({ o: s, x: s.pos.x, z: s.pos.z, y: s.g.position.y + 2, kind: 'lt' });
    for (const f of ctx.foes()) if (!f.dead && !f.hid && f.passive && f.d < 1200) a.push({ o: f, x: f.pos.x, z: f.pos.z, y: f.g.position.y + 2, kind: 'pv' });
    if (lane.o && lane.o.g.visible && lane.d < 1500) a.push({ o: lane, x: lane.pos.x, z: lane.pos.z, y: lane.o.g.position.y + 8, kind: 'ln' });
    return a;
  }
  function toggleNhom() {
    if (nh.on) return offNhom();
    if (!ctx.game.started) return;
    const list = soiDuoc(); if (!list.length) { ctx.toast('Không có tàu nào trong tầm ống nhòm (1,2 km).', 'info'); return; }
    // chọn tàu gần hướng mũi nhất (ưu tiên thứ chưa soi)
    const fx = Math.cos(ship.head), fz = -Math.sin(ship.head);
    let best = null, bs = 1e9;
    for (const it of list) { const dx = it.x - ship.pos.x, dz = it.z - ship.pos.z, d = Math.hypot(dx, dz) || 1, ang = Math.acos(Math.max(-1, Math.min(1, (dx * fx + dz * fz) / d))); const sc = ang * 600 + d * 0.4 + (it.o.soi ? 800 : 0); if (sc < bs) { bs = sc; best = it; } }
    nh.on = true; nh.tgt = best; nh.t = 0; nh.done = false; ov.hidden = false; btn.classList.add('on'); document.body.classList.add('nhom-on'); layout();
    ov.querySelector('.nhTx').textContent = 'Đang soi…';
  }
  function offNhom() { nh.on = false; nh.tgt = null; ov.hidden = true; btn.classList.remove('on'); document.body.classList.remove('nhom-on'); camera.fov = ctx.fovFor(); camera.updateProjectionMatrix(); }
  function layout() { const r = Math.min(innerWidth, innerHeight) * 0.3, c1 = ov.querySelector('#nhC1'), c2 = ov.querySelector('#nhC2'); c1.setAttribute('cx', innerWidth / 2 - r * 0.78); c2.setAttribute('cx', innerWidth / 2 + r * 0.78); for (const c of [c1, c2]) { c.setAttribute('cy', innerHeight / 2); c.setAttribute('r', r); } }
  addEventListener('resize', () => nh.on && layout());
  const NGHI = ['hàng phủ bạt kín trên boong, mớn nước sâu bất thường', 'không thấy số hiệu, đèn hành trình tắt', 'thuyền viên liên tục ngoái nhìn, tàu tăng tốc dần'];
  const SACH = ['lưới cá, đèn câu, ngư dân đang làm việc', 'số hiệu rõ ràng, hành trình bình thường'];
  /** Lộ dấu hiệu của thứ đang soi. */
  function reveal(it) {
    const o = it.o; let msg;
    if (it.kind === 'lt') { o.known = true; msg = o.lau ? `Ống nhòm: tàu ${o.name} — ${NGHI[Math.floor(Math.random() * NGHI.length)]}. NGHI VẤN!` : `Ống nhòm: tàu ${o.name} — ${SACH[Math.floor(Math.random() * SACH.length)]}. Không dấu hiệu vi phạm.`; }
    else if (it.kind === 'pv') msg = `Ống nhòm: ${o.ten.toLowerCase()} — xác nhận vi phạm, áp sát khống chế!`;
    else msg = `Ống nhòm: tàu ${o.name} — AIS bật, đi đúng luồng, hàng đã thông quan. Không cần chặn.`;
    if (!o.soi) { o.soi = true; ctx.score(20); }
    ov.querySelector('.nhTx').textContent = it.kind === 'ln' ? 'Đã thông quan — không cần chặn' : it.kind === 'pv' || o.lau ? 'NGHI VẤN — áp sát kiểm tra!' : 'Không dấu hiệu vi phạm';
    ctx.toast(msg, it.kind === 'ln' || (it.kind === 'lt' && !o.lau) ? 'info' : 'bad');
  }
  /** Gọi sau khi main.js đặt máy quay: đang nhòm thì đặt máy lên ca-bin, phóng to vào mục tiêu. @returns {boolean} */
  function camHook(dt) {
    if (!nh.on) return false;
    const it = nh.tgt, o = it.o;
    if (it.kind === 'lt') { it.x = o.pos.x; it.z = o.pos.z; it.y = o.g.position.y + 2; } else if (it.kind === 'pv') { if (o.dead) { offNhom(); return false; } it.x = o.pos.x; it.z = o.pos.z; it.y = o.g.position.y + 2; } else { it.x = lane.pos.x; it.z = lane.pos.z; }
    camera.position.set(0.9, 6.2, 0); ctx.boat.localToWorld(camera.position);
    camera.lookAt(_w.set(it.x, it.y, it.z));
    const d = Math.hypot(it.x - ship.pos.x, it.z - ship.pos.z), fov = Math.max(3, Math.min(20, 2 * Math.atan(28 / Math.max(d, 1)) * 180 / Math.PI));
    if (Math.abs(camera.fov - fov) > 0.05) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 6); camera.updateProjectionMatrix(); }
    nh.t += dt;
    if (!nh.done && nh.t > 1.4) { nh.done = true; reveal(it); }
    if (nh.done && nh.t > 4.6) offNhom();
    return true;
  }

  // ---------- bộ đàm trụ sở ----------
  let zone = null, radioT = 50;
  const huong = (x, z) => HUONG[Math.round(((Math.atan2(x - ship.pos.x, -(z - ship.pos.z)) * 180 / Math.PI + 360) % 360) / 45) % 8];
  /** Mở một vùng khả nghi quanh (x, z). */
  function openZone(x, z, ly) {
    const a = rand(0, 6.28), r = rand(40, 120);
    zone = { x: x + Math.cos(a) * r, z: z + Math.sin(a) * r, r: 220, ttl: 150 };
    const d = Math.round(Math.hypot(zone.x - ship.pos.x, zone.z - ship.pos.z) / 50) * 50;
    ctx.toast(`Bộ đàm trụ sở: ${ly} ở hướng ${huong(zone.x, zone.z)}, cách khoảng ${d} m. Đã khoanh vùng trên hải đồ.`, 'info');
    ctx.sfx && ctx.sfx('radio');
  }
  function updateRadio(dt) {
    if (!ctx.game.started || ctx.game.over) return;
    if (zone) {
      zone.ttl -= dt;
      if (Math.hypot(ship.pos.x - zone.x, ship.pos.z - zone.z) < zone.r) { zone = null; ctx.score(100); ctx.toast('Đã tới vùng trụ sở báo (+100). Dùng ống nhòm (N) soi tàu khả nghi quanh đây.', 'good'); }
      else if (zone.ttl <= 0) zone = null;
      return;
    }
    radioT -= dt; if (radioT > 0) return; radioT = rand(80, 110);
    const c = [];
    for (const s of ctx.vessels) if (s.lau && s.state === 'troi' && (!s.known || s.lost) && s.d > 300) c.push(['lt', s]);
    for (const f of ctx.foes()) if (!f.dead && f.passive && f.d > 350) c.push(['pv', f]);
    if (!c.length) return;
    const [k, o] = c[Math.floor(Math.random() * c.length)];
    openZone(o.pos.x, o.pos.z, k === 'lt' ? 'tin báo có tàu chở hàng lậu' : `phát hiện ${o.ten.toLowerCase()}`);
  }
  /** Bỏ lọt tàu lậu ở màn khám: trụ sở khoanh vùng tàu đó ngay. */
  function report(s) { setTimeout(() => openZone(s.pos.x, s.pos.z, `tin báo tàu ${s.name} chở hàng lậu`), 2600); }

  return {
    update(dt, t) { updateLane(dt, t); updateRadio(dt); },
    camHook, report, toggleNhom,
    /** Còi hiệu lệnh HQ trong 400 m: tàu hàng giảm máy 12 giây nhường đường. @returns {string|null} tên tàu */
    onHorn() { if (!lane.o || !lane.o.g.visible || lane.d > 400) return null; lane.yieldT = 12; return lane.name; },
    /** Vẽ tàu hàng (chữ nhật xám) và vùng khả nghi lên ra-đa. */
    radar(c, P, R, k) {
      if (lane.o && lane.o.g.visible) {
        const [x, y] = P(lane.pos.x, lane.pos.z);
        if (Math.hypot(x - R, y - R) < R - 6) { const [x2, y2] = P(lane.pos.x + Math.cos(lane.head) * 10, lane.pos.z - Math.sin(lane.head) * 10); c.save(); c.translate(x, y); c.rotate(Math.atan2(y2 - y, x2 - x)); c.fillStyle = '#b8c4cc'; c.fillRect(-32 * k - 2, -3, 64 * k + 4, 6); c.restore(); }
      }
      if (zone) {
        let [x, y] = P(zone.x, zone.z); const rr = zone.r * k;
        if (Math.hypot(x - R, y - R) - rr > R) { const a = Math.atan2(y - R, x - R); x = R + Math.cos(a) * (R - 8); y = R + Math.sin(a) * (R - 8); c.fillStyle = '#ffd54a'; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); }
        else { c.strokeStyle = 'rgba(255,213,74,.85)'; c.setLineDash([4, 4]); c.beginPath(); c.arc(x, y, rr, 0, 7); c.stroke(); c.setLineDash([]); }
      }
    },
    /** Vẽ tàu hàng và vùng khả nghi lên hải đồ. */
    map(c, P) {
      if (lane.o && lane.o.g.visible) { const [x, y] = P(lane.pos.x, lane.pos.z); c.fillStyle = '#b8c4cc'; c.fillRect(x - 6, y - 3, 12, 6); c.fillText(`${lane.name} · đã thông quan`, x, y - 9); }
      if (zone) {
        const [x, y] = P(zone.x, zone.z), [x2] = P(zone.x + zone.r, zone.z);
        c.strokeStyle = 'rgba(255,213,74,.9)'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.arc(x, y, x2 - x, 0, 7); c.stroke(); c.setLineDash([]);
        c.fillStyle = 'rgba(255,213,74,.12)'; c.fill(); c.fillStyle = '#ffd54a'; c.fillText('Vùng trụ sở báo tàu khả nghi', x, y - (x2 - x) - 8);
      }
    },
    snap: () => ({ lane: lane.o && lane.o.g.visible ? [lane.name, Math.round(lane.d)] : null, zone: zone ? Math.round(Math.hypot(zone.x - ship.pos.x, zone.z - ship.pos.z)) : null, nhom: nh.on }),
    _test: { spawnLane, openZone, lane },
  };
}
