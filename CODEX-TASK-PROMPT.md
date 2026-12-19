# PROMPT GIAO VIỆC CHO CODEX — BLUEGUARD MOBILE (25 MÀN HÌNH PHẦN 2: S41–S100)

## 1. Bối cảnh & Nhánh Git
- Repo: `https://github.com/khoa-sky/Blueguard-mobile` (`D:\Project Figma\blueguard-mobile`)
- Trước khi làm, tạo và chuyển sang nhánh riêng:
  ```bash
  git checkout main && git pull
  git checkout -b feat/screens-part-2
  ```
- **KHÔNG sửa** các file trong `src/theme/`, `src/components/`, `src/data/`, `app/`, hoặc `src/screens/registryPart1.ts`.
- **CHỈ tạo/sửa** các file màn hình trong 3 thư mục được giao dưới đây và đăng ký toàn bộ 25 màn vào `src/screens/registryPart2.ts`.

## 2. Hệ thống thiết kế bắt buộc (`Ocean Editorial v6.0`)
- Import màu, font, spacing từ `@/theme/tokens` (`COLORS`, `FONTS`, `SPACING`, `RADIUS`).
- Import ảnh thực địa từ `@/data/images` (`IMAGES`) — không hardcode đường dẫn ảnh.
- Import dữ liệu mẫu thống nhất từ `@/data/mockData` (`USER`, `POLLUTION_SPOTS`, `CLEANUP_EVENTS`, `CHALLENGES`, `MONTHLY_WASTE`, `LEADERBOARD`).
- Tái sử dụng tối đa component từ `@/components`: `SafeScreen`, `ScreenHeader`, `PrimaryButton`, `ListRow`, `Toggle`, `HeroPhotoCard`, `StatStrip`, `StepProgress`, `BottomNav`.
- Dùng icon từ `lucide-react-native` (`strokeWidth={1.65}`, màu mặc định `COLORS.iconSlate`).
- 100% chữ **Tiếng Việt**, thiết kế tối giản, không dùng màu neon, không bọc thẻ thừa.
- Điều hướng giữa các màn bằng `useRouter()` từ `expo-router` (VD: `router.push('/s62')`, `router.replace('/s21')`).

## 3. Danh sách 25 màn hình Codex phụ trách

### Cụm A — `src/screens/group3_report/` (5 màn: S41, S43, S48, S49, S50)
1. `S41Screen.tsx` (`s41` — Xem lại báo cáo): `ScreenHeader("Bước 5 / 5", rightLabel="Lưu nháp" -> /s50)`, `StepProgress(5, 5)`, tiêu đề `"Xem lại báo cáo"`, `HeroPhotoCard(IMAGES.pollutionBottles, chip="Sửa ảnh", title="Bắc Mỹ Khê", subtitle="Chòi cứu hộ số 2 · 2 ảnh")`, 6 hàng `ListRow` giá trị (`Phân loại: Nhựa và lưới cá`, `Ước tính: 2 – 10 kg`, `Vị trí: Bắc Mỹ Khê`, `An toàn: Không có vật sắc nhọn`, `Hiển thị: Ẩn danh`, `Ghi chú: Rác dọc mép triều...`), `PrimaryButton("Gửi báo cáo" -> /s43)`.
2. `S43Screen.tsx` (`s43` — Đã tiếp nhận báo cáo): `ScreenHeader("Đã tiếp nhận", rightLabel="Trang chủ" -> /s21)`, ảnh hiện trường, tiêu đề `"Đã gửi báo cáo #BG-001"`, tóm tắt trạng thái & vị trí, `PrimaryButton("Theo dõi báo cáo" -> /s48)`.
3. `S48Screen.tsx` (`s48` — Chi tiết báo cáo của tôi): `ScreenHeader("Báo cáo BG-001")`, ảnh điểm rác `BG-001`, 3 mốc tiến độ dọc (`Đã gửi 09:41` → `Đã xác minh 10:15` → `Chờ dọn dẹp`), thông tin vị trí, `PrimaryButton("Xem kết quả Trước / Sau" -> /s49)`.
4. `S49Screen.tsx` (`s49` — Kết quả Trước & Sau): `ScreenHeader("Kết quả dọn biển", rightLabel="Bản đồ" -> /s33)`, 2 ảnh đặt cạnh nhau (`Trước`: `IMAGES.pollutionBottles`, `Sau`: `IMAGES.beachClean`), `StatStrip` (`12 kg`, `18 TNV`, `250 m`), ghi chú đội dọn biển, `PrimaryButton("Chia sẻ kết quả" -> /s98)`.
5. `S50Screen.tsx` (`s50` — Bản nháp ngoại tuyến): `ScreenHeader("Bản nháp", rightLabel="Trang chủ" -> /s21)`, banner trạng thái ngoại tuyến (`2 bản nháp chờ gửi`), danh sách 2 bản nháp có ảnh thu nhỏ, `PrimaryButton("Đồng bộ ngay" -> /s43)`.

