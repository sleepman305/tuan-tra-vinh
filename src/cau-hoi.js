/**
 * Ngân hàng câu hỏi KIỂM TRA HỒ SƠ TÀU — vừa chơi vừa ôn nghiệp vụ (người chơi chủ yếu là công chức hải quan).
 * HT yêu cầu 05/12/2026 (nguyên văn): "Đưa vào các cuộc kiểm tra tàu các giấy tờ theo quy định hiện tại của pháp luật
 * hải quan để coi như là vừa chơi game vừa kiểm tra kiến thức của người chơi (chủ yếu hải quan chơi)."
 *
 * Căn cứ (văn bản gốc trong kho skill STQ, đã đối chiếu từng câu ngày 05/12/2026):
 *  - Nghị định 08/2015/NĐ-CP, Điều 65 và Điều 67 — đã được sửa đổi, bổ sung bởi khoản 35, 36 Điều 1 Nghị định 167/2025/NĐ-CP
 *    (hồ sơ, thời hạn nộp, cách khai hồ sơ hải quan tàu biển xuất cảnh, nhập cảnh, quá cảnh, chuyển cảng).
 *  - Nghị định 169/2026/NĐ-CP xử phạt VPHC trong lĩnh vực hải quan (hiệu lực 01/7/2026, thay NĐ 128/2020/NĐ-CP):
 *    Điều 6 (mức phạt Chương II là của TỔ CHỨC, cá nhân bằng 1/2), Điều 8, 9, 14 (hành vi), Điều 30 (thẩm quyền).
 *  - Luật Hải quan 54/2014/QH13 (đã sửa đổi, bổ sung), Điều 88 (phòng, chống buôn lậu; truy đuổi; tuần tra trên biển).
 * Khi luật thay đổi: sửa đúng câu tương ứng ở đây, giữ trường `cc` (căn cứ) cho người chơi tra lại.
 *
 * Mỗi câu: { id, q: câu hỏi, a: [đáp án ĐÚNG đứng đầu, ...3 phương án sai] (trộn khi hiện), cc: căn cứ, gt: giải thích ngắn,
 * loai: 'hang' (hợp với tàu hàng) | 'chung' }.
 */
