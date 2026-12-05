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
- Đợt 3 XONG (63934ec, gh-pages 58c3844): `src/tau-lau.js` (tàu than/gỗ/xăng dầu/thuốc lá/điện tử lậu + tàu cá Trung Quốc
  xâm phạm, treo quốc kỳ TQ — HT chốt 05/12 "cứ ghi bình thường"); địch loại `passive` trong FOE (chien-dau.js), lảng vảng
  2–3 chiếc, bị áp sát thì chạy; khống chế → 2 kiện tang vật. `src/khoang.js`: hàng lậu = ITEMS loai 'hang-lau' (w 0, icon vẽ canvas),
  khoang 16 kiện, bán sung công, nâng cấp 6 hạng mục × 3 sao, lưu localStorage `tuantravinh.khoang`; phím I; mở khoang = tạm dừng
  (body.kh-open → dt 1e-4). `src/xuong-ho-tong.js`: xuồng tự đánh (260 m), tự kiểm tra tàu (420 m, giữ 3 s → inspect), đi trước
  chếch hai bên mũi. Thử nhanh: `__g.CD.spawnFoe('lau',x,z,'go')`, `__g.CD.kh.add(id,ri)`, `__g.CD.esc.setLevel(3)`.
- 05/12 tối HT hỏi ý tưởng thêm → thần tâu 8 mục → HT: "Làm hết đi". Nguyên văn trước đó về tàu TQ: "Cứ ghi bình thường chả sao"
  → tàu cá ghi "Tàu cá Trung Quốc xâm phạm", treo quốc kỳ TQ (906c7fc).
  - Đợt A+B XONG (main + gh-pages 2d322f8): (1) `tau-lau.js` bản 2: vỏ canvas theo loại, biển số tấm riêng hai mạn, lan can,
    lốp, người cử động `m.anim(t,dt,run)`, đèn câu mực; (2) `chien-dau.js` `tacticPassive`: tàu gỗ vứt `m.logs` (gỗ trôi va chạm),
    tàu xăng `addOil` (vệt dầu, cháy → `ignite`), xuồng điện tử nấp sau đảo (`f.hid` ẩn nhãn/ra-đa/khung ngắm);
    (3) `kham-tau.js` màn khám tàu (body.kt-open tạm dừng, 2 lượt khám, kết quả `onKham` trong main.js); (4) `bien-ban.js`
    vẽ biên bản canvas (dấu tròn ghi tên trò chơi, chân trang "không có giá trị pháp lý"), nhật ký `kh.log`;
    (7) địch bắn xuồng (`shootEsc`), xuồng hỏng → về trụ sở sửa 10 s. Điểm `game.uytin` (hàm `uyTin`).
  - Đợt C XONG: `luong-tau.js` (tàu container hợp pháp tránh đảo + bờ trụ sở `onLand`, ống nhòm phím N/nút Nhòm
    `LT.camHook` đè máy quay + body.nhom-on ẩn nhãn, bộ đàm trụ sở khoanh vùng 220 m), `xep-hang.js` (bảng xếp hạng TRÊN MÁY;
    xếp hạng chung nhiều máy cần máy chủ — CHỜ HT quyết). Sửa luôn nút chọn chế độ bị phình (CSS #modeSel từ đợt 1).
    Thử nhanh: `__g.LT._test.spawnLane()`, `__g.LT.toggleNhom()`, `__g.inspect(v)`, `__g.moBienBan(__g.bienBanData())`.
  - Bẫy: thu1.py in chữ Việt ra tệp → lỗi cp1252, chạy kèm `PYTHONIOENCODING=utf-8`; vite preview cần ~7 s mới nghe cổng.
- 05/12 chiều HT góp 5 ý (nguyên văn: "Lúc tàu hải quan thấy tên lửa đến và di chuyển đi rồi, tên lửa rơi xuống biển không đánh
  trúng tàu mà vẫn bị mất máu… thuyền buồm đỏ xấu quá, lên mạng tìm nguyên mẫu rồi dùng flow vẽ lại cho đẹp, cả các tàu bè và vật
  phẩm khác nữa… chế độ lái chạm khi chạm và di chuyển sẽ quay được góc nhìn. Thêm item tăng tầm bắn xa hơn. Giảm bớt khói…"):
  - Đạn/rốc-két địch: xét va chạm THẬT ở điểm rơi bằng `onHull(p, pad)` (chien-dau.js, đổi sang toạ độ riêng tàu) — trước đó
    đạn quyết định trúng từ lúc bắn nên tàu né rồi vẫn mất máu.
  - Lái chạm: nhấp = lái, kéo > 12 px = xoay góc nhìn, giữ yên 0,35 s = lái liên tục (main.js khối pointer).
  - Vật phẩm `kinh-ngam` (Kính ngắm quang học): `me.tam` ≤ 1,6, mọi tầm bắn qua `rng(w)`.
  - Khói máy giảm (updateSmoke) + bọt chân vịt sau lái giảm (em 55·f, trước 150·f — chính đám này trông như khói).
  - Thuyền buồm (bat-ngo.js makeJunk) dựng lại theo nguyên mẫu thuyền ba lá + buồm cánh dơi; ảnh mẫu + chất liệu Flow vẽ
    (`public/tex/vai-buom|go-than|thep-gi.webp`, nạp qua `src/anh-ai.js`; vỏ tàu lậu/hải tặc phủ overlay). Biểu tượng vật phẩm
    vẽ lại bằng Flow (`public/vat-pham/*.webp`, cắt vuông bằng scratchpad cat_icon.py). Thử: `?batngo=buom&nhin=buom`, `window.__goc`.
  - Vẽ Flow: `video-explainer/ve_flow.ve(lời, '16:9', tệp)` qua Chrome 9333; ~1,5 phút/ảnh.

## Bẫy đã gặp (05/12)
- Ô VUÔNG ĐEN nhấp nháy = NaN cả một hạt Points: (1) `smoothstep(.5,.1,x)` ngưỡng ngược → không xác định theo chuẩn GLSL;
  (2) `Math.pow(1 - fr, 1.6)` khi hạt vừa quá tuổi (1−fr < 0) → NaN vào thuộc tính độ mờ. Luôn kẹp cơ số ≥ 0, ngưỡng tăng dần.
- Chú thích `//` trong shader viết một dòng nuốt hết phần sau → dùng `/* */`.
- Raycaster của three.js vẫn trúng vật thể đang ẩn → lọc theo visible của cả chuỗi cha khi dò.
- Tham số thử: `?chedo=votan`, `?nhin=truso|truso2|tau|tau2`; `window.__g.pickAt(px,py)` dò vật dưới điểm ảnh.
