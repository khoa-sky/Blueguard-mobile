# BLUEGUARD · Đối chiếu 100 màn hình Expo Web với Figma

Ngày 22/12/2026 · [Figma High-Fi](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2-2) · Nhánh `feat/full-100-screens-motion`

Đã so ảnh **100/100 màn**. Trung bình **98,38%** điểm ảnh nằm trong ngưỡng so sánh. Màn có kết quả thấp nhất đạt **95,10%**. Tỷ lệ này chỉ mô tả ảnh tĩnh ở trạng thái mặc định. Nó không đo mức hoàn thành sản phẩm hoặc độ chính xác của luồng thao tác.

## Cách kiểm tra

- Chụp Expo Web bằng Chrome ở 390 × 844 px, tỷ lệ điểm ảnh 1. Dùng ảnh có sẵn của dự án và chờ tải phông chữ, ảnh trước khi chụp.
- So với ảnh xuất trực tiếp từ Figma bằng Pixelmatch 8, ngưỡng 0,1 và bỏ qua khử răng cưa. Với S24, S25 và S31, ảnh nguồn rộng 393 px. Bỏ 1 px biên trái và 2 px biên phải để lấy vùng 390 px. Không co giãn ảnh.
- Chạy `npm run check` để kiểm tra TypeScript, 73 tệp ảnh theo SHA-1 (68 ảnh đang dùng và 5 ảnh lưu từ bản cũ), tham chiếu biểu tượng và đích điều hướng. Lệnh này không chụp lại ảnh.
- Dữ liệu tương tác gồm 762 sự kiện trên 100 màn chính và 30 khung phụ. Duyệt tất cả nhánh điều kiện từ màn đầu có đường đến đủ 130 khung. Một số đường đi cần đúng trạng thái mới sử dụng được.
- Đã thử trên giao diện web các bước chọn ngôn ngữ, đăng ký, nhập OTP mô phỏng 2345, mở bàn phím khôi phục mật khẩu, chờ 3 giây khi gửi báo cáo và trả lời ba câu trắc nghiệm để xem điểm.

## Phạm vi còn lại

Chưa thử tay toàn bộ nhánh điều kiện hoặc đối chiếu từng khung hình chuyển động. Cần kiểm tra thêm cách hiển thị phông chữ, bo góc, cắt ảnh, bàn phím, vùng an toàn và thao tác quay lại trên Android và iOS thật. Bàn phím mô phỏng dùng vùng chạm, chưa tái hiện đầy đủ phím tắt vật lý của Figma. Dữ liệu tài khoản, GPS, camera, OTP và máy chủ là dữ liệu minh họa.

## Kết quả theo màn

Chọn tên màn để mở đúng khung trong Figma.

