/**
 * Biên bản thu giữ cuối chuyến tuần tra (HT duyệt "làm hết" 05/12/2026, mục 4: "màn kết quả có biên bản thu giữ:
 * tổng tang vật, trị giá, số tàu bắt được, đóng dấu … có thể chụp lại để khoe").
 *
 * Vẽ cả tờ biên bản lên canvas rồi hiện thành ảnh: điện thoại giữ ngón tay lên ảnh để lưu, máy tính bấm "Lưu ảnh".
 * Đây là biên bản MINH HOẠ trong trò chơi: dấu tròn ghi tên trò chơi, chân trang ghi rõ không có giá trị pháp lý —
 * tránh bị hiểu nhầm là văn bản thật của cơ quan.
 */
import { LOOT, fmtTien } from './khoang.js';

const SERIF = '"Times New Roman", Times, "Noto Serif", serif';

/**
 * Gom nhật ký thu giữ thành các dòng biên bản.
 * @param {{nguon:string,id:string,gia:number}[]} log nhật ký khoang (khoang.js).
 * @returns {{pt:string, hang:string, n:number, gia:number}[]} tàu bị kiểm tra trước, tang vật vớt trên biển sau.
 */
function gomDong(log) {
  const m = new Map();
  for (const r of log) { const k = r.nguon + '|' + r.id; const o = m.get(k) || { pt: r.nguon, hang: (LOOT[r.id] || { ten: r.id }).ten, n: 0, gia: 0 }; o.n++; o.gia += r.gia; m.set(k, o); }
  return [...m.values()].sort((a, b) => (a.pt.startsWith('Tàu') ? 0 : 1) - (b.pt.startsWith('Tàu') ? 0 : 1));
}

/** Xuống dòng theo bề rộng, tối đa `max` dòng. */
function wrap(g, txt, w, max = 2) {
  const words = txt.split(' '), lines = []; let cur = '';
  for (const wd of words) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w && cur) { lines.push(cur); cur = wd; } else cur = t; }
  if (cur) lines.push(cur);
  if (lines.length > max) { lines.length = max; lines[max - 1] += '…'; }
  return lines;
}

/**
 * Vẽ biên bản.
 * @param {object} d { secs, diem, uytin, batGiu, kiem, nv, chim, khongChe:string[], log, mode:'truyen'|'votan', dot, ten }
 * @param {HTMLImageElement|null} huy huy hiệu Hải quan (đã nạp) để in góc trên; null thì bỏ qua.
 * @returns {string} ảnh PNG dạng data URL.
 */
