/**
 * Bến cảng + trụ sở (lệnh HT 05/12/2026): "Thêm trụ sở đội kiểm soát hải quan để ở cầu cảng để vào game xuất phát
 * từ đó và nếu có gần hết máu thì về đến nó là được full máu luôn. Hình ảnh trụ sở là hình ảnh trụ sở chi cục hải quan
 * khu vực viii hiện tại nhé. Có cờ việt nam và cờ hải quan tung bay trên nóc."
 *
 * Hình mẫu: khung hình video "Trụ sở Chi cục HQ KV VIII" (kho tư liệu H:\KHO TƯ LIỆU\2. CHUYÊN MÔN\Trụ sở - Cơ sở vật chất\2026,
 * tệp 104_8558.MXF): toà 6 tầng mặt ngoài màu kem, dải lam chắn nắng nâu chạy ngang mỗi tầng, cửa kính băng dài,
 * góc trái ốp tấm tối màu, khối tháp giữa ốp lam đứng màu tối gắn huy hiệu Hải quan trên ô vuông trắng,
 * tầng trệt cột tròn màu vàng đồng, sảnh có mái đón.
 *
 * Bố cục thế giới (mét): tàu xuất phát ở gốc toạ độ, mũi hướng +x, mạn trái (−z) cập bờ kè.
 * Mép bờ kè z = −4,5 chạy từ x = −450 tới x = 150; trụ sở mặt tiền quay ra biển ở z ≈ −62.
 * Va chạm: bờ được biểu diễn bằng chuỗi vòng tròn đẩy vào mảng `towers` dùng chung với núi đá, nên tàu HQ, hải tặc,
 * tàu lạ, thùng hàng, trợ lái đều tự tránh bờ mà không phải sửa từng hệ.
 */
import * as THREE from 'three';

/** Mép bờ kè và điểm sửa tàu (cầu cảng). */
export const BASE = { x: 0, z: 0, quayZ: -4.5, x0: -450, x1: 150, healR: 46 };
/**
 * Khối đồi cây phía sau sân cảng (đất liền thật): rộng W × sâu D mét, tâm theo trục x của sân, mép trước ở zFront.
 * dia-hinh.js dùng đúng số này làm vùng va chạm — trước 06/12/2026 va chạm chỉ phủ phần sân cảng (rộng 600 m) trong khi
 * đồi rộng 1.400 m, nên tàu chạy xuyên hai cánh đồi (HT báo lỗi "tàu đi được xuyên đất liền").
 */
export const HILL = { W: 1400, D: 900, cx: (BASE.x0 + BASE.x1) / 2, zFront: BASE.quayZ - 226 };

const BASE_URL = import.meta.env.BASE_URL || './';

/** Nạp ảnh (huy hiệu) để vẽ chồng lên canvas; lỗi thì trả null — vẫn vẽ được phần còn lại. */
function loadImg(src) {
  return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
}

/**
 * Dựng bờ kè, trụ sở, cờ, kho bãi, đồi cây phía sau.
 * @param {object} o { scene, towers, renderer, isMobile, TREE_GEO, TREE_MAT, vr } — vr: ngẫu nhiên riêng cho đồ hoạ.
 * @returns {{ group: THREE.Group, update(t: number, night: number, wind: number): void, heal: object }}
 */
