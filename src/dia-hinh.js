/**
 * Địa hình dùng chung: núi đá (mảng `towers`) + khối đất liền trụ sở (bờ kè, sân cảng, đồi phía sau).
 *
 * HT góp ý 05/12/2026 (nguyên văn): "Tàu địch đi cả vào sân của cầu cảng, tàu đi xuyên cả núi, chạm trên bản đồ chỉ
 * đi đường thẳng chứ ko biết tránh chướng ngại vậy, ví dụ đâm luôn vào cầu cảng. Sửa đi."
 *
 * Nguyên nhân cũ: (1) đất liền trụ sở chỉ có chuỗi vòng tròn dọc mép kè, lọt qua là vào thẳng sân; (2) tàu địch, tàu lạ
 * chỉ đẩy TÂM tàu ra khỏi núi nên mũi/lái tàu dài vẫn cắm vào núi; (3) chạm hải đồ chạy thẳng một đường.
 * Cách sửa: khối đất là hình chữ nhật đặc; mọi tàu đẩy 3 điểm mũi–giữa–lái (`pushHull`); chạm hải đồ tìm đường A* trên lưới.
 */
import { BASE } from './tru-so.js';

let TW = [];
const LZ0 = -1300; // đất liền trụ sở kéo dài về phía bắc tới đây (hai mép bên có vòng va chạm tới −1100)

/** Nạp mảng vùng va chạm núi đá (main.js gọi một lần sau khi dựng đảo + trụ sở). @param {Array} towers */
export function initDiaHinh(towers) { TW = towers; }

/**
 * Điểm (x, z) có nằm trong khối đất trụ sở nới rộng `pad` mét không; nếu có trả véc-tơ đẩy ra mép gần nhất.
 * @returns {null|{x:number,z:number}} null = ngoài đất; ngược lại là độ dời cần cộng vào điểm
 */
function boxPush(x, z, pad) {
  const x0 = BASE.x0 - pad, x1 = BASE.x1 + pad, zq = BASE.quayZ + pad;
  if (x <= x0 || x >= x1 || z >= zq || z <= LZ0) return null;
  const a = zq - z, b = x - x0, c = x1 - x; // ra mặt kè (phía nam), ra mép tây, ra mép đông
  if (a <= b && a <= c) return { x: 0, z: a };
  return b < c ? { x: -b, z: 0 } : { x: c, z: 0 };
}

/**
 * Điểm có nằm trên đất liền trụ sở (nới `pad` m) không; có thì trả pháp tuyến đơn vị hướng ra biển.
 * @returns {null|[number, number]}
 */
export function landHit(x, z, pad) { const b = boxPush(x, z, pad); if (!b) return null; const l = Math.hypot(b.x, b.z) || 1; return [b.x / l, b.z / l]; }

/**
 * Điểm (x, z) có chạm núi đá hoặc đất liền khi nới rộng `pad` mét.
 * @param {number} x @param {number} z @param {number} [pad=0] @returns {boolean}
 */
export function solid(x, z, pad = 0) {
  if (boxPush(x, z, pad)) return true;
  for (const tw of TW) if (Math.hypot(x - tw.grp.position.x - tw.ox, z - tw.grp.position.z - tw.oz) < tw.R + pad) return true;
  return false;
}

/**
 * Đẩy thân tàu ra khỏi núi/đất: xét 3 điểm mũi – giữa – lái (cách tâm ±0,42 chiều dài), điểm nào lấn thì dời cả tàu.
 * @param {{x:number,z:number}} pos vị trí tâm tàu (bị sửa tại chỗ) @param {number} head hướng (rad, quy ước fx=cos, fz=−sin)
 * @param {number} L chiều dài tàu (m) @param {number} pad khoảng hở mạn (≈ nửa bề rộng + 1–2 m)
 * @returns {boolean} có va chạm hay không
 */
