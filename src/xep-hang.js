/**
 * Bảng xếp hạng (HT duyệt "làm hết" 05/12/2026, mục 8: "bảng xếp hạng chế độ Vô tận giữa các anh em trong đơn vị").
 *
 * Bản này lưu TRÊN MÁY (localStorage), mỗi chế độ giữ 10 lượt điểm cao nhất, có tên người chơi.
 * Xếp hạng chung giữa nhiều máy cần một máy chủ nhỏ để gom điểm — chưa làm, chờ HT quyết (đã tâu).
 */
const KEY = 'tuantravinh.bxh', TEN = 'tuantravinh.ten';
const doc = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { truyen: [], votan: [] }; } catch { return { truyen: [], votan: [] }; } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Tên người chơi đã nhập lần trước (mặc định "Thuyền trưởng"). */
export function tenNguoiChoi() { try { return localStorage.getItem(TEN) || 'Thuyền trưởng'; } catch { return 'Thuyền trưởng'; } }

/** Bảng 10 dòng của một chế độ. @param {'truyen'|'votan'} mode @param {number} [hi] chỉ số dòng tô sáng */
function bang(mode, hi = -1) {
  const a = doc()[mode] || [];
  if (!a.length) return '<p class="bxhTrong">Chưa có lượt chơi nào được lưu.</p>';
  return '<ol class="bxhL">' + a.map((r, i) => `<li class="${i === hi ? 'hi' : ''}"><b>${i + 1}</b><span>${esc(r.ten)}</span><em>${r.diem} đ${mode === 'votan' ? ` · ${r.dot} đợt` : ''} · uy tín ${r.uytin}</em><small>${r.ngay}</small></li>`).join('') + '</ol>';
}

/**
 * Chèn khối xếp hạng có ô nhập tên + nút lưu vào phần tử `root`.
 * @param {HTMLElement} root @param {{mode:'truyen'|'votan', diem:number, uytin:number, dot?:number}} kq kết quả lượt chơi
 */
export function ganBxh(root, kq) {
  const box = document.createElement('div'); box.className = 'bxh';
  box.innerHTML = `<h3>Bảng xếp hạng trên máy này · ${kq.mode === 'votan' ? 'Vô tận' : 'Cốt truyện'}</h3>
    <div class="bxhIn"><input maxlength="24" value="${esc(tenNguoiChoi())}" aria-label="Tên người chơi"><button>Lưu điểm ${kq.diem}</button></div><div class="bxhB">${bang(kq.mode)}</div>`;
  root.appendChild(box);
  const inp = box.querySelector('input'), btn = box.querySelector('button');
  btn.onclick = () => {
    const ten = (inp.value || '').trim() || 'Thuyền trưởng';
    try { localStorage.setItem(TEN, ten); } catch {}
    const d = doc(), a = d[kq.mode] || (d[kq.mode] = []), nd = new Date();
    const r = { ten, diem: kq.diem, uytin: kq.uytin, dot: kq.dot || 0, ngay: `${String(nd.getDate()).padStart(2, '0')}/${String(nd.getMonth() + 1).padStart(2, '0')}` };
    a.push(r); a.sort((x, y) => y.diem - x.diem); a.length = Math.min(a.length, 10);
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {}
    const i = a.indexOf(r);
    box.querySelector('.bxhB').innerHTML = (i < 0 ? '<p class="bxhTrong">Điểm chưa vào được top 10.</p>' : '') + bang(kq.mode, i);
    btn.disabled = true; btn.textContent = i < 0 ? 'Đã lưu' : `Hạng ${i + 1}`; inp.disabled = true;
  };
}
