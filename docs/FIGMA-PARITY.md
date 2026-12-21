# Blueguard · Kiểm tra High-Fi (100 màn hình)

Bản nguồn hiện triển khai đủ **100/100 màn hình (`S01–S100`)** trên khung `390 × 844` kèm **73 tệp ảnh Figma đã xác minh SHA-1**.
- **50 màn hình cốt lõi (bảng dưới):** đã đối chiếu Pixelmatch trên Expo Web với ảnh chụp Figma (ngưỡng 0,1, bỏ qua khử răng cưa), đạt trung bình **98.19%**.
- **50 màn hình bổ sung (Batch 1–5):** trích xuất paint-order trực tiếp từ Figma Page `2:2` (`2590:xxxx`), xác minh `tsc --noEmit` + `node scripts/check-parity.cjs` (`100 screens, 73 verified image hashes`), khôi phục **82 điều hướng gốc** và đồng bộ chuyển cảnh `fade 200ms` (`DISSOLVE 200ms EASE_OUT`) + `AFTER_TIMEOUT` (`S42 → S43`, 3000ms).

Nhấn giữ giữa mép trên để mở danh mục 100 màn hình.

| Màn | Frame | Ảnh | Icon | Tương đồng |
|---|---|---:|---:|---:|
| S01 — Ocean welcome | 6:5 | 1 | 0 | 98.43% |
| S02 — Choose language | 6:39 | 1 | 2 | 98.9% |
| S03 — Sign in | 6:90 | 1 | 3 | 98.9% |
| S04 — Create account | 6:140 | 0 | 4 | 98.94% |
| S05 — Verify email | 6:193 | 0 | 1 | 99.53% |
| S08 — Location permission explainer | 7:139 | 1 | 2 | 99.34% |
| S11 — Choose interests | 7:258 | 4 | 4 | 97.25% |
| S12 — Choose home beach | 7:321 | 2 | 2 | 99.54% |
| S16 — Safety introduction | 8:328 | 2 | 1 | 98.13% |
| S20 — First action chooser | 8:532 | 3 | 3 | 98.6% |
| S21 — Home dashboard | 19:2225 | 3 | 14 | 97.45% |
| S22 — Nearby pollution | 19:592 | 4 | 6 | 98.57% |
| S23 — Upcoming cleanup | 19:2148 | 1 | 8 | 98.35% |
| S24 — Impact summary | 19:2006 | 1 | 7 | 97.12% |
| S29 — Home search | 19:1586 | 4 | 5 | 97.51% |
| S31 — Notification center | 19:1390 | 4 | 2 | 95.66% |
| S32 — Location selector | 19:1214 | 4 | 7 | 98.23% |
| S33 — Ocean map overview | 19:1302 | 2 | 12 | 98.54% |
| S34 — Pollution spot details | 19:1134 | 1 | 6 | 98.59% |
| S35 — Map search and filters | 19:1033 | 0 | 11 | 98.87% |
| S36 — Report: choose capture method | 19:888 | 2 | 8 | 98.34% |
| S37 — Capture/select photo | 19:839 | 2 | 1 | 99.07% |
| S38 — Select pollution category | 19:946 | 1 | 11 | 98.26% |
| S39 — Estimate amount and context | 19:770 | 0 | 9 | 98.54% |
| S40 — Confirm report location | 19:535 | 1 | 7 | 97.6% |
| S41 — Review report | 26:392 | 1 | 9 | 98.3% |
| S43 — Report received | 26:473 | 1 | 7 | 98.46% |
| S48 — My report detail/tracking | 26:647 | 1 | 7 | 98.13% |
| S49 — Cleanup result and sharing | 26:686 | 2 | 2 | 97.93% |
| S50 — Offline draft queue | 26:724 | 3 | 7 | 97.66% |
| S61 — Volunteer events discovery | 29:661 | 2 | 9 | 97.42% |
| S62 — Event details | 29:695 | 1 | 7 | 96.84% |
| S63 — Event registration | 29:733 | 2 | 7 | 98.01% |
| S64 — Registration confirmed | 29:766 | 1 | 8 | 98.2% |
| S66 — Event check-in | 29:834 | 0 | 3 | 98.81% |
| S67 — Check-in complete | 29:869 | 1 | 5 | 98.03% |
| S71 — Eco challenge hub | 29:1015 | 1 | 8 | 98.18% |
| S72 — Challenge details | 29:1054 | 1 | 10 | 97.94% |
| S75 — Log challenge action | 29:1160 | 0 | 9 | 98.22% |
| S78 — Community leaderboard | 29:1269 | 1 | 3 | 98.07% |
| S81 — Marine education library | 30:921 | 3 | 6 | 97.56% |
| S82 — Education category | 30:961 | 1 | 5 | 98.33% |
| S84 — Guided lesson | 30:1034 | 1 | 2 | 97.47% |
| S86 — Knowledge quiz | 30:1100 | 1 | 2 | 98.32% |
| S91 — My impact overview | 30:1271 | 1 | 10 | 98.09% |
| S95 — Badges and recognition | 30:1429 | 2 | 4 | 98.42% |
| S97 — Impact trends | 30:1499 | 0 | 6 | 98.86% |
| S98 — Share impact card | 30:1534 | 1 | 3 | 98.23% |
| S99 — Profile and settings hub | 30:1568 | 3 | 18 | 97.72% |
| S100 — Account, privacy and preferences | 30:1612 | 1 | 9 | 98.25% |