export function pushHull(pos, head, L, pad) {
  const fx = Math.cos(head), fz = -Math.sin(head); let hit = false;
  for (const k of [0.42, 0, -0.42]) {
    const px = pos.x + fx * L * k, pz = pos.z + fz * L * k;
    const b = boxPush(px, pz, pad);
    if (b) { pos.x += b.x; pos.z += b.z; hit = true; continue; }
    for (const tw of TW) {
      const dx = px - tw.grp.position.x - tw.ox, dz = pz - tw.grp.position.z - tw.oz, d = Math.hypot(dx, dz) || 0.01, pen = tw.R + pad - d;
      if (pen > 0) { pos.x += dx / d * pen; pos.z += dz / d * pen; hit = true; break; }
    }
  }
  return hit;
}

/**
 * Véc-tơ né đất liền trụ sở (núi đá mỗi tàu đã tự né theo kiểu riêng): càng gần bờ càng đẩy mạnh ra phía biển.
 * @param {number} x @param {number} z @param {number} range tầm bắt đầu né (m) @param {number} k hệ số chia (lớn = né nhẹ)
 * @returns {[number, number]}
 */
export function repelLand(x, z, range, k) {
  const cx = Math.max(BASE.x0, Math.min(BASE.x1, x)), cz = Math.max(LZ0, Math.min(BASE.quayZ, z));
  let dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz);
  if (d >= range) return [0, 0];
  if (d < 0.01) { const b = boxPush(x, z, 0) || { x: 0, z: 1 }; d = Math.hypot(b.x, b.z) || 1; dx = b.x / d; dz = b.z / d; return [dx * range / k, dz * range / k]; }
  return [dx / d * (range - d) / k, dz / d * (range - d) / k];
}

/** Đoạn thẳng (x0,z0)→(x1,z1) có đi qua được không (dò từng bước 8 m, nới `pad`). @returns {boolean} */
export function lineFree(x0, z0, x1, z1, pad) {
  const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 8));
  for (let i = 1; i <= n; i++) { const u = i / n; if (solid(x0 + (x1 - x0) * u, z0 + (z1 - z0) * u, pad)) return false; }
  return true;
}

/**
 * Tìm đường cho tàu HQ từ (x0,z0) tới (x1,z1) vòng qua núi đá và bờ kè: A* 8 hướng trên lưới ô 10 m trở lên
 * (tự nới cỡ ô để lưới không quá 160.000 ô), rồi "kéo căng dây" bỏ các điểm gấp thừa.
 * Ô cách chướng ngại < 4 m là cấm đi; 4–16 m đi được nhưng đắt gấp 5 lần (để tàu đang cập bến vẫn rời ra được,
 * còn bình thường thì giữ khoảng cách an toàn).
 * @returns {Array<{x:number,z:number}>|null} các điểm mốc (không gồm điểm xuất phát), null nếu không có đường
 */