export function makeTruSo(o) {
  const { scene, towers, renderer, isMobile } = o;
  const R = o.vr || Math.random;
  const g = new THREE.Group(); g.name = 'tru-so'; scene.add(g);
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const sh = m => { m.castShadow = m.receiveShadow = true; return m; };
  const put = (m, x, y, z, parent = g) => { m.position.set(x, y, z); parent.add(sh(m)); return m; };
  const boxM = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  const cylM = (r1, r2, h, mat, seg = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat);
  const canvasTex = (c, srgb = true, rep) => {
    const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return t;
  };
  const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

  // ---------- Bê tông bờ kè ----------
  const concTex = (() => {
    const [c, x] = mkCanvas(512, 512);
    x.fillStyle = '#b9b6ad'; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) { const v = 150 + R() * 70 | 0; x.fillStyle = `rgba(${v},${v - 2},${v - 8},0.35)`; x.fillRect(R() * 512, R() * 512, 2, 2); }
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(70,66,58,${(0.03 + R() * 0.06).toFixed(2)})`; x.beginPath(); x.arc(R() * 512, R() * 512, 10 + R() * 60, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(60,58,52,0.45)'; x.lineWidth = 2; for (let k = 0; k <= 512; k += 128) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, 512); x.moveTo(0, k); x.lineTo(512, k); x.stroke(); }
    return canvasTex(c, true, [1, 1]);
  })();
  const QUAY_TOP = 2.2;
  {
    const W = BASE.x1 - BASE.x0, D = 230, t = concTex.clone(); t.repeat.set(W / 16, D / 16); t.needsUpdate = true;
    const mat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.92, bumpMap: t, bumpScale: 0.6 });
    const slab = put(boxM(W, 8, D, mat), (BASE.x0 + BASE.x1) / 2, QUAY_TOP - 4, BASE.quayZ - D / 2);
    slab.castShadow = false;
    // mặt kè: vệt rêu + ngấn nước thuỷ triều
    const [c, x] = mkCanvas(1024, 128);
    const gr = x.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#a9a69c'); gr.addColorStop(0.45, '#8e8b80'); gr.addColorStop(0.62, '#4d5a49'); gr.addColorStop(1, '#1e2a24');
    x.fillStyle = gr; x.fillRect(0, 0, 1024, 128);
    for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(30,40,32,${(0.1 + R() * 0.2).toFixed(2)})`; const px = R() * 1024; x.fillRect(px, 60 + R() * 20, 1 + R() * 3, 20 + R() * 48); }
    const ft = canvasTex(c, true, [W / 24, 1]);
    const face = put(new THREE.Mesh(new THREE.PlaneGeometry(W, 7), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.95 })), (BASE.x0 + BASE.x1) / 2, QUAY_TOP - 3.5, BASE.quayZ + 0.02);
    face.castShadow = false;
    // vạch vàng mép kè
    put(boxM(W, 0.03, 0.35, new THREE.MeshStandardMaterial({ color: 0xe7b416, roughness: 0.6 })), (BASE.x0 + BASE.x1) / 2, QUAY_TOP + 0.016, BASE.quayZ - 0.4).castShadow = false;
    // đệm va cao su (chữ D) + cọc bích dọc mép kè
    const fenderG = new THREE.CylinderGeometry(0.42, 0.42, 2.6, 14, 1, false, 0, Math.PI);
    const fenderM = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.85 });
    const fN = Math.floor(W / 7), fender = new THREE.InstancedMesh(fenderG, fenderM, fN);
    const bolG = new THREE.CylinderGeometry(0.22, 0.28, 0.7, 14), bolM = new THREE.MeshStandardMaterial({ color: 0x2b2f35, roughness: 0.55, metalness: 0.6 });
    const bol = new THREE.InstancedMesh(bolG, bolM, Math.ceil(fN / 2));
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 2);
    let nb = 0;
    for (let i = 0; i < fN; i++) {
      const fx = BASE.x0 + 4 + i * 7;
      M.compose(new THREE.Vector3(fx, QUAY_TOP - 1.6, BASE.quayZ), Q, new THREE.Vector3(1, 1, 1)); fender.setMatrixAt(i, M);
      if (i % 2 === 0) { M.makeTranslation(fx + 3.5, QUAY_TOP + 0.35, BASE.quayZ - 0.9); bol.setMatrixAt(nb++, M); }
    }
    bol.count = nb; g.add(sh(fender), sh(bol));
    // dây buộc tàu: từ cọc bích kéo xuống mũi và lái tàu (chỉ là hình — tàu chạy đi thì dây tuột, ẩn đi)
  }

  // ---------- Đồi cây phía sau ----------
  {
    const geo = new THREE.PlaneGeometry(HILL.W, HILL.D, 120, 80); geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i) - 450; // vùng z ∈ [−900, 0] tính từ mép sau bãi
      const d = -z, n = Math.sin(x * 0.011) * 0.5 + Math.sin(x * 0.027 + 1.3) * 0.3 + Math.sin(x * 0.004 - 0.7) * 0.6;
      // HT báo 06/12/2026 "Núi bị hiển thị trong suốt nhìn thấy lõi": đồi chỉ là một tấm mặt, hai sườn + phía sau bị cắt
      // cụt ở độ cao tới 100 m nên nhìn ngang thấy hở bên dưới. Nay hạ dần độ cao về bãi thấp trong 220 m sát mép bên + mép sau.
      const edge = Math.min(HILL.W / 2 - Math.abs(x), HILL.D - d), f = edge <= 0 ? 0 : edge >= 220 ? 1 : (edge / 220) * (edge / 220) * (3 - 2 * edge / 220);
      const h = Math.max(0.25, (Math.max(0, Math.min(1, d / 260)) * (38 + 70 * (0.5 + 0.5 * n)) + Math.sin(x * 0.06 + z * 0.05) * 2.5) * f);
      p.setY(i, h); p.setZ(i, z);
      const k = 0.75 + R() * 0.25, gg = h > 4 ? 1 : 0.6;
      col.set([0.13 * k * gg + (1 - gg) * 0.45, 0.24 * k * gg + (1 - gg) * 0.43, 0.11 * k * gg + (1 - gg) * 0.38], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
    const hill = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
    hill.position.set(HILL.cx, QUAY_TOP - 0.3, HILL.zFront); hill.receiveShadow = true; g.add(hill);
    // chân đồi: khối đặc màu cát đá cắm xuống dưới mặt nước, che kín mép tấm mặt đồi khi nhìn ngang từ biển
    const foot = new THREE.Mesh(new THREE.BoxGeometry(HILL.W, 6, HILL.D), new THREE.MeshStandardMaterial({ color: 0x8a7f63, roughness: 1 }));
    foot.position.set(HILL.cx, QUAY_TOP - 0.3 + 0.15 - 3, HILL.zFront - HILL.D / 2); foot.receiveShadow = true; g.add(foot);
    // rừng thông/keo trên đồi: dùng lại khối cây của núi đá
    if (o.TREE_GEO) {
      const N = isMobile ? 500 : 1400, tr = new THREE.InstancedMesh(o.TREE_GEO, o.TREE_MAT, N), cc = new THREE.Color();
      let n = 0;
      for (let i = 0; i < N * 3 && n < N; i++) {
        const lx = (R() - 0.5) * 1380, lz = -R() * 880 + 450, idx = Math.round((lx + 700) / 1400 * 120) + Math.round((lz + 450) / 900 * 80) * 121;
        const y = p.getY(Math.max(0, Math.min(p.count - 1, idx))); if (y < 5) continue;
        const s = 5 + R() * 6;
        M4.compose(V(hill.position.x + lx, hill.position.y + y - 1, hill.position.z + p.getZ(Math.max(0, Math.min(p.count - 1, idx)))), QI, V(s, s * (0.9 + R() * 0.6), s));
        tr.setMatrixAt(n, M4); tr.setColorAt(n, cc.setRGB(0.16 + R() * 0.08, 0.3 + R() * 0.12, 0.12 + R() * 0.05)); n++;
      }
      tr.count = n; tr.castShadow = false; g.add(tr);
    }
  }

  // ---------- Trụ sở ----------
  const BX = -12, BZ = -56, BW = 52, BD = 18, FL = 3.7, NF = 6, BH = NF * FL + 1.2; // tâm, rộng, sâu, cao tầng
  const front = BZ + BD / 2; // mặt tiền (quay ra biển, +z)
  /**
   * Vẽ mặt ngoài toà nhà lên canvas: tường kem, cửa kính băng có khung, dải lam nâu, góc trái ốp tối, tầng trệt kính.
   * Trả về 3 ảnh cùng kích thước: màu, độ nhám/kim loại (kính nhẵn và phản chiếu), và đèn cửa sổ ban đêm.
   * @param {number} wM bề rộng mặt (m). @param {number[]} gap [x0, x1] khoảng để trống cho tháp giữa (m) hoặc null.
   * @param {boolean} darkCorner có dải ốp tối ở mép trái không.
   */
  function facade(wM, gap, darkCorner) {
    const PX = 40, W = Math.round(wM * PX), H = Math.round(BH * PX);
    const [c, x] = mkCanvas(W, H), [cr, xr] = mkCanvas(W, H), [ce, xe] = mkCanvas(W, H);
    const Y = m => H - m * PX;
    x.fillStyle = '#e8dcb9'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < W * H / 60; i++) { const v = R() < 0.5 ? 255 : 120; x.fillStyle = `rgba(${v},${v},${v - 20},0.03)`; x.fillRect(R() * W, R() * H, 3, 3); }
    xr.fillStyle = 'rgb(0,235,0)'; xr.fillRect(0, 0, W, H);   // G = độ nhám, B = kim loại (theo quy ước three.js)
    xe.fillStyle = '#000'; xe.fillRect(0, 0, W, H);
    const glass = (x0, y0, w, h) => {
      const gr = x.createLinearGradient(0, Y(y0 + h), 0, Y(y0));
      gr.addColorStop(0, '#8ea7b8'); gr.addColorStop(0.5, '#4b6476'); gr.addColorStop(1, '#2b3c4a');
      x.fillStyle = gr; x.fillRect(x0 * PX, Y(y0 + h), w * PX, h * PX);
      xr.fillStyle = 'rgb(0,18,150)'; xr.fillRect(x0 * PX, Y(y0 + h), w * PX, h * PX);
      // đèn trong phòng ban đêm: ~55 % ô sáng, ấm
      for (let k = x0; k < x0 + w - 0.1; k += 1.3) if (R() < 0.55) { xe.fillStyle = `rgba(255,${200 + R() * 40 | 0},${130 + R() * 50 | 0},${(0.55 + R() * 0.45).toFixed(2)})`; xe.fillRect(k * PX, Y(y0 + h), 1.3 * PX, h * PX); }
      x.fillStyle = '#d9d5cc'; xr.fillStyle = 'rgb(0,120,60)';
      for (let k = x0; k <= x0 + w + 0.01; k += 1.3) { x.fillRect(k * PX - 2, Y(y0 + h), 4, h * PX); xr.fillRect(k * PX - 2, Y(y0 + h), 4, h * PX); }
      x.fillRect(x0 * PX, Y(y0 + h * 0.72) - 2, w * PX, 4);
    };
    const segs = gap ? [[1.2, gap[0] - 0.6], [gap[1] + 0.6, wM - 1.2]] : [[1.2, wM - 1.2]];
    if (darkCorner) segs[0][0] = 5.2;
    for (let f = 1; f < NF; f++) {
      const y = f * FL;
      for (const [a, b] of segs) glass(a, y + 0.9, b - a, 1.9);
      // dải lam nâu dưới cửa kính
      x.fillStyle = '#6f513c'; x.fillRect(0, Y(y + 0.75), W, 0.38 * PX);
      x.fillStyle = 'rgba(40,28,20,0.5)'; x.fillRect(0, Y(y + 0.38), W, 3);
    }
    // tầng trệt: kính sảnh cao + cửa
    for (const [a, b] of segs) glass(a, 0.4, b - a, 2.9);
    if (darkCorner) {
      x.fillStyle = '#373c43'; x.fillRect(0, Y(BH - 0.6), 4.6 * PX, (BH - 0.6 - FL) * PX);
      xr.fillStyle = 'rgb(0,90,90)'; xr.fillRect(0, Y(BH - 0.6), 4.6 * PX, (BH - 0.6 - FL) * PX);
      for (let k = 0; k < 4.6; k += 0.55) { x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(k * PX, Y(BH - 0.6), 3, (BH - 0.6 - FL) * PX); }
    }
    // mái: gờ đỉnh
    x.fillStyle = '#d6c9a6'; x.fillRect(0, 0, W, 0.6 * PX);
    return [canvasTex(c), canvasTex(cr, false), canvasTex(ce)];
  }
  const winMats = [];
  /** Vật liệu mặt ngoài từ ảnh facade(): kính phản chiếu trời (môi trường PMREM), đèn sáng ban đêm. */
  const facadeMat = ([map, rm, em]) => {
    const m = new THREE.MeshStandardMaterial({ map, roughnessMap: rm, metalnessMap: rm, roughness: 1, metalness: 1, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0, envMapIntensity: 1.2 });
    winMats.push(m); return m;
  };
  const gapF = [BW / 2 - 4.6, BW / 2 + 4.6];
  const mFront = facadeMat(facade(BW, gapF, true)), mBack = facadeMat(facade(BW, null, false)), mSide = facadeMat(facade(BD, null, false));
  const wallPlain = new THREE.MeshStandardMaterial({ color: 0xe2d6b3, roughness: 0.85 });
  // khối nhà: 6 mặt, mặt tiền +z
  put(new THREE.Mesh(new THREE.BoxGeometry(BW, BH, BD), [mSide, mSide, wallPlain, wallPlain, mFront, mBack]), BX, QUAY_TOP + BH / 2, BZ);
  // dải lam chắn nắng nổi khối (bóng đổ thật) dọc mặt tiền + hai mặt bên
  const louvM = new THREE.MeshStandardMaterial({ color: 0x6b4d38, roughness: 0.6, metalness: 0.2 });
  for (let f = 1; f < NF; f++) {
    const y = QUAY_TOP + f * FL + 0.56;
    put(boxM(BW + 0.6, 0.18, 0.7, louvM), BX, y, front + 0.32);
    put(boxM(BW + 0.6, 0.06, 0.5, louvM), BX, y + 2.95, front + 0.24); // mái hắt mảnh trên cửa kính
    for (const s of [-1, 1]) put(boxM(0.7, 0.18, BD + 0.6, louvM), BX + s * (BW / 2 + 0.32), y, BZ);
  }
  // tháp giữa: lam đứng màu tối + ô vuông trắng gắn huy hiệu
  const finTex = (() => {
    const [c, x] = mkCanvas(256, 512);
    x.fillStyle = '#2c3036'; x.fillRect(0, 0, 256, 512);
    for (let k = 0; k < 256; k += 16) { x.fillStyle = '#4a5058'; x.fillRect(k, 0, 6, 512); x.fillStyle = 'rgba(0,0,0,0.45)'; x.fillRect(k + 6, 0, 3, 512); }
    return canvasTex(c, true, [3, 6]);
  })();
  const TW = 9.2, TH = BH + 2.4;
  put(boxM(TW, TH, 2.2, new THREE.MeshStandardMaterial({ map: finTex, roughness: 0.5, metalness: 0.5 })), BX, QUAY_TOP + TH / 2, front + 0.6);
  const embPanel = put(boxM(5.2, 5.2, 0.3, new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.4 })), BX, QUAY_TOP + BH - 3.6, front + 1.8);
  const embMat = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.35, metalness: 0.25, alphaTest: 0.1 });
  const emb = put(new THREE.Mesh(new THREE.CircleGeometry(2.15, 48), embMat), BX, embPanel.position.y, front + 1.97);
  emb.castShadow = false;
  // tầng trệt: hàng cột tròn vàng đồng + mái đón sảnh + biển tên
  const goldM = new THREE.MeshStandardMaterial({ color: 0xc8a24e, roughness: 0.28, metalness: 0.85 });
  for (let k = -3; k <= 3; k++) if (k !== 0) put(cylM(0.42, 0.42, FL - 0.1, goldM, 24), BX + k * 7.2, QUAY_TOP + (FL - 0.1) / 2, front + 1.6);
  put(boxM(TW + 4, 0.5, 6, new THREE.MeshStandardMaterial({ color: 0xece6d6, roughness: 0.5 })), BX, QUAY_TOP + FL + 0.1, front + 3.2);
  const signTex = (() => {
    const [c, x] = mkCanvas(2048, 256);
    x.fillStyle = '#1b2d57'; x.fillRect(0, 0, 2048, 256);
    x.fillStyle = '#f3cf6a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '900 92px "Be Vietnam Pro", Arial, sans-serif'; x.fillText('CHI CỤC HẢI QUAN KHU VỰC VIII', 1024, 96);
    x.font = '800 62px "Be Vietnam Pro", Arial, sans-serif'; x.fillStyle = '#ffffff'; x.fillText('ĐỘI KIỂM SOÁT HẢI QUAN', 1024, 196);
    return canvasTex(c);
  })();
  put(boxM(TW + 4, 1.3, 0.12, new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.4, metalness: 0.2 })), BX, QUAY_TOP + FL - 0.45, front + 6.22);
  for (const s of [-1, 1]) put(cylM(0.18, 0.18, FL, goldM), BX + s * (TW / 2 + 1.6), QUAY_TOP + FL / 2, front + 5.9);
  // tum thang + máy lạnh trên mái + lan can mái
  const roofY = QUAY_TOP + BH;
  put(boxM(8, 3, 6, wallPlain), BX - 14, roofY + 1.5, BZ - 2);
  for (let k = 0; k < 6; k++) put(boxM(1.6, 1.2, 1.1, new THREE.MeshStandardMaterial({ color: 0xd8dadc, roughness: 0.5, metalness: 0.4 })), BX + 6 + k * 2.4, roofY + 0.6, BZ - 4);
  put(boxM(BW, 1.1, 0.25, wallPlain), BX, roofY + 0.55, front - 0.1);

  // ---------- Cờ tung bay trên nóc: cờ Tổ quốc + cờ Hải quan ----------
  const flags = [];
  /**
   * Cột cờ + lá cờ vải gợn sóng (đỉnh lưới được dời theo sóng mỗi khung hình).
   * @param {THREE.Texture} tex ảnh lá cờ. @param {number} x @param {number} z toạ độ chân cột trên mái.
   */
  function flagPole(tex, x, z, h = 9) {
    put(cylM(0.09, 0.12, h, new THREE.MeshStandardMaterial({ color: 0xe8ecef, roughness: 0.25, metalness: 0.9 }), 12), x, roofY + h / 2, z);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), goldM), x, roofY + h + 0.1, z);
    const geo = new THREE.PlaneGeometry(4.5, 3, 24, 14); geo.translate(2.25, -1.5, 0);
    const mesh = put(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.75 })), x + 0.1, roofY + h - 0.2, z);
    flags.push({ geo, base: geo.attributes.position.array.slice(), mesh, ph: R() * 6 });
  }
  const vnFlag = (() => {
    const [c, x] = mkCanvas(450, 300);
    x.fillStyle = '#da251d'; x.fillRect(0, 0, 450, 300); x.fillStyle = '#ffde00'; x.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 39 : 99; x.lineTo(225 + Math.cos(a) * r, 156 + Math.sin(a) * r); }
    x.fill(); return canvasTex(c);
  })();
  // cờ Hải quan: nền xanh Hải quan, huy hiệu ở giữa, dòng chữ "HẢI QUAN VIỆT NAM" (vẽ huy hiệu khi ảnh nạp xong)
  const [hqC, hqX] = mkCanvas(450, 300);
  const hqFlag = canvasTex(hqC);
  const drawHqFlag = img => {
    const gr = hqX.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#1f56b0'); gr.addColorStop(1, '#173f86');
    hqX.fillStyle = gr; hqX.fillRect(0, 0, 450, 300);
    if (img) hqX.drawImage(img, 225 - 95, 22, 190, 190);
    hqX.fillStyle = '#ffd64a'; hqX.textAlign = 'center'; hqX.font = '900 34px "Be Vietnam Pro", Arial, sans-serif'; hqX.fillText('HẢI QUAN VIỆT NAM', 225, 262);
    hqFlag.needsUpdate = true;
  };
  drawHqFlag(null);
  flagPole(vnFlag, BX - 3.2, front - 1.2);
  flagPole(hqFlag, BX + 3.2, front - 1.2);
  // huy hiệu trên tháp + cờ Hải quan dùng ảnh gốc huy hiệu (public/tex/huy-hieu-hq.png)
  loadImg(BASE_URL + 'tex/huy-hieu-hq.png').then(img => {
    if (!img) return;
    drawHqFlag(img);
    const [c, x] = mkCanvas(512, 512); x.drawImage(img, 0, 0, 512, 512);
    embMat.map = canvasTex(c); embMat.needsUpdate = true;
  });

  // ---------- Sân, hàng rào, cây xanh, đèn trụ ----------
  {
    const fenceM = new THREE.MeshStandardMaterial({ color: 0x3d4248, roughness: 0.5, metalness: 0.6 });
    const fz = BASE.quayZ - 22;
    for (const [a, b] of [[BX - 40, BX - 6], [BX + 6, BX + 40]]) {
      put(boxM(b - a, 0.6, 0.35, new THREE.MeshStandardMaterial({ color: 0xcfc8b8, roughness: 0.8 })), (a + b) / 2, QUAY_TOP + 0.3, fz);
      const n = Math.round((b - a) / 0.25), bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 1.6, 0.05), fenceM, n), M = new THREE.Matrix4();
      for (let i = 0; i < n; i++) { M.makeTranslation(a + i * 0.25, QUAY_TOP + 1.4, fz); bars.setMatrixAt(i, M); }
      g.add(sh(bars)); put(boxM(b - a, 0.08, 0.08, fenceM), (a + b) / 2, QUAY_TOP + 2.2, fz);
    }
    for (const s of [-1, 1]) put(boxM(1.1, 3.2, 1.1, new THREE.MeshStandardMaterial({ color: 0x5a4636, roughness: 0.6 })), BX + s * 6.6, QUAY_TOP + 1.6, fz);
    // cây bóng mát (tán tròn) dọc sân
    const leafM = new THREE.MeshStandardMaterial({ color: 0x3a7a30, roughness: 0.85 }), trunkM = new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 0.9 });
    for (let k = 0; k < 9; k++) {
      const x = BX - 44 + k * 11 + (R() - 0.5) * 3; if (Math.abs(x - BX) < 9) continue;
      const z = fz + 4 + R() * 3, s = 2.6 + R() * 1.4;
      put(cylM(0.22, 0.3, 3.2, trunkM, 8), x, QUAY_TOP + 1.6, z);
      // tán cây = 4 khối cầu chồng lệch nhau (không còn khối đa giác cứng)
      for (let b = 0; b < 4; b++) { const r = s * (b ? 0.62 + R() * 0.2 : 0.85), a = b * 2.1 + R();
        const crown = put(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 3), leafM), x + (b ? Math.cos(a) * s * 0.55 : 0), QUAY_TOP + 3.4 + s * 0.6 + (b ? R() * s * 0.5 : 0), z + (b ? Math.sin(a) * s * 0.55 : 0)); crown.scale.y = 0.82; }
    }
    // đèn trụ dọc bờ kè (sáng ban đêm)
    const lampM = new THREE.MeshStandardMaterial({ color: 0xfff1cf, emissive: 0xffd98a, emissiveIntensity: 0 });
    winMats.push({ lamp: lampM });
    for (let x = BASE.x0 + 30; x < BASE.x1 - 10; x += 32) {
      put(cylM(0.09, 0.12, 7, new THREE.MeshStandardMaterial({ color: 0x9aa3ab, roughness: 0.3, metalness: 0.9 }), 8), x, QUAY_TOP + 3.5, BASE.quayZ - 3);
      put(boxM(0.9, 0.16, 0.4, lampM), x + 0.35, QUAY_TOP + 7, BASE.quayZ - 3);
    }
  }

  // ---------- Bãi cảng: container + cần cẩu giàn (cho bến có không khí cảng thật) ----------
  {
    const cols = ['#b23a2e', '#1f5aa6', '#2f7d4f', '#d08a22', '#6d6f73', '#8a3d6a', '#e2e2dc'];
    const contTex = cols.map(cl => {
      const [c, x] = mkCanvas(256, 128); x.fillStyle = cl; x.fillRect(0, 0, 256, 128);
      for (let k = 0; k < 256; k += 8) { x.fillStyle = 'rgba(0,0,0,0.22)'; x.fillRect(k, 0, 3, 128); x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(k + 3, 0, 2, 128); }
      x.strokeStyle = 'rgba(0,0,0,0.5)'; x.lineWidth = 6; x.strokeRect(0, 0, 256, 128);
      for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(110,60,30,${(0.05 + R() * 0.12).toFixed(2)})`; x.fillRect(R() * 256, R() * 128, 2 + R() * 10, 2 + R() * 20); }
      return new THREE.MeshStandardMaterial({ map: canvasTex(c), roughness: 0.6, metalness: 0.3 });
    });
    const cg = new THREE.BoxGeometry(12.2, 2.6, 2.45);
    for (const [ox, oz, rows, cols2, tiers] of [[62, -40, 4, 3, 3], [-200, -45, 5, 3, 2], [-320, -60, 4, 4, 3]]) {
      for (let a = 0; a < rows; a++) for (let b = 0; b < cols2; b++) {
        const h = 1 + Math.floor(R() * tiers);
        for (let k = 0; k < h; k++) put(new THREE.Mesh(cg, contTex[Math.floor(R() * contTex.length)]), ox + b * 12.8, QUAY_TOP + 1.3 + k * 2.6, oz - a * 2.7);
      }
    }
    // cần cẩu giàn bờ (STS) màu cam trắng
    const craneM = new THREE.MeshStandardMaterial({ color: 0xe0661c, roughness: 0.45, metalness: 0.4 }), whiteM = new THREE.MeshStandardMaterial({ color: 0xe9ecef, roughness: 0.5, metalness: 0.3 });
    const cx = -128, cz = BASE.quayZ - 14; // phía sau điểm xuất phát: không chắn tầm nhìn lúc rời bến
    for (const [dx, dz] of [[-8, -9], [8, -9], [-8, 9], [8, 9]]) put(boxM(1.2, 34, 1.2, craneM), cx + dx, QUAY_TOP + 17, cz + dz);
    for (const dx of [-8, 8]) { put(boxM(1.1, 1.4, 70, whiteM), cx + dx, QUAY_TOP + 33, cz + 18); put(boxM(1.1, 1.1, 20, craneM), cx + dx, QUAY_TOP + 12, cz); }
    put(boxM(17.2, 1.2, 1.2, craneM), cx, QUAY_TOP + 33, cz - 9); put(boxM(17.2, 1.2, 1.2, craneM), cx, QUAY_TOP + 33, cz + 9);
    put(boxM(5, 3.4, 4, whiteM), cx, QUAY_TOP + 30, cz + 24);
    for (const dx of [-8, 8]) { const a = new THREE.Vector3(cx + dx, QUAY_TOP + 34, cz - 9), b = new THREE.Vector3(cx + dx, QUAY_TOP + 46, cz - 2), c2 = new THREE.Vector3(cx + dx, QUAY_TOP + 34, cz + 50);
      for (const [p, q] of [[a, b], [b, c2]]) { const d = q.clone().sub(p), m = cylM(0.08, 0.08, d.length(), whiteM, 6); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); put(m, (p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2); } }
    put(boxM(1.2, 12, 1.2, craneM), cx - 8, QUAY_TOP + 40, cz - 4); put(boxM(1.2, 12, 1.2, craneM), cx + 8, QUAY_TOP + 40, cz - 4);
  }

  // ---------- Va chạm: chuỗi vòng tròn dọc mép kè + hai mép bên (dùng chung mảng towers với núi đá) ----------
  {
    const grp = g; // vị trí nhóm = gốc toạ độ, ox/oz là toạ độ thế giới
    // dọn núi đá sinh ngẫu nhiên lỡ nằm trên đất liền / sát mép kè
    for (let i = towers.length - 1; i >= 0; i--) {
      const tw = towers[i], x = tw.grp.position.x + tw.ox, z = tw.grp.position.z + tw.oz;
      const onHill = x > HILL.cx - HILL.W / 2 - tw.R - 40 && x < HILL.cx + HILL.W / 2 + tw.R + 40 && z < HILL.zFront + tw.R + 40 && z > HILL.zFront - HILL.D - tw.R - 40; // núi đá cắm trong đồi (lộ "lõi")
      if (onHill || (x > BASE.x0 - tw.R - 60 && x < BASE.x1 + tw.R + 60 && z < BASE.quayZ + tw.R + 60)) {
        const m = tw.grp.children.find(ch => ch.position.x === tw.ox && ch.position.z === tw.oz); if (m) m.visible = false; towers.splice(i, 1);
      }
    }
    const R1 = 40;
    for (let x = BASE.x0 + R1; x <= BASE.x1 - R1 + 0.1; x += 20) towers.push({ grp, ox: x, oz: BASE.quayZ + 2.9 - R1 - 3, R: R1, land: true }); // tàu dừng khi mạn trái (−2,9 m) chạm đệm va
    const R2 = 60;
    for (let z = BASE.quayZ - R2; z > -1100; z -= 40) for (const x of [BASE.x0 + R2, BASE.x1 - R2]) towers.push({ grp, ox: x, oz: z, R: R2, land: true });
  }

  // ---------- Hiệu ứng mỗi khung hình ----------
  const _p = new THREE.Vector3();
  return {
    group: g,
    /**
     * Cờ bay, đèn cửa sổ + đèn trụ ban đêm.
     * @param {number} t giây. @param {number} night 0 ngày … 1 đêm. @param {number} wind 0..1.5 sức gió.
     */
    update(t, night, wind = 0.7) {
      for (const f of flags) {
        const p = f.geo.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const bx = f.base[i * 3], by = f.base[i * 3 + 1], k = bx / 4.5;
          p.setZ(i, Math.sin(bx * 1.6 - t * (3.2 + wind * 2) + f.ph) * 0.32 * k * (0.6 + wind * 0.5) + Math.sin(by * 2.1 - t * 2.3) * 0.08 * k);
          p.setY(i, by - k * k * 0.25 * (1.2 - Math.min(1, wind)));
        }
        p.needsUpdate = true; f.geo.computeVertexNormals();
      }
      const e = Math.max(0, night - 0.35) / 0.65;
      for (const m of winMats) { if (m.lamp) m.lamp.emissiveIntensity = e * 6; else m.emissiveIntensity = e * 1.6; }
    },
    /** Khoảng cách từ tàu tới điểm sửa tàu (cầu cảng). */
    dist: (x, z) => Math.hypot(x - BASE.x, z - BASE.z),
  };
}

const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), V = (x, y, z) => new THREE.Vector3(x, y, z);