## Điều hướng thay thế

Các đích bên ngoài 50 màn được nối với màn gần nhất trong dự án hoặc thay bằng thao tác tại chỗ. Trên S24 và S31, phép so chỉ lấy vùng nội dung 390 × 844 bên trong ảnh xuất có viền 394 × 848. Các lựa chọn, bộ lọc và biểu mẫu dùng trạng thái cục bộ.

| Màn | Nút | Đích gốc | Đích trong ứng dụng |
|---|---|---|---|
| S03 | Quên mật khẩu? | 6:279 | s05 |
| S04 | Google | 6:245 | s08 |
| S04 | Apple | 6:245 | s08 |
| S05 | Xác minh | 6:245 | s08 |
| S08 | Cho phép khi dùng ứng dụng | 7:177 | s11 |
| S08 | Để sau | 7:177 | s11 |
| S12 | Chọn Mỹ Khê | 7:372 | s16 |
| S16 | Xem hướng dẫn an toàn đầy đủ | 26:873 | s81 |
| S16 | Đã hiểu | 8:381 | s20 |
| S21 | bell | 19:1815 | s31 |
| S21 | Tùy chỉnh | 19:1493 | s11 |
| S21 | Thao tác nhanh | 19:1690 | s36 |
| S21 | Thử thách | 19:1868 | s71 |
| S22 | Đường Võ Nguyên Giáp | 2304:1538 | s34 |
| S22 | Lối xuống biển số 4 | 2304:1556 | s34 |
| S23 | Dụng cụ được phát tại chỗ | 29:1346 | s16 |
| S24 | 140 điểm thưởng | 29:1307 | s91 |
| S24 | Tuần lễ không nhựa | 19:1868 | s71 |
| S29 | Rùa biển xanh | 30:1067 | s82 |
| S31 | Báo cáo | 30:1314 | Chọn tab báo cáo |
| S31 | Chiến dịch | 30:1351 | Chọn tab chiến dịch |
| S31 | Báo cáo BG-001 | 26:606 | s48 |
| S31 | An toàn khi dọn biển | 26:873 | s16 |
| S33 | BG-002 | 2304:1538 | s34 |
| S33 | BG-003 | 2304:1556 | s34 |
| S34 | 3 người đã xác nhận | 26:606 | s48 |
| S34 | Tổ chức dọn biển tại đây  → | 29:975 | s61 |
| S34 | Tôi cũng thấy điểm rác này | 26:541 | s36 |
| S36 | Giữ khoảng cách với vật sắc nhọn. Xem cách ghi nhận an toàn. | 26:873 | s16 |
| S38 | Có vật sắc nhọn hoặc hóa chất? Xem hướng dẫn an toàn. | 26:873 | s16 |
| S39 | Có vật sắc nhọn | 26:873 | s16 |
| S39 | Hướng dẫn an toàn tại bãi biển | 26:873 | s16 |
| S40 | Gần chòi cứu hộ số 2 | 26:804 | Nhập mốc vị trí |
| S40 | Có một điểm rác cách bạn 45 m. Kiểm tra để tránh gửi trùng. | 26:510 | s34 |
| S41 | Pexels · Ron Lach / 9034663 | 26:760 | s37 |
| S41 | An toàn | 26:873 | s16 |
| S41 | Hiển thị | 26:836 | s100 |
| S41 | Ghi chú | 26:804 | s40 |
| S41 | Gửi báo cáo | 26:440 | s43 |
| S43 | Tiến trình xử lý | 26:606 | s48 |
| S43 | Xem trước bản chia sẻ | 26:1254 | s98 |
| S48 | Pexels · Ron Lach / 9034663 | 26:760 | s37 |
| S48 | Lịch sử cập nhật | 26:908 | s49 |
| S48 | Tình trạng xử lý | 26:606 | s49 |
| S48 | Tất cả báo cáo của tôi | 30:1314 | s49 |
| S49 | Chia sẻ kết quả | 26:1254 | s98 |
| S50 | Quản lý bản nháp | 26:1262 | s41 |
| S50 | Đồng bộ ngay | 26:440 | s43 |
| S61 | + Tạo | 29:975 | s63 |
| S61 | Đề xuất một buổi dọn biển | 29:975 | s63 |
| S62 | An toàn | 29:1346 | s16 |
| S62 | CLB Bờ Biển Xanh Đà Nẵng | 29:1346 | s16 |
| S63 | Quy định an toàn | 29:1346 | s16 |
| S64 | Bạn không thể tham gia? | 29:805 | s61 |
| S67 | 08:00   Hướng dẫn an toàn | 29:1346 | s16 |
| S67 | 10:00   Cân và phân loại rác | 29:902 | s91 |
| S67 | Ghi nhận kết quả dọn biển | 29:902 | s91 |
| S71 | Người bảo vệ biển | 29:1235 | s95 |
| S71 | Điểm xanh của tôi | 29:1307 | s91 |
| S72 | Đặt mục tiêu cho tuần | 29:1095 | s75 |
| S75 | Đã chọn | 29:1198 | Chọn hoạt động |
| S75 | Xác nhận  ·  +20 điểm | 29:1198 | s78 |
| S78 | Alex Nguyễn · Bạn | 29:1307 | s91 |
| S81 | Đã lưu | 30:1170 | s84 |
| S81 | Pexels / 7169286 | 30:997 | s84 |
| S81 | Rùa biển | 30:1067 | s82 |
| S81 | Lưới ma | 26:873 | s16 |
| S81 | An toàn | 29:1346 | s16 |
| S81 | Bộ sưu tập sinh vật | 30:1202 | s82 |
| S81 | Tiếp tục đọc | 30:1170 | s84 |
| S82 | Sự sống ở rạn san hô | 30:997 | s84 |
| S82 | Đọc bài đầu tiên | 30:997 | s84 |
| S84 | Button / Back | 30:997 | s82 |
| S86 | Đã lưu | 30:1170 | s81 |
| S86 | Lựa chọn A | 30:1134 | Chọn đáp án |
| S86 | Kiểm tra đáp án | 30:1134 | Xem kết quả, sau đó S81 hoặc S84 |
| S91 | Đã thu gom | 30:1389 | s97 |
| S91 | Báo cáo | 30:1314 | s48 |
| S91 | Chiến dịch | 30:1351 | s61 |
| S95 | Cá voi lưng gù / Mỹ Khê | 29:1235 | s98 |
| S95 | Người bảo vệ biển | 29:1235 | s98 |
| S97 | Báo cáo đã gửi | 30:1314 | s48 |
| S97 | Chiến dịch tham gia | 30:1351 | s61 |
| S97 | Rác đã xác minh | 30:1389 | s91 |
| S99 | Đã thu gom | 30:1389 | s97 |
| S99 | Báo cáo | 30:1314 | s48 |
| S99 | Chiến dịch | 30:1351 | s61 |
| S99 | Báo cáo của tôi | 30:1314 | s48 |
| S99 | Chứng nhận tình nguyện | 30:1463 | s98 |
| S99 | Hướng dẫn an toàn | 29:1346 | s16 |
| S100 | Báo cáo ẩn danh | 26:836 | Bật hoặc tắt tại chỗ |
| S100 | Ngôn ngữ và trợ năng | 7:416 | s02 |
