/**
 * BẤT NGỜ TRÊN VỊNH (03/12/2026) — những điều người chơi tự khám phá, cố ý KHÔNG ghi trong màn hướng dẫn.
 *
 * 1. caheo   — đàn cá heo bất chợt nhảy theo mũi tàu khi chạy nhanh ở vùng nước trống.
 * 2. buom    — thuyền buồm nâu truyền thống trôi ngang (hay gặp lúc chiều, hoàng hôn, bình minh); có tiếng sáo trúc.
 * 3. dulich  — tàu du lịch đi qua, du khách vẫy tay; bấm còi khi ở gần thì họ hò reo, tung giấy màu, được thưởng.
 * 4. phaohoa — đánh chìm tàu mẹ Hắc Long: pháo hoa đỏ – vàng và cờ đỏ sao vàng lớn kéo lên đuôi tàu.
 * Kèm huy hiệu THÀNH TÍCH bật lên lần đầu (lưu trên máy bằng localStorage): 4 bất ngờ trên + qua Hòn Gà Chọi + diệt 10 hải tặc.
 *
 * Gọi thử: ?batngo=caheo|buom|dulich|phaohoa (bày ngay gần tàu sau khi bắt đầu; huy hiệu luôn bật để xem).
 *
 * @param {object} ctx { scene, boat, ship, fwd, game, toast, emitW, waveH(x,z), getAudio(), soundOn(), buoi(), QS, CD, towers, renderer, camera, gaChoi }
 * @returns {{ update(dt:number, t:number):void, onHorn():void, trigger(name:string):void }}
 */
import * as THREE from 'three';
import { texAI } from './anh-ai.js';

const TT = {
  caheo: ['🐬', 'Bạn đồng hành của vịnh', 'Đàn cá heo chạy theo mũi tàu'],
  buom: ['⛵', 'Cánh buồm nâu', 'Gặp thuyền buồm truyền thống trên vịnh'],
  dulich: ['📣', 'Thân thiện với du khách', 'Kéo còi chào tàu du lịch'],
  phaohoa: ['🎆', 'Bình yên cho vịnh', 'Đánh chìm tàu mẹ Hắc Long'],
  gachoi: ['🐓', 'Qua Hòn Gà Chọi', 'Đi ngang biểu tượng của vịnh Hạ Long'],
  diet10: ['⚓', 'Lá chắn vùng biển', 'Đánh chìm 10 tàu hải tặc'],
};
const KHO = 'tuantravinh.thanhtich';

