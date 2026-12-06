/**
 * Khoang tang vật + quỹ sung công + nâng cấp sao + xuồng hộ tống (lệnh HT 05/12/2026, nguyên văn:
 * "bắn được tàu lậu hoặc hải tặc hoặc tàu … xâm phạm vùng biển sẽ rơi vật phẩm liên quan đến hàng lậu, có khoang item,
 * vào đó chọn đồ vật bán sung công quỹ để lấy tiền upgrade đồ (đồ lên tối đa 3 sao), mua được cả xuồng chiến đấu").
 *
 * - Hàng lậu là loại vật phẩm 'hang-lau' trong ITEMS (vat-pham.js), w = 0 nên không rơi ngẫu nhiên từ thùng trôi;
 *   chỉ rơi khi khống chế tàu buôn lậu / tàu xâm phạm / hải tặc, hoặc thu giữ khi kiểm tra tàu lậu.
 * - Biểu tượng hàng lậu vẽ bằng canvas (hàm ve) — không có tệp .webp nên không phát sinh lỗi 404.
 * - Quỹ, khoang và số sao lưu ở localStorage (khoá KEY) để lần chơi sau vẫn còn.
 * - Đơn vị tiền: triệu đồng (tr đ). Giá trị tang vật = gia × hệ số độ hiếm RAR.k.
 */
import { ITEMS, RAR, paintIcon } from './vat-pham.js';

const KEY = 'tuantravinh.khoang';
/** Sức chứa khoang (số kiện tang vật). */
export const SUC_CHUA = 16;