export function findPath(x0, z0, x1, z1) {
  const M = 260, minX = Math.min(x0, x1) - M, maxX = Math.max(x0, x1) + M, minZ = Math.min(z0, z1) - M, maxZ = Math.max(z0, z1) + M;
  const c = Math.max(10, Math.sqrt((maxX - minX) * (maxZ - minZ) / 160000));
  const W = Math.ceil((maxX - minX) / c) + 1, H = Math.ceil((maxZ - minZ) / c) + 1, N = W * H;
  const cost = new Uint8Array(N); // 0 trống, 1 gần chướng ngại (đắt), 2 sát mép (cấm, trừ lúc rời bến), 3 trong núi/đất
  const NEAR = 16, HARD = 4;
  const mark = (cx, cz, r, inside) => { // vẽ một vòng tròn/khối lên lưới
    const i0 = Math.max(0, Math.floor((cx - r - NEAR - minX) / c)), i1 = Math.min(W - 1, Math.ceil((cx + r + NEAR - minX) / c));
    const j0 = Math.max(0, Math.floor((cz - r - NEAR - minZ) / c)), j1 = Math.min(H - 1, Math.ceil((cz + r + NEAR - minZ) / c));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const e = inside(minX + i * c, minZ + j * c), k = j * W + i;
      if (e < 0) cost[k] = 3; else if (e < HARD) { if (cost[k] < 2) cost[k] = 2; } else if (e < NEAR && cost[k] < 1) cost[k] = 1;
    }
  };
  for (const tw of TW) { const tx = tw.grp.position.x + tw.ox, tz = tw.grp.position.z + tw.oz; mark(tx, tz, tw.R, (x, z) => Math.hypot(x - tx, z - tz) - tw.R); }
  { // khối đất trụ sở: khoảng cách có dấu tới hình chữ nhật
    const bx = (BASE.x0 + BASE.x1) / 2, bz = (LZ0 + BASE.quayZ) / 2, hx = (BASE.x1 - BASE.x0) / 2, hz = (BASE.quayZ - LZ0) / 2;
    mark(bx, bz, Math.max(hx, hz), (x, z) => { const qx = Math.abs(x - bx) - hx, qz = Math.abs(z - bz) - hz; return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0); });
  }
  const idx = (x, z) => Math.min(H - 1, Math.max(0, Math.round((z - minZ) / c))) * W + Math.min(W - 1, Math.max(0, Math.round((x - minX) / c)));
  const s = idx(x0, z0), g = idx(x1, z1);
  if (cost[g] >= 2) return null;
  // ô xuất phát đang sát bờ (vừa rời cầu cảng): cho đi qua các ô cấm liền kề tới khi ra chỗ trống
  const gS = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), shut = new Uint8Array(N);
  const heap = [], hv = []; // hàng đợi ưu tiên nhị phân (chỉ số ô, f)
  const push = (k, f) => { heap.push(k); hv.push(f); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (hv[p] <= hv[i]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; [hv[p], hv[i]] = [hv[i], hv[p]]; i = p; } };
  const pop = () => { const k = heap[0], lk = heap.pop(), lv = hv.pop(); if (heap.length) { heap[0] = lk; hv[0] = lv; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && hv[l] < hv[m]) m = l; if (r < heap.length && hv[r] < hv[m]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; [hv[m], hv[i]] = [hv[i], hv[m]]; i = m; } } return k; };
  const gx = g % W, gz = (g / W) | 0, hEst = k => Math.hypot(k % W - gx, ((k / W) | 0) - gz);
  gS[s] = 0; push(s, hEst(s));
  const D8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  let found = false, it = 0;
  while (heap.length && it++ < 400000) {
    const k = pop(); if (shut[k]) continue; shut[k] = 1;
    if (k === g) { found = true; break; }
    const i = k % W, j = (k / W) | 0, escape = cost[k] === 2; // đang trong vùng cấm (chỉ xảy ra ở ô xuất phát): được bước tiếp
    for (const [di, dj, w] of D8) {
      const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= W || nj >= H) continue;
      const n = nj * W + ni; if (shut[n] || cost[n] === 3 || (cost[n] === 2 && !escape)) continue;
      const v = gS[k] + w * (cost[n] === 1 ? 5 : cost[n] === 2 ? 20 : 1);
      if (v < gS[n]) { gS[n] = v; from[n] = k; push(n, v + hEst(n)); }
    }
  }
  if (!found) return null;
  const raw = []; for (let k = g; k !== -1 && k !== s; k = from[k]) raw.push({ x: minX + (k % W) * c, z: minZ + ((k / W) | 0) * c });
  raw.reverse(); raw[raw.length - 1] = { x: x1, z: z1 };
  // kéo căng: từ điểm hiện tại nhảy tới điểm xa nhất còn nhìn thẳng được (khoảng hở 9 m)
  const out = []; let cx = x0, cz = z0, i = 0;
  while (i < raw.length) {
    let j = raw.length - 1; while (j > i && !lineFree(cx, cz, raw[j].x, raw[j].z, 9)) j--;
    out.push(raw[j]); cx = raw[j].x; cz = raw[j].z; i = j + 1;
  }
  return out;
}