| Màn hình | Điểm ảnh khớp trong ngưỡng |
|---|---:|
| [S01 — Chào mừng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3420) | 98,42% |
| [S02 — Chọn ngôn ngữ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3434) | 99,03% |
| [S03 — Đăng nhập](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3460) | 99,17% |
| [S04 — Tạo tài khoản](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3491) | 99,37% |
| [S05 — Xác thực OTP](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3528) | 99,23% |
| [S06 — Tạo tài khoản thành công](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3577) | 99,68% |
| [S07 — Đặt lại mật khẩu](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3588) | 99,17% |
| [S08 — Quyền vị trí](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3607) | 99,54% |
| [S09 — Quyền máy ảnh & thư viện](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3629) | 99,55% |
| [S10 — Tùy chọn thông báo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3647) | 99,26% |
| [S11 — Chọn quan tâm](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3673) | 97,42% |
| [S12 — Chọn bãi biển chính](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3704) | 98,75% |
| [S13 — Thông tin hồ sơ cơ bản](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3723) | 99,05% |
| [S14 — Tùy chọn trợ năng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3749) | 99,18% |
| [S15 — Nguyên tắc cộng đồng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3799) | 98,33% |
| [S16 — An toàn ven biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3826) | 98,58% |
| [S17 — Cá nhân hóa trang chủ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3853) | 98,72% |
| [S18 — Tóm tắt thiết lập](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3898) | 98,52% |
| [S19 — Sẵn sàng bảo vệ đại dương](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3962) | 98,65% |
| [S20 — Hành động đầu tiên](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-3976) | 98,85% |
| [S21 — Trang chủ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4004) | 98,09% |
| [S22 — Ô nhiễm gần bạn](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4075) | 98,92% |
| [S23 — Chiến dịch sắp tới](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4124) | 98,67% |
| [S24 — Tóm tắt tác động](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4179) | 96,91% |
| [S25 — Gợi ý học biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4236) | 95,10% |
| [S26 — Thử thách nổi bật](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4272) | 98,00% |
| [S27 — Xem nhanh thông báo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4317) | 98,45% |
| [S28 — Bảng thao tác nhanh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4359) | 98,62% |
| [S29 — Tìm kiếm trang chủ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4482) | 97,80% |
| [S30 — Tùy chỉnh trang chủ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4529) | 97,32% |
| [S31 — Trung tâm thông báo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4665) | 95,77% |
| [S32 — Chọn khu vực bãi biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4718) | 98,53% |
| [S33 — Bản đồ đại dương](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4767) | 98,68% |
| [S34 — Chi tiết điểm rác](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4832) | 98,91% |
| [S35 — Tìm kiếm & Lọc bản đồ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4872) | 99,16% |
| [S36 — Chọn cách báo cáo rác](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-4957) | 98,68% |
| [S37 — Chụp ảnh quét AI](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5037) | 99,17% |
| [S38 — Phân loại rác AI](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5071) | 98,70% |
| [S39 — Ước lượng khối lượng & bối cảnh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5185) | 98,88% |
| [S40 — Xác nhận vị trí báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5292) | 97,86% |
| [S41 — Xem lại báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5362) | 98,65% |
| [S42 — Đang gửi báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5472) | 97,89% |
| [S43 — Đã tiếp nhận báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5545) | 98,75% |
| [S44 — Kiểm tra báo cáo trùng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5618) | 98,54% |
| [S45 — Mời cộng đồng xác minh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5683) | 97,48% |
| [S46 — Đã gửi xác minh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5757) | 98,59% |
| [S47 — Tiến trình xử lý báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5822) | 98,13% |
| [S48 — Chi tiết & Theo dõi báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5918) | 98,40% |
| [S49 — So sánh Trước / Sau & Chia sẻ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-5996) | 98,30% |
| [S50 — Hàng đợi ngoại tuyến](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6063) | 97,96% |
| [S51 — Ảnh đính kèm báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6142) | 98,83% |
| [S52 — Thêm ghi chú báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6222) | 99,14% |
| [S53 — Cài đặt báo cáo ẩn danh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6272) | 98,25% |
| [S54 — Hướng dẫn an toàn nguy cơ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6349) | 98,12% |
| [S55 — Lịch sử cập nhật báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6485) | 98,08% |
| [S56 — Thêm bằng chứng dọn rác](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6591) | 97,67% |
| [S57 — Đã gửi bằng chứng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6684) | 98,21% |
| [S58 — Xác minh kết quả dọn rác](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6753) | 97,76% |
| [S59 — Đã xác minh hoàn tất](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6838) | 98,41% |
| [S60 — Cần theo dõi bổ sung](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-6913) | 97,68% |
| [S61 — Khám phá chiến dịch](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7000) | 98,03% |
| [S62 — Chi tiết chiến dịch](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7043) | 97,19% |
| [S63 — Đăng ký tham gia](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7094) | 98,50% |
| [S64 — Xác nhận đăng ký](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7145) | 98,52% |
| [S65 — Hủy đăng ký chiến dịch](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7204) | 98,52% |
| [S66 — Vé QR điểm danh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7252) | 99,02% |
| [S67 — Hoàn tất điểm danh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7306) | 98,38% |
| [S68 — Ghi nhận đóng góp](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7347) | 98,56% |
| [S69 — Đã lưu đóng góp](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7395) | 98,49% |
| [S70 — Tạo chiến dịch dọn biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7447) | 97,90% |
| [S71 — Thử thách xanh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7528) | 98,53% |
| [S72 — Chi tiết thử thách](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7585) | 98,36% |
| [S73 — Chọn mục tiêu thử thách](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7642) | 98,37% |
| [S74 — Đã tham gia thử thách](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7689) | 98,55% |
| [S75 — Ghi nhận hành động hôm nay](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7726) | 98,67% |
| [S76 — Đã ghi nhận điểm xanh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7776) | 98,43% |
| [S77 — Chi tiết huy hiệu](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7824) | 98,05% |
| [S78 — Bảng xếp hạng cộng đồng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7880) | 98,41% |
| [S79 — Lịch sử điểm & phần thưởng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7926) | 97,89% |
| [S80 — An toàn tình nguyện viên](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-7994) | 97,62% |
| [S81 — Thư viện học biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8037) | 97,85% |
| [S82 — Chuyên đề học biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8085) | 98,66% |
| [S83 — Chi tiết bài đọc](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8125) | 97,30% |
| [S84 — Bài học hướng dẫn](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8150) | 98,31% |
| [S85 — Hồ sơ sinh vật biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8182) | 97,63% |
| [S86 — Trắc nghiệm kiến thức](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8202) | 98,14% |
| [S87 — Kết quả trắc nghiệm](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8230) | 98,77% |
| [S88 — Bài học đã lưu](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8270) | 97,81% |
| [S89 — Sổ tay sinh vật biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8305) | 97,53% |
| [S90 — Tổng kết hành động học biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8344) | 97,99% |
| [S91 — Tổng quan tác động](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8394) | 98,30% |
| [S92 — Chi tiết báo cáo của tôi](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8452) | 98,60% |
| [S93 — Chi tiết chiến dịch của tôi](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8495) | 98,57% |
| [S94 — Chi tiết rác đã thu gom](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8535) | 99,01% |
| [S95 — Huy hiệu và ghi nhận](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8583) | 98,67% |
| [S96 — Chứng nhận tình nguyện](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8730) | 98,65% |
| [S97 — Xu hướng tác động](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8818) | 99,11% |
| [S98 — Thẻ chia sẻ tác động](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8907) | 98,46% |
| [S99 — Hồ sơ & Cài đặt](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-8942) | 97,95% |
| [S100 — Tùy chọn tài khoản & Quyền riêng tư](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2590-9072) | 98,71% |
