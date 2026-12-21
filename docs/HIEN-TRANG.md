# Hiện trạng BLUEGUARD

BLUEGUARD hướng đến bảo vệ môi trường biển trên toàn thế giới. Nhóm dùng bãi biển Mỹ Khê (Đà Nẵng, Việt Nam) để minh họa cách báo điểm rác, theo dõi xử lý và tham gia dọn biển. Phạm vi triển khai thực tế tại từng quốc gia vẫn cần được kiểm chứng.

Cập nhật ngày 21/12/2026. Phạm vi bàn giao là nguyên mẫu UX/UI và mã nguồn giao diện đầy đủ 100 màn hình (`S01–S100`). Bản clone có thể dùng để xem thiết kế, chạy thử điều hướng 100 màn và kiểm tra tài nguyên. Chưa dùng để tiếp nhận báo cáo môi trường thật.

## Đã hoàn thành

| Hạng mục | Kết quả | Xem trực tiếp |
|---|---|---|
| Phác thảo | Bố cục ban đầu trên giấy | [PDF phác thảo](design/BLUEGUARD-Initial-Sketches.pdf) |
| Khung dây | 30 màn hình | [Video Low-Fi](demo/BLUEGUARD-LowFi-Demo.mp4) |
| Thiết kế chi tiết | 100 màn hình trên Figma | [Video High-Fi](demo/BLUEGUARD-HighFi-Full-Demo.mp4) · [Đặc tả PDF](design/CHI-TIET-THIET-KE-100-MAN-HINH.pdf) |
| Demo điện thoại | Thao tác trên nguyên mẫu Figma | [Video](demo/BLUEGUARD-Mobile-Figma-Demo.mp4) |
| Mã nguồn | 100 màn hình (`S01–S100`) Expo, React Native và TypeScript, chia thành 5 nhóm | [Danh sách màn](../src/screens/) · [Hướng dẫn chạy](../README.md) |
| Nghiên cứu | 31 phản hồi, 18 biểu đồ, 20 sản phẩm đối chiếu | [Khảo sát](https://forms.gle/FJWA3o5mEJrfZzWMA) · [Kết quả trong portfolio](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2365-21) |
| Portfolio | 68 trang, có mục lục, sơ đồ và hai luồng chính | [Page 07](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2364-14) |
| Trình chiếu | 23 trang theo nhận diện DThU | [Bản xem Canva](https://www.canva.com/d/c27gHI3ktCs1RdH) |

Các liên kết Figma và Canva cần Internet và quyền xem tương ứng. PDF đặc tả là tài liệu tham khảo ở giai đoạn trước. Khi có khác biệt, đối chiếu với [Figma High-Fi](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD?node-id=2-2). Các video được lưu trực tiếp trong kho, có thể tải về khi GitHub không phát bản xem trước.

## Phạm vi kiểm chứng

- [Báo cáo đối chiếu](FIGMA-PARITY.md) ghi nhận trung bình 98,19% điểm ảnh khớp trên 50 màn hình cốt lõi ở 390 × 844 px; 50 màn hình bổ sung (`S06–S96`) đã được trích xuất trực tiếp từ Figma Page `2:2` (`2590:xxxx`), đồng bộ 82 điều hướng gốc, chuyển cảnh `fade 200ms`, tự chuyển `S42 → S43` (3000ms) và xác minh `npm run check` (`100 screens, 73 verified image hashes`).
- Lệnh npm run check kiểm tra TypeScript, danh mục màn hình, tài nguyên và tham chiếu điều hướng. Lệnh này không chụp lại màn hình hay tính lại tỷ lệ Pixelmatch.
- Video Figma trên điện thoại minh họa nguyên mẫu. Bản xuất Android trước đây chưa chứng minh đã có APK cài được hoặc ứng dụng chạy ổn trên thiết bị thật.

## Cần bổ sung trước khi nộp

- [ ] Cập nhật 13 khung ảnh còn để sẵn trong portfolio, dùng ảnh được phép công bố.
- [ ] Đối chiếu số liệu thử nghiệm 5 người và thời gian làm nhiệm vụ với phiếu gốc. Tách kết quả này khỏi khảo sát 31 người.
- [ ] Rà lại số phản hồi trên Canva, Figma và lời thuyết trình. Kiểm tra video thuyết trình 5–10 phút có đủ 5 thành viên.
- [ ] Xuất PDF 68 trang từ Page 07 sau khi chốt nội dung. Thử mở liên kết Figma và Canva bằng tài khoản người xem.
- [ ] Chạy bản Expo trên điện thoại thật, kiểm tra font, vùng an toàn, bàn phím và các đường chuyển màn. Ghi rõ máy, hệ điều hành và lỗi gặp phải.

## Nếu phát triển thành ứng dụng vận hành

1. Thay dữ liệu mẫu bằng API, xác thực và lưu trữ ảnh có phân quyền.
2. Kết nối camera, GPS, quản lý quyền và bảo vệ vị trí cá nhân.
3. Thử gửi báo cáo khi mất mạng, đồng bộ lại và chống gửi trùng.
4. Kiểm tra luồng đăng ký, điểm danh QR, thông báo và tiến độ với đơn vị xử lý thật.
5. Nâng thư viện phù hợp React 19, sau đó kiểm tra lại cài đặt trước khi bỏ legacy-peer-deps.
