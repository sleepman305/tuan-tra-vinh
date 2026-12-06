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

- 05/12 tối HT góp 3 ý (nguyên văn: "Tàu địch đi cả vào sân của cầu cảng, tàu đi xuyên cả núi, chạm trên bản đồ chỉ đi đường thẳng
  chứ ko biết tránh chướng ngại vậy, ví dụ đâm luôn vào cầu cảng. Sửa đi. Nút còi đưa ra màn hình. Còi phải có tác dụng gì đó…
  Đưa vào các cuộc kiểm tra tàu các giấy tờ theo quy định hiện tại của pháp luật hải quan… (chủ yếu hải quan chơi)"). XONG (gh-pages fd6e761):
  - `src/dia-hinh.js`: khối đất trụ sở là HÌNH CHỮ NHẬT ĐẶC (x −450..150, z −1300..quayZ) — trước chỉ có vòng tròn dọc mép kè nên
    lọt vào sân; `pushHull` đẩy 3 điểm mũi–giữa–lái (trước chỉ đẩy tâm → mũi tàu dài cắm vào núi); `repelLand`; `findPath` A* lưới
    ≥ 10 m (~10 ms) + kéo căng dây. Gắn cho tàu địch, tàu lạ (sinh tàu cũng tránh đất), tàu container, xuồng hộ tống, tàu bất ngờ.
  - Chạm hải đồ → `routeTo` đi theo điểm mốc (vẽ đường gấp khúc trên hải đồ); lái chạm nhấp 1 lần mà đường thẳng bị chắn → cũng
    tìm đường vòng. `safeHead`: quay đầu gắt sát bờ thì ngoặt mạn trống. Va chạm tàu HQ chỉ nảy khi lao VÀO bờ (trước: lái quẹt kè
    lúc rời bến → cắt ga mỗi khung → kẹt cứng ở cầu cảng).
  - Còi: nút `#bHorn` dưới nút Nhòm (bỏ khỏi menu); tầm 300 m, nghỉ 2,5 s. Tàu hợp pháp dừng máy 12 s; tàu lậu chưa lộ bỏ chạy + lộ
    (nhắc điểm a khoản 1 Điều 14 NĐ 169/2026); tàu lậu đang chạy < 120 m: 50 % dừng; tàu lậu chiến đấu khựng 3 s + lộ ra-đa
    (`CD.onHorn`); tàu hàng luồng giảm máy (`LT.onHorn`).
  - `src/cau-hoi.js`: 34 câu (hồ sơ tàu biển Điều 65, 67 NĐ 08/2015 sửa bởi NĐ 167/2025; xử phạt NĐ 169/2026 — mức Chương II là
    của TỔ CHỨC, cá nhân 1/2; Luật HQ Điều 88). Văn bản gốc: `SKILLS/stq-skill/references/van-ban-goc/`. Màn khám tàu có Bước 1
    câu hỏi (đúng: +1 lượt khám, +3 uy tín, +40 điểm; sai −2 uy tín; luôn hiện căn cứ); màn kết quả có "Câu hỏi nghiệp vụ đúng x/y".
  - Bẫy thử: bước `js:` của thu1.py tách theo dấu `|` → trong mã thử dùng `??` thay `||`. thu1.py nhận VW/VH để thử khổ điện thoại.

- 06/12 HT góp 3 ý (nguyên văn: "Game đang có lỗi: tàu đi được xuyên đất liền, hãy sửa lại. Thêm cả khu cực gần bờ có thể dễ bị
  mắc cạn, phài mất tiền và chờ tàu cứu hộ ra kéo mất 30 phút. Có cảnh báo bãi cạn. Thêm: phát hiện tàu tán công mình hoặc tàu lậu
  bỏ chạy hoặc tàu mục tiêu kiểm tra thì camera tạ thay đổi góc quay để tàu đó hiện ra trong tầm nhìn"). XONG (main 96fdc37, gh-pages 3459227):
  - Xuyên đất: đồi cây rộng 1.400 m nhưng va chạm chỉ phủ sân cảng 600 m → `LAND` (dia-hinh.js) = hợp 2 hình chữ nhật (sân cảng
    + `HILL` export từ tru-so.js); `boxPush` tìm lối ra ngắn nhất không rơi vào khối khác; radar/hải đồ vẽ đủ 2 khối; luong-tau dùng `onLand` chung.
  - `src/mac-can.js`: bãi cạn 70 m quanh đồi, 30 m quanh núi đá (`shoalAt`, `SH_I`); độ sâu 0,3–5,7 m, mớn nước 2,4 m + squat
    0,055 m/(m/s); dải cảnh báo vàng–đen + bíp, phao vàng–đen (biển "BÃI CẠN"), radar/hải đồ tô cam; mắc cạn → trừ 150 tr đ (quỹ được
    âm, `kh.spend`), −3 uy tín, tàu cứu hộ chạy tới 20 phút + móc cáp 2 + kéo 8 = 30 phút GAME (1 phút = 1 giây thật — chờ cho HT
    quyết có muốn lâu hơn). A* + lineFree tránh bãi cạn; chạm hải đồ vào bãi cạn bị từ chối.
  - Máy quay `focusCam(o, pri, dur)` (main.js): ưu tiên 3 tàu tấn công (CD `onSpot` khi < 520 m) > 2 tàu bỏ chạy > 1 mục tiêu
    kiểm tra mới; vuốt màn hình là huỷ; mắc cạn thì quay về tàu cứu hộ (pri 4).
  - Thử: `__g.MC._test.ground()`, `__g.MC._test.off=true` (tắt mắc cạn để thử va chạm), `__OHMYGAME_PLAYTEST__.step(ms)` tua giờ.

- 06/12 sáng HT gửi ảnh IMG_0010 (nguyên văn: "Núi bị hiển thị trong suốt nhìn thấy lõi như ở góc trái ảnh. Thêm item tự động bắn khi
  gần địch."). XONG: đồi trụ sở (tru-so.js) vuốt độ cao về bãi thấp 220 m sát hai sườn + mép sau, thêm khối chân đồi đặc cắm
  xuống nước, dọn núi đá ngẫu nhiên cắm trong đồi; vật phẩm `ban-tu-dong` (Bộ điều khiển hoả lực tự động, biểu tượng Flow):
  `me.autoFire` → tự bóp cò khi hải tặc / tàu lậu đang chạy vào tầm tiểu liên, súng máy, pháo nước (không tự phóng tên lửa),
  nút BẮN hiện "TỰ ĐỘNG", viền vàng khi đang tự bắn.

## Bẫy đã gặp (05/12)
- Ô VUÔNG ĐEN nhấp nháy = NaN cả một hạt Points: (1) `smoothstep(.5,.1,x)` ngưỡng ngược → không xác định theo chuẩn GLSL;
  (2) `Math.pow(1 - fr, 1.6)` khi hạt vừa quá tuổi (1−fr < 0) → NaN vào thuộc tính độ mờ. Luôn kẹp cơ số ≥ 0, ngưỡng tăng dần.
- Chú thích `//` trong shader viết một dòng nuốt hết phần sau → dùng `/* */`.
- Raycaster của three.js vẫn trúng vật thể đang ẩn → lọc theo visible của cả chuỗi cha khi dò.
- `npx vite preview` có lúc không lên cổng (06/12) → thu1.py chạy `python -m http.server` trong dist/, cổng ngẫu nhiên,
  goto `wait_until=domcontentloaded`; trong headless khung hình chậm nên đo đường đi phải dùng `step(ms)`.
- Tham số thử: `?chedo=votan`, `?nhin=truso|truso2|tau|tau2`; `window.__g.pickAt(px,py)` dò vật dưới điểm ảnh.