export const CAU_HOI = [
  // ---------- Hồ sơ hải quan tàu biển (Điều 65 NĐ 08/2015, sửa đổi bởi NĐ 167/2025) ----------
  { id: 'hs1', loai: 'hang', q: 'Tàu biển nhập cảnh chở hàng hoá. Chứng từ nào KHÔNG thuộc hồ sơ hải quan tàu biển nhập cảnh?',
    a: ['Tờ khai hải quan hàng hoá nhập khẩu của từng chủ hàng', 'Bản khai dự trữ của tàu', 'Thông tin về vận đơn chủ, vận đơn thứ cấp', 'Bản khai hành lý thuyền viên, nhân viên làm việc trên tàu'],
    cc: 'Khoản 1 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi khoản 35 Điều 1 NĐ 167/2025/NĐ-CP)',
    gt: 'Hồ sơ tàu nhập cảnh gồm: bản khai chung, danh sách thuyền viên, bản khai hành lý thuyền viên, bản khai dự trữ của tàu, danh sách hành khách (nếu chở khách), bản khai hàng hoá, thông tin vận đơn, bản khai hàng hoá nguy hiểm (nếu có). Tờ khai hàng nhập khẩu là thủ tục riêng của hàng hoá.' },
  { id: 'hs2', loai: 'hang', q: 'Tàu biển nhập cảnh chở cả hàng hoá, hàng nguy hiểm và hành khách thì hồ sơ hải quan tàu gồm tối đa bao nhiêu loại chứng từ?',
    a: ['8 loại', '5 loại', '6 loại', '10 loại'],
    cc: 'Điểm a khoản 1 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Từ điểm a.1 đến a.8: bản khai chung; danh sách thuyền viên; bản khai hành lý thuyền viên; bản khai dự trữ; danh sách hành khách; bản khai hàng hoá; thông tin vận đơn; bản khai hàng hoá nguy hiểm.' },
  { id: 'hs3', loai: 'chung', q: 'Tàu biển nhập cảnh: danh sách thuyền viên, bản khai hành lý thuyền viên, bản khai dự trữ của tàu phải nộp chậm nhất khi nào?',
    a: ['08 giờ trước khi tàu dự kiến cập cảng', '02 giờ sau khi tàu neo đậu tại cầu cảng', '12 giờ trước khi tàu dự kiến cập cảng', '24 giờ trước khi tàu dự kiến cập cảng'],
    cc: 'Điểm b.1 khoản 1 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Các chứng từ a.2, a.3, a.4, a.5 (thuyền viên, hành lý thuyền viên, dự trữ, hành khách): chậm nhất 08 giờ trước khi tàu dự kiến cập cảng.' },
  { id: 'hs4', loai: 'hang', q: 'Tàu biển có hành trình DƯỚI 5 ngày: bản khai chung, bản khai hàng hoá, thông tin vận đơn phải nộp chậm nhất khi nào?',
    a: ['12 giờ trước khi tàu dự kiến cập cảng', '08 giờ trước khi tàu dự kiến cập cảng', '24 giờ trước khi tàu dự kiến cập cảng', '01 giờ trước khi tàu dự kiến cập cảng'],
    cc: 'Điểm b.2 khoản 1 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Hành trình dưới 5 ngày: chậm nhất 12 giờ; hành trình khác: chậm nhất 24 giờ trước khi tàu dự kiến cập cảng.' },
  { id: 'hs5', loai: 'hang', q: 'Tàu biển có hành trình TỪ 5 NGÀY trở lên: bản khai hàng hoá, thông tin vận đơn phải nộp chậm nhất khi nào?',
    a: ['24 giờ trước khi tàu dự kiến cập cảng', '12 giờ trước khi tàu dự kiến cập cảng', '48 giờ trước khi tàu dự kiến cập cảng', 'Ngay khi tàu vào vùng nước cảng'],
    cc: 'Điểm b.2 khoản 1 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Với hành trình không thuộc loại "dưới 5 ngày": chậm nhất 24 giờ trước khi tàu dự kiến cập cảng.' },
  { id: 'hs6', loai: 'chung', q: 'Tàu biển xuất cảnh phải nộp hồ sơ hải quan chậm nhất khi nào?',
    a: ['01 giờ trước khi tàu dự kiến rời cảng', '08 giờ trước khi tàu dự kiến rời cảng', '02 giờ trước khi tàu dự kiến rời cảng', '24 giờ trước khi tàu dự kiến rời cảng'],
    cc: 'Điểm b khoản 2 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Tàu xuất cảnh: nộp hồ sơ chậm nhất 01 giờ trước khi tàu dự kiến rời cảng.' },
  { id: 'hs7', loai: 'chung', q: 'Tàu biển xuất cảnh, nội dung KHÔNG thay đổi so với lúc nhập cảnh thì người khai hải quan phải nộp gì?',
    a: ['Chỉ nộp bản khai chung', 'Nộp lại toàn bộ hồ sơ như khi nhập cảnh', 'Chỉ nộp danh sách thuyền viên', 'Không phải nộp chứng từ nào'],
    cc: 'Khoản 2 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Nếu không có nội dung thay đổi so với khi nhập cảnh thì chỉ nộp bản khai chung (điểm a.1 khoản 2).' },
  { id: 'hs8', loai: 'chung', q: 'Thời hạn sửa đổi hồ sơ hải quan đối với tàu biển XUẤT CẢNH là bao lâu?',
    a: ['Trong 24 giờ kể từ khi tàu rời cảng', 'Trước khi tàu rời cảng 01 giờ', 'Trong 08 giờ kể từ khi tàu rời cảng', 'Trong 05 ngày làm việc kể từ khi tàu rời cảng'],
    cc: 'Điểm c khoản 2 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Tàu xuất cảnh được sửa đổi hồ sơ trong thời hạn 24 giờ kể từ khi tàu rời cảng.' },
  { id: 'hs9', loai: 'hang', q: 'Tàu nhập cảnh: bản khai hàng hoá, thông tin vận đơn, bản khai hàng nguy hiểm được sửa đổi, bổ sung đến khi nào?',
    a: ['Trước khi đưa hàng hoá ra khỏi khu vực giám sát hải quan', 'Trước khi tàu dự kiến cập cảng', 'Trong 24 giờ kể từ khi tàu cập cảng', 'Không được sửa đổi sau khi đã nộp'],
    cc: 'Điểm c.2 khoản 1 Điều 65 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Chứng từ a.6, a.7, a.8 được sửa đổi, bổ sung trước khi đưa hàng hoá ra khỏi khu vực giám sát hải quan; chứng từ a.1–a.5 thì trước hoặc ngay sau khi tàu dự kiến cập cảng.' },
  { id: 'hs10', loai: 'chung', q: 'Người khai hải quan khai, nộp hồ sơ tàu biển xuất cảnh, nhập cảnh ở đâu?',
    a: ['Trên Cổng thông tin một cửa quốc gia', 'Nộp hồ sơ giấy tại Cảng vụ hàng hải', 'Trên hệ thống VNACCS bằng tờ khai hàng hoá', 'Gửi thư điện tử cho Chi cục Hải quan cửa khẩu'],
    cc: 'Điểm a khoản 1 Điều 67 NĐ 08/2015/NĐ-CP (sửa đổi bởi khoản 36 Điều 1 NĐ 167/2025/NĐ-CP)',
    gt: 'Khai theo chỉ tiêu thông tin do Bộ trưởng Bộ Tài chính quy định và nộp trên Cổng thông tin một cửa quốc gia.' },
  { id: 'hs11', loai: 'chung', q: 'Cổng thông tin một cửa quốc gia gặp sự cố thì người khai hải quan làm thế nào?',
    a: ['Nộp 01 bộ hồ sơ giấy cho cơ quan hải quan nơi làm thủ tục, khắc phục xong thì cập nhật lại chứng từ điện tử', 'Chờ hệ thống khắc phục xong mới làm thủ tục, tàu neo chờ', 'Chỉ cần gọi điện báo cho cơ quan hải quan', 'Khai trên Cổng thông tin của Cảng vụ hàng hải thay thế'],
    cc: 'Điểm d khoản 1 Điều 67 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Nộp 01 bộ hồ sơ giấy theo NĐ 58/2017/NĐ-CP; ngay sau khi sự cố được khắc phục, người khai cập nhật lại thông tin chứng từ điện tử trên Cổng.' },
  { id: 'hs12', loai: 'hang', q: 'Tàu xuất cảnh, nhập cảnh có hoạt động chuyển tải, sang mạn tại khu neo đậu, chuyển tải thì người khai hải quan phải làm gì?',
    a: ['Thông báo kế hoạch chuyển tải, sang mạn cho cơ quan hải quan quản lý khu vực trước khi tàu đến khu vực đó', 'Chuyển tải xong mới báo cáo cơ quan hải quan', 'Chỉ cần xin phép Cảng vụ hàng hải', 'Không phải thông báo nếu hàng cùng một chủ'],
    cc: 'Điểm đ khoản 1 Điều 67 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Trước khi tàu đến khu vực neo đậu, chuyển tải, người khai thông báo kế hoạch chuyển tải, sang mạn cho cơ quan hải quan quản lý khu vực để giám sát.' },
  { id: 'hs13', loai: 'chung', q: 'Cổng thông tin một cửa quốc gia phản hồi số tiếp nhận hồ sơ tàu biển trong thời hạn bao lâu kể từ khi nhận thông tin khai đầy đủ, hợp lệ?',
    a: ['01 giờ', '02 giờ', '04 giờ', '08 giờ'],
    cc: 'Điểm a khoản 2 Điều 67 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Trong 01 giờ: phản hồi số tiếp nhận nếu đầy đủ, hợp lệ; hoặc từ chối (nêu rõ lý do) nếu không đầy đủ, không hợp lệ.' },
  { id: 'hs14', loai: 'chung', q: 'Tàu biển CHUYỂN CẢNG tới một cảng biển khác tại Việt Nam: hải quan nơi tàu rời đi lập chứng từ gì gửi hải quan nơi tàu đến?',
    a: ['Phiếu chuyển hồ sơ tàu chuyển cảng', 'Biên bản bàn giao tàu', 'Tờ khai vận chuyển độc lập', 'Bản khai chung mới'],
    cc: 'Khoản 4 Điều 65 và điểm b khoản 4 Điều 67 NĐ 08/2015/NĐ-CP (sửa đổi bởi NĐ 167/2025/NĐ-CP)',
    gt: 'Hải quan nơi tàu rời đi lập phiếu chuyển hồ sơ tàu chuyển cảng gửi hải quan nơi tàu dự kiến đến.' },

  // ---------- Xử phạt VPHC — NĐ 169/2026/NĐ-CP (mức phạt Chương II là của tổ chức) ----------
  { id: 'xp1', loai: 'chung', q: 'Chủ tàu (tổ chức) không chấp hành lệnh dừng, khám xét phương tiện vận tải của cơ quan hải quan bị phạt tiền bao nhiêu?',
    a: ['Từ 1.000.000 đến 3.000.000 đồng', 'Từ 5.000.000 đến 10.000.000 đồng', 'Từ 10.000.000 đến 20.000.000 đồng', 'Từ 40.000.000 đến 60.000.000 đồng'],
    cc: 'Điểm a khoản 1 Điều 14 NĐ 169/2026/NĐ-CP',
    gt: 'Phạt 1–3 triệu đồng (mức của tổ chức). Cá nhân vi phạm bị phạt bằng 1/2 (điểm a khoản 3 Điều 6).' },
  { id: 'xp2', loai: 'chung', q: 'Khi khám hành chính, chủ tàu không cung cấp sơ đồ hầm hàng, không mở nơi nghi vấn cất giấu hàng hoá thì vi phạm quy định nào?',
    a: ['Vi phạm về kiểm soát hải quan — phạt 1–3 triệu đồng (tổ chức)', 'Vi phạm về khai hải quan — phạt 5–10 triệu đồng', 'Không bị xử phạt, chỉ lập biên bản ghi nhận', 'Vi phạm về giám sát hải quan — phạt 40–60 triệu đồng'],
    cc: 'Điểm b khoản 1 Điều 14 NĐ 169/2026/NĐ-CP',
    gt: 'Không cung cấp sơ đồ hầm hàng, chỉ dẫn, mở nơi nghi vấn để thực hiện quyết định khám hành chính: phạt 1–3 triệu đồng (tổ chức).' },
  { id: 'xp3', loai: 'chung', q: 'Tàu vận chuyển hàng nhập khẩu KHÔNG có chứng từ hợp pháp trong địa bàn hoạt động hải quan, tang vật trị giá 40 triệu đồng. Mức phạt đối với tổ chức?',
    a: ['Từ 10.000.000 đến 20.000.000 đồng', 'Từ 5.000.000 đến 10.000.000 đồng', 'Từ 20.000.000 đến 40.000.000 đồng', 'Từ 40.000.000 đến 60.000.000 đồng'],
    cc: 'Khoản 3 Điều 14 NĐ 169/2026/NĐ-CP',
    gt: 'Tang vật dưới 30 triệu: 5–10 triệu; 30–dưới 50 triệu: 10–20 triệu; 50–dưới 70 triệu: 20–40 triệu; 70–dưới 100 triệu: 40–60 triệu; từ 100 triệu (không truy cứu hình sự): 60–80 triệu.' },
  { id: 'xp4', loai: 'chung', q: 'Tàu vận chuyển hàng không có chứng từ hợp pháp trong địa bàn hoạt động hải quan, tang vật trị giá 120 triệu đồng, không bị truy cứu trách nhiệm hình sự. Mức phạt đối với tổ chức?',
    a: ['Từ 60.000.000 đến 80.000.000 đồng', 'Từ 40.000.000 đến 60.000.000 đồng', 'Từ 80.000.000 đến 100.000.000 đồng', 'Từ 20.000.000 đến 40.000.000 đồng'],
    cc: 'Khoản 6 Điều 14 NĐ 169/2026/NĐ-CP',
    gt: 'Tang vật từ 100 triệu đồng trở lên mà không bị truy cứu trách nhiệm hình sự: phạt 60–80 triệu đồng (tổ chức), kèm tịch thu tang vật.' },
  { id: 'xp5', loai: 'chung', q: 'Tàu lậu bị truy đuổi vứt hàng xuống biển để trốn tránh kiểm soát hải quan. Hành vi này bị phạt bao nhiêu (tổ chức)?',
    a: ['Từ 40.000.000 đến 60.000.000 đồng', 'Từ 1.000.000 đến 3.000.000 đồng', 'Từ 10.000.000 đến 20.000.000 đồng', 'Không bị phạt vì hàng đã mất'],
    cc: 'Điểm d khoản 5 Điều 14 NĐ 169/2026/NĐ-CP',
    gt: 'Tẩu tán, tiêu huỷ hoặc vứt bỏ hàng hoá để trốn tránh kiểm tra, giám sát, kiểm soát hải quan: 40–60 triệu đồng; còn buộc nộp lại số tiền bằng trị giá tang vật đã tẩu tán (điểm a khoản 8).' },
  { id: 'xp6', loai: 'hang', q: 'Tàu đang chịu kiểm tra, giám sát hải quan tự ý chuyển tải, sang mạn hàng hoá mà không được cơ quan hải quan đồng ý. Mức phạt (tổ chức)?',
    a: ['Từ 40.000.000 đến 60.000.000 đồng', 'Từ 5.000.000 đến 10.000.000 đồng', 'Từ 1.000.000 đến 2.000.000 đồng', 'Từ 10.000.000 đến 20.000.000 đồng'],
    cc: 'Điểm c khoản 5 Điều 14 NĐ 169/2026/NĐ-CP',
    gt: 'Xếp dỡ, chuyển tải, sang mạn hàng hoá trên phương tiện đang chịu kiểm tra, giám sát hải quan mà không được đồng ý: 40–60 triệu đồng.' },
  { id: 'xp7', loai: 'hang', q: 'Tàu bốc dỡ hàng hoá KHÔNG đúng cảng đích ghi trong bản lược khai hàng hoá, vận tải đơn. Mức phạt (tổ chức)?',
    a: ['Từ 40.000.000 đến 60.000.000 đồng', 'Từ 5.000.000 đến 10.000.000 đồng', 'Từ 20.000.000 đến 40.000.000 đồng', 'Từ 1.000.000 đến 3.000.000 đồng'],
    cc: 'Điểm b khoản 5 Điều 14 NĐ 169/2026/NĐ-CP',
    gt: 'Bốc dỡ hàng hoá không đúng cảng đích ghi trong bản lược khai hàng hoá, vận tải đơn: 40–60 triệu đồng.' },
  { id: 'xp8', loai: 'hang', q: 'Hãng tàu khai sai SỐ LƯỢNG vận đơn chủ, vận đơn thứ cấp trên bản khai hàng hoá của hồ sơ tàu nhập cảnh. Mức phạt (tổ chức)?',
    a: ['Từ 5.000.000 đến 10.000.000 đồng', 'Từ 1.000.000 đến 2.000.000 đồng', 'Từ 20.000.000 đến 40.000.000 đồng', 'Chỉ nhắc nhở, cho khai bổ sung'],
    cc: 'Điểm a khoản 4 Điều 9 NĐ 169/2026/NĐ-CP',
    gt: 'Khai sai số lượng vận đơn chủ, vận đơn thứ cấp; số lượng hành khách; số kiện hành lý trên hồ sơ phương tiện xuất nhập cảnh: 5–10 triệu đồng. Tự phát hiện, khai bổ sung quá hạn: 2,5–5 triệu (điểm d khoản 6).' },
  { id: 'xp9', loai: 'chung', q: 'Khai sai số lượng kiện hành lý trên bản khai hành lý của hồ sơ phương tiện vận tải xuất cảnh, nhập cảnh bị phạt bao nhiêu (tổ chức)?',
    a: ['Từ 5.000.000 đến 10.000.000 đồng', 'Từ 500.000 đến 1.000.000 đồng', 'Từ 2.000.000 đến 4.000.000 đồng', 'Từ 10.000.000 đến 20.000.000 đồng'],
    cc: 'Điểm c khoản 4 Điều 9 NĐ 169/2026/NĐ-CP',
    gt: 'Cùng khung 5–10 triệu đồng với khai sai số lượng vận đơn, số lượng hành khách.' },
  { id: 'xp10', loai: 'chung', q: 'Sửa đổi, bổ sung chứng từ thuộc hồ sơ hải quan của tàu biển xuất cảnh, nhập cảnh không đúng thời hạn bị phạt bao nhiêu (tổ chức)?',
    a: ['Từ 1.000.000 đến 2.000.000 đồng', 'Từ 500.000 đến 1.000.000 đồng', 'Từ 5.000.000 đến 10.000.000 đồng', 'Từ 2.000.000 đến 5.000.000 đồng'],
    cc: 'Điểm g khoản 2 Điều 8 NĐ 169/2026/NĐ-CP',
    gt: 'Không đúng thời hạn sửa đổi, bổ sung chứng từ hồ sơ hải quan của tàu bay, tàu biển, tàu liên vận quốc tế, ô tô… xuất nhập cảnh: 1–2 triệu đồng.' },
  { id: 'xp11', loai: 'hang', q: 'Thông báo kế hoạch chuyển tải, sang mạn cho cơ quan hải quan quản lý khu vực KHÔNG đúng thời hạn bị phạt bao nhiêu (tổ chức)?',
    a: ['Từ 1.000.000 đến 2.000.000 đồng', 'Từ 40.000.000 đến 60.000.000 đồng', 'Từ 5.000.000 đến 10.000.000 đồng', 'Từ 500.000 đến 1.000.000 đồng'],
    cc: 'Điểm h khoản 2 Điều 8 NĐ 169/2026/NĐ-CP',
    gt: 'Chậm thông báo: 1–2 triệu đồng. Còn tự ý chuyển tải, sang mạn khi chưa được hải quan đồng ý thì 40–60 triệu (điểm c khoản 5 Điều 14).' },
  { id: 'xp12', loai: 'chung', q: 'Theo NĐ 169/2026/NĐ-CP, mức phạt tiền ghi tại Chương II là mức áp dụng cho ai?',
    a: ['Tổ chức — cá nhân bị phạt bằng 1/2 (trừ một số điều riêng)', 'Cá nhân — tổ chức bị phạt gấp đôi', 'Áp dụng như nhau cho cá nhân và tổ chức', 'Hộ kinh doanh'],
    cc: 'Điểm a khoản 3 Điều 6 NĐ 169/2026/NĐ-CP',
    gt: 'Mức phạt Chương II là của tổ chức; cá nhân bằng 1/2, trừ Điều 11 (mức của cá nhân) và Điều 10, 15 (áp dụng chung cho cả hai).' },
  { id: 'xp13', loai: 'chung', q: 'Hành vi có 01 tình tiết giảm nhẹ thì mức tiền phạt cụ thể xác định thế nào?',
    a: ['Mức trung bình của khung trừ 10 % mức trung bình', 'Mức tối thiểu của khung', 'Mức trung bình của khung', 'Mức tối thiểu trừ 10 %'],
    cc: 'Điểm đ khoản 3 Điều 6 NĐ 169/2026/NĐ-CP',
    gt: 'Mặc định lấy mức trung bình của khung; 01 tình tiết giảm nhẹ: trừ 10 % mức trung bình; từ 02 tình tiết giảm nhẹ: mức tối thiểu. Tăng nặng tính ngược lại.' },
  { id: 'xp14', loai: 'chung', q: 'Công chức hải quan đang thi hành công vụ được phạt tiền tối đa bao nhiêu?',
    a: ['5.000.000 đồng với cá nhân, 10.000.000 đồng với tổ chức', '1.000.000 đồng với cá nhân, 2.000.000 đồng với tổ chức', '10.000.000 đồng với cá nhân, 20.000.000 đồng với tổ chức', '30.000.000 đồng với cá nhân, 60.000.000 đồng với tổ chức'],
    cc: 'Điểm b khoản 1 Điều 30 NĐ 169/2026/NĐ-CP',
    gt: 'Công chức hải quan đang thi hành công vụ: phạt cảnh cáo; phạt tiền đến 5 triệu (cá nhân), 10 triệu (tổ chức); tịch thu tang vật không quá 2 lần mức phạt đó.' },
  { id: 'xp15', loai: 'chung', q: 'Đội trưởng Đội Kiểm soát hải quan thuộc Chi cục Hải quan khu vực được phạt tiền tối đa bao nhiêu?',
    a: ['30.000.000 đồng với cá nhân, 60.000.000 đồng với tổ chức', '50.000.000 đồng với cá nhân, 100.000.000 đồng với tổ chức', '10.000.000 đồng với cá nhân, 20.000.000 đồng với tổ chức', '100.000.000 đồng với cá nhân, 200.000.000 đồng với tổ chức'],
    cc: 'Điểm b khoản 2 Điều 30 NĐ 169/2026/NĐ-CP',
    gt: 'Đội trưởng (Hải quan cửa khẩu/ngoài cửa khẩu, Thông quan, Kiểm soát hải quan, Phúc tập và KTSTQ…): đến 30 triệu (cá nhân), 60 triệu (tổ chức).' },
  { id: 'xp16', loai: 'chung', q: 'Chi cục trưởng Chi cục Hải quan khu vực được phạt tiền tối đa bao nhiêu?',
    a: ['50.000.000 đồng với cá nhân, 100.000.000 đồng với tổ chức', '30.000.000 đồng với cá nhân, 60.000.000 đồng với tổ chức', '100.000.000 đồng với cá nhân, 200.000.000 đồng với tổ chức', '25.000.000 đồng với cá nhân, 50.000.000 đồng với tổ chức'],
    cc: 'Điểm b khoản 3 Điều 30 NĐ 169/2026/NĐ-CP',
    gt: 'Chi cục trưởng Chi cục Hải quan khu vực (và Chi cục trưởng Chi cục Điều tra chống buôn lậu, Chi cục KTSTQ): đến 50 triệu (cá nhân), 100 triệu (tổ chức); tịch thu tang vật.' },
  { id: 'xp17', loai: 'chung', q: 'Nghị định 169/2026/NĐ-CP về xử phạt VPHC trong lĩnh vực hải quan có hiệu lực từ ngày nào và thay thế văn bản nào?',
    a: ['01/7/2026, thay Nghị định 128/2020/NĐ-CP', '01/01/2026, thay Nghị định 128/2020/NĐ-CP', '01/7/2026, thay Nghị định 08/2015/NĐ-CP', '15/8/2026, thay Nghị định 102/2021/NĐ-CP'],
    cc: 'Điều 38 NĐ 169/2026/NĐ-CP',
    gt: 'Hiệu lực từ 01/7/2026; NĐ 128/2020/NĐ-CP và Điều 2 NĐ 102/2021/NĐ-CP hết hiệu lực.' },

  // ---------- Luật Hải quan — kiểm soát trên biển ----------
  { id: 'lhq1', loai: 'chung', q: 'Có căn cứ xác định tàu chở hàng buôn lậu đang chạy từ địa bàn hoạt động hải quan ra ngoài địa bàn. Cơ quan hải quan làm gì?',
    a: ['Tiếp tục truy đuổi, thông báo công an, biên phòng, cảnh sát biển, quản lý thị trường phối hợp', 'Dừng lại vì đã ra ngoài địa bàn hoạt động hải quan', 'Chỉ ghi nhận, báo cáo cấp trên sau', 'Bàn giao ngay cho Ủy ban nhân dân cấp xã'],
    cc: 'Khoản 1 Điều 88 Luật Hải quan 54/2014/QH13',
    gt: 'Cơ quan hải quan tiếp tục truy đuổi, thông báo các lực lượng trên địa bàn để phối hợp và áp dụng biện pháp ngăn chặn theo quy định.' },
  { id: 'lhq2', loai: 'chung', q: 'Cơ quan hải quan thực hiện, phối hợp thực hiện tuần tra, kiểm soát chống buôn lậu ở những vùng biển nào?',
    a: ['Nội thuỷ, lãnh hải, vùng tiếp giáp lãnh hải', 'Chỉ trong vùng nước cảng biển', 'Vùng đặc quyền kinh tế và thềm lục địa', 'Mọi vùng biển quốc tế'],
    cc: 'Khoản 4 Điều 88 Luật Hải quan 54/2014/QH13',
    gt: 'Tại vùng nội thuỷ, lãnh hải, vùng tiếp giáp lãnh hải, hải quan tuần tra, kiểm soát; áp dụng biện pháp ngăn chặn, xử lý vi phạm theo thẩm quyền trong nội thuỷ, lãnh hải phù hợp Luật Biển Việt Nam.' },
  { id: 'lhq3', loai: 'chung', q: 'Việc dừng, truy đuổi phương tiện vận tải NƯỚC NGOÀI đang đi trong vùng biển Việt Nam thực hiện theo luật nào?',
    a: ['Luật Biển Việt Nam', 'Luật Hải quan', 'Bộ luật Hàng hải Việt Nam', 'Luật Xử lý vi phạm hành chính'],
    cc: 'Khoản 1 Điều 88 Luật Hải quan 54/2014/QH13',
    gt: 'Luật Hải quan dẫn chiếu: việc dừng, truy đuổi phương tiện vận tải nước ngoài trong vùng biển Việt Nam thực hiện theo Luật Biển Việt Nam.' },
];