export function veBienBan(d, huy) {
  const rows = gomDong(d.log);
  const W = 1000, rowH = 58, H = Math.max(1180, 960 + rows.length * rowH + (d.khongChe.length ? 70 : 0));
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  // giấy
  g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(120,100,60,${(Math.random() * 0.035).toFixed(3)})`; g.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 3, 1 + Math.random() * 3); }
  g.strokeStyle = 'rgba(28,62,120,.25)'; g.lineWidth = 2; g.strokeRect(18, 18, W - 36, H - 36);
  const ink = '#1b1b1b', T = (txt, x, y, font, al = 'center', col = ink) => { g.font = font; g.fillStyle = col; g.textAlign = al; g.fillText(txt, x, y); };
  // quốc hiệu, tên đơn vị
  if (huy) g.drawImage(huy, 34, 50, 64, 64);
  T('CHI CỤC HẢI QUAN KHU VỰC VIII', 285, 78, `400 21px ${SERIF}`);
  T('ĐỘI KIỂM SOÁT HẢI QUAN', 290, 106, `700 21px ${SERIF}`); g.fillRect(230, 116, 120, 1.5);
  T('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM', 720, 78, `700 20px ${SERIF}`);
  T('Độc lập - Tự do - Hạnh phúc', 720, 106, `700 21px ${SERIF}`); g.fillRect(612, 116, 216, 1.5);
  const nd = new Date();
  T(`Vịnh Hạ Long, ngày ${String(nd.getDate()).padStart(2, '0')} tháng ${String(nd.getMonth() + 1).padStart(2, '0')} năm ${nd.getFullYear()}`, 720, 160, `italic 400 19px ${SERIF}`);
  T('BIÊN BẢN', W / 2, 232, `700 34px ${SERIF}`);
  T('Tạm giữ hàng hoá, phương tiện vi phạm trên vùng biển', W / 2, 266, `700 21px ${SERIF}`);
  T(`Chuyến tuần tra của Tàu HQ 14-01-09 · ${d.mode === 'votan' ? `chế độ Vô tận, trụ ${d.dot} đợt` : 'chế độ Cốt truyện'}`, W / 2, 296, `italic 400 18px ${SERIF}`);
  const mm = String(Math.floor(d.secs / 60)).padStart(2, '0'), ss = String(Math.floor(d.secs % 60)).padStart(2, '0');
  g.font = `400 19px ${SERIF}`; g.textAlign = 'left'; g.fillStyle = ink;
  wrap(g, `Trong ${mm} phút ${ss} giây tuần tra, tổ kiểm soát trên tàu đã kiểm tra ${d.kiem}/${d.nv} tàu lạ, bắt giữ ${d.batGiu} tàu buôn lậu, khống chế ${d.khongChe.length} tàu vi phạm, đánh chìm ${d.chim} tàu hải tặc và tạm giữ các tang vật sau:`, W - 120, 3)
    .forEach((l, i) => g.fillText(l, 60, 340 + i * 27));
  // bảng
  const X = [50, 110, 400, 750, 830, 950], y0 = 430;
  const head = ['STT', 'Phương tiện / nguồn', 'Tang vật', 'Số kiện', 'Trị giá'];
  g.fillStyle = 'rgba(28,62,120,.08)'; g.fillRect(X[0], y0, X[5] - X[0], 44);
  g.strokeStyle = '#333'; g.lineWidth = 1.2;
  const nR = Math.max(1, rows.length), yEnd = y0 + 44 + nR * rowH + 46;
  for (const x of X) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, yEnd); g.stroke(); }
  for (let k = 0; k <= nR + 2; k++) { const y = k === 0 ? y0 : k === nR + 2 ? yEnd : y0 + 44 + (k - 1) * rowH; g.beginPath(); g.moveTo(X[0], y); g.lineTo(X[5], y); g.stroke(); }
  head.forEach((h, i) => T(h, (X[i] + X[i + 1]) / 2, y0 + 29, `700 18px ${SERIF}`));
  let tongN = 0, tongG = 0;
  if (!rows.length) T('Không có tang vật', W / 2, y0 + 44 + 36, `italic 400 18px ${SERIF}`);
  rows.forEach((r, i) => {
    const y = y0 + 44 + i * rowH; tongN += r.n; tongG += r.gia;
    T(String(i + 1), (X[0] + X[1]) / 2, y + 36, `400 18px ${SERIF}`);
    g.font = `400 17px ${SERIF}`; g.textAlign = 'left'; g.fillStyle = ink;
    const a = wrap(g, r.pt, X[2] - X[1] - 16), b = wrap(g, r.hang, X[3] - X[2] - 16);
    a.forEach((l, j) => g.fillText(l, X[1] + 8, y + (a.length > 1 ? 25 : 36) + j * 21));
    b.forEach((l, j) => g.fillText(l, X[2] + 8, y + (b.length > 1 ? 25 : 36) + j * 21));
    T(String(r.n), (X[3] + X[4]) / 2, y + 36, `400 18px ${SERIF}`);
    T(fmtTien(r.gia), X[5] - 10, y + 36, `400 18px ${SERIF}`, 'right');
  });
  const yT = y0 + 44 + nR * rowH;
  T('Tổng cộng', (X[1] + X[3]) / 2, yT + 30, `700 18px ${SERIF}`);
  T(String(tongN), (X[3] + X[4]) / 2, yT + 30, `700 18px ${SERIF}`);
  T(fmtTien(tongG), X[5] - 10, yT + 30, `700 18px ${SERIF}`, 'right');
  let y = yEnd + 40;
  if (d.khongChe.length) {
    g.font = `400 18px ${SERIF}`; g.textAlign = 'left'; g.fillStyle = ink;
    const dem = {}; d.khongChe.forEach(t => (dem[t] = (dem[t] || 0) + 1));
    wrap(g, 'Tàu vi phạm bị khống chế: ' + Object.entries(dem).map(([t, n]) => `${t.toLowerCase()} (${n})`).join('; ') + '.', W - 120, 2).forEach((l, i) => g.fillText(l, 60, y + i * 25));
    y += 70;
  }
  T(`Điểm uy tín của tổ tuần tra: ${d.uytin}/100      Tổng điểm: ${d.diem}`, 60, y, `700 19px ${SERIF}`, 'left');
  // chữ ký + dấu tròn minh hoạ
  const sx = 720, sy = y + 70;
  T('TỔ TRƯỞNG TỔ TUẦN TRA', sx, sy, `700 20px ${SERIF}`);
  T(d.ten || 'Thuyền trưởng', sx, sy + 190, `700 21px ${SERIF}`);
  dau(g, sx - 70, sy + 85);
  T('ĐẠI DIỆN TÀU HQ 14-01-09', 280, sy, `700 20px ${SERIF}`);
  T('(Đã ký)', 280, sy + 100, `italic 400 18px ${SERIF}`, 'center', '#555');
  // chân trang
  T('Biên bản minh hoạ trong trò chơi "Tuần tra vịnh" — không có giá trị pháp lý · by SirV', W / 2, H - 40, `italic 400 16px ${SERIF}`, 'center', '#777');
  return c.toDataURL('image/png');
}

/** Dấu tròn đỏ minh hoạ: vành chữ tên trò chơi + tổ tuần tra, giữa ngôi sao và chữ HOÀN THÀNH. */
function dau(g, x, y) {
  g.save(); g.translate(x, y); g.rotate(-0.18); g.globalAlpha = 0.8;
  const red = '#c8102e'; g.strokeStyle = red; g.fillStyle = red;
  g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 84, 0, 7); g.stroke();
  g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, 60, 0, 7); g.stroke();
  const txt = 'TUẦN TRA VỊNH ★ ĐỘI KIỂM SOÁT HẢI QUAN ★ ';
  g.font = `700 15px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const n = txt.length; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; g.save(); g.rotate(a + Math.PI / 2); g.fillText(txt[i], 0, -71); g.restore(); }
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 9 : 22; g.lineTo(Math.cos(a) * r, -18 + Math.sin(a) * r); } g.closePath(); g.fill();
  g.font = `900 13px ${SERIF}`; g.fillText('HOÀN THÀNH', 0, 14); g.font = `700 11px ${SERIF}`; g.fillText('NHIỆM VỤ', 0, 30);
  // vệt mực không đều cho giống dấu đóng tay
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 160; i++) { g.globalAlpha = Math.random() * 0.6; g.fillRect((Math.random() - 0.5) * 180, (Math.random() - 0.5) * 180, 2 + Math.random() * 5, 1 + Math.random() * 3); }
  g.restore();
}

let HUY = null;
{ const im = new Image(); im.onload = () => (HUY = im); im.src = (import.meta.env.BASE_URL || './') + 'tex/huy-hieu-hq.png'; }

/**
 * Mở hộp thoại xem biên bản (vẽ lại mỗi lần mở).
 * @param {object} d như veBienBan.
 */
export function moBienBan(d) {
  let md = document.getElementById('bbM');
  if (!md) {
    md = document.createElement('div'); md.id = 'bbM'; md.className = 'modal'; md.hidden = true;
    md.innerHTML = '<div class="card bb"><img id="bbImg" alt="Biên bản thu giữ"><p class="bbTip">Điện thoại: giữ ngón tay lên ảnh để lưu vào Ảnh.</p><a id="bbSave" class="btn" download="bien-ban-tuan-tra-vinh.png"><button>Lưu ảnh biên bản</button></a><button id="bbClose" class="ghost">Đóng</button></div>';
    document.body.appendChild(md);
    md.querySelector('#bbClose').onclick = () => (md.hidden = true);
  }
  const url = veBienBan(d, HUY);
  md.querySelector('#bbImg').src = url; md.querySelector('#bbSave').href = url;
  md.hidden = false;
}
