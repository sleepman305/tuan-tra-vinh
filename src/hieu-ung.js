/**
 * Hiệu ứng chiến đấu dùng chung cho bản 3 "Hải chiến Hắc Long" (by SirV):
 * hạt lửa / tia lửa (cộng sáng), khói (che phủ), cầu lửa, mảnh vỡ, vòng sóng trên nước, chớp sáng, vệt đạn (tracer),
 * số sát thương nổi. Mọi hạt cập nhật trên CPU, mỗi loại vẽ bằng một đối tượng Points để nhẹ máy.
 * Mọi giá trị đưa vào shader đều hữu hạn (kẹp kích thước, tránh chia 0) — bẫy cũ: một điểm NaN qua bloom làm đen cả màn hình.
 */
import * as THREE from 'three';

/**
 * Vẽ ảnh hạt bằng canvas.
 * @param {'smoke'|'fire'|'spark'|'ring'|'flash'} kind loại ảnh.
 * @returns {THREE.CanvasTexture}
 */
function particleTex(kind) {
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const R = Math.random;
  if (kind === 'smoke') {
    // cụm khói: nhiều đốm mờ chồng nhau, mép xốp không tròn đều
    for (let i = 0; i < 46; i++) {
      const a = R() * 6.283, r = Math.pow(R(), 0.7) * 34, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r, s = 14 + R() * 26;
      const gr = g.createRadialGradient(x, y, 0, x, y, s); const v = 200 + R() * 55 | 0;
      gr.addColorStop(0, `rgba(${v},${v},${v},${(0.16 + R() * 0.14).toFixed(2)})`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, S, S);
    }
    const m = g.createRadialGradient(64, 64, 20, 64, 64, 63); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalCompositeOperation = 'destination-in'; g.fillStyle = m; g.fillRect(0, 0, S, S);
  } else if (kind === 'fire') {
    // lưỡi lửa: lõi sáng, vành rách theo nhiễu
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 62);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,240,200,.85)'); gr.addColorStop(0.6, 'rgba(255,200,120,.3)'); gr.addColorStop(1, 'rgba(255,160,80,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 30; i++) { const a = R() * 6.283, r = 34 + R() * 26, s = 6 + R() * 12; g.fillStyle = `rgba(0,0,0,${(0.3 + R() * 0.5).toFixed(2)})`; g.beginPath(); g.arc(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, s, 0, 7); g.fill(); }
  } else if (kind === 'spark') {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,255,255,.8)'); gr.addColorStop(0.4, 'rgba(255,255,255,.15)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
  } else if (kind === 'ring') {
    const gr = g.createRadialGradient(64, 64, 30, 64, 64, 63);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.75, 'rgba(255,255,255,.9)'); gr.addColorStop(0.88, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
  } else {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,250,235,1)'); gr.addColorStop(0.2, 'rgba(255,220,150,.75)'); gr.addColorStop(0.5, 'rgba(255,140,60,.25)'); gr.addColorStop(1, 'rgba(255,100,40,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
  }
  // KHÔNG dùng mipmap: hạt ở xa (vài điểm ảnh) làm GPU lấy tầng mipmap 1×1 → cả ô vuông của hạt cùng một độ đục
  // → khói đen hiện thành Ô VUÔNG ĐEN nhấp nháy (lỗi HT báo 05/12/2026).
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t;
}

/**
 * Hệ hạt dùng chung: mỗi hạt có vị trí, vận tốc, trọng lực, lực cản, kích thước đầu/cuối, màu đầu/cuối, độ đục, góc xoay.
 * @param {number} n số hạt tối đa (vòng đệm, hạt cũ nhất bị thay khi đầy).
 * @param {THREE.Texture} map ảnh hạt. @param {boolean} additive cộng sáng (lửa, tia lửa) hay che phủ (khói).
 */