const KEY = 'tuantravinh.cauhoi';
/**
 * Lấy một câu chưa hỏi gần đây (nhớ trên máy, hỏi hết vòng mới lặp), ưu tiên câu hợp loại tàu; đáp án đã trộn.
 * @param {'go'|'hang'|'toc'} kind loại tàu đang kiểm tra
 * @returns {{id:string, q:string, opts:string[], dung:number, cc:string, gt:string}}
 */
export function layCauHoi(kind) {
  let da = []; try { da = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { /* chế độ riêng tư */ }
  let pool = CAU_HOI.filter(c => !da.includes(c.id) && (kind === 'hang' || c.loai === 'chung'));
  if (!pool.length) pool = CAU_HOI.filter(c => !da.includes(c.id));
  if (!pool.length) { da = []; pool = CAU_HOI.slice(); }
  const c = pool[Math.floor(Math.random() * pool.length)];
  da.push(c.id); try { localStorage.setItem(KEY, JSON.stringify(da)); } catch { /* bỏ qua */ }
  const ord = c.a.map((t, i) => ({ t, i, r: Math.random() })).sort((x, y) => x.r - y.r);
  return { id: c.id, q: c.q, opts: ord.map(o => o.t), dung: ord.findIndex(o => o.i === 0), cc: c.cc, gt: c.gt };
}
