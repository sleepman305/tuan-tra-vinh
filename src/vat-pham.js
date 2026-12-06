/**
 * Vật phẩm nổi trên biển — bản 3 "Hải chiến Hắc Long" (by SirV).
 * Thùng gỗ đai sắt buộc phao cam trôi theo sóng; cột sáng màu độ hiếm nhìn thấy từ xa; quầng sáng tròn trên mặt nước;
 * huy hiệu tròn mang biểu tượng vật phẩm lơ lửng trên thùng. Lại gần 26 m thùng bị hút về tàu, dưới 10 m là nhặt được:
 * hạt lấp lánh, tiếng chuông, thẻ vật phẩm trượt vào.
 *
 * Biểu tượng vẽ sẵn bằng AI: public/vat-pham/<mã>.webp (512×512). Thiếu tệp thì dùng khung tạm vẽ bằng canvas
 * và cứ 12 giây thử nạp lại — có ảnh là tự thay vào cả thùng 3D lẫn giao diện.
 * Căn cứ luật rơi đồ, độ hiếm, hiệu ứng: docs/kich-ban-hai-chien.md mục 4.
 */
import * as THREE from 'three';
import { datNhan } from './nhan.js';

/** Độ hiếm: tên, màu, hệ số k nhân vào hiệu ứng, trọng số rơi thường (%). */
export const RAR = [
  { id: 'thuong', ten: 'Thường', col: '#c9d3e0', k: 1, w: 60 },
  { id: 'hiem', ten: 'Hiếm', col: '#4fb3ff', k: 1.5, w: 27 },
  { id: 'quy', ten: 'Quý', col: '#b46cff', k: 2.1, w: 10 },
  { id: 'ht', ten: 'Huyền thoại', col: '#ffb300', k: 3, w: 3 },
];
/** Bảng trọng số độ hiếm theo nguồn rơi: thùng trôi, hải tặc, tàu mẹ. */
const RAR_W = { troi: [60, 27, 10, 3], haitac: [34, 38, 21, 7], trum: [0, 0, 62, 38] };

const nf = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
/** Danh mục vật phẩm. loai: nang-cap | vu-khi | dan | dung. w: trọng số rơi. desc(k): dòng hiệu ứng hiện trên thẻ. */
export const ITEMS = {
  'giap': { ten: 'Tấm giáp thép', loai: 'nang-cap', w: 9, desc: k => `Giáp +${nf(5 * k)} %`, viet: 'GIÁP' },
  'hoa-luc': { ten: 'Đạn pháo cải tiến', loai: 'nang-cap', w: 9, desc: k => `Hoả lực +${nf(10 * k)} %`, viet: 'HL' },
  'dong-co': { ten: 'Động cơ tăng áp', loai: 'nang-cap', w: 8, desc: k => `Tốc độ +${nf(6 * k)} %`, viet: 'ĐC' },
  'banh-lai': { ten: 'Bánh lái thuỷ lực', loai: 'nang-cap', w: 7, desc: k => `Lái +${nf(12 * k)} %`, viet: 'LÁI' },
  'than-tau': { ten: 'Gia cố thân tàu', loai: 'nang-cap', w: 8, desc: k => `Thân tàu tối đa +${Math.round(20 * k)}`, viet: 'TT' },
  'kinh-ngam': { ten: 'Kính ngắm quang học', loai: 'nang-cap', w: 6, desc: k => `Tầm bắn mọi vũ khí +${nf(12 * k)} %`, viet: 'TẦM' },
  'ban-tu-dong': { ten: 'Bộ điều khiển hoả lực tự động', loai: 'nang-cap', w: 5, desc: () => 'Súng tự bắn khi hải tặc vào tầm, không cần giữ nút BẮN', viet: 'TỰ BẮN' }, // lệnh HT 06/12/2026
  'radar': { ten: 'Radar cải tiến', loai: 'nang-cap', w: 3, desc: () => 'Radar hiện mọi thùng hàng và hải tặc ở xa', viet: 'RD' },
  'sung-tieu-lien': { ten: 'Súng tiểu liên chiến sĩ', loai: 'vu-khi', w: 6, desc: () => 'Ba chiến sĩ ở mũi tàu bắn · tầm 150 m', viet: 'TL' },
  'sung-may': { ten: 'Súng máy 12,7 mm', loai: 'vu-khi', w: 6, desc: () => 'Tháp súng mũi tàu · tầm 270 m · kèm 200 viên', viet: '12,7' },
  'phao-nuoc': { ten: 'Pháo nước', loai: 'vu-khi', w: 4, desc: () => 'Tầm 85 m · làm chậm địch, dập lửa, hạ máy tàu lậu', viet: 'PN' },
  'ten-lua': { ten: 'Tên lửa', loai: 'vu-khi', w: 6, desc: k => `+${Math.round(3 * k)} quả tên lửa tự dẫn · tầm 500 m`, viet: 'TL' },
  'hop-dan': { ten: 'Hộp đạn 12,7 mm', loai: 'dan', w: 8, desc: k => `+${Math.round(150 * k)} viên đạn súng máy`, viet: 'ĐẠN' },
  'binh-chua-chay': { ten: 'Bình chữa cháy', loai: 'dung', w: 7, desc: () => '+1 bình · dập lửa ngay, 10 giây chống cháy (phím Z)', viet: 'CC' },
  'bo-sua-chua': { ten: 'Bộ sửa chữa', loai: 'dung', w: 8, desc: () => '+1 bộ · hồi 40 thân tàu (phím X)', viet: 'SC' },
  'man-khoi': { ten: 'Lựu đạn khói', loai: 'dung', w: 5, desc: () => '+1 quả · 8 giây màn khói, địch bắn trượt (phím V)', viet: 'KHÓI' },
};
const LOAI_TEN = { 'nang-cap': 'Nâng cấp', 'vu-khi': 'Vũ khí', 'dan': 'Đạn dược', 'dung': 'Đồ dùng', 'hang-lau': 'Tang vật hàng lậu' };