class HeHat {
  constructor(n, map, additive) {
    this.n = n; this.head = 0;
    this.pos = new Float32Array(n * 3); this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n).fill(1); this.max = new Float32Array(n).fill(1);
    this.s0 = new Float32Array(n); this.s1 = new Float32Array(n);
    this.c0 = new Float32Array(n * 3); this.c1 = new Float32Array(n * 3);
    this.a0 = new Float32Array(n); this.grav = new Float32Array(n); this.drag = new Float32Array(n); this.rv = new Float32Array(n);
    this.size = new Float32Array(n); this.alpha = new Float32Array(n); this.col = new Float32Array(n * 3); this.rot = new Float32Array(n);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aRot', new THREE.BufferAttribute(this.rot, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: map }, uScale: { value: 600 } },
      vertexShader: `attribute float aSize, aAlpha, aRot; attribute vec3 aColor; uniform float uScale;
        varying float vA, vR; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          // hạt sát máy quay bị phóng to thành tấm màn xám phủ nửa màn hình (chơi thử 03/12, cả khi cách 12–20 m)
          // → mờ dần trong 4–22 m, và hạt càng chiếm nhiều điểm ảnh càng trong (khói thật nhìn từ trong cột khói cũng loãng)
          float raw = aSize * uScale / max(-mv.z, 0.5);
          gl_PointSize = clamp(raw, 0., 420.); vA = aAlpha * smoothstep(4., 22., -mv.z) * (1. - .75 * smoothstep(200., 600., raw)); vC = aColor; vR = aRot; }`,
      fragmentShader: `uniform sampler2D uMap; varying float vA, vR; varying vec3 vC;
        void main(){ vec2 p = gl_PointCoord - .5; float c = cos(vR), s = sin(vR); p = mat2(c, -s, s, c) * p + .5;
          vec4 tx = texture2D(uMap, clamp(p, 0., 1.)); float a = tx.a * vA * (1. - smoothstep(.36, .5, length(gl_PointCoord - .5))); if (a < .004) discard;
          gl_FragColor = vec4(vC * tx.rgb, a); }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.geo = g;
  }
  /**
   * Phát một hạt.
   * @param {number[]} p vị trí [x,y,z]. @param {number[]} v vận tốc. @param {number} life thời gian sống (s).
   * @param {number} s0 kích thước đầu (m). @param {number} s1 kích thước cuối. @param {number[]} c0 màu đầu (có thể > 1 để bloom).
   * @param {number[]} c1 màu cuối. @param {number} a0 độ đục. @param {number} [grav] gia tốc rơi (âm = bay lên). @param {number} [drag] lực cản.
   */
  spawn(p, v, life, s0, s1, c0, c1, a0, grav = 0, drag = 0) {
    const i = this.head, j = i * 3; this.head = (this.head + 1) % this.n;
    this.pos[j] = p[0]; this.pos[j + 1] = p[1]; this.pos[j + 2] = p[2];
    this.vel[j] = v[0]; this.vel[j + 1] = v[1]; this.vel[j + 2] = v[2];
    this.life[i] = 0; this.max[i] = Math.max(0.02, life); this.s0[i] = s0; this.s1[i] = s1;
    this.c0[j] = c0[0]; this.c0[j + 1] = c0[1]; this.c0[j + 2] = c0[2]; this.c1[j] = c1[0]; this.c1[j + 1] = c1[1]; this.c1[j + 2] = c1[2];
    this.a0[i] = a0; this.grav[i] = grav; this.drag[i] = drag; this.rot[i] = Math.random() * 6.283; this.rv[i] = (Math.random() - 0.5) * 1.6;
  }
  /** Cập nhật mọi hạt một khung hình. @param {number} dt giây. @param {number} scale hệ số đổi mét → điểm ảnh. */
  update(dt, scale) {
    this.mat.uniforms.uScale.value = scale;
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] >= this.max[i]) { if (this.alpha[i] !== 0) { this.alpha[i] = 0; this.size[i] = 0; } continue; }
      this.life[i] += dt; const j = i * 3, fr = Math.min(1, this.life[i] / this.max[i]), k = Math.exp(-this.drag[i] * dt);
      this.vel[j + 1] -= this.grav[i] * dt; this.vel[j] *= k; this.vel[j + 1] *= k; this.vel[j + 2] *= k;
      this.pos[j] += this.vel[j] * dt; this.pos[j + 1] += this.vel[j + 1] * dt; this.pos[j + 2] += this.vel[j + 2] * dt;
      this.size[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * Math.sqrt(fr);
      for (let q = 0; q < 3; q++) this.col[j + q] = this.c0[j + q] + (this.c1[j + q] - this.c0[j + q]) * fr;
      this.alpha[i] = this.a0[i] * Math.min(1, this.life[i] * 12) * Math.pow(Math.max(0, 1 - fr), 1.4);
      this.rot[i] += this.rv[i] * dt;
    }
    const a = this.geo.attributes;
    a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = a.aColor.needsUpdate = a.aRot.needsUpdate = true;
  }
}

/**
 * Tạo bộ hiệu ứng gắn vào cảnh.
 * @param {object} ctx { scene, camera, waveH(x,z), emitW(...) bọt nước, isMobile, getT() }
 * @returns {object} các hàm phát hiệu ứng + update(dt) + objects (để ẩn khỏi lượt tính bóng khe).
 */
export function createFx(ctx) {
  const { scene, camera, isMobile } = ctx;
  const Q = isMobile ? 0.55 : 1; // điện thoại: bớt hạt
  const fire = new HeHat(isMobile ? 900 : 1800, particleTex('fire'), true);
  const spark = new HeHat(isMobile ? 500 : 1000, particleTex('spark'), true);
  const smoke = new HeHat(isMobile ? 700 : 1400, particleTex('smoke'), false);
  fire.points.renderOrder = 3; spark.points.renderOrder = 4; smoke.points.renderOrder = 2;
  scene.add(smoke.points, fire.points, spark.points);

  // cầu lửa lớn: sprite cộng sáng (điểm ảnh của Points bị giới hạn kích thước, cầu lửa to cần sprite)
  const flashTex = particleTex('flash'), ringTex = particleTex('ring');
  const balls = [];
  for (let i = 0; i < 14; i++) {
    // nhuộm cam: sprite trắng cộng sáng qua bloom thành đốm trắng chói che cả tàu (chơi thử 03/12)
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, color: 0xffa860, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0 }));
    s.visible = false; scene.add(s); balls.push({ s, t: 1, d: 1, r: 1 });
  }
  // vòng sóng loang trên mặt nước sau vụ nổ
  const rings = [];
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending, fog: false }));
    m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); rings.push({ m, t: 1, d: 1, r: 1 });
  }
  // mảnh vỡ: khối nhỏ văng ra, rơi xuống nước
  const NDEB = isMobile ? 70 : 140;
  // màu từng mảnh (gỗ cháy, sơn vỏ tàu, gỉ sắt, thép xám) — một màu đen đặc trông như khối vuông cắt dán (chơi thử 03/12)
  const debMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0.25 });
  const deb = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.22, 0.45), debMat, NDEB); deb.frustumCulled = false; deb.castShadow = true;
  { const pal = [0x5b4232, 0x3a2c22, 0x8c9297, 0x6e4a2e, 0x4a4f55, 0xa8a49a], c = new THREE.Color();
    for (let i = 0; i < NDEB; i++) deb.setColorAt(i, c.setHex(pal[i % pal.length]).multiplyScalar(0.8 + Math.random() * 0.4)); }
  const dP = new Float32Array(NDEB * 3), dV = new Float32Array(NDEB * 3), dR = new Float32Array(NDEB * 3), dW = new Float32Array(NDEB * 3), dL = new Float32Array(NDEB).fill(9), dS = new Float32Array(NDEB);
  let dHead = 0; const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), vs = new THREE.Vector3(), vp = new THREE.Vector3();
  for (let i = 0; i < NDEB; i++) { M4.makeScale(0, 0, 0); deb.setMatrixAt(i, M4); }
  scene.add(deb);
  // chớp sáng vụ nổ: một đèn điểm dùng chung, dời tới vụ nổ mới nhất
  const flashL = new THREE.PointLight(0xff9a40, 0, 120, 1.6); scene.add(flashL);
  // vệt đạn: đoạn thẳng cộng sáng
  const NTR = 260, trPos = new Float32Array(NTR * 6), trCol = new Float32Array(NTR * 6);
  const trGeo = new THREE.BufferGeometry();
  trGeo.setAttribute('position', new THREE.BufferAttribute(trPos, 3).setUsage(THREE.DynamicDrawUsage));
  trGeo.setAttribute('color', new THREE.BufferAttribute(trCol, 3).setUsage(THREE.DynamicDrawUsage));
  const tracers = new THREE.LineSegments(trGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  tracers.frustumCulled = false; scene.add(tracers);

  // số sát thương nổi (DOM)
  const layer = document.createElement('div'); layer.id = 'dmgLayer'; document.body.appendChild(layer);
  const nums = [];
  for (let i = 0; i < 26; i++) { const d = document.createElement('div'); d.className = 'dmg'; d.style.display = 'none'; layer.appendChild(d); nums.push({ d, t: 9, p: new THREE.Vector3() }); }
  let numHead = 0;

  const rand = (a, b) => a + Math.random() * (b - a);
  const W = (x, z) => ctx.waveH(x, z);

  const fx = {
    objects: [fire.points, spark.points, smoke.points, tracers, deb, ...balls.map(b => b.s), ...rings.map(r => r.m)],
    fire, spark, smoke,
    /**
     * Vụ nổ: cầu lửa, lửa văng, khói đen cuộn, mảnh vỡ, cột nước, vòng sóng, chớp sáng.
     * @param {THREE.Vector3} p vị trí. @param {number} k cỡ (1 = tên lửa, 2 = tàu xuồng, 3–4 = tàu lớn).
     */
    explode(p, k = 1) {
      const n = Math.round((24 + 18 * k) * Q);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283, u = Math.random(), sp = rand(4, 14) * Math.sqrt(k);
        fire.spawn([p.x, p.y + 0.5, p.z], [Math.cos(a) * sp * u, rand(3, 12) * Math.sqrt(k), Math.sin(a) * sp * u], rand(0.45, 1.1), rand(2, 4) * k, rand(5, 9) * k, [5, 3.2, 1.4], [1.2, 0.25, 0.05], 0.95, -2, 1.8);
      }
      for (let i = 0; i < n * 0.7; i++) {
        const a = Math.random() * 6.283, sp = rand(1, 5) * Math.sqrt(k);
        smoke.spawn([p.x + Math.cos(a) * k, p.y + rand(0.5, 3), p.z + Math.sin(a) * k], [Math.cos(a) * sp, rand(2, 6), Math.sin(a) * sp], rand(3, 6) + k, rand(3, 6) * k, rand(12, 22) * k, [0.12, 0.11, 0.1], [0.32, 0.31, 0.3], 0.85, -0.6, 0.6);
      }
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283, sp = rand(10, 30);
        spark.spawn([p.x, p.y + 1, p.z], [Math.cos(a) * sp, rand(6, 22), Math.sin(a) * sp], rand(0.5, 1.4), 0.35, 0.1, [6, 4, 1.6], [2, 0.4, 0.05], 1, 14, 0.4);
      }
      // cột nước trắng xoá
      for (let i = 0; i < 40 * k * Q; i++) { const a = Math.random() * 6.283, r = Math.random() * 3 * k; ctx.emitW(p.x + Math.cos(a) * r, W(p.x, p.z), p.z + Math.sin(a) * r, Math.cos(a) * rand(1, 5), rand(5, 13) * Math.sqrt(k), Math.sin(a) * rand(1, 5), rand(1.2, 2.4), rand(0.8, 1.6) * k); }
      for (let i = 0; i < Math.min(3, 1 + Math.floor(k)); i++) {
        const b = balls.find(b => b.t >= b.d) || balls[0];
        b.t = -i * 0.07; b.d = 0.55 + 0.15 * k; b.r = (6 + 4 * i) * k; b.s.position.set(p.x + rand(-1, 1) * k, p.y + 1.5 * k + i, p.z + rand(-1, 1) * k); b.s.visible = true;
      }
      const r = rings.find(r => r.t >= r.d) || rings[0];
      r.t = 0; r.d = 1.6 + k * 0.3; r.r = 9 * k; r.m.position.set(p.x, W(p.x, p.z) + 0.15, p.z); r.m.visible = true;
      for (let i = 0; i < Math.round(8 * k * Q); i++) fx.debris(p, k);
      flashL.position.set(p.x, p.y + 4, p.z); flashL.intensity = 600 * k; flashL.distance = 60 + 40 * k;
    },
    /** Một mảnh vỡ văng ra từ p. */
    debris(p, k = 1) {
      const i = dHead, j = i * 3, a = Math.random() * 6.283, sp = rand(5, 16) * Math.sqrt(k); dHead = (dHead + 1) % NDEB;
      dP[j] = p.x; dP[j + 1] = p.y + 1; dP[j + 2] = p.z; dV[j] = Math.cos(a) * sp; dV[j + 1] = rand(6, 18); dV[j + 2] = Math.sin(a) * sp;
      dR[j] = Math.random() * 6; dR[j + 1] = Math.random() * 6; dR[j + 2] = Math.random() * 6; dW[j] = rand(-8, 8); dW[j + 1] = rand(-8, 8); dW[j + 2] = rand(-8, 8);
      dL[i] = 0; dS[i] = rand(0.16, 0.6) * Math.sqrt(k);
    },
    /** Tia lửa khi đạn trúng thép. @param {THREE.Vector3} p @param {number} n số tia. */
    sparks(p, n = 8) {
      for (let i = 0; i < n * Q; i++) { const a = Math.random() * 6.283; spark.spawn([p.x, p.y, p.z], [Math.cos(a) * rand(3, 10), rand(2, 9), Math.sin(a) * rand(3, 10)], rand(0.2, 0.5), 0.22, 0.05, [8, 6, 2.5], [3, 0.8, 0.1], 1, 12, 0.5); }
      fire.spawn([p.x, p.y, p.z], [0, 0.5, 0], 0.09, 1.2, 0.4, [6, 4, 2], [2, 0.6, 0.1], 0.9);
    },
    /** Cột nước nhỏ khi đạn trượt rơi xuống biển. */
    splash(p, big = 1) {
      const y = W(p.x, p.z);
      for (let i = 0; i < 9 * big * Q; i++) ctx.emitW(p.x + rand(-0.4, 0.4), y, p.z + rand(-0.4, 0.4), rand(-0.8, 0.8), rand(3, 7) * Math.sqrt(big), rand(-0.8, 0.8), rand(0.7, 1.3), rand(0.25, 0.5) * big);
    },
    /** Loé đầu nòng: chớp sáng nhỏ + vài tia. @param {THREE.Vector3} p @param {THREE.Vector3} dir hướng bắn (đơn vị). */
    muzzle(p, dir, big = 1) {
      fire.spawn([p.x + dir.x * 0.4, p.y + dir.y * 0.4, p.z + dir.z * 0.4], [dir.x * 6, dir.y * 6, dir.z * 6], 0.06, 1.1 * big, 0.6 * big, [9, 6.5, 3], [4, 1.5, 0.3], 1);
      if (Math.random() < 0.5) smoke.spawn([p.x, p.y, p.z], [dir.x * 2, 1, dir.z * 2], 0.9, 0.5 * big, 2.2 * big, [0.5, 0.5, 0.5], [0.6, 0.6, 0.6], 0.25, -0.3, 1);
    },
    /**
     * Đặt một vệt đạn (đoạn sáng) trong khung hình này.
     * @param {number} slot chỉ số vệt (0..NTR-1). @param {THREE.Vector3} a đầu. @param {THREE.Vector3} b đuôi. @param {number[]} c màu.
     */
    tracer(slot, a, b, c) {
      if (slot >= NTR) return; const j = slot * 6;
      trPos[j] = a.x; trPos[j + 1] = a.y; trPos[j + 2] = a.z; trPos[j + 3] = b.x; trPos[j + 4] = b.y; trPos[j + 5] = b.z;
      trCol[j] = c[0]; trCol[j + 1] = c[1]; trCol[j + 2] = c[2]; trCol[j + 3] = c[0] * 0.15; trCol[j + 4] = c[1] * 0.15; trCol[j + 5] = c[2] * 0.15;
    },
    NTR,
    /** Ẩn các vệt đạn không dùng từ `used` trở đi. */
    tracerEnd(used) {
      for (let s = used; s < NTR; s++) { const j = s * 6; if (trPos[j] === 0 && trPos[j + 3] === 0) continue; trPos.fill(0, j, j + 6); }
      trGeo.attributes.position.needsUpdate = trGeo.attributes.color.needsUpdate = true;
    },
    /** Lửa cháy tại một điểm (gọi mỗi khung hình khi đang cháy). @param {number} pw độ lớn 0..2. @param {number} dt */
    burn(p, pw, dt, vx = 0, vz = 0) {
      let n = 34 * pw * dt * Q * 3;
      while (n > 0) {
        if (n >= 1 || Math.random() < n) {
          fire.spawn([p.x + rand(-0.7, 0.7) * pw, p.y + rand(0, 0.4), p.z + rand(-0.7, 0.7) * pw], [vx * 0.6 + rand(-0.5, 0.5), rand(2.5, 5) * pw, vz * 0.6 + rand(-0.5, 0.5)], rand(0.45, 0.9), rand(0.8, 1.4) * pw, rand(0.2, 0.5), [5, 2.6, 0.8], [1.4, 0.2, 0.03], 0.9, -1, 0.5);
          if (Math.random() < 0.55) smoke.spawn([p.x, p.y + 1.2 * pw, p.z], [vx * 0.5 + rand(-0.6, 0.6), rand(2.5, 4.5), vz * 0.5 + rand(-0.6, 0.6)], rand(3, 5.5), rand(1.2, 2) * pw, rand(4.5, 8) * pw, [0.07, 0.065, 0.06], [0.2, 0.2, 0.2], 0.5, -0.3, 0.3);
        }
        n -= 1;
      }
    },
    /** Khói đen bốc liên tục (tàu hỏng nặng). */
    blackSmoke(p, pw, dt, vx = 0, vz = 0) {
      if (Math.random() < 14 * pw * dt * Q) smoke.spawn([p.x + rand(-0.5, 0.5), p.y, p.z + rand(-0.5, 0.5)], [vx * 0.5 + rand(-0.4, 0.4), rand(2, 3.6), vz * 0.5 + rand(-0.4, 0.4)], rand(4, 6.5), rand(1.5, 2.5), rand(7, 12) * pw, [0.06, 0.06, 0.06], [0.22, 0.22, 0.22], 0.5, -0.2, 0.25);
    },
    /** Màn khói trắng dày quanh tàu (lựu đạn khói). */
    whiteScreen(p, dt) {
      if (Math.random() < 30 * dt * Q * 2) { const a = Math.random() * 6.283, r = rand(6, 26); smoke.spawn([p.x + Math.cos(a) * r, W(p.x, p.z) + rand(0.5, 3), p.z + Math.sin(a) * r], [rand(-1, 1), rand(0.3, 1.2), rand(-1, 1)], rand(6, 9), rand(8, 12), rand(18, 28), [0.92, 0.93, 0.95], [0.85, 0.86, 0.88], 0.8, -0.05, 0.2); }
    },
    /** Lửa đuôi + vệt khói tên lửa. */
    rocketTrail(p, dir, dt, big = 1) {
      fire.spawn([p.x, p.y, p.z], [-dir.x * 8 + rand(-1, 1), -dir.y * 8 + rand(-1, 1), -dir.z * 8 + rand(-1, 1)], 0.12, 0.9 * big, 0.3, [8, 5, 2], [3, 0.6, 0.1], 1);
      let n = 60 * dt; while (n > 0) { if (n >= 1 || Math.random() < n) smoke.spawn([p.x, p.y, p.z], [rand(-0.4, 0.4), rand(0.2, 0.8), rand(-0.4, 0.4)], rand(1.6, 2.6), 0.5 * big, rand(3, 5) * big, [0.75, 0.74, 0.72], [0.55, 0.55, 0.55], 0.55, -0.15, 0.6); n -= 1; }
    },
    /** Hạt lấp lánh khi nhặt vật phẩm. @param {number[]} col màu độ hiếm (0..1). */
    glitter(p, col) {
      for (let i = 0; i < 46 * Q; i++) { const a = Math.random() * 6.283, sp = rand(2, 8); spark.spawn([p.x, p.y, p.z], [Math.cos(a) * sp, rand(3, 11), Math.sin(a) * sp], rand(0.6, 1.3), rand(0.25, 0.5), 0.05, [col[0] * 6, col[1] * 6, col[2] * 6], [col[0] * 2, col[1] * 2, col[2] * 2], 1, 6, 1.2); }
    },
    /** Số sát thương nổi lên tại p. @param {string} txt @param {string} cls '' | 'crit' | 'me' | 'heal' */
    number(p, txt, cls = '') {
      const o = nums[numHead]; numHead = (numHead + 1) % nums.length;
      o.t = 0; o.p.copy(p); o.d.textContent = txt; o.d.className = 'dmg ' + cls; o.d.style.display = ''; o.ox = rand(-14, 14);
    },
    /** Cập nhật mọi hiệu ứng. @param {number} dt @param {number} scale hệ số mét → điểm ảnh của Points. */
    update(dt, scale) {
      fire.update(dt, scale); spark.update(dt, scale); smoke.update(dt, scale);
      for (const b of balls) {
        if (b.t >= b.d) { if (b.s.visible) b.s.visible = false; continue; }
        b.t += dt; const f = Math.max(0, b.t / b.d);
        const sc = Math.max(0.01, b.r * (0.35 + 0.9 * Math.sqrt(f)));
        // máy quay ở sát/trong cầu lửa (rốc-két nổ trúng tàu ta) → cầu lửa phủ kín màn, bloom cháy trắng: mờ dần theo khoảng cách
        const near = THREE.MathUtils.smoothstep(b.s.position.distanceTo(camera.position), sc * 0.6, sc * 1.6);
        b.s.material.opacity = b.t < 0 ? 0 : 0.8 * Math.pow(Math.max(0, 1 - f), 1.6) * near; b.s.scale.setScalar(sc);
        b.s.material.color.setRGB(3.5, 2.4 - f * 1.4, 1.4 - f * 1.2);
      }
      for (const r of rings) {
        if (r.t >= r.d) { if (r.m.visible) r.m.visible = false; continue; }
        r.t += dt; const f = r.t / r.d; r.m.scale.setScalar(r.r * (0.2 + f * 1.4)); r.m.material.opacity = 0.55 * (1 - f) * (1 - f);
      }
      flashL.intensity *= Math.exp(-dt * 9);
      for (let i = 0; i < NDEB; i++) {
        if (dL[i] > 6) continue;
        dL[i] += dt; const j = i * 3;
        const y = W(dP[j], dP[j + 2]);
        if (dP[j + 1] > y) { dV[j + 1] -= 9.8 * dt; } else { if (dV[j + 1] < -4 && Math.random() < 0.5) fx.splash({ x: dP[j], z: dP[j + 2] }, 0.6); dV[j] *= 0.9; dV[j + 2] *= 0.9; dV[j + 1] = -0.4; dW[j] *= 0.9; dW[j + 1] *= 0.9; }
        dP[j] += dV[j] * dt; dP[j + 1] += dV[j + 1] * dt; dP[j + 2] += dV[j + 2] * dt;
        dR[j] += dW[j] * dt; dR[j + 1] += dW[j + 1] * dt; dR[j + 2] += dW[j + 2] * dt;
        const sc = dS[i] * (dL[i] > 4.5 ? Math.max(0, 1 - (dL[i] - 4.5) / 1.5) : 1);
        q.setFromEuler(e.set(dR[j], dR[j + 1], dR[j + 2])); vp.set(dP[j], dP[j + 1], dP[j + 2]); vs.setScalar(Math.max(0.0001, sc));
        M4.compose(vp, q, vs); deb.setMatrixAt(i, M4);
        if (dL[i] < 1.2 && dP[j + 1] > y + 0.5 && Math.random() < 0.4) smoke.spawn([dP[j], dP[j + 1], dP[j + 2]], [0, 0.5, 0], 1.2, 0.6, 2.2, [0.1, 0.1, 0.1], [0.3, 0.3, 0.3], 0.5);
      }
      deb.instanceMatrix.needsUpdate = true;
      const Wd = innerWidth, Hd = innerHeight;
      for (const o of nums) {
        if (o.t > 1.1) { if (o.d.style.display !== 'none') o.d.style.display = 'none'; continue; }
        o.t += dt; vp.copy(o.p).project(camera);
        if (vp.z > 1) { o.d.style.display = 'none'; continue; }
        const x = (vp.x * 0.5 + 0.5) * Wd + o.ox, y = (-vp.y * 0.5 + 0.5) * Hd - o.t * 46;
        o.d.style.transform = `translate(${x | 0}px,${y | 0}px) translate(-50%,-100%) scale(${(1 + 0.4 * Math.max(0, 0.15 - o.t) / 0.15).toFixed(2)})`;
        o.d.style.opacity = Math.min(1, (1.1 - o.t) * 3).toFixed(2);
      }
    },
  };
  return fx;
}
