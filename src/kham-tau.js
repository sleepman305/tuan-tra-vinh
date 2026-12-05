/**
 * Màn khám tàu (HT duyệt "làm hết" 05/12/2026, mục 3: "kiểm tra tàu thành một màn chơi nhỏ: chọn khám khoang nào,
 * soi giấy tờ, phát hiện khoang giấu hàng. Khám đúng thì được thưởng thêm, khám sai thì tàu lậu thoát").
 *
 * Luật:
 *  - Mở khi tổ tàu HQ giữ nút kiểm tra xong (xuồng hộ tống tự kiểm thì không mở — kết quả tự động như cũ).
 *  - Trận tạm dừng trong lúc khám (body.kt-open, main.js đổi bước thời gian về ~0).
 *  - Đọc giấy tờ + quan sát, rồi chọn tối đa 2 chỗ khám trong 4 chỗ (hầm hàng, khoang máy, ca-bin, đáy tàu – két nước).
 *  - Tàu lậu: hàng giấu ở 1 chỗ, chỗ đó luôn có dấu hiệu lạ; 50 % có thêm 1 chỗ "dấu hiệu nhử".
 *    Tìm thấy ở lượt 1 → thưởng lớn + thêm 1 kiện tang vật; lượt 2 → thưởng vừa. Hết 2 lượt không thấy → tàu lợi dụng sơ hở bỏ chạy.
 *    Cho tàu lậu đi → bỏ lọt (trừ uy tín, trụ sở báo lại để chặn).
 *  - Tàu hợp lệ: không có hàng giấu. Mỗi chỗ khám thêm làm chậm hành trình của dân → trừ 4 uy tín. Cho đi đúng → cộng điểm.
 * BƯỚC 1 — CÂU HỎI NGHIỆP VỤ (HT 05/12/2026: "vừa chơi game vừa kiểm tra kiến thức"): trước khi khám, tổ trưởng hỏi một câu
 * về hồ sơ tàu / xử phạt / kiểm soát hải quan theo luật hiện hành (ngân hàng câu hỏi + căn cứ ở cau-hoi.js).
 * Trả lời đúng → thêm 1 lượt khám (3 thay vì 2), +3 uy tín, +40 điểm; sai → giữ 2 lượt, −2 uy tín. Luôn hiện đáp án + căn cứ.
 * Căn cứ dấu hiệu nghi vấn (mớn nước, AIS tắt, khai báo không khớp, vách hàn mới, két rỗng giả): kinh nghiệm tuần tra
 * kiểm soát trên biển, chỉ để làm trò chơi, không phải quy trình nghiệp vụ.
 */
import { layCauHoi } from './cau-hoi.js';

const CHO = [
  { id: 'ham', ten: 'Hầm hàng', nghi: 'Bạt phủ kín, dây chằng còn mới', thuong: { go: 'Lưới, thùng đá, cá tạp', hang: 'Vật liệu xây dựng đúng bản khai', toc: 'Can nhiên liệu, áo phao' } },
  { id: 'may', ten: 'Khoang máy', nghi: 'Mùi dầu nồng, vách sau máy bị hàn lại', thuong: 'Máy chạy êm, sàn khô ráo' },
  { id: 'cabin', ten: 'Ca-bin lái', nghi: 'Trần ca-bin có ốc vít mới bắt', thuong: 'Hải đồ, bộ đàm, sổ nhật ký hành trình' },
  { id: 'day', ten: 'Đáy tàu, két nước', nghi: 'Két nước gõ nghe đặc, không có nước', thuong: 'Két nước đầy, gõ nghe rỗng' },
];
const KIEU = { go: 'Tàu cá vỏ gỗ', hang: 'Tàu hàng ven biển', toc: 'Xuồng cao tốc' };
const KHAI = { go: 'Hải sản đánh bắt khoảng 1,5 tấn', hang: 'Vật liệu xây dựng 12 tấn', toc: 'Chở người, không có hàng hoá' };
const NGHI_QS = ['Mớn nước sâu bất thường so với bản khai', 'Thiết bị nhận dạng AIS bị tắt', 'Thuyền viên lúng túng, lời khai không khớp nhau'];