// ---------- Biểu tượng: nạp ảnh AI, thiếu thì vẽ khung tạm ----------
const icons = {};            // mã → { img, ok, tries, ph (ảnh tạm dataURL) }
const iconWatch = new Map(); // mã → tập phần tử DOM đang hiển thị biểu tượng đó
const iconListeners = [];    // hàm gọi lại khi một biểu tượng nạp xong (để vẽ lại huy hiệu 3D)

/**
 * Vẽ biểu tượng tạm (khi chưa có ảnh AI): nền xanh than, viền vàng, chữ viết tắt.
 * @param {string} id mã vật phẩm. @returns {string} dataURL PNG.
 */
function placeholder(id) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 54, 6, 64, 64, 64); gr.addColorStop(0, '#1d3a6b'); gr.addColorStop(1, '#081428');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(242,183,5,.85)'; g.lineWidth = 4; g.beginPath(); g.arc(64, 64, 46, 0, 7); g.stroke();
  const it = ITEMS[id] || { viet: id === 'co-hai-tac' ? '☠' : '?' };
  if (it.ve) { it.ve(g, 16, 16, 96); return c.toDataURL(); } // hàng lậu (khoang.js): hình vẽ canvas, không có tệp ảnh
  g.fillStyle = '#ffd54a'; g.font = '900 30px "Be Vietnam Pro", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(it.viet, 64, 66);
  return c.toDataURL();
}
/** Nạp (hoặc nạp lại) ảnh biểu tượng; lỗi thì hẹn 12 giây thử lại, tối đa 40 lần (ảnh đang được vẽ có thể đến muộn). */
function loadIcon(id) {
  const o = icons[id] ||= { img: null, ok: false, tries: 0, ph: placeholder(id) };
  const im = new Image();
  im.onload = () => {
    o.img = im; o.ok = true;
    for (const el of iconWatch.get(id) || []) el.style.backgroundImage = `url("${im.src}")`;
    iconListeners.forEach(f => f(id));
  };
  im.onerror = () => { if (++o.tries < 40) setTimeout(() => loadIcon(id), 12000); };
  im.src = `./vat-pham/${id}.webp` + (o.tries ? `?r=${Date.now()}` : '');
}
[...Object.keys(ITEMS), 'co-hai-tac'].forEach(loadIcon);
/** URL ảnh hiện có (ảnh AI nếu đã nạp, không thì ảnh tạm). */
export const iconURL = id => { const o = icons[id]; return o && o.ok ? o.img.src : (o ? o.ph : placeholder(id)); };
/** Gắn biểu tượng làm nền cho phần tử DOM và tự thay khi ảnh AI nạp xong. */
export function paintIcon(el, id) {
  if (el._ico && iconWatch.get(el._ico)) iconWatch.get(el._ico).delete(el);
  el._ico = id; if (!iconWatch.has(id)) iconWatch.set(id, new Set()); iconWatch.get(id).add(el);
  el.style.backgroundImage = `url("${iconURL(id)}")`;
}