// ---------- Biểu tượng hàng lậu vẽ bằng canvas: ve(g, x, y, s) vẽ trong ô vuông cạnh s ----------
const V = {
  than(g, x, y, s) {
    const lumps = [[.30, .70, .2], [.55, .72, .22], [.75, .7, .17], [.42, .5, .18], [.63, .48, .16], [.52, .32, .14]];
    for (const [a, b, r] of lumps) {
      g.fillStyle = '#161616'; g.beginPath();
      for (let k = 0; k < 7; k++) { const an = k / 7 * 6.283 + a * 9, rr = r * s * (0.8 + ((k * 37 + a * 100) % 10) / 30); g.lineTo(x + a * s + Math.cos(an) * rr, y + b * s + Math.sin(an) * rr * 0.8); }
      g.closePath(); g.fill(); g.strokeStyle = 'rgba(160,170,185,.55)'; g.lineWidth = s * 0.015; g.stroke();
    }
  },
  go(g, x, y, s) {
    const logs = [[.32, .66], [.68, .66], [.5, .36]];
    for (const [a, b] of logs) {
      const cx = x + a * s, cy = y + b * s, r = s * 0.19;
      g.fillStyle = '#5a3418'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
      g.fillStyle = '#d2a06a'; g.beginPath(); g.arc(cx, cy, r * 0.84, 0, 7); g.fill();
      g.strokeStyle = '#a3713f'; g.lineWidth = s * 0.012; for (const k of [0.62, 0.4, 0.18]) { g.beginPath(); g.arc(cx, cy, r * k, 0, 7); g.stroke(); }
    }
  },
  xang(g, x, y, s) {
    const w = s * 0.46, h = s * 0.66, x0 = x + s * 0.27, y0 = y + s * 0.18;
    const gr = g.createLinearGradient(x0, 0, x0 + w, 0); gr.addColorStop(0, '#123a78'); gr.addColorStop(0.45, '#3b7fe0'); gr.addColorStop(1, '#0d2a5a');
    g.fillStyle = gr; g.fillRect(x0, y0, w, h);
    g.fillStyle = '#c8302a'; g.fillRect(x0, y0 + h * 0.3, w, h * 0.14); g.fillRect(x0, y0 + h * 0.62, w, h * 0.08);
    g.fillStyle = '#0a1d3d'; g.beginPath(); g.ellipse(x0 + w / 2, y0, w / 2, s * 0.05, 0, 0, 7); g.fill();
    g.fillStyle = '#ffd54a'; g.font = `900 ${s * 0.1}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DO', x0 + w / 2, y0 + h * 0.52);
  },
  thuoc(g, x, y, s) {
    const w = s * 0.44, h = s * 0.6, x0 = x + s * 0.28, y0 = y + s * 0.2;
    g.fillStyle = '#f1efe8'; g.fillRect(x0, y0, w, h);
    g.fillStyle = '#c4231c'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + w, y0); g.lineTo(x0 + w, y0 + h * 0.28); g.lineTo(x0 + w / 2, y0 + h * 0.42); g.lineTo(x0, y0 + h * 0.28); g.closePath(); g.fill();
    for (let k = 0; k < 4; k++) { g.fillStyle = '#f5e9d2'; g.fillRect(x0 + w * (0.12 + k * 0.2), y0 - s * 0.1, w * 0.13, s * 0.12); g.fillStyle = '#d88a3a'; g.fillRect(x0 + w * (0.12 + k * 0.2), y0 - s * 0.1, w * 0.13, s * 0.03); }
  },
  dientu(g, x, y, s) {
    const w = s * 0.38, h = s * 0.66, x0 = x + s * 0.31, y0 = y + s * 0.17, r = s * 0.06;
    g.fillStyle = '#1b1f26'; g.beginPath(); g.roundRect(x0, y0, w, h, r); g.fill();
    const gr = g.createLinearGradient(x0, y0, x0 + w, y0 + h); gr.addColorStop(0, '#5fd2ff'); gr.addColorStop(1, '#3a4cff');
    g.fillStyle = gr; g.beginPath(); g.roundRect(x0 + s * 0.03, y0 + s * 0.05, w - s * 0.06, h - s * 0.11, r * 0.5); g.fill();
    g.fillStyle = '#1b1f26'; g.beginPath(); g.arc(x0 + w / 2, y0 + s * 0.025, s * 0.012, 0, 7); g.fill();
  },
  haisan(g, x, y, s) {
    const cx = x + s * 0.47, cy = y + s * 0.52;
    const gr = g.createLinearGradient(0, cy - s * 0.2, 0, cy + s * 0.2); gr.addColorStop(0, '#5a7a96'); gr.addColorStop(1, '#d9e4ee');
    g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, s * 0.3, s * 0.15, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(cx + s * 0.26, cy); g.lineTo(cx + s * 0.44, cy - s * 0.15); g.lineTo(cx + s * 0.44, cy + s * 0.15); g.closePath(); g.fill();
    g.fillStyle = '#0b1220'; g.beginPath(); g.arc(cx - s * 0.19, cy - s * 0.03, s * 0.03, 0, 7); g.fill();
  },
  noitang(g, x, y, s) {
    const w = s * 0.6, h = s * 0.46, x0 = x + s * 0.2, y0 = y + s * 0.28;
    g.fillStyle = '#d6ecf7'; g.fillRect(x0, y0, w, h); g.strokeStyle = '#7fb4d3'; g.lineWidth = s * 0.02; g.strokeRect(x0, y0, w, h);
    g.strokeStyle = '#3c8dc0'; g.lineWidth = s * 0.025; const cx = x0 + w / 2, cy = y0 + h / 2, r = s * 0.14;
    for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(cx - Math.cos(a) * r, cy - Math.sin(a) * r); g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.stroke(); }
  },
  phao(g, x, y, s) {
    for (let k = 0; k < 3; k++) {
      const x0 = x + s * (0.24 + k * 0.17), y0 = y + s * (0.3 + (k % 2) * 0.06), w = s * 0.14, h = s * 0.5;
      g.fillStyle = '#c81e1e'; g.fillRect(x0, y0, w, h); g.fillStyle = '#ffd54a'; g.fillRect(x0, y0 + h * 0.4, w, h * 0.12);
      g.strokeStyle = '#3a2a1a'; g.lineWidth = s * 0.015; g.beginPath(); g.moveTo(x0 + w / 2, y0); g.quadraticCurveTo(x0 + w, y0 - s * 0.08, x0 + w * 0.2, y0 - s * 0.14); g.stroke();
    }
  },
};

/** Danh mục tang vật hàng lậu. gia: triệu đồng cho kiện độ hiếm "Thường". */
export const LOOT = {
  'lau-than': { ten: 'Than đá không rõ nguồn gốc', gia: 40, ve: V.than },
  'lau-go': { ten: 'Gỗ tròn khai thác trái phép', gia: 60, ve: V.go },
  'lau-xang': { ten: 'Dầu DO nhập lậu', gia: 50, ve: V.xang },
  'lau-thuoc': { ten: 'Thuốc lá ngoại nhập lậu', gia: 80, ve: V.thuoc },
  'lau-dientu': { ten: 'Điện thoại, linh kiện nhập lậu', gia: 120, ve: V.dientu },
  'lau-haisan': { ten: 'Hải sản khai thác trái phép', gia: 35, ve: V.haisan },
  'lau-noitang': { ten: 'Nội tạng đông lạnh không kiểm dịch', gia: 30, ve: V.noitang },
  'lau-phao': { ten: 'Pháo nổ nhập lậu', gia: 70, ve: V.phao },
};
for (const [id, o] of Object.entries(LOOT)) {
  ITEMS[id] = { ten: o.ten, loai: 'hang-lau', w: 0, ve: o.ve, viet: 'HL', desc: k => `Tang vật · trị giá ~${fmtTien(Math.round(o.gia * k))}` };
}
/** Hàng lậu theo loại hàng chở trên tàu buôn lậu (tau-lau.js CARGO_KIND). */
export const LOOT_OF = { than: 'lau-than', go: 'lau-go', xang: 'lau-xang', thuoc: 'lau-thuoc', dientu: 'lau-dientu', xam: 'lau-haisan' };
/** Tang vật thu giữ khi kiểm tra tàu lậu (chuỗi CARGO trong main.js) → mã hàng lậu. */
export function lootOfCargo(txt) {
  const t = (txt || '').toLowerCase();
  if (t.includes('thuốc lá')) return 'lau-thuoc'; if (t.includes('dầu')) return 'lau-xang'; if (t.includes('nội tạng')) return 'lau-noitang';
  if (t.includes('pháo')) return 'lau-phao'; if (t.includes('than')) return 'lau-than'; if (t.includes('gỗ')) return 'lau-go'; return 'lau-dientu';
}

/** Định dạng tiền (đơn vị gốc: triệu đồng). @param {number} v @returns {string} ví dụ "850 tr đ", "1,25 tỷ đ". */
export function fmtTien(v) {
  v = Math.round(v);
  return v >= 1000 ? `${(v / 1000).toFixed(v % 1000 ? 2 : 0).replace('.', ',').replace(/,?0+$/, '')} tỷ đ` : `${v} tr đ`;
}

/**
 * Hạng mục nâng cấp, tối đa 3 sao. gia[i] = giá lên sao i+1 (triệu đồng). icon: mã vật phẩm có sẵn biểu tượng.
 * hieu(lv): dòng hiệu quả ở mức sao lv.
 */
export const NANG_CAP = [
  { id: 'xuong', ten: 'Xuồng chiến đấu hộ tống', icon: 'sung-may', gia: [400, 650, 1100], hieu: lv => ['Chưa có xuồng', '1 xuồng tự bám, tự đánh, tự kiểm tra tàu', '1 xuồng · súng mạnh gấp rưỡi, chạy nhanh hơn', '2 xuồng hộ tống'][lv] },
  { id: 'than-tau', ten: 'Gia cố thân tàu', icon: 'than-tau', gia: [120, 260, 480], hieu: lv => `Thân tàu tối đa +${lv * 30}` },
  { id: 'giap', ten: 'Giáp thép', icon: 'giap', gia: [150, 300, 520], hieu: lv => `Giáp +${lv * 6} %` },
  { id: 'hoa-luc', ten: 'Hoả lực', icon: 'hoa-luc', gia: [150, 320, 560], hieu: lv => `Sát thương +${lv * 15} %` },
  { id: 'dong-co', ten: 'Động cơ', icon: 'dong-co', gia: [110, 240, 450], hieu: lv => `Tốc độ +${lv * 6} %` },
  { id: 'sung-may', ten: 'Súng máy 12,7 mm', icon: 'sung-may', gia: [200, 380, 650], hieu: lv => lv ? `Có sẵn súng máy cấp ${['', 'I', 'II', 'III'][lv]} · +${lv * 200} viên mỗi trận` : 'Chưa trang bị sẵn' },
];

/** Vẽ biểu tượng hàng lậu ra dataURL (cho DOM). */
function lootURL(id, px = 96) {
  const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d');
  LOOT[id].ve(g, px * 0.06, px * 0.06, px * 0.88); return c.toDataURL();
}

/**
 * Tạo khoang tang vật và cửa hàng.
 * @param {object} ctx { toast(msg, kind), sfx(name, arg), onStar(id, from, to) áp hiệu quả nâng cấp vào tàu }
 * @returns {{add(id, ri): string, seize(cargoTxt): void, stars: object, open(), close(), isOpen(): boolean}}
 */
export function createKhoang(ctx) {
  let st = { tien: 0, hang: [], sao: {} };
  try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* hỏng thì bắt đầu mới */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* chế độ riêng tư iOS có thể chặn */ } };
  const val = h => Math.round(LOOT[h.id].gia * RAR[h.ri].k);

  // ---------- Giao diện ----------
  const css = document.createElement('style');
  css.textContent = `
  #khBtn{position:fixed;left:14px;top:calc(env(safe-area-inset-top) + 136px);z-index:3;display:none;align-items:center;gap:8px;padding:6px 10px 6px 6px;border-radius:12px;
    color:var(--ink);font:800 12px var(--font);cursor:pointer;border:1px solid var(--line)}
  #khBtn.on{display:flex} #khBtn i{width:26px;height:26px;border-radius:8px;background:linear-gradient(160deg,#f2b705,#b07800);display:grid;place-items:center;color:#1a1300;font:900 13px var(--font);font-style:normal}
  #khBtn b{color:var(--gold2)} #khBtn small{display:block;font-weight:600;font-size:10px;color:var(--mute)}
  #khBtn.pulse{animation:khp .6s ease 2} @keyframes khp{50%{transform:scale(1.08);box-shadow:0 0 0 3px rgba(242,183,5,.5)}}
  #khM .card{max-width:620px} #khM h2{font-size:24px;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
  #khM .quy{margin-left:auto;font-size:15px;color:var(--gold2);font-weight:900}
  .khTabs{display:flex;gap:6px;margin:4px 0 12px} .khTabs button{flex:1;margin:0!important;padding:9px!important;font-size:13px!important;background:rgba(255,255,255,.06)!important;color:var(--ink)!important;box-shadow:none!important;border:1px solid var(--line2)!important}
  .khTabs button.on{background:rgba(242,183,5,.2)!important;color:var(--gold2)!important;border-color:rgba(242,183,5,.6)!important}
  .khGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
  .khCell{position:relative;border-radius:12px;background:rgba(5,14,30,.7);border:1.5px solid var(--rc);padding:6px 6px 7px;text-align:center;cursor:pointer;transition:transform .1s}
  .khCell:active{transform:scale(.96)} .khCell img{width:56px;height:56px;display:block;margin:0 auto 2px}
  .khCell em{display:block;font-style:normal;font-size:10.5px;line-height:1.2;color:var(--ink);min-height:25px}
  .khCell b{display:block;font-size:11.5px;color:var(--gold2);margin-top:3px} .khCell u{position:absolute;top:4px;right:6px;text-decoration:none;font-size:9px;color:var(--rc);font-weight:800}
  .khEmpty{grid-column:1/-1;text-align:center;color:var(--mute);font-size:13px;padding:18px 6px;line-height:1.5}
  .khRow{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:12px;background:rgba(5,14,30,.55);border:1px solid var(--line2);margin-bottom:7px}
  .khRow.hot{border-color:rgba(242,183,5,.6);background:linear-gradient(90deg,rgba(242,183,5,.13),rgba(5,14,30,.55))}
  .khRow .ico{width:40px;height:40px;flex:none;border-radius:10px;background-size:cover} .khRow div{flex:1;min-width:0}
  .khRow strong{display:block;font-size:13.5px} .khRow span{display:block;font-size:11.5px;color:var(--mute);margin-top:2px}
  .khStar{color:var(--gold);letter-spacing:2px;font-size:13px} .khStar s{color:rgba(255,255,255,.22);text-decoration:none}
  .khRow button{width:auto!important;margin:0!important;padding:8px 11px!important;font-size:12px!important;white-space:nowrap}
  .khFoot{display:flex;gap:8px;margin-top:12px} .khFoot button{margin:0!important;white-space:nowrap;font-size:14px!important}
  @media (max-width:760px){#khBtn{left:8px;top:calc(env(safe-area-inset-top) + 142px)}}`;
  document.head.appendChild(css);
  const btn = document.createElement('button'); btn.id = 'khBtn'; btn.className = 'panel'; btn.title = 'Khoang tang vật · phím I';
  btn.innerHTML = '<i>K</i><span><b id="khTien"></b><small id="khSo"></small></span>';
  document.body.appendChild(btn);
  const md = document.createElement('div'); md.className = 'modal'; md.id = 'khM'; md.hidden = true;
  md.innerHTML = `<div class="card"><h2>Khoang tang vật<span class="quy" id="khQuy"></span></h2>
    <div class="khTabs"><button data-t="hang" class="on">Tang vật</button><button data-t="mua">Nâng cấp &amp; xuồng</button></div>
    <div id="khBody"></div><div class="khFoot" id="khFoot"></div></div>`;
  document.body.appendChild(md);
  let tab = 'hang';
  md.querySelectorAll('.khTabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; md.querySelectorAll('.khTabs button').forEach(x => x.classList.toggle('on', x === b)); render(); });
  md.addEventListener('pointerdown', e => { if (e.target === md) close(); });

  /** Vẽ lại nút khoang và (nếu đang mở) nội dung hộp thoại. */
  function render() {
    btn.classList.add('on');
    btn.querySelector('#khTien').textContent = fmtTien(st.tien);
    btn.querySelector('#khSo').textContent = `Khoang ${st.hang.length}/${SUC_CHUA}`;
    if (md.hidden) return;
    md.querySelector('#khQuy').textContent = `Quỹ ${fmtTien(st.tien)}`;
    const body = md.querySelector('#khBody'), foot = md.querySelector('#khFoot');
    if (tab === 'hang') {
      const tot = st.hang.reduce((a, h) => a + val(h), 0);
      body.innerHTML = `<div class="khGrid">${st.hang.length ? st.hang.map((h, i) => `<div class="khCell" data-i="${i}" style="--rc:${RAR[h.ri].col}" title="Chạm để bán sung công quỹ">
        <u>${RAR[h.ri].ten}</u><img src="${lootURL(h.id)}" alt=""><em>${LOOT[h.id].ten}</em><b>${fmtTien(val(h))}</b></div>`).join('')
        : '<div class="khEmpty">Khoang trống.<br>Khống chế tàu buôn lậu, tàu xâm phạm hoặc hải tặc, vớt tang vật trôi trên biển.<br>Kiểm tra tàu lậu cũng thu giữ được tang vật.</div>'}</div>`;
      foot.innerHTML = `<button id="khAll" ${st.hang.length ? '' : 'disabled'}>Bán sung công tất cả · +${fmtTien(tot)}</button><button class="ghost" id="khX">Đóng</button>`;
      body.querySelectorAll('.khCell').forEach(el => el.onclick = () => sell([+el.dataset.i]));
      foot.querySelector('#khAll').onclick = () => sell(st.hang.map((_, i) => i));
    } else {
      body.innerHTML = NANG_CAP.map(n => {
        const lv = st.sao[n.id] || 0, full = lv >= 3, gia = full ? 0 : n.gia[lv];
        return `<div class="khRow${n.id === 'xuong' ? ' hot' : ''}"><i class="ico" data-ic="${n.icon}"></i><div><strong>${n.ten} <span class="khStar">${'★'.repeat(lv)}<s>${'★'.repeat(3 - lv)}</s></span></strong>
          <span>${full ? n.hieu(lv) + ' · đã tối đa' : `Lên ${lv + 1} sao: ${n.hieu(lv + 1)}`}</span></div>
          <button data-n="${n.id}" ${full || st.tien < gia ? 'disabled' : ''}>${full ? 'Tối đa' : fmtTien(gia)}</button></div>`;
      }).join('');
      body.querySelectorAll('.ico').forEach(el => paintIcon(el, el.dataset.ic));
      body.querySelectorAll('button[data-n]').forEach(b => b.onclick = () => buy(b.dataset.n));
      foot.innerHTML = '<button class="ghost" id="khX">Đóng</button>';
    }
    foot.querySelector('#khX').onclick = close;
  }
  /** Bán sung công quỹ các kiện ở vị trí idx. */
  function sell(idx) {
    if (!idx.length) return;
    let sum = 0; idx.sort((a, b) => b - a).forEach(i => { sum += val(st.hang[i]); st.hang.splice(i, 1); });
    st.tien += sum; save(); ctx.sfx('nhat', 2);
    ctx.toast(`Đã bán sung công quỹ ${idx.length} kiện tang vật: +${fmtTien(sum)}.`, 'good'); render();
  }
  /** Mua lên một sao cho hạng mục id. */
  function buy(id) {
    const n = NANG_CAP.find(o => o.id === id), lv = st.sao[id] || 0;
    if (!n || lv >= 3 || st.tien < n.gia[lv]) return;
    st.tien -= n.gia[lv]; st.sao[id] = lv + 1; save(); ctx.sfx('nhat', 3);
    ctx.onStar(id, lv, lv + 1);
    ctx.toast(`${n.ten} lên ${lv + 1} sao: ${n.hieu(lv + 1)}.`, 'good'); render();
  }
  function open() { md.hidden = false; document.body.classList.add('kh-open'); render(); }
  function close() { md.hidden = true; document.body.classList.remove('kh-open'); render(); }
  btn.onclick = () => (md.hidden ? open() : close());
  addEventListener('keydown', e => { if (e.code === 'KeyI' && !e.repeat) (md.hidden ? open() : close()); else if (e.code === 'Escape' && !md.hidden) close(); });

  /**
   * Đưa một kiện tang vật vào khoang. @param {string} id mã LOOT. @param {number} ri độ hiếm.
   * @param {string} [nguon] nguồn thu giữ ghi vào biên bản chuyến tuần tra (bien-ban.js), mặc định vớt trên biển.
   * @returns {string} dòng hiện trên thẻ vật phẩm.
   */
  function add(id, ri, nguon = 'Tang vật vớt trên biển') {
    log.push({ nguon, id, gia: val({ id, ri }) });
    if (st.hang.length >= SUC_CHUA) {
      // khoang đầy: tự bán kiện rẻ nhất để chỗ cho kiện mới (đỡ phiền người chơi giữa trận)
      let mi = 0; st.hang.forEach((h, i) => { if (val(h) < val(st.hang[mi])) mi = i; });
      const v = val(st.hang[mi]); st.tien += v; st.hang.splice(mi, 1);
      ctx.toast(`Khoang đầy — tự bán sung công kiện rẻ nhất (+${fmtTien(v)}).`, 'info');
    }
    st.hang.push({ id, ri }); save(); render();
    btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse');
    return `Vào khoang · trị giá ~${fmtTien(val({ id, ri }))} · ${st.hang.length}/${SUC_CHUA}`;
  }
  /** Nhật ký thu giữ của chuyến tuần tra đang chơi (không lưu qua lần chơi sau) — nguồn số liệu biên bản. */
  const log = [];
  /**
   * Thu giữ tang vật khi kiểm tra tàu lậu (1–2 kiện theo loại hàng, cộng thêm `them` kiện khi khám trúng ngay).
   * @param {string} cargoTxt hàng lậu phát hiện. @param {string} [nguon] tên tàu. @param {number} [them]
   */
  function seize(cargoTxt, nguon = 'Tàu lậu', them = 0) {
    const id = lootOfCargo(cargoTxt), n = 1 + (Math.random() < 0.5 ? 1 : 0) + them;
    for (let k = 0; k < n; k++) add(id, Math.random() < 0.3 ? 2 : 1, nguon);
    ctx.toast(`Thu giữ ${n} kiện tang vật vào khoang (phím I hoặc nút Khoang để bán sung công).`, 'info');
  }
  /**
   * Chi tiền từ quỹ (phí cứu hộ kéo tàu mắc cạn — mac-can.js). Quỹ được phép âm (nợ), khi âm thì không mua nâng cấp được.
   * @param {number} v số tiền (triệu đồng) @returns {number} quỹ còn lại
   */
  function spend(v) { st.tien -= v; save(); render(); btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse'); return st.tien; }
  render(); btn.classList.remove('on');
  return { add, seize, log, spend, tien: () => st.tien, stars: st.sao, open, close, isOpen: () => !md.hidden, show: () => btn.classList.add('on') };
}
