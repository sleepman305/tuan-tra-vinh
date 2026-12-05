/**
 * Xuồng chiến đấu hộ tống tàu Hải quan (lệnh HT 05/12/2026: "mua được cả xuồng chiến đấu bám theo tàu mẹ, auto đi theo
 * và chiến đấu, có thì áp vào tàu nào là auto kiểm tra luôn").
 *
 * Mỗi khung hình xuồng chọn một việc theo thứ tự ưu tiên:
 *   1. "danh": có hải tặc / tàu buôn lậu / tàu lạ đang bỏ chạy trong 260 m quanh tàu mẹ → lượn quanh ở 70 m và bắn.
 *   2. "kiem": có tàu lạ chưa kiểm tra (đang trôi hoặc đã dừng) trong 420 m quanh tàu mẹ → áp sát dưới 18 m,
 *      giữ 3 giây rồi gọi inspect() của main.js (tính vào số tàu đã kiểm tra, tàu lậu bị tạm giữ như tàu mẹ làm).
 *   3. "theo": đi trước chếch hai bên mũi tàu mẹ (12 m trước, 18 m ngang).
 * Bị địch bắn (HT duyệt "làm hết" 05/12/2026, mục 7): hải tặc có thể quay súng sang xuồng gần chúng hơn tàu mẹ.
 *   Xuồng có thân xuồng riêng (70, từ 2 sao 95); hết thì "hỏng nặng": bốc khói, thôi đánh, tự chạy về cầu cảng trụ sở,
 *   sửa 10 giây rồi quay lại đội hình. Thanh máu xuồng hiện trên nhãn xanh khi bị thương.
 * Mức sao (khoang.js, hạng mục 'xuong'): 1 = một xuồng; 2 = súng ×1,5 và nhanh hơn; 3 = hai xuồng.
 */
import * as THREE from 'three';
import { BASE } from './tru-so.js';
import { datNhan } from './nhan.js';
import { pushHull, repelLand } from './dia-hinh.js';

const R = (a, b) => a + Math.random() * (b - a);
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));

/**
 * @param {object} ctx { scene, ship, boat, H:{vesselHull, shadowy}, W(x,z) độ cao sóng, foes, vessels, towers, fx, sfx,
 *   shoot(p0,tgt,acc,sp,dmg,col), emitW, inspect(s, auto), toast, fire() hệ số hoả lực tàu mẹ, started(), camera, marks (khung chứa nhãn) }
 * @returns {{setLevel(n), update(dt,t), hurt(e,dmg,p), list}} list: các xuồng { pos, head, v, g, hp, hpMax, down } để địch chọn làm mục tiêu.
 */
