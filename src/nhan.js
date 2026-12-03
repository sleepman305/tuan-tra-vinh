/**
 * Bộ điều phối nhãn nổi trên màn hình (tàu lạ, hải tặc, thùng hàng).
 *
 * Căn cứ: yêu cầu chủ game 03/12/2026 — "nhãn xa thì chỉ còn chấm/biểu tượng nhỏ, chỉ hiện chữ khi gần (< 150 m)
 * hoặc là mục tiêu đang khoá; tối đa 3 nhãn chữ cùng lúc".
 *
 * Cách dùng trong mỗi khung hình: các hệ thống nhãn gọi `datNhan()` cho từng nhãn đang hiện,
 * rồi vòng lặp chính gọi `chotNhan()` một lần sau cùng để gắn/bỏ lớp `.dot` (thu thành chấm).
 */

/** Khoảng cách (m) dưới mức này nhãn mới được hiện chữ. */
export const GAN_M = 150;
/** Số nhãn chữ tối đa cùng lúc. */
export const TOI_DA_CHU = 3;

let ds = [];

/**
 * Ghi nhận một nhãn đang hiện trong khung hình này.
 * @param {HTMLElement} el phần tử nhãn (lớp `.mk`)
 * @param {number} d khoảng cách tới tàu ta (m)
 * @param {boolean} [khoa] là mục tiêu đang khoá (được ưu tiên hiện chữ dù xa)
 * @param {string} [mau] màu chấm khi thu nhỏ (CSS), gán vào biến `--c`
 */
export function datNhan(el, d, khoa = false, mau = '') {
  ds.push({ el, d, khoa, mau });
}

/**
 * Chọn nhãn được hiện chữ: mục tiêu khoá trước, rồi gần nhất dưới GAN_M; tối đa TOI_DA_CHU. Còn lại thành chấm.
 * Chỉ đổi DOM khi trạng thái của nhãn đổi.
 */
export function chotNhan() {
  ds.sort((a, b) => (b.khoa - a.khoa) || (a.d - b.d));
  let n = 0;
  for (const it of ds) {
    const chu = n < TOI_DA_CHU && (it.khoa || it.d < GAN_M);
    if (chu) n++;
    if (it.el._chu !== chu) { it.el._chu = chu; it.el.classList.toggle('dot', !chu); }
    if (it.mau && it.el._mau !== it.mau) { it.el._mau = it.mau; it.el.style.setProperty('--c', it.mau); }
  }
  ds = [];
}
