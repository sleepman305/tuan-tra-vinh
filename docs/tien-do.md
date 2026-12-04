# Tuần tra vịnh — tiến độ (kho GitHub, NƠI LÀM CHÍNH từ 05/12/2026)

Từ 05/12 làm thẳng trong kho này (không qua OhMyGame nữa). Sổ cũ của bản OhMyGame: `%APPDATA%\ohmygame\data\projects\27cb8f97-…\workspace\docs\tien-do.md`.

## Phát hành
- `npx vite build` → `dist/` là kho git riêng nhánh gh-pages, KHÔNG có remote:
  `cd dist && git add -A && git commit -m … && git push https://github.com/sleepman305/tuan-tra-vinh.git HEAD:gh-pages`
- Chơi: https://sleepman305.github.io/tuan-tra-vinh/

## Lệnh HT 05/12/2026 (3 đợt)
- Đợt 1 XONG (2674db2): chế độ Vô tận (chọn ở màn bắt đầu, 3 mạng, cứ 5 đợt có tàu mẹ, kỷ lục localStorage);
  trụ sở + cầu cảng `src/tru-so.js` (xuất phát ở cầu cảng, vào < 46 m chạy < 6 m/s thì sửa đầy); chạm hải đồ → tự chạy tới
  (`pilot.follow.kind='diem'`); chặn kính lúp iPhone (touchstart passive:false trên nút giữ).
- Đợt 2 XONG (e58d211): sơn tàu theo ảnh mẫu IMG_5191 (thân xanh than, 3 sọc vàng + huy hiệu thật, biển đỏ, cabin xanh trời),
  clearcoat bóng; vật phẩm hiện trên tàu (`showGear()` trong chien-dau.js); thủy thủ có khớp (`animSailors`); làm nét hậu kỳ.
- Đợt 3 ĐANG LÀM: tàu lậu than/gỗ/hàng lậu, "tàu nước ngoài xâm phạm" (không gắn quốc kỳ — đã tâu HT lý do), bắn rơi hàng lậu,
  khoang hàng, bán sung công quỹ lấy tiền, nâng cấp tối đa 3 sao, mua xuồng chiến đấu hộ tống (tự bám, tự đánh, tự kiểm tra tàu).

## Bẫy đã gặp (05/12)
- Ô VUÔNG ĐEN nhấp nháy = NaN cả một hạt Points: (1) `smoothstep(.5,.1,x)` ngưỡng ngược → không xác định theo chuẩn GLSL;
  (2) `Math.pow(1 - fr, 1.6)` khi hạt vừa quá tuổi (1−fr < 0) → NaN vào thuộc tính độ mờ. Luôn kẹp cơ số ≥ 0, ngưỡng tăng dần.
- Chú thích `//` trong shader viết một dòng nuốt hết phần sau → dùng `/* */`.
- Raycaster của three.js vẫn trúng vật thể đang ẩn → lọc theo visible của cả chuỗi cha khi dò.
- Tham số thử: `?chedo=votan`, `?nhin=truso|truso2|tau|tau2`; `window.__g.pickAt(px,py)` dò vật dưới điểm ảnh.