/**
 * Vẽ huy hiệu tròn cho thùng 3D: quầng sáng màu độ hiếm, đĩa xanh than, ảnh vật phẩm cắt tròn, viền kim loại màu độ hiếm, chấm sao độ hiếm.
 * @param {string} id mã vật phẩm. @param {number} ri chỉ số độ hiếm. @param {HTMLCanvasElement} [c] canvas cũ để vẽ lại.
 */
function drawBadge(id, ri, c) {
  c = c || document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.clearRect(0, 0, 256, 256);
  const col = RAR[ri].col, o = icons[id];
  const glow = g.createRadialGradient(128, 128, 70, 128, 128, 127); glow.addColorStop(0, col + 'cc'); glow.addColorStop(1, col + '00');
  g.fillStyle = glow; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#071226'; g.beginPath(); g.arc(128, 128, 98, 0, 7); g.fill();
  g.save(); g.beginPath(); g.arc(128, 128, 90, 0, 7); g.clip();
  if (o && o.ok) g.drawImage(o.img, 38, 38, 180, 180);
  else if (ITEMS[id] && ITEMS[id].ve) ITEMS[id].ve(g, 48, 48, 160);
  else { const im = new Image(); im.src = o ? o.ph : placeholder(id); if (im.complete) g.drawImage(im, 38, 38, 180, 180); else { g.fillStyle = '#ffd54a'; g.font = '900 44px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((ITEMS[id] || {}).viet || '?', 128, 130); } }
  const sh = g.createLinearGradient(0, 38, 0, 218); sh.addColorStop(0, 'rgba(255,255,255,.18)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); g.fillStyle = sh; g.fillRect(0, 0, 256, 256);
  g.restore();
  const rim = g.createLinearGradient(0, 30, 0, 226); rim.addColorStop(0, '#ffffff'); rim.addColorStop(0.25, col); rim.addColorStop(0.8, col); rim.addColorStop(1, '#202838');
  g.strokeStyle = rim; g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 98, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 2; g.beginPath(); g.arc(128, 128, 91, 0, 7); g.stroke();
  for (let k = 0; k <= ri; k++) { // chấm sao độ hiếm ở mép dưới
    const x = 128 + (k - ri / 2) * 20, y = 226; g.fillStyle = col; g.strokeStyle = '#071226'; g.lineWidth = 3; g.beginPath();
    for (let a = 0; a < 10; a++) { const r = a % 2 ? 4 : 9, an = -Math.PI / 2 + a * Math.PI / 5; g.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); }
    g.closePath(); g.stroke(); g.fill();
  }
  return c;
}

/** Vân gỗ thùng hàng: ván dọc, khe tối, đinh, vết nước và rêu chân thùng. */
function woodTex() {
  const W = 256, c = document.createElement('canvas'); c.width = c.height = W; const g = c.getContext('2d');
  const tones = ['#8a5a30', '#7a4e28', '#956436', '#6e4422'];
  for (let i = 0; i < 6; i++) { g.fillStyle = tones[i % 4]; g.fillRect(i * W / 6, 0, W / 6, W); }
  for (let i = 0; i < 500; i++) { g.strokeStyle = `rgba(${Math.random() < 0.5 ? '40,20,8' : '190,140,90'},${(0.08 + Math.random() * 0.14).toFixed(2)})`; g.lineWidth = 1; const x = Math.random() * W; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (Math.random() - 0.5) * 8, W * 0.3, x + (Math.random() - 0.5) * 8, W * 0.7, x + (Math.random() - 0.5) * 6, W); g.stroke(); }
  for (let i = 0; i <= 6; i++) { g.fillStyle = 'rgba(20,10,4,.75)'; g.fillRect(i * W / 6 - 2, 0, 4, W); }
  g.fillStyle = 'rgba(30,20,10,.85)'; for (let i = 0; i < 6; i++) for (const y of [18, W - 18]) { g.beginPath(); g.arc(i * W / 6 + W / 12, y, 3.5, 0, 7); g.fill(); }
  const wet = g.createLinearGradient(0, W * 0.6, 0, W); wet.addColorStop(0, 'rgba(20,30,20,0)'); wet.addColorStop(1, 'rgba(30,45,25,.55)'); g.fillStyle = wet; g.fillRect(0, 0, W, W);
  g.fillStyle = 'rgba(235,230,215,.85)'; g.font = '900 34px "Be Vietnam Pro", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.save(); g.globalAlpha = 0.75; g.fillText('HÀNG CỨU HỘ', W / 2, W / 2 - 14); g.font = '800 22px "Be Vietnam Pro", Arial'; g.fillText('▲ ▲ ▲', W / 2, W / 2 + 22); g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/**
 * Tạo hệ thống vật phẩm.
 * @param {object} ctx { scene, camera, ship, game, towers, waveH(x,z), fx, isMobile, onPickup(id, ri, k) → string|void, itemOk(id) → bool,
 *   sfx(name), avoid(x,z) → bool (true = chỗ không được đặt thùng) }
 */
export function createVatPham(ctx) {
  const { scene, camera, ship, game } = ctx;
  // vật liệu + khối dùng chung cho mọi thùng
  const wood = woodTex();
  const M = {
    wood: new THREE.MeshStandardMaterial({ map: wood, bumpMap: wood, bumpScale: 1.2, roughness: 0.82 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x2b2f35, roughness: 0.42, metalness: 0.8 }),
    rust: new THREE.MeshStandardMaterial({ color: 0x6a4026, roughness: 0.7, metalness: 0.4 }),
    float: new THREE.MeshPhysicalMaterial({ color: 0xff5a14, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.2 }),
    tape: new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.12 }),
    rope: new THREE.MeshStandardMaterial({ color: 0xc9b98a, roughness: 0.95 }),
  };
  const G = {
    crate: new THREE.BoxGeometry(1.6, 1.1, 1.1),
    band: new THREE.BoxGeometry(0.1, 1.16, 1.16),
    edge: new THREE.BoxGeometry(1.66, 0.08, 0.08),
    float: new THREE.CapsuleGeometry(0.27, 1.3, 6, 16),
    tape: new THREE.CylinderGeometry(0.28, 0.28, 0.09, 16),
    rope: new THREE.TorusGeometry(0.62, 0.025, 6, 20),
    beam: (() => { const g = new THREE.CylinderGeometry(1, 1, 80, 20, 1, true); g.translate(0, 40, 0); return g; })(),
    halo: new THREE.PlaneGeometry(1, 1),
    ring: new THREE.TorusGeometry(1.75, 0.05, 8, 56),
    lamp: new THREE.SphereGeometry(0.12, 10, 8),
  };
  // cột sáng: ống mở hai đầu, sáng ở tâm nhìn (theo góc nhìn), nhạt dần lên cao, nhấp nháy nhẹ
  const beamMat = (col, a) => new THREE.ShaderMaterial({
    uniforms: { uCol: { value: new THREE.Color(col) }, uA: { value: a }, uT: { value: 0 } },
    vertexShader: `varying float vH; varying float vF; void main(){ vH = position.y / 80.; vec4 wp = modelMatrix * vec4(position, 1.);
      vec3 n = normalize(mat3(modelMatrix) * normal); vec3 v = normalize(cameraPosition - wp.xyz); vF = abs(dot(n, v));
      gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `uniform vec3 uCol; uniform float uA, uT; varying float vH; varying float vF;
      void main(){
        // Cơ số của pow() phải > 0: trên Windows (ANGLE/D3D) pow(0, y) cho NaN → bộ lọc NaN tô đen → cột sáng thành lưới chấm
        float h = clamp(1. - vH, 1e-4, 1.), f = clamp(vF, 1e-4, 1.);
        float a = pow(h, 2.2) * pow(f, 1.6) * uA * (0.82 + 0.18 * sin(uT * 3.1 + vH * 9.));
        gl_FragColor = vec4(uCol * a * 2.4, a); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  });
  const haloTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.35, 'rgba(255,255,255,.15)'); gr.addColorStop(0.72, 'rgba(255,255,255,.75)'); gr.addColorStop(0.8, 'rgba(255,255,255,.2)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); return t;
  })();

  const badges = {}; // khoá id|ri → { canvas, tex }
  const badgeTex = (id, ri) => {
    const key = id + '|' + ri; if (badges[key]) return badges[key].tex;
    const c = drawBadge(id, ri), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    badges[key] = { c, tex, id, ri }; return tex;
  };
  iconListeners.push(id => { for (const b of Object.values(badges)) if (b.id === id) { drawBadge(b.id, b.ri, b.c); b.tex.needsUpdate = true; } });

  const crates = [];
  let spawned = 0, mgGiven = false;
  const rand = (a, b) => a + Math.random() * (b - a);
  const rollRar = src => { const w = RAR_W[src] || RAR_W.troi; let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < 4; i++) { r -= w[i]; if (r < 0) return i; } return 0; };
  const rollItem = () => {
    const ids = Object.keys(ITEMS).filter(id => ctx.itemOk(id));
    let tot = 0; for (const id of ids) tot += ITEMS[id].w;
    let r = Math.random() * tot; for (const id of ids) { r -= ITEMS[id].w; if (r < 0) return id; } return ids[0];
  };

  /**
   * Thả một thùng hàng xuống biển.
   * @param {number} x @param {number} z vị trí. @param {string} [id] mã vật phẩm (bỏ trống = bốc ngẫu nhiên).
   * @param {number} [ri] độ hiếm (bỏ trống = bốc theo nguồn). @param {'troi'|'haitac'|'trum'} [src] nguồn rơi.
   */
  function drop(x, z, id, ri, src = 'troi') {
    spawned++;
    if (!id) id = (!mgGiven && spawned >= 6 && ctx.itemOk('sung-may')) ? 'sung-may' : rollItem();
    if (id === 'sung-may') mgGiven = true;
    if (ri === undefined) ri = rollRar(src);
    const col = new THREE.Color(RAR[ri].col);
    const root = new THREE.Group(), body = new THREE.Group(), fxg = new THREE.Group();
    root.add(body, fxg); root.position.set(x, 0, z); scene.add(root);
    const sh = m => { m.castShadow = true; m.receiveShadow = true; return m; };
    const crate = sh(new THREE.Mesh(G.crate, M.wood)); crate.position.y = 0.42; body.add(crate);
    for (const bx of [-0.55, 0.55]) { const b = sh(new THREE.Mesh(G.band, M.iron)); b.position.set(bx, 0.42, 0); body.add(b); }
    for (const [ey, ez] of [[0.97, 0.55], [0.97, -0.55], [-0.13, 0.55], [-0.13, -0.55]]) { const e = new THREE.Mesh(G.edge, M.rust); e.position.set(0, ey, ez); body.add(e); }
    for (const s of [-1, 1]) {
      const f = sh(new THREE.Mesh(G.float, M.float)); f.rotation.z = Math.PI / 2; f.position.set(0, 0.02, s * 0.82); body.add(f);
      for (const tx of [-0.42, 0.42]) { const tp = new THREE.Mesh(G.tape, M.tape); tp.rotation.z = Math.PI / 2; tp.position.set(tx, 0.02, s * 0.82); body.add(tp); }
      for (const rx of [-0.2, 0.2]) { const rp = new THREE.Mesh(G.rope, M.rope); rp.position.set(rx, 0.25, s * 0.5); rp.scale.set(1, 1.1, 0.75); body.add(rp); }
    }
    const lamp = new THREE.Mesh(G.lamp, new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(4) })); lamp.position.set(0, 1.04, 0); body.add(lamp);
    body.scale.setScalar(1.45);
    const b1 = new THREE.Mesh(G.beam, beamMat(col, 0.55)); b1.scale.set(1.5, 1, 1.5);
    const b2 = new THREE.Mesh(G.beam, beamMat(col.clone().lerp(new THREE.Color(1, 1, 1), 0.45), 0.9)); b2.scale.set(0.38, 1, 0.38);
    const halo = new THREE.Mesh(G.halo, new THREE.MeshBasicMaterial({ map: haloTex, color: col, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    halo.rotation.x = -Math.PI / 2; halo.scale.setScalar(10);
    const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTex(id, ri), transparent: true, depthWrite: false, fog: false }));
    badge.scale.setScalar(3.6); badge.position.y = 5.2; badge.renderOrder = 6;
    const ring = new THREE.Mesh(G.ring, new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(2.2), transparent: true, opacity: 0.85, fog: false }));
    ring.position.y = 5.2; const ring2 = ring.clone(); ring2.scale.setScalar(0.86);
    b1.renderOrder = b2.renderOrder = 2; // vẽ sau màn sương (renderOrder 1) để cột sáng xuyên sương như đèn hiệu
    fxg.add(b1, b2, halo, badge, ring, ring2);
    const c = { root, body, fxg, b1, b2, halo, badge, ring, ring2, id, ri, col, spin: rand(0, 6), drift: rand(-0.3, 0.3), pull: 0, picked: false, t: 0, src };
    crates.push(c); return c;
  }

  /** Tìm một chỗ thả thùng quanh tàu (180–700 m), ưu tiên phía trước, tránh đảo. */
  function spawnAround() {
    for (let k = 0; k < 30; k++) {
      const fwdBias = Math.random() < 0.65, a = ship.head + (fwdBias ? rand(-1.6, 1.6) : rand(0, 6.283)), r = rand(180, 700);
      const x = ship.pos.x + Math.cos(a) * r, z = ship.pos.z - Math.sin(a) * r;
      if (ctx.avoid(x, z) || crates.some(c => Math.hypot(c.root.position.x - x, c.root.position.z - z) < 120)) continue;
      return drop(x, z);
    }
    return null;
  }
  /** Ba thùng chắc chắn ngay trước mũi tàu khi vào Chương 1 (kịch bản mục 2). */
  function chapterOne() {
    const fx = Math.cos(ship.head), fz = -Math.sin(ship.head), rx = -fz, rz = fx;
    [['sung-tieu-lien', 135, 14], ['binh-chua-chay', 190, -26], ['giap', 248, 8]].forEach(([id, d, s], i) =>
      drop(ship.pos.x + fx * d + rx * s, ship.pos.z + fz * d + rz * s, id, i === 2 ? 1 : 0));
  }

  // nhãn nổi trên thùng gần (tên + độ hiếm + khoảng cách)
  const marks = document.getElementById('marks');
  const labels = [];
  const _v = new THREE.Vector3();

  // thẻ vật phẩm trượt vào khi nhặt
  const card = document.createElement('div'); card.id = 'vpCard'; card.innerHTML = '<div class="vpi"></div><div class="vpt"><i></i><b></b><span></span></div>';
  document.body.appendChild(card);
  const cardQ = []; let cardT = 0, cardOn = false;
  /** Đưa một thẻ vào hàng đợi hiển thị. */
  function showCard(id, ri, txt) { cardQ.push({ id, ri, txt }); }
  function nextCard() {
    const o = cardQ.shift(); if (!o) return;
    const r = RAR[o.ri], it = ITEMS[o.id];
    card.style.setProperty('--rc', r.col);
    paintIcon(card.querySelector('.vpi'), o.id);
    card.querySelector('i').textContent = `${r.ten} · ${LOAI_TEN[it.loai]}`;
    card.querySelector('b').textContent = it.ten; card.querySelector('span').textContent = o.txt;
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); cardOn = true; cardT = 0;
  }

  const api = {
    crates, drop, chapterOne, showCard, RAR, ITEMS,
    /** Thả thùng từ tàu địch bị chìm. src: 'haitac' | 'trum'. */
    dropFrom(x, z, src) {
      if (src === 'trum') { for (let i = 0; i < 3; i++) { const a = i * 2.1; drop(x + Math.cos(a) * 16, z + Math.sin(a) * 16, undefined, undefined, 'trum'); } }
      else drop(x, z, undefined, undefined, 'haitac');
    },
    /** Cập nhật thùng: nổi sóng, cột sáng, huy hiệu, hút về tàu, nhặt; duy trì 6–8 thùng quanh tàu. */
    update(dt, t) {
      if (game.started) {
        if (crates.filter(c => c.src === 'troi').length < 6) spawnAround();
      }
      for (let i = crates.length - 1; i >= 0; i--) {
        const c = crates[i], p = c.root.position; c.t += dt;
        const dx = ship.pos.x - p.x, dz = ship.pos.z - p.z, d = Math.hypot(dx, dz);
        if (d > 1400 && !c.picked) { scene.remove(c.root); crates.splice(i, 1); continue; }
        // hút về tàu khi tới gần (khoảng cách tới đoạn thân tàu), nhặt khi dưới 10 m
        const fx = Math.cos(ship.head), fz = -Math.sin(ship.head);
        const along = Math.max(-9, Math.min(9, -(dx * fx + dz * fz)));
        const nx = ship.pos.x + fx * along, nz = ship.pos.z + fz * along, dd = Math.hypot(nx - p.x, nz - p.z);
        if (!c.picked && game.started && ctx.canPick() && dd < 26) {
          c.pull = Math.min(c.pull + dt * 30, 34); const k = c.pull * dt / Math.max(dd, 0.01);
          p.x += (nx - p.x) * Math.min(1, k); p.z += (nz - p.z) * Math.min(1, k);
          if (dd < 10) {
            c.picked = true; c.t = 0;
            const txt = ctx.onPickup(c.id, c.ri, RAR[c.ri].k) || ITEMS[c.id].desc(RAR[c.ri].k);
            showCard(c.id, c.ri, txt); ctx.sfx('nhat', c.ri);
            ctx.fx.glitter({ x: p.x, y: 2.5, z: p.z }, [c.col.r, c.col.g, c.col.b]);
          }
        }
        if (c.picked) { // bay lên, thu nhỏ rồi biến mất
          const f = Math.min(1, c.t / 0.45); c.root.scale.setScalar(Math.max(0.01, 1 - f)); p.y += dt * 9;
          if (f >= 1) { scene.remove(c.root); crates.splice(i, 1); }
          continue;
        }
        p.x += Math.cos(c.drift) * 0.25 * dt; p.z += Math.sin(c.drift) * 0.25 * dt;
        const y = ctx.waveH(p.x, p.z); p.y = y - 0.25;
        c.body.rotation.set((ctx.waveH(p.x, p.z + 1.2) - ctx.waveH(p.x, p.z - 1.2)) * 0.5, c.spin + t * 0.05, -(ctx.waveH(p.x + 1.2, p.z) - ctx.waveH(p.x - 1.2, p.z)) * 0.5);
        c.badge.position.y = 5.2 + Math.sin(t * 1.6 + c.spin) * 0.35; c.ring.position.y = c.ring2.position.y = c.badge.position.y;
        c.ring.rotation.set(Math.PI / 2 + Math.sin(t * 0.9 + c.spin) * 0.25, t * 1.6, 0); c.ring2.rotation.set(t * 1.3, Math.PI / 2, t * 0.7);
        c.halo.position.y = 0.33; const pul = 0.5 + 0.5 * Math.sin(t * 2.4 + c.spin);
        c.halo.scale.setScalar(9 + pul * 2.5); c.halo.material.opacity = 0.55 + 0.35 * pul;
        // cột sáng to hơn khi ở xa để còn thấy từ xa; gần thì mảnh lại cho đỡ che
        const far = Math.min(1, Math.max(0, (d - 60) / 600));
        // bề ngang tối thiểu theo khoảng cách (~2 điểm ảnh lõi): lõi mảnh hơn 1 điểm ảnh sẽ vỡ thành vạch đứt rồi bị bloom phóng thành chấm
        const wO = Math.max(1.2 + far * 3, d * 0.011), wC = Math.max(0.32 + far * 0.8, d * 0.0035);
        c.b1.scale.set(wO, 1, wO); c.b2.scale.set(wC, 1, wC);
        c.b1.material.uniforms.uT.value = c.b2.material.uniforms.uT.value = t + c.spin;
        c.badge.scale.setScalar(3.6 + far * 4);
      }
      // nhãn thùng gần
      const W = innerWidth, H = innerHeight; let li = 0;
      for (const c of crates) {
        if (c.picked) continue; const p = c.root.position, d = Math.hypot(p.x - ship.pos.x, p.z - ship.pos.z);
        if (d > 380) continue;
        _v.set(p.x, p.y + 8.4, p.z).project(camera); if (_v.z > 1 || Math.abs(_v.x) > 1 || Math.abs(_v.y) > 1) continue;
        let el = labels[li]; if (!el) { el = document.createElement('div'); el.className = 'mk vpk'; marks.appendChild(el); labels.push(el); }
        li++;
        const txt = `${ITEMS[c.id].ten} · ${Math.round(d)} m`;
        if (el._t !== txt) { el._t = txt; el.textContent = txt; }
        el.style.borderLeftColor = RAR[c.ri].col; el.style.color = c.ri ? RAR[c.ri].col : '';
        el.style.display = ''; el.style.transform = `translate(${((_v.x * 0.5 + 0.5) * W) | 0}px,${((-_v.y * 0.5 + 0.5) * H) | 0}px) translate(-50%,-100%)`;
        datNhan(el, d, false, RAR[c.ri].col); // xa thì thu thành chấm màu độ hiếm (src/nhan.js)
      }
      for (let k = li; k < labels.length; k++) labels[k].style.display = 'none';
      // thẻ vật phẩm
      if (cardOn) { cardT += dt; if (cardT > 2.9) { card.classList.remove('in'); cardOn = false; cardT = 0; } }
      else if (cardQ.length) { cardT += dt; if (cardT > 0.35) nextCard(); }
    },
    /** Vẽ thùng lên radar (hình thoi màu độ hiếm). @param {boolean} wide có radar cải tiến. */
    radar(c, P, R, k, wide) {
      for (const cr of crates) {
        if (cr.picked) continue; const p = cr.root.position, d = Math.hypot(p.x - ship.pos.x, p.z - ship.pos.z);
        if (!wide && d > 450) continue;
        let [x, y] = P(p.x, p.z); const out = Math.hypot(x - R, y - R) > R - 6;
        if (out) { if (!wide) continue; const a = Math.atan2(y - R, x - R); x = R + Math.cos(a) * (R - 6); y = R + Math.sin(a) * (R - 6); }
        c.fillStyle = RAR[cr.ri].col; c.globalAlpha = out ? 0.6 : 0.95; c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x + 3.5, y); c.lineTo(x, y + 4); c.lineTo(x - 3.5, y); c.fill();
      }
      c.globalAlpha = 1;
    },
    /** Vẽ thùng lên hải đồ. */
    map(c, P) {
      for (const cr of crates) { if (cr.picked) continue; const [x, y] = P(cr.root.position.x, cr.root.position.z); c.fillStyle = RAR[cr.ri].col; c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x + 5, y); c.lineTo(x, y + 6); c.lineTo(x - 5, y); c.fill(); }
    },
    objects: () => crates.map(c => c.fxg),
  };
  return api;
}