export function initBatNgo(ctx) {
  const { scene, boat, ship, game, CD } = ctx;
  const W = (x, z) => ctx.waveH(x, z);
  const rnd = Math.random;
  const TEST = ctx.QS.get('batngo');
  let T = 0;

  // ---------- Âm thanh tổng hợp (WebAudio của trò chơi) ----------
  const au = () => { const a = ctx.getAudio(); return a && ctx.soundOn() ? a : null; };
  /** Một nốt: tần số trượt f0→f1, có rung (vib Hz độ sâu). */
  function tone(f0, f1, dur, type = 'sine', vol = 0.06, delay = 0, vib = 0) {
    const a = au(); if (!a) return; const c = a.ctx, n = c.currentTime + delay;
    const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, n);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, n + dur);
    if (vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.5; lg.gain.value = vib; l.connect(lg).connect(o.frequency); l.start(n); l.stop(n + dur + 0.05); }
    g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(vol, n + Math.min(0.06, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, n + dur);
    o.connect(g).connect(c.destination); o.start(n); o.stop(n + dur + 0.05);
  }
  /** Một tràng tiếng ồn qua bộ lọc (sóng vỗ, pháo nổ, tiếng vỗ tay…). */
  function noise(dur, type, freq, vol, delay = 0, q = 0.8, attack = 0.005) {
    const a = au(); if (!a) return; const c = a.ctx, n = c.currentTime + delay;
    const s = c.createBufferSource(); s.buffer = a.buf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(vol, n + attack); g.gain.exponentialRampToValueAtTime(0.0001, n + dur);
    s.connect(f).connect(g).connect(c.destination); s.start(n, rnd() * 1.5); s.stop(n + dur + 0.05);
  }
  const near = (x, z, R = 400) => Math.max(0.12, Math.min(1, 1 - Math.hypot(x - ship.pos.x, z - ship.pos.z) / R));
  /** Gắn con vào cha ở độ cao y (Object3D.add trả về CHA nên không xâu chuỗi được). */
  const at = (parent, m, y) => { m.position.y = y; parent.add(m); return m; };
  const clearAt = (x, z, r) => ctx.towers.every(tw => Math.hypot(x - tw.grp.position.x - tw.ox, z - tw.grp.position.z - tw.oz) > tw.R + r);

  // ---------- Huy hiệu thành tích ----------
  let got = {}; try { got = JSON.parse(localStorage.getItem(KHO) || '{}'); } catch { got = {}; }
  const badge = document.createElement('div'); badge.id = 'bnBadge';
  badge.innerHTML = '<i></i><div><em>Thành tích mới</em><b></b><span></span></div>';
  document.body.appendChild(badge);
  const bq = []; let bT = 0, bOn = false;
  /** Trao thành tích (chỉ lần đầu trên máy này, trừ khi đang gọi thử). */
  function award(k) {
    if (got[k] && TEST !== k) return;
    got[k] = Date.now(); try { localStorage.setItem(KHO, JSON.stringify(got)); } catch { /* chế độ riêng tư: bỏ qua */ }
    bq.push(k);
  }
  function showBadge(k) {
    const [ic, ten, mo] = TT[k];
    badge.querySelector('i').textContent = ic; badge.querySelector('b').textContent = ten; badge.querySelector('span').textContent = mo;
    badge.classList.remove('in'); void badge.offsetWidth; badge.classList.add('in'); bOn = true; bT = 0;
    [784, 988, 1175, 1568].forEach((f, i) => tone(f, f, 0.5, 'triangle', 0.05, i * 0.09));
  }

  // ---------- Hạt pháo hoa / giấy màu (điểm sáng HDR, bloom làm toả) ----------
  const FN = 5000, fPos = new Float32Array(FN * 3), fCol = new Float32Array(FN * 3), fA = new Float32Array(FN), fS = new Float32Array(FN);
  const fVel = new Float32Array(FN * 3), fLife = new Float32Array(FN), fMax = new Float32Array(FN), fDrag = new Float32Array(FN), fG = new Float32Array(FN);
  let fHead = 0;
  const fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3).setUsage(THREE.DynamicDrawUsage));
  fGeo.setAttribute('aCol', new THREE.BufferAttribute(fCol, 3).setUsage(THREE.DynamicDrawUsage));
  fGeo.setAttribute('aA', new THREE.BufferAttribute(fA, 1).setUsage(THREE.DynamicDrawUsage));
  fGeo.setAttribute('aS', new THREE.BufferAttribute(fS, 1).setUsage(THREE.DynamicDrawUsage));
  const fMat = new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 400 } }, transparent: true, depthWrite: false, fog: false,
    vertexShader: `attribute vec3 aCol; attribute float aA, aS; uniform float uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aS * uScale / max(-mv.z, 1.), 0., 48.); vC = aCol; vA = aA; }`,
    fragmentShader: `varying vec3 vC; varying float vA;
      void main(){ vec2 q = gl_PointCoord - .5; float d2 = dot(q, q) * 4.; float a = exp(-d2 * 3.) * vA; if (a < .01) discard;
        gl_FragColor = vec4(vC * (1. + 2.5 * exp(-d2 * 14.)), a); }`,
  });
  const fPts = new THREE.Points(fGeo, fMat); fPts.frustumCulled = false; fPts.renderOrder = 4; scene.add(fPts);
  /** Phát một hạt. */
  function spark(x, y, z, vx, vy, vz, life, size, col, drag = 0.985, grav = 6) {
    const i = fHead; fHead = (fHead + 1) % FN;
    fPos[i * 3] = x; fPos[i * 3 + 1] = y; fPos[i * 3 + 2] = z; fVel[i * 3] = vx; fVel[i * 3 + 1] = vy; fVel[i * 3 + 2] = vz;
    fLife[i] = 0; fMax[i] = life; fS[i] = size; fCol[i * 3] = col.r; fCol[i * 3 + 1] = col.g; fCol[i * 3 + 2] = col.b; fDrag[i] = drag; fG[i] = grav;
  }
  function updSparks(dt) {
    for (let i = 0; i < FN; i++) {
      if (fLife[i] >= fMax[i]) { fA[i] = 0; continue; }
      fLife[i] += dt; const k = fLife[i] / fMax[i], dr = Math.pow(fDrag[i], dt * 60);
      fVel[i * 3] *= dr; fVel[i * 3 + 1] = fVel[i * 3 + 1] * dr - fG[i] * dt; fVel[i * 3 + 2] *= dr;
      fPos[i * 3] += fVel[i * 3] * dt; fPos[i * 3 + 1] += fVel[i * 3 + 1] * dt; fPos[i * 3 + 2] += fVel[i * 3 + 2] * dt;
      fA[i] = (1 - k) * (k > 0.6 ? 0.65 + 0.35 * Math.sin(fLife[i] * 38 + i) : 1);
    }
    fGeo.attributes.position.needsUpdate = fGeo.attributes.aA.needsUpdate = fGeo.attributes.aS.needsUpdate = fGeo.attributes.aCol.needsUpdate = true;
    fMat.uniforms.uScale.value = ctx.renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(ctx.camera.fov / 2)));
  }

  // ========== 1. CÁ HEO ==========
  /** Thân cá heo: cầu kéo dài, vuốt đuôi, mõm nhỏ; lưng xám xanh, bụng sáng (màu theo đỉnh). */
  function dolphinGeo() {
    const g = new THREE.SphereGeometry(1, 28, 16), p = g.attributes.position, col = [];
    const top = new THREE.Color(0x56708a), belly = new THREE.Color(0xcdd6de), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const taper = x < 0 ? 1 - 0.8 * Math.pow(-x, 1.25) : 1 - 0.3 * x * x;
      let sx = 1.2; if (x > 0.8) { sx = 1.2 + (x - 0.8) * 0.9; y *= 0.6; z *= 0.6; } // mõm
      y *= 0.36 * taper; z *= 0.32 * taper; x *= sx;
      p.setXYZ(i, x, y + (x > 0.85 ? -0.05 : 0), z);
      c.copy(belly).lerp(top, THREE.MathUtils.smoothstep(y, -0.12, 0.06)); col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }
  const dMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.22, metalness: 0.05, emissive: 0x1a2630, emissiveIntensity: 0.4 });
  const finMat = new THREE.MeshStandardMaterial({ color: 0x6a8296, roughness: 0.3, side: THREE.DoubleSide });
  const dGeo = dolphinGeo();
  const dorsal = new THREE.Shape(); dorsal.moveTo(-0.28, 0); dorsal.quadraticCurveTo(-0.2, 0.32, -0.42, 0.46); dorsal.quadraticCurveTo(0.02, 0.2, 0.2, 0); dorsal.lineTo(-0.28, 0);
  const dorsalGeo = new THREE.ExtrudeGeometry(dorsal, { depth: 0.05, bevelEnabled: false }); dorsalGeo.translate(0, 0, -0.025);
  const fluke = new THREE.Shape(); fluke.moveTo(0, 0); fluke.quadraticCurveTo(-0.25, 0.42, -0.42, 0.5); fluke.quadraticCurveTo(-0.22, 0.1, -0.3, 0); fluke.quadraticCurveTo(-0.22, -0.1, -0.42, -0.5); fluke.quadraticCurveTo(-0.25, -0.42, 0, 0);
  const flukeGeo = new THREE.ShapeGeometry(fluke); flukeGeo.rotateX(Math.PI / 2);
  const pod = [];
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group(), body = new THREE.Mesh(dGeo, dMat); g.add(body);
    const df = new THREE.Mesh(dorsalGeo, finMat); df.position.set(-0.05, 0.28, 0); g.add(df);
    const fl = new THREE.Mesh(flukeGeo, finMat); fl.position.set(-1.12, 0, 0); g.add(fl);
    for (const s of [-1, 1]) { const pf = new THREE.Mesh(dorsalGeo, finMat); pf.scale.setScalar(0.55); pf.position.set(0.35, -0.16, 0.2 * s); pf.rotation.set(s * 1.2, 0, -0.5); g.add(pf); }
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    const sc = 0.95 + rnd() * 0.3; g.scale.setScalar(sc * 2.3); g.visible = false; scene.add(g);
    pod.push({ g, fl, side: i % 2 ? 1 : -1, ahead: 4 + i * 4.2 + rnd() * 2, lat: 9 + rnd() * 6, per: 2.3, ph: (i % 3) * 0.22 + rnd() * 0.1, H: 4 + rnd() * 1.5, /* nhảy gần cùng nhịp */ wasUp: false });
  }
  const dol = { on: false, t: 0, life: 26, next: 75 + rnd() * 40 };
  function startDolphins() { dol.on = true; dol.t = 0; for (const d of pod) d.g.visible = true; ctx.toast('Cá heo! Cả đàn đang nhảy theo mũi tàu.', 'good'); award('caheo'); tone(2600, 4200, 0.2, 'sine', 0.025); tone(3000, 4800, 0.18, 'sine', 0.02, 0.3); }
  function updDolphins(dt) {
    if (!dol.on) {
      // tự xuất hiện: đang chạy nhanh, không có hải tặc trong 450 m, đủ xa lần trước
      dol.next -= dt;
      if (dol.next < 0 && game.started && !game.over && ship.v > 6 && !CD.foes.some(f => !f.dead && f.d < 450) && clearAt(ship.pos.x + ctx.fwd.x * 40, ship.pos.z + ctx.fwd.z * 40, 40)) { startDolphins(); dol.next = 220 + rnd() * 120; }
      return;
    }
    dol.t += dt;
    const fx = ctx.fwd.x, fz = ctx.fwd.z, lx = fz, lz = -fx; // trục trái của tàu
    const comeIn = Math.min(1, dol.t / 3), leave = Math.max(0, (dol.t - (dol.life - 4)) / 4);
    for (const d of pod) {
      const u = ((T + d.ph) % d.per) / d.per, jump = u < 0.55 && leave < 0.5, s = u / 0.55;
      const lat = d.side * (d.lat + (1 - comeIn) * 30 + leave * 40), ah = d.ahead + Math.sin(T * 0.7 + d.ph) * 1.5;
      const x = ship.pos.x + fx * ah + lx * lat, z = ship.pos.z + fz * ah + lz * lat, w = W(x, z);
      const y = jump ? w + d.H * Math.sin(Math.PI * s) - 0.2 : w - 0.9 - leave * 3;
      d.g.position.set(x, y, z);
      d.g.rotation.set(0, ship.head + d.side * 0.55 + Math.sin(T * 1.3 + d.ph) * 0.06, jump ? Math.cos(Math.PI * s) * 0.7 : 0, 'YXZ'); // chếch ra ngoài để máy quay sau tàu thấy dáng nghiêng
      d.fl.rotation.z = Math.sin(T * 9 + d.ph) * 0.25;
      if (jump !== d.wasUp) { // ra / vào mặt nước: tung bọt + tiếng sóng vỗ
        d.wasUp = jump;
        for (let k = 0; k < 22; k++) ctx.emitW(x + (rnd() - 0.5) * 1.6, w, z + (rnd() - 0.5) * 1.6, (rnd() - 0.5) * 3 + fx * ship.v, 3 + rnd() * 4, (rnd() - 0.5) * 3 + fz * ship.v, 1 + rnd() * 0.6, 0.8 + rnd() * 0.7);
        if (rnd() < 0.6) noise(0.35, 'bandpass', 1300 + rnd() * 500, 0.1 * near(x, z, 150), 0, 0.7);
        if (jump && rnd() < 0.25) tone(2400 + rnd() * 600, 4200, 0.16, 'sine', 0.02);
      }
    }
    if (dol.t > dol.life) { dol.on = false; for (const d of pod) d.g.visible = false; }
  }

  // ========== 2. THUYỀN BUỒM NÂU ==========
  /**
   * Thuyền buồm ba lá vịnh Hạ Long — dựng lại 05/12/2026 theo nguyên mẫu (HT chê bản cũ "xấu quá"):
   * thân gỗ dài thấp đóng từ ba tấm ván (một đáy, hai mạn), đuôi cong vểnh có mui vòm đan tre, mũi hếch;
   * ba buồm cánh dơi nhuộm củ nâu, đỉnh buồm vút cao về phía lái, nan tre ngang, mép sau lượn sóng giữa các nan.
   * Nguồn: VOV 29/6/2026 (thuyền ba lá hai/ba buồm cánh dơi), Dân trí 11/02/2026 (buồm nhuộm củ nâu); ảnh mẫu Flow vẽ.
   * Chất liệu: vải buồm + ván gỗ do Flow vẽ (src/anh-ai.js), chưa nạp xong thì dùng màu trơn.
   */
  function makeJunk() {
    const g = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.82 }), dark = new THREE.MeshStandardMaterial({ color: 0x1f140c, roughness: 0.9 });
    const bamboo = new THREE.MeshStandardMaterial({ color: 0xd9b373, roughness: 0.7 });
    texAI('go-than', 1 / 7, 1 / 3, t => { wood.map = t; wood.color.set(0xe0d2c4); wood.needsUpdate = true; });
    // thân: dải hông nhìn ngang — đáy phẳng, mạn thấp giữa thân, đuôi vểnh cao, mũi hếch
    const pr = new THREE.Shape();
    pr.moveTo(-12.2, 3.0); pr.quadraticCurveTo(-11.4, 0.6, -9, -0.9); pr.lineTo(8.6, -0.9); pr.quadraticCurveTo(11.4, -0.3, 12.2, 2.5);
    pr.lineTo(11.5, 2.3); pr.quadraticCurveTo(6, 0.95, 0, 0.95); pr.quadraticCurveTo(-8, 0.95, -11.6, 2.75); pr.lineTo(-12.2, 3.0);
    const hg = new THREE.ExtrudeGeometry(pr, { depth: 4.6, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 2, steps: 1, curveSegments: 14 }); hg.translate(0, 0, -2.3);
    const hp = hg.attributes.position; for (let i = 0; i < hp.count; i++) { const x = hp.getX(i); hp.setZ(i, hp.getZ(i) * (1 - 0.7 * Math.pow(Math.min(1, Math.abs(x) / 12.2), 2.4))); } hg.computeVertexNormals();
    g.add(new THREE.Mesh(hg, wood));
    // sàn ván + mép mạn (đè lên đỉnh khối thân cho thấy lòng thuyền)
    const deck = new THREE.Mesh(new THREE.BoxGeometry(17, 0.12, 3.6), new THREE.MeshStandardMaterial({ color: 0x5a3c24, roughness: 0.9 })); deck.position.set(0, 1.02, 0); g.add(deck);
    for (const sd of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(19, 0.22, 0.16), dark); r.position.set(0, 1.12, sd * 1.95); g.add(r); }
    // mui vòm đan tre ở phía lái
    const weave = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
      x.fillStyle = '#a7814a'; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.fillStyle = (i + j) % 2 ? '#c9a362' : '#8f6b3a'; if ((i + j) % 2) x.fillRect(i * 8, j * 8 + 1, 8, 6); else x.fillRect(i * 8 + 1, j * 8, 6, 8); }
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 3); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 4.4, 18, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ map: weave, roughness: 0.95, side: THREE.DoubleSide }));
    roof.rotation.z = Math.PI / 2; roof.position.set(-6.6, 1.1, 0); g.add(roof);
    for (const ex of [-8.8, -4.4]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.07, 6, 18, Math.PI), dark); ring.rotation.y = Math.PI / 2; ring.position.set(ex, 1.1, 0); g.add(ring); }
    const door = new THREE.Mesh(new THREE.CircleGeometry(1.2, 16, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x120a05 })); door.rotation.y = Math.PI / 2; door.position.set(-4.38, 1.1, 0); g.add(door);
    // ba buồm cánh dơi: lưới tứ giác (chân buồm → sào đỉnh), phồng gió, mép sau lượn giữa các nan
    const sailMat = new THREE.MeshStandardMaterial({ color: 0x6e2418, roughness: 0.95, side: THREE.DoubleSide, emissive: 0x3a0e06, emissiveIntensity: 0.25 });
    texAI('vai-buom', 1, 1, t => { sailMat.map = t; sailMat.color.set(0xe6cfc6); sailMat.emissiveIntensity = 0.12; sailMat.needsUpdate = true; });
    const sails = [], NB = 7;
    for (const [mx, H, Wd] of [[-3.9, 10.2, 4.8], [3.2, 12.8, 7.4], [8.5, 9.9, 6.1]]) {
      const P = { af: [-0.83 * Wd, 0], ff: [0.17 * Wd, 0], lt: [0.14 * Wd, 0.55 * H], pk: [-0.3 * Wd, H] };
      const at2 = (s, t) => { const ax = P.af[0] + (P.pk[0] - P.af[0]) * t, ay = P.af[1] + (P.pk[1] - P.af[1]) * t, bx = P.ff[0] + (P.lt[0] - P.ff[0]) * t, by = P.ff[1] + (P.lt[1] - P.ff[1]) * t; return [ax + (bx - ax) * s, ay + (by - ay) * s]; };
      const NS = 12, NT = NB * 4 + 4, pos = [], uv = [], idx = [];
      for (let j = 0; j <= NT; j++) for (let i = 0; i <= NS; i++) {
        const s = i / NS, t = j / NT; let [x, y] = at2(s, t);
        const ft = (t * (NB + 1)) % 1, sc = Math.sin(Math.PI * ft) * (1 - s) ** 5; x -= sc * 0.28; // mép sau phình giữa hai nan
        const z = Math.sin(Math.PI * s) * (0.55 + 0.35 * Math.sin(Math.PI * t)) * (Wd / 7) + sc * 0.2;
        pos.push(x, y, z); uv.push(s, t);
      }
      for (let j = 0; j < NT; j++) for (let i = 0; i < NS; i++) { const a0 = j * (NS + 1) + i, b0 = a0 + 1, c0 = a0 + NS + 1, d0 = c0 + 1; idx.push(a0, b0, d0, a0, d0, c0); }
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); sg.setIndex(idx); sg.computeVertexNormals();
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, H * 0.75 + 2.5, 8), dark); mast.position.set(mx, 1 + (H * 0.75 + 2.5) / 2, 0); g.add(mast);
      const sp = new THREE.Group(); sp.position.set(mx, 1.75, 0.22); g.add(sp);
      sp.add(new THREE.Mesh(sg, sailMat));
      // nan tre (kể cả chân buồm và sào đỉnh) bám theo mặt buồm
      for (let k = 0; k <= NB + 1; k++) {
        const t = k / (NB + 1), pts = [];
        for (let i = 0; i <= 6; i++) { const s = i / 6, [x, y] = at2(s, t); pts.push(new THREE.Vector3(x, y, Math.sin(Math.PI * s) * (0.55 + 0.35 * Math.sin(Math.PI * t)) * (Wd / 7) + 0.05)); }
        const r = k === 0 || k === NB + 1 ? 0.1 : 0.065;
        sp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, r, 5), bamboo));
      }
      // dây lèo từ các nan về một điểm sau chân buồm
      const ln = []; const o = new THREE.Vector3(P.af[0] - 1.2, -0.6, 0);
      for (let k = 1; k <= NB; k += 2) { const [x, y] = at2(0, k / (NB + 1)); ln.push(o.clone(), new THREE.Vector3(x, y, 0.05)); }
      sp.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ln), new THREE.LineBasicMaterial({ color: 0x2a1e14, transparent: true, opacity: 0.7 })));
      sp.rotation.y = 0.28; sails.push(sp);
    }
    // ông lái đội nón lá ở đuôi + đèn lồng đỏ
    const man = new THREE.Group(); man.position.set(-10.2, 1.6, 0.4); g.add(man);
    at(man, new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.6, 4, 8), new THREE.MeshStandardMaterial({ color: 0x3b4a5a, roughness: 0.9 })), 0.5);
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.32, 16), new THREE.MeshStandardMaterial({ color: 0xd8c08a, roughness: 0.8 })); hat.position.y = 1.18; man.add(hat);
    const tiller = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6), dark); tiller.rotation.z = 1.2; tiller.position.set(-11, 2.1, 0); g.add(tiller);
    const lan = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 8), new THREE.MeshStandardMaterial({ color: 0xff3a1a, emissive: 0xff3010, emissiveIntensity: 2.2 })); lan.position.set(-11.4, 3.5, 0); g.add(lan);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    g.visible = false; scene.add(g); return { g, sails };
  }
  const junk = makeJunk();
  const jk = { on: false, x: 0, z: 0, h: 0, v: 2.6, met: false, next: 50 + rnd() * 30 };
  /** Bày thuyền buồm cắt ngang phía trước tàu. @param {number} dist khoảng cách bày @param {boolean} force bỏ qua kiểm tra đá */
  function startJunk(dist = 300, force = false) {
    for (let tries = 0; tries < 8; tries++) {
      const side = rnd() < 0.5 ? 1 : -1, ang = ship.head + side * (0.14 + rnd() * 0.18); // gần chính diện để khung dọc điện thoại vẫn thấy
      const x = ship.pos.x + Math.cos(ang) * dist, z = ship.pos.z - Math.sin(ang) * dist;
      const h = ship.head - side * Math.PI / 2; // đi cắt ngang về phía bên kia
      const ok = [0, 60, 120, 180].every(s => clearAt(x + Math.cos(h) * s, z - Math.sin(h) * s, 25));
      if (ok || force) { Object.assign(jk, { on: true, x, z, h, met: false }); junk.g.visible = true; return true; }
    }
    return false;
  }
  function updJunk(dt) {
    if (!jk.on) {
      jk.next -= dt;
      const b = ctx.buoi(), good = b === 'chieu' || b === 'hoanghon' || b === 'binhminh';
      if (jk.next < 0 && game.started) { if ((good || rnd() < 0.3) && startJunk()) jk.next = 320 + rnd() * 120; else jk.next = 40; }
      return;
    }
    jk.x += Math.cos(jk.h) * jk.v * dt; jk.z -= Math.sin(jk.h) * jk.v * dt;
    const w = W(jk.x, jk.z);
    junk.g.position.set(jk.x, w - 0.15, jk.z); junk.g.rotation.set(Math.sin(T * 0.8) * 0.035, jk.h, Math.sin(T * 0.6 + 1) * 0.025, 'YXZ');
    junk.sails.forEach((s, i) => { s.rotation.y = 0.28 + Math.sin(T * 0.5 + i) * 0.04; });
    const d = Math.hypot(jk.x - ship.pos.x, jk.z - ship.pos.z);
    if (!jk.met && d < 140) {
      jk.met = true; ctx.toast('Thuyền buồm nâu trôi ngang — dáng xưa của vịnh Hạ Long.', 'info'); award('buom');
      // tiếng sáo trúc: ngũ cung, rung nhẹ, hơi thở
      const mel = [[587, 0.5], [659, 0.35], [784, 0.7], [880, 0.4], [784, 0.4], [659, 0.6], [587, 0.9], [523, 0.5], [587, 1.2]];
      let at = 0.1; for (const [f, du] of mel) { tone(f, f, du * 1.1, 'sine', 0.055, at, 7); noise(du, 'highpass', 5000, 0.006, at, 0.5, 0.05); at += du; }
    }
    if (d > 1100) { jk.on = false; junk.g.visible = false; }
  }

  // ========== 3. TÀU DU LỊCH ==========
  function makeCruise() {
    const g = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({ color: 0xf2eee6, roughness: 0.5 }), blue = new THREE.MeshStandardMaterial({ color: 0x1f3d6b, roughness: 0.5 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x15202c, roughness: 0.15, metalness: 0.6 }), woodM = new THREE.MeshStandardMaterial({ color: 0x8e5b31, roughness: 0.75 });
    const hull = new THREE.Mesh(new THREE.BoxGeometry(24, 2.2, 6.4), white); hull.position.y = 0.4; g.add(hull);
    const bow = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 2.2, 3, 1), white); bow.rotation.y = Math.PI / 6; bow.scale.set(1.3, 1, 1); bow.position.set(12, 0.4, 0); g.add(bow);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(24.2, 0.35, 6.5), blue); stripe.position.y = 0.1; g.add(stripe);
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(18, 2.4, 5.6), white); c1.position.set(-1.5, 2.7, 0); g.add(c1);
    const w1 = new THREE.Mesh(new THREE.BoxGeometry(18.1, 1.0, 5.7), glass); w1.position.set(-1.5, 2.9, 0); g.add(w1);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.2, 6), woodM); deck.position.set(-1.5, 4.0, 0); g.add(deck);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(12, 0.18, 6.1), new THREE.MeshStandardMaterial({ color: 0xb7432c, roughness: 0.7 })); roof.position.set(-4, 6.6, 0); g.add(roof);
    for (const x of [-9.6, -4, 1.6]) for (const z of [-2.8, 2.8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.5, 6), woodM); p.position.set(x, 5.3, z); g.add(p); }
    for (const z of [-3, 3]) { const r = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.06, 0.06), white); r.position.set(-1.5, 4.9, z); g.add(r); }
    // du khách: áo nhiều màu, tay vẫy
    const shirts = [0xff5a5a, 0xffc94a, 0x4fc3f7, 0x7ee08a, 0xffffff, 0xff8ad8, 0xffa040];
    const skin = new THREE.MeshStandardMaterial({ color: 0xe0b48c, roughness: 0.8 });
    const people = [];
    for (let i = 0; i < 12; i++) {
      const p = new THREE.Group(), side = i % 2 ? 1 : -1; p.position.set(-9.5 + (i >> 1) * 3.1 + rnd() * 0.6, 4.1, side * (2.3 + rnd() * 0.3)); g.add(p);
      const sh = new THREE.MeshStandardMaterial({ color: shirts[i % shirts.length], roughness: 0.8 });
      at(p, new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.55, 4, 8), sh), 0.55);
      at(p, new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), skin), 1.2);
      const arm = new THREE.Group(); arm.position.set(0, 0.95, side * 0.24); p.add(arm);
      at(arm, new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.62, 0.09), skin), 0.3);
      people.push({ p, arm, ph: rnd() * 6, side });
    }
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    g.visible = false; scene.add(g); return { g, people };
  }
  const cruise = makeCruise();
  const cr = { on: false, x: 0, z: 0, h: 0, v: 4, honked: false, cheer: 0, next: 120 + rnd() * 60, seen: false };
  /** Bày tàu du lịch chạy ngược chiều, lướt qua mạn tàu ta. */
  function startCruise(dist = 320, force = false) {
    for (let tries = 0; tries < 8; tries++) {
      const side = 1, lx = Math.sin(ship.head), lz = Math.cos(ship.head); // luôn qua mạn trái: hai tàu đối hướng tránh nhau trái-trái (COLREG Điều 14); khung dọc nhìn rõ hơn
      const off = side * (30 + rnd() * 14);
      const x = ship.pos.x + ctx.fwd.x * dist - lx * off, z = ship.pos.z + ctx.fwd.z * dist - lz * off, h = ship.head + Math.PI;
      const ok = [0, 100, 200, 300].every(s => clearAt(x + Math.cos(h) * s, z - Math.sin(h) * s, 30));
      if (ok || force) { Object.assign(cr, { on: true, x, z, h, honked: false, cheer: 0, seen: false }); cruise.g.visible = true; return true; }
    }
    return false;
  }
  function cheerSound() {
    for (let k = 0; k < 5; k++) noise(1.6 + rnd(), 'bandpass', 700 + rnd() * 900, 0.07, k * 0.22, 1.2, 0.25);
    for (let k = 0; k < 7; k++) { const f = 420 + rnd() * 300; tone(f, f * 1.8, 0.45, 'triangle', 0.025, 0.1 + rnd() * 1.4, 12); }
    for (let k = 0; k < 34; k++) noise(0.05, 'highpass', 1800 + rnd() * 1500, 0.08, 0.15 + rnd() * 2.2, 0.6, 0.002);
  }
  function updCruise(dt) {
    if (!cr.on) {
      cr.next -= dt;
      if (cr.next < 0 && game.started && !game.over && !CD.foes.some(f => !f.dead && f.d < 500)) { if (startCruise()) cr.next = 300 + rnd() * 120; else cr.next = 30; }
      return;
    }
    cr.x += Math.cos(cr.h) * cr.v * dt; cr.z -= Math.sin(cr.h) * cr.v * dt;
    const w = W(cr.x, cr.z), d = Math.hypot(cr.x - ship.pos.x, cr.z - ship.pos.z);
    cruise.g.position.set(cr.x, w - 0.3, cr.z); cruise.g.rotation.set(Math.sin(T * 0.7) * 0.02, cr.h, Math.sin(T * 0.5) * 0.015, 'YXZ');
    cr.cheer = Math.max(0, cr.cheer - dt);
    const fast = cr.cheer > 0;
    for (const q of cruise.people) {
      // gần: giơ tay vẫy (nghiêng ra ngoài mạn); xa: tay buông xuôi
      q.arm.rotation.x = q.side * (d < 220 || fast ? 0.35 + Math.sin(T * (fast ? 14 : 6) + q.ph) * 0.45 : 2.9);
      q.p.position.y = 4.1 + (fast ? Math.abs(Math.sin(T * 9 + q.ph)) * 0.35 : 0);
    }
    if (fast && rnd() < dt * 30) { // giấy màu bay lên từ boong
      const cols = [0xff4a4a, 0xffd54a, 0x4fc3f7, 0x7ee08a, 0xff8ad8].map(c => new THREE.Color(c));
      for (let k = 0; k < 6; k++) spark(cr.x + (rnd() - 0.5) * 14, w + 5.5, cr.z + (rnd() - 0.5) * 5, (rnd() - 0.5) * 4, 5 + rnd() * 4, (rnd() - 0.5) * 4, 2.6, 0.32, cols[k % 5], 0.95, 3.5);
    }
    if (d > 1200) { cr.on = false; cruise.g.visible = false; }
  }
  /** Còi tàu ta: tàu du lịch trong 170 m và chưa được chào → du khách hò reo, thưởng 100 điểm + 1 bộ sửa chữa. */
  function onHorn() {
    if (!cr.on || cr.honked) return;
    const d = Math.hypot(cr.x - ship.pos.x, cr.z - ship.pos.z); if (d > 170) return;
    cr.honked = true; cr.cheer = 5;
    setTimeout(cheerSound, 500);
    game.score += 100; CD.me.items.rep += 1;
    ctx.toast('Du khách hò reo chào tàu Hải quan! +100 điểm, +1 bộ sửa chữa', 'good'); award('dulich');
  }

  // ========== 4. PHÁO HOA + CỜ ĐỎ SAO VÀNG ==========
  const flagGroup = new THREE.Group(); flagGroup.position.set(-9.3, 1.45, 0); flagGroup.visible = false; boat.add(flagGroup);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 8, 8), new THREE.MeshStandardMaterial({ color: 0xd9dde2, metalness: 0.7, roughness: 0.3 })); pole.position.y = 4; flagGroup.add(pole);
  const bigGeo = new THREE.PlaneGeometry(3.6, 2.4, 24, 10); bigGeo.translate(-1.8, -1.2, 0);
  const bigBase = bigGeo.attributes.position.array.slice();
  const flagTex = (() => {
    const c = document.createElement('canvas'); c.width = 360; c.height = 240; const g = c.getContext('2d');
    g.fillStyle = '#da251d'; g.fillRect(0, 0, 360, 240); g.fillStyle = '#ffde00'; g.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 31 : 80; g.lineTo(180 + Math.cos(a) * r, 126 + Math.sin(a) * r); }
    g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const bigFlag = new THREE.Mesh(bigGeo, new THREE.MeshStandardMaterial({ map: flagTex, side: THREE.DoubleSide, roughness: 0.65, emissive: 0xffffff, emissiveMap: flagTex, emissiveIntensity: 0.25 }));
  bigFlag.castShadow = true; flagGroup.add(bigFlag);
  const fw = { on: false, t: 0, next: 0, rockets: [], flagT: 0, n: 0 };
  let bossRef = null, done = { phaohoa: false };
  const FWC = [0xff3b30, 0xffd54a, 0xffffff, 0xff6a3a, 0xffe680].map(c => new THREE.Color(c).multiplyScalar(1.6));
  function startFireworks() {
    fw.on = true; fw.t = 0; fw.next = 0; fw.n = 0; flagGroup.visible = true; fw.flagT = 0;
    ctx.toast('Pháo hoa rực sáng trên vịnh — cờ đỏ sao vàng tung bay!', 'good'); award('phaohoa');
  }
  const _v3 = new THREE.Vector3();
  function launch() {
    // bắn theo hướng máy quay đang nhìn (±11°) để pháo luôn nổ giữa khung, kể cả khung dọc điện thoại
    const cam = ctx.camera, dir = cam.getWorldDirection(_v3);
    const a = Math.atan2(-dir.z, dir.x) + (rnd() - 0.5) * 0.38, r = 120 + rnd() * 100;
    const x = cam.position.x + Math.cos(a) * r, z = cam.position.z - Math.sin(a) * r;
    fw.rockets.push({ x, y: 2, z, vy: 30 + rnd() * 9, t: 0, burst: 1.15 + rnd() * 0.4, /* nổ ở ~30–45 m: vừa khung dọc */ col: FWC[(rnd() * FWC.length) | 0], col2: FWC[(rnd() * FWC.length) | 0] });
    tone(500, 1500, 1.1, 'sine', 0.018 * near(x, z, 300));
  }
  function burst(r) {
    const n = ctx.isMobile ? 140 : 220, sp = 20 + rnd() * 8, ring = rnd() < 0.3;
    for (let k = 0; k < n; k++) {
      let dx, dy, dz;
      if (ring) { const a = (k / n) * Math.PI * 2; dx = Math.cos(a); dy = Math.sin(a) * 0.3; dz = Math.sin(a); }
      else { const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u); dx = s * Math.cos(a); dy = u; dz = s * Math.sin(a); }
      const v = sp * (0.85 + rnd() * 0.3);
      spark(r.x, r.y, r.z, dx * v, dy * v, dz * v, 1.8 + rnd() * 0.9, 1.5, k % 3 ? r.col : r.col2, 0.955, 7);
    }
    const dly = Math.hypot(r.x - ship.pos.x, r.z - ship.pos.z) / 340, vol = near(r.x, r.z, 500);
    noise(1.4, 'lowpass', 260, 0.32 * vol, dly, 0.7, 0.01);
    for (let k = 0; k < 14; k++) noise(0.03, 'highpass', 4500, 0.05 * vol, dly + 0.4 + rnd() * 1.2, 0.5, 0.002);
  }
  function updFireworks(dt) {
    // tự kích hoạt khi tàu mẹ vừa chìm
    if (!bossRef) { const b = CD.foes.find(f => f.type === 'me' && !f.dead); if (b) bossRef = b; }
    else if (bossRef.dead && !done.phaohoa) { done.phaohoa = true; setTimeout(startFireworks, 1800); }
    if (flagGroup.visible) {
      fw.flagT += dt; const rise = Math.min(1, fw.flagT / 3.2), e = rise * rise * (3 - 2 * rise);
      bigFlag.position.y = 2.6 + e * 5.3;
      const p = bigGeo.attributes.position, wind = 0.6 + Math.min(1, Math.abs(ship.v) / 12);
      for (let i = 0; i < p.count; i++) {
        const bx = bigBase[i * 3], by = bigBase[i * 3 + 1], d = -bx;
        p.setZ(i, Math.sin(d * 1.9 - T * 7.5 * wind) * 0.2 * d * 0.5 + Math.sin(d * 3.1 - T * 11 + by) * 0.05 * d);
        p.setY(i, by - d * d * 0.012);
      }
      p.needsUpdate = true; bigGeo.computeVertexNormals();
    }
    if (!fw.on) return;
    fw.t += dt; fw.next -= dt;
    const fwDur = TEST === 'phaohoa' ? 60 : 20;
    if (fw.next < 0 && fw.t < fwDur) { launch(); if (rnd() < 0.4) launch(); fw.next = 0.45 + rnd() * 0.6; }
    for (let i = fw.rockets.length - 1; i >= 0; i--) {
      const r = fw.rockets[i]; r.t += dt; r.vy -= 9 * dt; r.y += r.vy * dt;
      spark(r.x + (rnd() - 0.5) * 0.3, r.y, r.z + (rnd() - 0.5) * 0.3, 0, -2, 0, 0.5, 0.7, FWC[1], 0.95, 2);
      if (r.t > r.burst) { burst(r); fw.rockets.splice(i, 1); }
    }
    if (fw.t > fwDur + 3 && !fw.rockets.length) fw.on = false;
  }

  // ---------- Thành tích khác: Hòn Gà Chọi, diệt 10 hải tặc ----------
  function updAch() {
    if (!game.started) return;
    if (ctx.gaChoi && !got.gachoi && Math.hypot(ship.pos.x - ctx.gaChoi.position.x, ship.pos.z - ctx.gaChoi.position.z) < 250) award('gachoi');
    if (!got.diet10 && CD.me.kills >= 10) award('diet10');
  }

  /** Gọi một bất ngờ ngay (tham số ?batngo= hoặc gỡ lỗi). @param {string} name */
  function trigger(name) {
    if (name === 'caheo') startDolphins();
    else if (name === 'buom') { startJunk(110, true); jk.v = 3.2; }
    else if (name === 'dulich') startCruise(150, true);
    else if (name === 'phaohoa') startFireworks();
  }
  let testDone = !TEST;

  return {
    onHorn, trigger,
    /** Trạng thái cho cầu nối chơi thử. */
    jk, // kiểm thử: đặt thuyền buồm (jk.x, jk.z, jk.h)
    snap: () => ({ test: TEST, caheo: dol.on, buom: jk.on, dulich: cr.on, phaohoa: fw.on, co: flagGroup.visible, huyhieu: bOn ? badge.querySelector('b').textContent : '', chao: cr.honked, tauDL: cr.on ? [Math.round(cr.x - ship.pos.x), Math.round(cr.z - ship.pos.z), cruise.g.visible] : null,
      ca: pod[0].g.visible ? pod.map(d => [Math.round(d.g.position.x - ship.pos.x), Math.round(d.g.position.y * 10) / 10, Math.round(d.g.position.z - ship.pos.z)]).slice(0, 2) : [] }),
    /** Một khung hình. @param {number} dt @param {number} t thời gian trò chơi (giây) */
    update(dt, t) {
      T = t;
      if (!testDone && game.started && T > 1.5) { testDone = true; trigger(TEST); }
      updDolphins(dt); updJunk(dt); updCruise(dt); updFireworks(dt); updAch(); updSparks(dt);
      if (!bOn && bq.length) showBadge(bq.shift());
      if (bOn) { bT += dt; if (bT > (TEST ? 12 : 3.4)) { badge.classList.remove('in'); bOn = false; } }
    },
  };
}