### Cụm B — `src/screens/group4_community/` (10 màn: S61, S62, S63, S64, S66, S67, S71, S72, S75, S78)
6. `S61Screen.tsx` (`s61` — Khám phá chiến dịch): `ScreenHeader("Dọn biển", showBack={false})`, tiêu đề `"Cuối tuần ở Đà Nẵng"`, `HeroPhotoCard` sự kiện Mỹ Khê (`-> /s62`), danh sách chiến dịch gần bạn (`ListRow` -> `/s62`), `BottomNav active="cleanups"`.
7. `S62Screen.tsx` (`s62` — Chi tiết chiến dịch): `ScreenHeader("Chi tiết chiến dịch", rightLabel="An toàn" -> /s16)`, `HeroPhotoCard` (`Dọn biển Mỹ Khê · Còn 12 chỗ`), thanh tiến độ `28 / 40 người tham gia`, 3 hàng `ListRow` (`Chòi cứu hộ số 2`, `Đã có găng tay và bao tải`, `CLB Bờ Biển Xanh Đà Nẵng`), `PrimaryButton("Đăng ký tham gia" -> /s63)`.
8. `S63Screen.tsx` (`s63` — Đăng ký tham gia): `ScreenHeader("Đăng ký tham gia")`, thẻ tóm tắt sự kiện, thông tin người tham gia (`Alex Nguyễn`), 2 hàng `Toggle` (`Mượn găng tay & bao tải`, `Nhắc lịch trước 1 giờ`), `PrimaryButton("Xác nhận giữ chỗ" -> /s64)`.
9. `S64Screen.tsx` (`s64` — Xác nhận giữ chỗ): `ScreenHeader("Vé của tôi", rightLabel="Trang chủ" -> /s21)`, `HeroPhotoCard` (`Bạn đã có chỗ! · Mã vé MK-1208`), chi tiết giờ & địa điểm, `PrimaryButton("Mở vé QR điểm danh" -> /s66)`.
10. `S66Screen.tsx` (`s66` — Vé QR điểm danh): `ScreenHeader("Vé điểm danh")`, thẻ vé trắng bo `16px` hiển thị tên sự kiện, mã QR lớn rõ nét (`QrCode` icon từ Lucide), mã `MK-1208`, tên `Alex Nguyễn · 1 suất`, `PrimaryButton("Hoàn tất điểm danh" -> /s67)`.
11. `S67Screen.tsx` (`s67` — Điểm danh thành công): `ScreenHeader("Điểm danh")`, trạng thái đã check-in tại Chòi số 2, lịch trình buổi sáng (`08:00 phổ biến`, `08:15 bắt đầu dọn`), `PrimaryButton("Xem thử thách xanh" -> /s71)`.
12. `S71Screen.tsx` (`s71` — Trung tâm thử thách): `ScreenHeader("Thử thách", rightLabel="Xếp hạng" -> /s78)`, tiêu đề `"Tuần lễ không nhựa"`, thẻ tiến độ `2 / 5 hành động` (`-> /s72`), các hàng `ListRow` (`Thể lệ & phần thưởng`, `Người bảo vệ biển`, `Điểm xanh: 140 điểm`), `PrimaryButton("Ghi nhận hôm nay" -> /s75)`.
13. `S72Screen.tsx` (`s72` — Chi tiết thử thách): `ScreenHeader("Chi tiết thử thách")`, ảnh `IMAGES.cleanupSort`, mô tả thử thách 7 ngày giảm nhựa, danh sách 3 hành động hợp lệ, `PrimaryButton("Ghi nhận hành động" -> /s75)`.
14. `S75Screen.tsx` (`s75` — Ghi nhận hành động): `ScreenHeader("Ghi nhận hành động")`, danh sách 4 hành động xanh chọn được bằng state (`Dùng bình cá nhân`, `Từ chối túi nilon`, `Nhặt rác ven bờ`, `Phân loại nhựa`), `PrimaryButton("Xác nhận (+20 điểm)" -> /s78)`.
15. `S78Screen.tsx` (`s78` — Bảng xếp hạng Đà Nẵng): `ScreenHeader("Bảng xếp hạng")`, danh sách `LEADERBOARD` làm nổi bật dòng `Alex Nguyễn (#3 · 12,0 kg)` nền `COLORS.mintSurface`, `PrimaryButton("Xem tác động của tôi" -> /s91)`.