/**
 * @param {{toast(msg:string,kind?:string):void, sfx?(name:string,k?:number):void, onQuiz?(dung:boolean, cauId:string):void, onResult(s:object, r:{kq:'thay'|'sot'|'lot'|'cho-di', luot:number, khamThua:number}):void}} ctx
 * @returns {{open(s:object):void, isOpen():boolean}}
 */
export function createKhamTau(ctx) {
  const md = document.createElement('div'); md.id = 'ktM'; md.className = 'modal'; md.hidden = true;
  md.innerHTML = '<div class="card kt"><div id="ktBody"></div></div>';
  document.body.appendChild(md);
  const body = md.querySelector('#ktBody');
  let cur = null;
  const tk = { d: 0, n: 0 }; // số câu nghiệp vụ trả lời đúng / đã hỏi trong chuyến

  /** Mở màn khám cho tàu s ({ name, kind, lau, cargo }). */
  function open(s) {
    const an = Math.floor(Math.random() * 4), noi = s.lau ? an : -1;
    const nhu = s.lau && Math.random() < 0.5 ? (an + 1 + Math.floor(Math.random() * 3)) % 4 : !s.lau && Math.random() < 0.25 ? Math.floor(Math.random() * 4) : -1;
    cur = { s, noi, nhu, luot: 2, luot0: 2, da: new Set(), thay: false, khamThua: 0, ch: layCauHoi(s.kind || 'go'), tl: -1, qs: s.lau ? NGHI_QS[Math.floor(Math.random() * NGHI_QS.length)] : 'Mớn nước, hành trình khớp bản khai' };
    md.hidden = false; document.body.classList.add('kt-open'); render();
  }
  function close(kq) {
    md.hidden = true; document.body.classList.remove('kt-open');
    const c = cur; cur = null; ctx.onResult(c.s, { kq, luot: c.luot0 - c.luot, khamThua: c.khamThua });
  }
  /** Bước 1: câu hỏi nghiệp vụ; trả lời xong hiện đáp án đúng, căn cứ, giải thích rồi mới sang bước khám. */
  function renderHoi() {
    const c = cur, ch = c.ch, xong = c.tl >= 0, dung = c.tl === ch.dung;
    const opts = ch.opts.map((t, i) => `<button class="ktC ktA${xong && i === ch.dung ? ' trung' : ''}${xong && i === c.tl && !dung ? ' sai' : ''}" data-q="${i}" ${xong ? 'disabled' : ''}><span>${'ABCD'[i]}. ${t}</span></button>`).join('');
    const kq = !xong ? '<p class="ktMsg">Trả lời đúng: thêm 1 lượt khám, +3 uy tín. Sai: chỉ còn 2 lượt khám.</p>'
      : `<p class="ktMsg ${dung ? 'ok' : 'bad'}">${dung ? 'Chính xác! Thêm 1 lượt khám.' : `Chưa đúng — đáp án đúng là ${'ABCD'[ch.dung]}.`}</p>
         <div class="ktCC"><b>Căn cứ:</b> ${ch.cc}<br>${ch.gt}</div><button class="btn" data-a="kham">Lên tàu khám</button>`;
    body.innerHTML = `<h2>KIỂM TRA TÀU ${c.s.name === 'không số hiệu' ? 'KHÔNG SỐ HIỆU' : c.s.name}</h2><p class="sub">Bước 1/2 · Câu hỏi nghiệp vụ của tổ trưởng · Đúng ${tk.d}/${tk.n} câu</p>
      <div class="ktQ">${ch.q}</div><div class="ktGrid ktAns">${opts}</div>${kq}`;
  }
  function render() {
    if (cur.buoc !== 'kham') return renderHoi();
    const c = cur, s = c.s, kind = s.kind || 'go';
    const giay = s.name === 'không số hiệu' ? '<li class="bad">Không có số hiệu, không xuất trình được giấy đăng ký tàu</li>' : '<li>Giấy chứng nhận đăng ký tàu: có</li>';
    const cho = CHO.map((o, i) => {
      const goi = i === c.noi || i === c.nhu ? o.nghi : typeof o.thuong === 'string' ? o.thuong : o.thuong[kind] || o.thuong.go;
      const da = c.da.has(i), trung = da && i === c.noi;
      const kq = da ? (trung ? `<b class="ok">PHÁT HIỆN: ${s.cargo}</b>` : '<b>Không phát hiện vi phạm</b>') : '';
      return `<button class="ktC${da ? ' da' : ''}${trung ? ' trung' : ''}" data-i="${i}" ${da || c.thay || !c.luot ? 'disabled' : ''}><i>${o.ten}</i><span>${goi}</span>${kq}</button>`;
    }).join('');
    let foot;
    if (c.thay) foot = `<p class="ktMsg ok">Tìm thấy hàng cất giấu ở lượt ${c.luot0 - c.luot}! ${c.luot0 - c.luot === 1 ? 'Khám trúng ngay — thưởng thêm 1 kiện tang vật.' : ''}</p><button class="btn" data-a="thay">Lập biên bản tạm giữ</button>`;
    else if (!c.luot && s.lau) foot = '<p class="ktMsg bad">Hết lượt khám, không tìm thấy hàng cất giấu…</p><button class="btn" data-a="sot">Tiếp tục</button>';
    else foot = `<p class="ktMsg">Còn <b>${c.luot}</b> lượt khám. Khám tàu hợp lệ quá kỹ làm chậm hành trình của dân (−4 uy tín mỗi chỗ).</p><button class="btn ghost" data-a="cho">Đủ căn cứ — cho tàu đi tiếp</button>`;
    body.innerHTML = `<h2>KIỂM TRA TÀU ${s.name === 'không số hiệu' ? 'KHÔNG SỐ HIỆU' : s.name}</h2><p class="sub">Bước 2/2 · ${KIEU[kind] || 'Tàu lạ'} · Tổ kiểm soát lên tàu</p>
      <div class="ktGiay"><h3>Giấy tờ, quan sát</h3><ul>${giay}<li>Sổ danh bạ thuyền viên: có</li><li>Bản khai hàng hoá: “${KHAI[kind] || KHAI.go}”</li><li class="${s.lau ? 'nghi' : ''}">${c.qs}</li></ul></div>
      <h3>Chọn chỗ khám</h3><div class="ktGrid">${cho}</div>${foot}`;
  }
  body.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !cur) return;
    if (b.dataset.q !== undefined && cur.tl < 0) {
      cur.tl = +b.dataset.q; const ok = cur.tl === cur.ch.dung; tk.n++; if (ok) { tk.d++; cur.luot = cur.luot0 = 3; }
      ctx.sfx && ctx.sfx(ok ? 'nhat' : 'trung', 0); ctx.onQuiz && ctx.onQuiz(ok, cur.ch.id); render(); return;
    }
    if (b.dataset.a === 'kham') { cur.buoc = 'kham'; render(); return; }
    if (b.dataset.i !== undefined) {
      const i = +b.dataset.i; if (cur.da.has(i) || !cur.luot) return;
      cur.da.add(i); cur.luot--;
      if (i === cur.noi) { cur.thay = true; ctx.sfx && ctx.sfx('nhat', 0); }
      else if (!cur.s.lau) cur.khamThua++;
      render(); return;
    }
    const a = b.dataset.a;
    if (a === 'thay') close('thay'); else if (a === 'sot') close('sot'); else if (a === 'cho') close(cur.s.lau ? 'lot' : 'cho-di');
  });
  return { open, isOpen: () => !md.hidden, kienThuc: () => ({ ...tk }) };
}
