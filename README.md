# Tuần tra vịnh — by SirV

Game 3D chạy trên trình duyệt: lái tàu tuần tra trên vịnh Hạ Long (Quảng Ninh). Ra khơi tay trắng, vớt thùng hàng trôi để nâng cấp giáp, hoả lực, tốc độ, lái; lắp súng máy, tên lửa, pháo nước; kiểm tra tàu lạ, bắt 3 tàu buôn lậu và đánh chìm tàu mẹ hải tặc Hắc Long. Có cả Hòn Gà Chọi.

**Chơi ngay:** https://sleepman305.github.io/tuan-tra-vinh/

![Trước và sau khi nâng cấp đồ họa](anh/so-sanh-truoc-sau.jpg)

## Điều khiển

| Máy tính | Điện thoại | Việc |
|---|---|---|
| W A S D / mũi tên | Núm bánh lái + cần ga | Lái tàu |
| Space (giữ) | Nút vàng giữa màn hình | Kiểm tra / ra lệnh dừng |
| T | Nút "Thời tiết" | Đổi thời tiết, buổi |
| B | Nút "Hải đồ" | Mở hải đồ |
| F (giữ) | Nút BẮN | Bắn mọi súng vào mục tiêu tự ngắm |
| R | Nút tên lửa | Phóng tên lửa tự dẫn |
| Z / X / V | Nút đồ dùng | Chữa cháy / Sửa tàu / Màn khói |

Chọn được 5 buổi (bình minh, trưa, chiều, hoàng hôn, đêm) và 4 kiểu thời tiết (quang, mưa, sương, giông).

## Chạy trên máy

```bash
npm install
npm run dev      # chơi thử
npm run build    # ra thư mục dist/
```

Dựng bằng three.js + Vite. Đồ họa bản 2 được nâng cấp với [OhMyGame](https://github.com/WhiteTowerAI/ohmygame) (Claude Code làm agent, tự chơi thử và chụp so sánh).

Mô hình 3D GLB tuỳ chọn: thả vào `public/models/` và khai trong `public/models/manifest.json`. Không có thì game tự dùng mô hình dựng bằng mã.

© by SirV