### Cụm C — `src/screens/group5_edu_impact/` (10 màn: S81, S83, S85, S86, S91, S95, S97, S98, S99, S100)
16. `S81Screen.tsx` (`s81` — Thư viện khám phá biển): `ScreenHeader("Khám phá biển")`, `HeroPhotoCard` (`Sự sống ở rạn san hô · 4 phút đọc` -> `/s83`), danh sách `ListRow` (`Học về rạn san hô` -> `/s83`, `Hồ sơ sinh vật biển` -> `/s85`, `Trắc nghiệm kiến thức` -> `/s86`).
17. `S83Screen.tsx` (`s83` — Bài đọc rạn san hô): `ScreenHeader("Bài đọc thực địa")`, ảnh `IMAGES.oceanCover`, tiêu đề `"Sự sống ở rạn san hô"`, 3 đoạn nội dung dễ đọc (`lineHeight: 22`), `PrimaryButton("Làm trắc nghiệm nhanh" -> /s86)`.
18. `S85Screen.tsx` (`s85` — Hồ sơ sinh vật biển): `ScreenHeader("Hồ sơ sinh vật")`, ảnh `IMAGES.oceanSunset`, tên `"Rùa biển xanh (Chelonia mydas)"`, `StatStrip` (`Nguy cấp`, `Rạn san hô`, `Biển Đông`), ghi chú bảo tồn, `PrimaryButton("Về thư viện" -> /s81)`.
19. `S86Screen.tsx` (`s86` — Trắc nghiệm kiến thức): `ScreenHeader("Trắc nghiệm")`, câu hỏi `"Khi bơi gần rạn san hô, cách nào giúp bảo vệ rạn tốt nhất?"`, 3 lựa chọn bấm chọn thật bằng `useState` (đáp án đúng hiển thị `COLORS.mintSoft`), `PrimaryButton("Hoàn thành" -> /s81)`.
20. `S91Screen.tsx` (`s91` — Tổng quan tác động): `ScreenHeader("Tác động của tôi", showBack={false})`, `HeroPhotoCard` (`18 m² bờ biển bạn góp phần làm sạch`), `StatStrip` (`12 kg`, `3 báo cáo`, `2 chiến dịch`), biểu đồ cột 6 tháng `MONTHLY_WASTE` (`COLORS.mutedBar` + `COLORS.deepTeal` cho `Th12`), `ListRow("Xu hướng 6 tháng" -> /s97)`, `ListRow("Huy hiệu & ghi nhận" -> /s95)`, `BottomNav active="impact"`.
21. `S95Screen.tsx` (`s95` — Huy hiệu & ghi nhận): `ScreenHeader("Huy hiệu & ghi nhận")`, huy chương trung tâm `Người bảo vệ biển` (đã đạt), danh sách 3 huy hiệu có thanh tiến độ, `PrimaryButton("Chia sẻ thành tích" -> /s98)`.
22. `S97Screen.tsx` (`s97` — Xu hướng 6 tháng): `ScreenHeader("Xu hướng tác động")`, bộ chọn kỳ (`3 tháng | 6 tháng | Năm` dùng `useState`), biểu đồ 2 màu 6 tháng `MONTHLY_WASTE`, 3 dòng tổng kết, `PrimaryButton("Tạo thẻ chia sẻ" -> /s98)`.
23. `S98Screen.tsx` (`s98` — Chia sẻ thẻ Story): `ScreenHeader("Chia sẻ tác động")`, thẻ ảnh dọc `IMAGES.oceanCover` hiển thị `"Mỹ Khê · 12 kg rác đã được đưa khỏi bờ biển · Alex Nguyễn"`, 3 chip chọn mốc thời gian, `PrimaryButton("Chia sẻ ngay" -> /s91)`.
24. `S99Screen.tsx` (`s99` — Hồ sơ thành viên): `ScreenHeader("Hồ sơ", showBack={false})`, thẻ hồ sơ `Alex Nguyễn · Người bảo vệ biển` với `IMAGES.avatarAlex`, `StatStrip` (`12 kg`, `3 báo cáo`, `2 chiến dịch`), 5 hàng `ListRow` (`Báo cáo của tôi` -> `/s48`, `Huy hiệu & danh hiệu` -> `/s95`, `Thư viện khám phá biển` -> `/s81`, `Tài khoản & quyền riêng tư` -> `/s100`, `Hướng dẫn an toàn` -> `/s16`), `BottomNav active="profile"`.
25. `S100Screen.tsx` (`s100` — Tùy chọn tài khoản): `ScreenHeader("Tùy chọn tài khoản")`, thẻ mint (`COLORS.mintSurface`) chứa `IMAGES.avatarAlex` + `Alex Nguyễn · Mỹ Khê, Đà Nẵng`, 3 hàng `ListRow` có `Toggle` thật (`Báo cáo ẩn danh`, `Điểm rác gần Mỹ Khê`, `Lưu nháp ngoại tuyến`), 2 hàng `ListRow` (`Ngôn ngữ & trợ năng` -> `/s02`, `Dữ liệu báo cáo` -> `/s50`), và `PrimaryButton(label="Đăng xuất", variant="dangerSoft", onPress -> /s01)`.

## 4. Kiểm định trước khi kết thúc
1. Đăng ký đủ 25 màn vào `src/screens/registryPart2.ts`.
2. Chạy `npm.cmd run typecheck` đảm bảo **0 lỗi TypeScript**.
3. Commit sạch và push lên nhánh `feat/screens-part-2`.