export function createEscorts(ctx) {
  const list = [];
  let lv = 0;
  const M = {
    hull: new THREE.MeshPhysicalMaterial({ color: 0x14244a, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 }),
    yel: new THREE.MeshStandardMaterial({ color: 0xf2b705, roughness: 0.4 }),
    white: new THREE.MeshPhysicalMaterial({ color: 0xf2f4f6, roughness: 0.35, clearcoat: 0.8 }),
    sky: new THREE.MeshPhysicalMaterial({ color: 0x2b78d0, roughness: 0.3, clearcoat: 1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0c1824, roughness: 0.05, metalness: 0.3, clearcoat: 1 }),
    gun: new THREE.MeshStandardMaterial({ color: 0x23272c, roughness: 0.45, metalness: 0.8 }),
    tube: new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.6 }),
    vest: new THREE.MeshStandardMaterial({ color: 0xff6a1a, roughness: 0.6 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xc98d68, roughness: 0.7 }),
    navy: new THREE.MeshStandardMaterial({ color: 0x1d2c4a, roughness: 0.8 }),
    blue: new THREE.MeshBasicMaterial({ color: new THREE.Color(0x3a6bff).multiplyScalar(4) }),
  };
  /** Dựng một xuồng: thân xanh than sơn bóng, sọc vàng, phao hơi xám hai mạn, cabin lái trắng – xanh, súng máy mũi. */
  function build(idx) {
    const g = new THREE.Group(); g.rotation.order = 'YXZ';
    const sh = m => ctx.H.shadowy(m);
    const put = (m, x, y, z, p = g) => { m.position.set(x, y, z); p.add(m); return sh(m); };
    const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    const L = 10, B = 3.1;
    const hull = sh(ctx.H.vesselHull(L, B, M.hull, 0.5)); hull.scale.y = 0.62; g.add(hull);
    for (const s of [-1, 1]) {
      put(box(L * 0.7, 0.16, 0.04, M.yel), -0.4, 0.62, s * (B * 0.47));
      const t = put(new THREE.Mesh(new THREE.CapsuleGeometry(0.26, L * 0.62, 4, 10), M.tube), -0.5, 0.5, s * (B * 0.5)); t.rotation.z = Math.PI / 2;
    }
    put(box(L * 0.84, 0.05, B * 0.78, M.navy), 0, 0.82, 0);
    put(box(2.1, 1.0, 1.9, M.white), -1.2, 1.35, 0);
    put(box(2.12, 0.18, 1.92, M.sky), -1.2, 1.9, 0);
    const ws = put(box(0.05, 0.55, 1.7, M.glass), -0.12, 1.6, 0); ws.rotation.z = -0.35;
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 6), M.gun), -1.6, 2.7, 0);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), M.blue); lamp.position.set(-1.6, 3.42, 0); lamp.userData.lamp = true; g.add(lamp);
    // súng máy mũi trên bệ xoay + chiến sĩ áo phao cam
    const yaw = new THREE.Group(); yaw.position.set(2.6, 0.9, 0); g.add(yaw);
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.7, 10), M.gun), 0, 0.35, 0, yaw);
    const bar = put(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.5, 8), M.gun), 0.75, 0.78, 0, yaw); bar.rotation.z = Math.PI / 2;
    put(box(0.5, 0.28, 0.28, M.gun), 0.05, 0.78, 0, yaw);
    put(new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.45, 4, 8), M.vest), -0.55, 0.85, 0, yaw);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), M.skin), -0.55, 1.38, 0, yaw);
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 10), M.navy), -0.55, 1.5, 0, yaw);
    put(new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.4, 4, 8), M.vest), -1.2, 1.15, 0.45);
    ctx.scene.add(g);
    const side = idx % 2 ? 1 : -1;
    const el = document.createElement('div'); el.className = 'mk foe esc'; el.innerHTML = `<span>Xuồng hộ tống ${idx + 1}</span><div class="hpb"><u></u></div>`; el.style.display = 'none';
    if (ctx.marks) ctx.marks.appendChild(el);
    const hpMax = lv >= 2 ? 95 : 70;
    const p = ctx.ship.pos;
    return { g, yaw, L, B, pos: new THREE.Vector3(p.x - Math.cos(ctx.ship.head) * 20, 0, p.z + Math.sin(ctx.ship.head) * 20 + side * 10), head: ctx.ship.head, v: 0,
      side, task: 'theo', tgt: null, gunT: 0, burst: 0, inspT: 0, hp: hpMax, hpMax, down: false, repT: 0, el, idx };
  }
  /** Đặt mức sao xuồng (0–3): thêm/bớt số xuồng cho khớp. */
  function setLevel(n) {
    lv = n; const want = n >= 3 ? 2 : n >= 1 ? 1 : 0;
    while (list.length < want) list.push(build(list.length));
    while (list.length > want) { const e = list.pop(); ctx.scene.remove(e.g); e.el.remove(); }
    const hm = n >= 2 ? 95 : 70; for (const e of list) { if (!e.down) e.hp += hm - e.hpMax; e.hpMax = hm; }
  }
  /** Chỗ sửa xuồng: mặt nước trước cầu cảng trụ sở. */
  const REP = { x: BASE.x - 34, z: BASE.z + 16 };
  /**
   * Xuồng trúng đạn địch. Hết thân xuồng → hỏng nặng, tự về trụ sở sửa.
   * @param {object} e xuồng. @param {number} dmg sát thương. @param {THREE.Vector3} [p] điểm trúng (tia lửa).
   */
  function hurt(e, dmg, p) {
    if (e.down) return;
    e.hp -= dmg; e.hitT = 0.15;
    if (p) ctx.fx.sparks(p, 5);
    if (e.hp <= 0) {
      e.hp = 0; e.down = true; e.repT = 0; e.tgt = null; e.task = 've';
      ctx.fx.explode(_p.set(e.pos.x, e.g.position.y + 1, e.pos.z), 0.7); ctx.sfx('no', 0.5);
      ctx.toast(`Xuồng hộ tống ${e.idx + 1} trúng đạn hỏng nặng — tự chạy về trụ sở sửa chữa.`, 'bad');
    }
  }
  const _p = new THREE.Vector3(), _q = new THREE.Vector3();
  /** Cập nhật mọi xuồng mỗi khung hình. */
  function update(dt, t) {
    if (!list.length) return;
    const sp = ctx.ship, hx0 = Math.cos(sp.head), hz0 = -Math.sin(sp.head);
    const vmax = lv >= 2 ? 19 : 16, dmgK = lv >= 2 ? 1.5 : 1;
    for (const e of list) {
      const dShip = Math.hypot(e.pos.x - sp.pos.x, e.pos.z - sp.pos.z);
      // 1) chọn việc
      let tgt = null, bd = 1e9, task = e.down ? 've' : 'theo';
      if (ctx.started() && !e.down) {
        for (const f of ctx.foes) {
          if (f.dead) continue; const dm = Math.hypot(f.pos.x - sp.pos.x, f.pos.z - sp.pos.z); if (dm > 260) continue;
          const de = Math.hypot(f.pos.x - e.pos.x, f.pos.z - e.pos.z); if (de < bd) { bd = de; tgt = f; task = 'danh'; }
        }
        if (!tgt) for (const s of ctx.vessels) {
          if (s.state !== 'chay' || !s.g.visible) continue; const dm = Math.hypot(s.pos.x - sp.pos.x, s.pos.z - sp.pos.z); if (dm > 260) continue;
          const de = Math.hypot(s.pos.x - e.pos.x, s.pos.z - e.pos.z); if (de < bd) { bd = de; tgt = s; task = 'danh'; }
        }
        if (!tgt) for (const s of ctx.vessels) {
          if (s.state === 'xong' || s.state === 'chay' || s.lost || list.some(o => o !== e && o.tgt === s && o.task === 'kiem')) continue;
          const dm = Math.hypot(s.pos.x - sp.pos.x, s.pos.z - sp.pos.z); if (dm > 420) continue;
          const de = Math.hypot(s.pos.x - e.pos.x, s.pos.z - e.pos.z); if (de < bd) { bd = de; tgt = s; task = 'kiem'; }
        }
      }
      if (tgt !== e.tgt) e.inspT = 0;
      e.tgt = tgt; e.task = task;
      // 2) điểm đến
      let gx, gz, vT;
      if (task === 've') { // hỏng: chạy chậm về chỗ sửa trước cầu cảng
        gx = REP.x; gz = REP.z; const d = Math.hypot(gx - e.pos.x, gz - e.pos.z); vT = Math.min(9, d * 0.4);
        if (d < 16) { e.repT += dt; e.hp = Math.min(e.hpMax, e.hpMax * e.repT / 10);
          if (e.repT >= 10) { e.down = false; e.hp = e.hpMax; ctx.toast(`Xuồng hộ tống ${e.idx + 1} đã sửa xong, quay lại đội hình.`, 'good'); } }
      } else if (task === 'danh') { // lượn quanh mục tiêu ở 70 m
        const dx = e.pos.x - tgt.pos.x, dz = e.pos.z - tgt.pos.z, d = Math.hypot(dx, dz) || 1, a = Math.atan2(dz, dx) + 0.5 * e.side;
        gx = tgt.pos.x + Math.cos(a) * 70; gz = tgt.pos.z + Math.sin(a) * 70; vT = vmax * (d > 120 ? 1 : 0.75);
      } else if (task === 'kiem') { // áp mạn cách 12 m
        const hx = Math.cos(tgt.head), hz = -Math.sin(tgt.head);
        gx = tgt.pos.x + hz * 12 * e.side; gz = tgt.pos.z - hx * 12 * e.side;
        const d = Math.hypot(gx - e.pos.x, gz - e.pos.z); vT = Math.min(vmax, d * 0.5);
      } else { // đội hình: đi trước chếch hai bên mũi tàu mẹ (12 m trước, 18 m ngang) để nằm trong khung máy quay sau lái
        gx = sp.pos.x + hx0 * 12 + hz0 * 18 * e.side; gz = sp.pos.z + hz0 * 12 - hx0 * 18 * e.side;
        const d = Math.hypot(gx - e.pos.x, gz - e.pos.z); vT = Math.min(vmax, Math.abs(sp.v) + d * 0.35);
      }
      let ux = gx - e.pos.x, uz = gz - e.pos.z; const ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul;
      // tránh đảo, tránh tàu mẹ và xuồng kia
      for (const tw of ctx.towers) {
        const ex = e.pos.x - tw.grp.position.x - tw.ox, ez = e.pos.z - tw.grp.position.z - tw.oz, en = Math.hypot(ex, ez) || 1, m = tw.R + 40 - en;
        if (m > 0) { ux += ex / en * m / 20; uz += ez / en * m / 20; }
        if (en < tw.R + 4) { e.pos.x += ex / en * (tw.R + 4 - en); e.pos.z += ez / en * (tw.R + 4 - en); }
      }
      { const rl = repelLand(e.pos.x, e.pos.z, 50, 20); ux += rl[0]; uz += rl[1]; }
      for (const o of [{ pos: sp.pos, r: 14 }, ...list.filter(o => o !== e).map(o => ({ pos: o.pos, r: 8 }))]) {
        const ex = e.pos.x - o.pos.x, ez = e.pos.z - o.pos.z, en = Math.hypot(ex, ez) || 1;
        if (en < o.r * 1.6) { ux += ex / en * 1.5; uz += ez / en * 1.5; } if (en < o.r) { e.pos.x += ex / en * (o.r - en); e.pos.z += ez / en * (o.r - en); }
      }
      if (ul < 4 && task === 'theo') { ux = hx0; uz = hz0; }
      const want = Math.atan2(-uz, ux), dh = wrapA(want - e.head);
      e.head += Math.max(-1.7 * dt, Math.min(1.7 * dt, dh));
      e.v += (vT * (Math.abs(dh) > 1.4 ? 0.6 : 1) - e.v) * (1 - Math.exp(-dt * 1.2));
      const hx = Math.cos(e.head), hz = -Math.sin(e.head);
      e.pos.x += hx * e.v * dt; e.pos.z += hz * e.v * dt;
      pushHull(e.pos, e.head, 9, 2.5);
      // xa tàu mẹ quá (bị bỏ lại) thì dịch chuyển về đội hình cho khỏi lạc
      if (dShip > 900 && !e.down) { e.pos.set(sp.pos.x - hx0 * 22, 0, sp.pos.z - hz0 * 22); e.head = sp.head; }
      // 3) nổi theo sóng
      const W = ctx.W, x = e.pos.x, z = e.pos.z, hl = e.L * 0.35, bw = e.B * 0.45;
      const hB = W(x + hx * hl, z + hz * hl), hS = W(x - hx * hl, z - hz * hl), hR = W(x - hz * bw, z + hx * bw), hL = W(x + hz * bw, z - hx * bw);
      e.g.position.set(x, (hB + hS + hR + hL) / 4 - 0.1, z);
      e.g.rotation.set(-Math.atan2(hR - hL, bw * 2) * 0.7 - Math.max(-0.12, Math.min(0.12, dh)) * 0.6, e.head, Math.atan2(hB - hS, hl * 2) * 0.8 + Math.min(0.08, e.v / 200));
      e.g.updateMatrixWorld(true);
      if (e.v > 3 && dShip < 700) { // vệt bọt đuôi + sóng mũi
        const k = 40 * Math.min(1, e.v / 14) * dt;
        for (let n = k; n > 0; n -= 1) if (n >= 1 || Math.random() < n) {
          ctx.emitW(x - hx * e.L * 0.5 + R(-0.6, 0.6), e.g.position.y + 0.1, z - hz * e.L * 0.5 + R(-0.6, 0.6), -hx * 1.5, 0.5 + Math.random() * 1.5, -hz * 1.5, 1.6 + Math.random() * 1.6, 0.45 + Math.random() * 0.4);
          if (e.v > 9) { const s = Math.random() < 0.5 ? -1 : 1; ctx.emitW(x + hx * e.L * 0.35 - hz * s * 1.6, e.g.position.y + 0.2, z + hz * e.L * 0.35 + hx * s * 1.6, -hz * s * 2.4, 1 + Math.random(), hx * s * 2.4, 1.4, 0.4); }
        }
      }
      if (e.down || e.hp < e.hpMax * 0.4) ctx.fx.blackSmoke(_q.set(x - hx * 2, e.g.position.y + 1.6, z - hz * 2), 0.7, dt, hx * e.v, hz * e.v);
      // nhãn + thanh máu xuồng (chỉ hiện khi bị thương hoặc đang về sửa)
      e.hitT = (e.hitT || 0) - dt;
      if (ctx.camera && (e.hp < e.hpMax || e.down) && dShip < 900) {
        _q.set(x, e.g.position.y + 4.5, z).project(ctx.camera);
        if (_q.z < 1 && Math.abs(_q.x) < 1.05 && Math.abs(_q.y) < 1.05) {
          e.el.style.display = ''; e.el.querySelector('u').style.width = (100 * e.hp / e.hpMax).toFixed(1) + '%';
          const txt = e.down ? `Xuồng ${e.idx + 1} · về trụ sở sửa` : `Xuồng hộ tống ${e.idx + 1}`; if (e.el.firstChild.textContent !== txt) e.el.firstChild.textContent = txt;
          e.el.style.transform = `translate(${((_q.x * 0.5 + 0.5) * innerWidth) | 0}px,${((-_q.y * 0.5 + 0.5) * innerHeight) | 0}px) translate(-50%,-100%)`;
          e.el.classList.toggle('hit', e.hitT > 0); datNhan(e.el, dShip, false, '#4fb3ff');
        } else e.el.style.display = 'none';
      } else e.el.style.display = 'none';
      // 4) súng mũi quay theo mục tiêu; bắn khi "danh" và trong 210 m
      const aimTo = tgt || null; let yawW = e.head;
      if (aimTo) yawW = Math.atan2(-(aimTo.pos.z - z), aimTo.pos.x - x);
      e.yaw.rotation.y += wrapA(yawW - e.head - e.yaw.rotation.y) * (1 - Math.exp(-dt * 5));
      if (task === 'danh' && bd < 210) {
        e.burst -= dt; e.gunT -= dt;
        if (e.burst < -1.1) e.burst = 1.6; // loạt 1,6 s, nghỉ 1,1 s
        while (e.burst > 0 && e.gunT <= 0) {
          e.gunT += 1 / 7;
          e.yaw.updateMatrixWorld(true); const p0 = e.yaw.localToWorld(_p.set(1.55, 0.78, 0)).clone();
          const dir = ctx.shoot(p0, tgt, 0.42, 420, 3 * dmgK * ctx.fire(), [4, 2.6, 0.9]);
          ctx.fx.muzzle(p0, dir, 0.8); ctx.sfx('mg', 0.45);
        }
      } else e.gunT = Math.max(0, e.gunT);
      // 5) kiểm tra tàu: dưới 18 m, xuồng chạy chậm, giữ 3 giây
      if (task === 'kiem') {
        const d = Math.hypot(tgt.pos.x - x, tgt.pos.z - z);
        if (d < 18) {
          e.inspT += dt;
          if (e.inspT >= 3) { e.inspT = 0; ctx.toast(`Xuồng hộ tống đã áp mạn kiểm tra tàu ${tgt.name}.`, 'info'); ctx.inspect(tgt, true); }
        } else e.inspT = Math.max(0, e.inspT - dt);
      }
    }
  }
  return { setLevel, update, hurt, list, level: () => lv, _q };
}
