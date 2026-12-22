# Vấn đề 1.0 — BLUEGUARD trên Expo và Figma

## Cập nhật sau sửa ngày 22/12/2026

Đã sửa mã Expo cho 11 nhóm P1 và 4 nhóm P2. Giữ lại báo cáo gốc phía dưới để tra cứu hành vi trước sửa. Không thay đổi Figma.

| Phạm vi | Kết quả sau sửa |
|---|---|
| P1-01 đến P1-05 | Đồng bộ lựa chọn, màu chữ, công tắc, bộ lọc và ghim. [Ảnh S02 khi chọn English](docs/qa-v1/S02.png). |
| P1-06 đến P1-09 | Chọn nhiều loại rác, chọn một mức khối lượng, gộp nhãn xem lại và chỉ vẽ một nhãn xác nhận. [Ảnh S38](docs/qa-v1/S38.png) và [ảnh S39](docs/qa-v1/S39.png). |
| P1-10 và P1-11 | Khối hướng dẫn S54 dịch chuyển cùng vùng bấm. S97 và S98 đổi màu tab và giữ số cùng đơn vị trên một dòng. |
| P2-01 đến P2-04 | Đã chỉnh công tắc, nhãn ảnh, biểu tượng theo trạng thái và bản dịch tiếng Anh cho các màn chính cùng khung phụ. S51 giữ luồng thêm ảnh, chọn bìa và sửa chú thích theo Figma. Luồng hiện tại không có nút xóa ảnh. |
| R-01 đến R-05 | Giữ nội dung nhập trong phiên, nối vị trí và ghi chú sang S41, chỉnh khung chữ và nhãn điều hướng, xử lý ảnh huy hiệu trên web. Ảnh có thể cần thời gian tải khi mở lần đầu. |

**Đã kiểm tra** — `npm run check`, xuất Expo Web, quét 100 màn ở 390 × 844, thử thêm S02, S38, S39, S41, S54, S97 và S98 ở 360 × 800 và 412 × 915. [Kiểm thử thao tác](scripts/check-ui.py) đã đạt trên Chrome với bản xuất web. Để chạy lại, cài Python Playwright và Chrome, mở Expo Web rồi chạy `python -X utf8 scripts/check-ui.py`. Nếu máy chủ dùng cổng khác 8081, đặt biến môi trường `BLUEGUARD_URL` bằng địa chỉ máy chủ.

**Còn cần xác nhận trên thiết bị** — Expo Go Android, bàn phím, phông chữ hệ thống 125%, TalkBack, thanh trạng thái, lớp bánh răng và thao tác nhấn nhanh khi chạy animation native. Chưa kiểm thử hết 762 sự kiện trên máy thật.

## Báo cáo trước sửa

**Ngày 22/12/2026** · Nhánh `feat/full-100-screens-motion` · HEAD `9f6694c` cùng thay đổi cục bộ sẵn có ở `DesignScreen.tsx` · [Figma High-Fi, trang 2:2](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2-2)

**Kết luận** — Đã tái hiện cả ba trường hợp trong ảnh. Ưu tiên sửa trạng thái chọn và chữ động trước khi tinh chỉnh khoảng cách. Một số màn giống Figma lúc mới mở nhưng sai ngay sau khi người dùng bấm. Chưa nên dùng điểm khớp ảnh tĩnh để nghiệm thu bản Android.

## 1. Ba ảnh người dùng gửi

| Ảnh | Cách tái hiện | Điều quan sát được | Tiêu chí đạt |
|---|---|---|---|
| 1 · S39 | Đang chọn Vừa → Nhiều → Ít → Vừa | Khi chọn hai mức ngoài, cả ba thẻ đều sáng. Chữ trắng của Vừa còn lại và nhãn mới đè lên chữ tối. | Chỉ một thẻ nền #103F43, chữ trắng và mô tả #C9EEE0. Hai thẻ còn lại nền #EAEFE9, chữ tối. S41 hiển thị đúng mức vừa chọn. |
| 2 · S38 | Bỏ Rác nhựa, chọn Kim loại và thủy tinh, sau đó chọn Rác hỗn hợp | Hai dòng đầu giữ nền xanh và dấu tích cũ. Dòng mới chỉ có dấu rất nhỏ. Figma cho phép chọn nhiều, hai dấu tích ban đầu là hợp lệ. | Bốn hàng cùng nền sáng như Figma. Mỗi hàng có đúng một vòng tròn rỗng hoặc một CircleCheck hoàn chỉnh, đồng bộ với S41. |
| 3 · S02 | Chọn English rồi đổi lại Tiếng Việt | “Choose a language” xuống hai dòng. Khung chữ từ y=373 đến 447 giao mô tả bắt đầu y=428 khoảng 19 px. Tiếng Việt vẫn có tích, tích English nhỏ hơn. | Tiêu đề dùng chiều rộng khả dụng hoặc đẩy mô tả xuống theo chiều cao thực. Mỗi lần đổi chỉ có một dấu chọn, cùng kích thước. |

Ảnh Android còn có biểu tượng bánh răng nổi và phần thanh trạng thái khó đọc. Chrome không tái hiện bánh răng. `ScreenSwitcher.tsx` dùng vùng nhấn giữ trong suốt 120 × 44 ở giữa mép trên. Chưa đủ căn cứ quy bánh răng cho ứng dụng. Cần quay lại cùng màn trên máy thật khi tắt các lớp nổi và kiểm tra màu thanh hệ thống riêng.

## 2. Lỗi cần xử lý trước khi trình diễn

**P1** có thể khiến người dùng hiểu sai lựa chọn, mất nội dung hoặc thao tác nhầm. **P2** ảnh hưởng độ rõ, độ nhất quán hoặc phản hồi. **R** là rủi ro từ mã cần thử thêm. Các số tọa độ dưới đây tính theo khung 390 × 844. Mỗi mã liên kết với bảng 100 màn ở cuối tài liệu.

| Mã | Màn | Bằng chứng và nguyên nhân | Hướng sửa và cách nghiệm thu |
|---|---|---|---|
| P1-01 | S02 | Đã thử trên Web và có ảnh Android. Tiêu đề dùng khung 206 × 37 của bản tiếng Việt. Check ở (330,517) luôn hiện dù khung cha đã ẩn. | Cho tiêu đề dùng chiều ngang còn lại. Ràng buộc cả cụm radio và check vào một giá trị ngôn ngữ. Thử đổi qua lại 3 lần. |
| P1-02 | S04, S11 | Ở S04 biến đồng ý `2607:3695` ban đầu tắt nhưng Check vẫn hiện. Bấm chọn gần như không phân biệt được. Ở S11 bỏ thẻ đầu thì nền tròn biến mất, dấu tích vẫn còn. | Chỉ vẽ một icon theo trạng thái của từng ô. Kiểm tra trạng thái chưa đồng ý trước khi đăng ký và 4 sở thích độc lập. |
| P1-03 | S14 | Tắt Tăng độ tương phản. Nền xem trước đổi sang #DCEFE6, chữ “XEM TRƯỚC” và “Dọn biển Mỹ Khê” vẫn trắng. Figma gắn màu cả ba dòng với `4084:103`. | Gắn màu chữ cho cả nhóm, kiểm tra hai chế độ và ba cỡ chữ. Đo lại độ tương phản sau khi đổi. |
| P1-04 | S30 | Ảnh xuất Figma có 5 công tắc, 4 bật và 1 tắt. Expo không thấy cả 5, kể cả sau khi bấm. Các lớp Bật/Tắt màu nền được vẽ sau track và núm. | Tách vùng chạm khỏi lớp nhìn thấy. Thử từng công tắc, Đặt lại, Lưu thay đổi và quay lại S21. |
| P1-05 | S35 → S33 | Tắt Chờ xác minh. S35 vẫn vẽ dấu chọn, còn S33 mất nhãn BG-001 nhưng ghim vẫn còn. Ba CircleCheck ở S35 đều có bản tĩnh trùng vị trí. | Ẩn đồng thời ghim, nhãn và thẻ chi tiết theo cùng biến. Thử 8 tổ hợp bộ lọc và Đặt lại. |
| P1-06 | S38 | Ảnh Figma có nền hàng #FAFAF7. Mã cố định #E0F0E8 cho hai dòng đầu và luôn vẽ CircleCheck. Hai dòng sau dùng mảnh Check 6 × 4. | Dùng một hàng chọn nhiều tái sử dụng. Thử cả 16 tổ hợp, gồm bỏ hết và chọn cả bốn. |
| P1-07 | S39 | Hai lớp chọn ngoài dùng #EAEFE9 thay vì #103F43 của Figma. Lớp cơ sở của Vừa dùng chữ trắng. Trắng trên #EAEFE9 chỉ khoảng 1,17:1. | Dùng một biến mức rác để xác định đồng thời nền, Trash2, tiêu đề và mô tả. Bỏ các mảnh Check chồng lên thùng rác. |
| P1-08 | S41 | Đã chọn thêm Kim loại và Khác ở S38. Bốn chuỗi vẽ cùng y=378, vùng x=266–345 chồng kín. | Kết xuất một danh sách gộp, ví dụ “Nhựa, Lưới +2”, có cách xem đủ. Khi bỏ hết, hiển thị trạng thái trống rõ ràng. Kiểm tra khi quay lại sửa. |
| P1-09 | S44, S45 | Chọn “Đây là điểm khác” hoặc “Đã dọn sạch”. Nút dưới cùng vẽ cả “Chọn một phương án” và nhãn mới ở y=762. Biểu tượng cạnh lựa chọn đầu vẫn dễ gây hiểu nhầm. | Dùng một nhãn nút duy nhất. Phân biệt rõ lựa chọn hiện tại và thử cả hai đáp án trên mỗi màn. |
| P1-10 | S54 | Mở Hóa chất rồi Lưới rối. Phần trống của mục đầu còn nguyên. Ô thứ hai ở y=562–630 che hàng thứ ba. Ô cuối ở y=630–698 che phần Báo điểm từ y=655. | Dùng danh sách tự giãn theo nội dung như bố cục Figma. Đồng bộ vị trí bấm với hàng sau khi mở. Thử mở, đóng, đổi mục và bấm Báo điểm. |
| P1-11 | S97, S98 | Chọn 3 tháng hoặc Năm ở S97, Tháng 12 hoặc Cả năm ở S98. Nền tab chuyển nhưng chữ giữ màu cũ. “8,4 kg”, “3,8 kg”, “24,5 kg” rớt đơn vị xuống mô tả hoặc tên người dùng. | Đọc biến màu từng nhãn. Nới khung số 100 px ở S97 và 163 px ở S98, giữ số và đơn vị cùng dòng. Thử đủ 6 trạng thái. |

## 3. Lỗi hiển thị và rủi ro còn lại

| Mã | Màn | Bằng chứng | Việc cần làm |
|---|---|---|---|
| P2-01 | S17, S73, S100 | Đã tắt công tắc. S17 và S100 còn thanh xám không có núm. S73 còn thanh xanh đặc vì nền bật vẽ sau núm trái. | Dùng chung một công tắc, luôn vẽ nền trước rồi núm. Kiểm tra cả bật và tắt, kể cả mục cuối S17. |
| P2-02 | S51 | Ở trạng thái 2/4, nhãn trắng trên ảnh thứ hai không còn chữ “Ảnh 02”. Sau lớp chữ ở (41,469) có một nền đục tại (30,464) che lại. Hai ảnh bổ sung còn dùng chung vùng (20,454), rộng 350, cao 165. | Vẽ nhãn sau ảnh và nền. Thử thêm đủ 4, đổi ảnh bìa và xóa. Việc hai ảnh bổ sung cùng hiện cần xác minh theo luồng. |
| P2-03 | S21, S33, S35, S38, S39, S50, S51, S54 | Dữ liệu dùng Check cho thành phần của chevron, ghim, thùng rác, tải lên và dấu cộng. Riêng S39/S50/S51 có lần lượt 9/4/2 mảnh rộng hoặc cao bằng 0. S54 có hai ChevronDown cùng (334,388). | Giữ nguyên biểu tượng Lucide hoàn chỉnh và điều kiện của nhóm cha. Kiểm tra sau khi ẩn nội dung S21, xóa hết bản nháp S50, thêm ảnh S51 và mở mục S54. Chưa xác minh mọi trạng thái trống. |
| P2-04 | S02 → S04 | Chọn English → Continue vào màn Tạo tài khoản vẫn bằng tiếng Việt. Đã quan sát trên Web. | Chốt phạm vi bản demo. Nếu cần đổi ngôn ngữ toàn ứng dụng, truyền lựa chọn sang các màn tiếp theo. Đây là khoảng trống trải nghiệm, chưa kết luận Figma có bản dịch đủ 100 màn. |
| R-01 | S03, S04, S13, S29, S32, S35, S40, S52 | 12 ô nhập trên 8 màn. Ngoài hai ô mật khẩu, 10 ô dùng defaultValue nhưng không có hàm ghi thay đổi về dữ liệu mẫu trong nhánh TextInput chung. | Thử sửa tên, từ khóa, địa điểm và ghi chú rồi đi tiếp và quay lại. Đặc biệt đối chiếu S40/S52 với S41. Không yêu cầu máy chủ thật để kiểm tra dữ liệu tạm. |
| R-02 | S21, S33, S61, S91, S99 | Khung “Báo cáo” trong mã 43 × 13, Figma 46 × 14. “Tác động” 49 × 13 so với 52 × 14 trên bốn màn trừ S91. Bộ hiển thị còn nới chiều rộng khi vẽ. | So đường cơ sở và tâm nhãn với icon ở máy thật. Chưa thấy bằng chứng mất chữ. Không sửa hàng loạt bằng cách cộng 3 px. |
| R-03 | Các màn ghi H1 ở bảng dưới | 41 lớp chữ trên 25 màn có khung Figma cao 1 px, trong khi nội dung thật cao một hoặc nhiều dòng. Mã để chiều cao tự nhiên nên có thể vẫn đọc được. | Đo theo dòng chữ thực và khoảng cách với phần tử kế tiếp. Không ép văn bản về 1 px. |
| R-04 | Các màn ghi ẢNH | Một số lần chụp Web còn khoảng trống hoặc mới có lớp phủ. Số ảnh hiện ra tăng khi chờ thêm. Đã đối chiếu đủ 145 lượt ảnh Figma với tham chiếu trong mã, gồm ảnh S01 riêng. | Đo lúc mở lạnh và quay lại sau khi tải xong. Kiểm tra riêng mặt nạ huy hiệu S95, S96, S99. Không kết luận thiếu tệp từ ảnh chụp sớm. |
| R-05 | S03, S13, S52 | Khung “Quên mật khẩu?” trong Figma cao 44 ở y=452, mã vẽ chữ cao 21 ở y=463. S13 và S52 dùng ô nhập cao hơn khung chữ. | Kiểm tra vùng bấm, con trỏ và bàn phím. Khác kích thước khung có thể là chủ đích để căn giữa hoặc hỗ trợ nhập. |

### Các điểm chung của ứng dụng

- **Bố cục và cỡ chữ** — S02–S100 dùng khung cố định, vị trí tuyệt đối và phép co toàn màn trong [DesignScreen.tsx](src/components/DesignScreen.tsx). Chữ có thể xuống dòng nhưng phần dưới không tự dịch theo. S01 có cách tính khác. Kiểm tra thêm 360 × 800, 412 × 915, cỡ chữ hệ thống 100% và 125%, cả điều hướng cử chỉ và ba nút.
- **Trạng thái icon** — Có 58 lớp tên Vector được gán Check trên 11 màn. Một số đúng là dấu tích, số khác là nét con của biểu tượng khác. Không thay tất cả bằng một icon. Đối chiếu điều kiện của nhóm trong Figma trước khi xuất lại.
- **Vùng bấm và trợ năng** — Các vùng nhấn dùng vai trò button chung, chưa biểu đạt đầy đủ checked/selected. Kiểm tra TalkBack trên lựa chọn đơn, lựa chọn nhiều và công tắc. Kiểm tra vùng bấm sau khi mở mục S54.
- **Chuyển động** — Bản làm việc đã có thay đổi ở animatePress từ trước lần rà soát. Chrome không kiểm chứng được lỗi native driver trên Android. Cần nhấn liên tục, giữ rồi hủy và quay lại trên Expo Go.
- **Dữ liệu kiểm thử** — [prototype.json](src/data/prototype.json) chứa giá trị ban đầu và hành động. [prototype.ts](src/data/prototype.ts) giữ trạng thái dùng chung. Cần chạy cả phiên mới và luồng liên tục. Ví dụ S41 nhận lựa chọn từ S38/S39, không được so mọi trạng thái với duy nhất ảnh mặc định.

## 4. Phạm vi và cách đọc bảng

Đã đọc 100 khung hiện hành, 1.503 lớp chữ hiển thị theo cây Figma, 592 lớp mang tên Lucide/Icon và 145 lượt đặt ảnh. Đã chụp 100 tuyến Expo Web bằng Chrome ở 390 × 844, rà soát ảnh tổng hợp, so nội dung và tọa độ bằng dữ liệu lớp, kiểm tra sâu các trạng thái nêu trên. Có dùng ảnh xuất trực tiếp của S30, S38, S39 và ba ảnh Android người dùng gửi. S42 tự chuyển sang S43 nên dùng lần chụp sớm để kiểm tra S42. Không tính hai lớp trước/sau của bảng thao tác S28 là lỗi chồng chữ.

`npm run check` đạt TypeScript và kiểm tra tham chiếu cho 100 màn, 68 ảnh hiện hành, 5 ảnh lưu, 637 sự kiện màn chính và 125 sự kiện ở 30 khung phụ. Không bấm thử toàn bộ 762 sự kiện. Không có thiết bị Android kết nối qua ADB để chạy lại 100 màn. Chưa so từng điểm ảnh của mọi biến thể hoặc kiểm tra iOS. Báo cáo này chỉ ghi nhận, chưa chỉnh sửa mã hoặc thiết kế.

**Cột Chữ** đếm lớp chữ Figma hiển thị, **Ảnh** đếm lượt đặt ảnh, **Sự kiện** đếm khai báo ở màn chính. H1 là R-03, ẢNH là R-04. Dấu “—” nghĩa là chưa phát hiện lỗi riêng ở phạm vi đã quét. Các rủi ro chung vẫn áp dụng. Nhấn tên màn để mở đúng khung.

| Màn Figma | Chữ | Ảnh | Sự kiện | Phát hiện |
|---|---:|---:|---:|---|
| [S01 — Chào mừng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3420) | 7 | 1 | 2 | — |
| [S02 — Chọn ngôn ngữ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3434) | 7 | 1 | 4 | P1-01, P2-04 |
| [S03 — Đăng nhập](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3460) | 15 | 1 | 7 | R-01, R-05 |
| [S04 — Tạo tài khoản](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3491) | 18 | 0 | 8 | P1-02, P2-04, R-01 |
| [S05 — Xác thực OTP](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3528) | 24 | 0 | 15 | — |
| [S06 — Tạo tài khoản thành công](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3577) | 5 | 1 | 2 | — |
| [S07 — Đặt lại mật khẩu](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3588) | 9 | 1 | 4 | ẢNH |
| [S08 — Quyền vị trí](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3607) | 7 | 1 | 3 | — |
| [S09 — Quyền máy ảnh & thư viện](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3629) | 7 | 1 | 3 | ẢNH |
| [S10 — Tùy chọn thông báo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3647) | 10 | 1 | 3 | — |
| [S11 — Chọn quan tâm](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3673) | 10 | 4 | 7 | P1-02, ẢNH |
| [S12 — Chọn bãi biển chính](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3704) | 6 | 2 | 2 | ẢNH |
| [S13 — Thông tin hồ sơ cơ bản](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3723) | 12 | 1 | 3 | R-01, R-05 |
| [S14 — Tùy chọn trợ năng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3749) | 17 | 0 | 8 | P1-03 |
| [S15 — Nguyên tắc cộng đồng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3799) | 15 | 1 | 2 | — |
| [S16 — An toàn ven biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3826) | 12 | 2 | 3 | — |
| [S17 — Cá nhân hóa trang chủ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3853) | 16 | 1 | 7 | P2-01 |
| [S18 — Tóm tắt thiết lập](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3898) | 17 | 2 | 8 | — |
| [S19 — Sẵn sàng bảo vệ đại dương](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3962) | 7 | 1 | 2 | ẢNH |
| [S20 — Hành động đầu tiên](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-3976) | 11 | 3 | 5 | — |
| [S21 — Trang chủ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4004) | 24 | 3 | 16 | P2-03, R-02 |
| [S22 — Ô nhiễm gần bạn](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4075) | 16 | 4 | 8 | — |
| [S23 — Chiến dịch sắp tới](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4124) | 13 | 1 | 5 | — |
| [S24 — Tóm tắt tác động](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4179) | 18 | 1 | 7 | — |
| [S25 — Gợi ý học biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4236) | 13 | 3 | 7 | — |
| [S26 — Thử thách nổi bật](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4272) | 16 | 1 | 7 | — |
| [S27 — Xem nhanh thông báo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4317) | 16 | 3 | 6 | — |
| [S28 — Bảng thao tác nhanh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4359) | 28 | 3 | 6 | ẢNH |
| [S29 — Tìm kiếm trang chủ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4482) | 17 | 4 | 10 | R-01 |
| [S30 — Tùy chỉnh trang chủ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4529) | 16 | 0 | 13 | P1-04 |
| [S31 — Trung tâm thông báo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4665) | 25 | 4 | 9 | — |
| [S32 — Chọn khu vực bãi biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4718) | 13 | 4 | 9 | R-01 |
| [S33 — Bản đồ đại dương](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4767) | 17 | 2 | 16 | P1-05, P2-03, R-02 |
| [S34 — Chi tiết điểm rác](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4832) | 14 | 1 | 6 | — |
| [S35 — Tìm kiếm & Lọc bản đồ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4872) | 20 | 0 | 14 | P1-05, P2-03, R-01 |
| [S36 — Chọn cách báo cáo rác](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-4957) | 13 | 2 | 7 | — |
| [S37 — Chụp ảnh quét AI](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5037) | 6 | 2 | 5 | — |
| [S38 — Phân loại rác AI](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5071) | 16 | 1 | 8 | P1-06, P2-03, ẢNH |
| [S39 — Ước lượng khối lượng & bối cảnh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5185) | 21 | 0 | 10 | P1-07, P2-03 |
| [S40 — Xác nhận vị trí báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5292) | 10 | 1 | 5 | R-01 |
| [S41 — Xem lại báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5362) | 21 | 1 | 10 | P1-08 |
| [S42 — Đang gửi báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5472) | 14 | 1 | 4 | — |
| [S43 — Đã tiếp nhận báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5545) | 13 | 1 | 6 | — |
| [S44 — Kiểm tra báo cáo trùng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5618) | 12 | 1 | 5 | P1-09 |
| [S45 — Mời cộng đồng xác minh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5683) | 14 | 1 | 6 | P1-09 |
| [S46 — Đã gửi xác minh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5757) | 13 | 1 | 5 | — |
| [S47 — Tiến trình xử lý báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5822) | 19 | 1 | 8 | — |
| [S48 — Chi tiết & Theo dõi báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5918) | 14 | 1 | 7 | — |
| [S49 — So sánh Trước / Sau & Chia sẻ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-5996) | 17 | 2 | 3 | ẢNH |
| [S50 — Hàng đợi ngoại tuyến](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6063) | 13 | 3 | 6 | P2-03 |
| [S51 — Ảnh đính kèm báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6142) | 13 | 2 | 10 | P2-02, P2-03 |
| [S52 — Thêm ghi chú báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6222) | 14 | 1 | 4 | R-01, R-05 |
| [S53 — Cài đặt báo cáo ẩn danh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6272) | 15 | 1 | 4 | — |
| [S54 — Hướng dẫn an toàn nguy cơ](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6349) | 13 | 0 | 9 | P1-10, P2-03 |
| [S55 — Lịch sử cập nhật báo cáo](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6485) | 19 | 1 | 8 | — |
| [S56 — Thêm bằng chứng dọn rác](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6591) | 15 | 2 | 8 | — |
| [S57 — Đã gửi bằng chứng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6684) | 13 | 2 | 5 | — |
| [S58 — Xác minh kết quả dọn rác](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6753) | 15 | 2 | 5 | — |
| [S59 — Đã xác minh hoàn tất](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6838) | 13 | 1 | 6 | — |
| [S60 — Cần theo dõi bổ sung](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-6913) | 14 | 2 | 8 | — |
| [S61 — Khám phá chiến dịch](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7000) | 19 | 2 | 8 | R-02, H1 |
| [S62 — Chi tiết chiến dịch](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7043) | 15 | 1 | 5 | H1, ẢNH |
| [S63 — Đăng ký tham gia](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7094) | 16 | 2 | 4 | H1 |
| [S64 — Xác nhận đăng ký](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7145) | 14 | 1 | 7 | H1, ẢNH |
| [S65 — Hủy đăng ký chiến dịch](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7204) | 14 | 1 | 5 | H1 |
| [S66 — Vé QR điểm danh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7252) | 12 | 0 | 3 | H1 |
| [S67 — Hoàn tất điểm danh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7306) | 17 | 1 | 6 | H1 |
| [S68 — Ghi nhận đóng góp](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7347) | 17 | 0 | 3 | H1 |
| [S69 — Đã lưu đóng góp](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7395) | 16 | 1 | 6 | H1 |
| [S70 — Tạo chiến dịch dọn biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7447) | 17 | 1 | 8 | H1 |
| [S71 — Thử thách xanh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7528) | 17 | 1 | 7 | H1 |
| [S72 — Chi tiết thử thách](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7585) | 15 | 1 | 6 | — |
| [S73 — Chọn mục tiêu thử thách](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7642) | 15 | 1 | 4 | P2-01, H1 |
| [S74 — Đã tham gia thử thách](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7689) | 12 | 1 | 5 | H1 |
| [S75 — Ghi nhận hành động hôm nay](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7726) | 14 | 0 | 5 | H1 |
| [S76 — Đã ghi nhận điểm xanh](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7776) | 15 | 1 | 6 | H1 |
| [S77 — Chi tiết huy hiệu](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7824) | 13 | 2 | 6 | H1 |
| [S78 — Bảng xếp hạng cộng đồng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7880) | 26 | 1 | 3 | H1 |
| [S79 — Lịch sử điểm & phần thưởng](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7926) | 21 | 2 | 8 | — |
| [S80 — An toàn tình nguyện viên](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-7994) | 17 | 1 | 5 | H1, ẢNH |
| [S81 — Thư viện học biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8037) | 18 | 3 | 11 | — |
| [S82 — Chuyên đề học biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8085) | 17 | 1 | 5 | H1 |
| [S83 — Chi tiết bài đọc](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8125) | 10 | 2 | 4 | H1 |
| [S84 — Bài học hướng dẫn](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8150) | 15 | 1 | 2 | H1 |
| [S85 — Hồ sơ sinh vật biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8182) | 10 | 1 | 3 | H1 |
| [S86 — Trắc nghiệm kiến thức](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8202) | 14 | 1 | 7 | — |
| [S87 — Kết quả trắc nghiệm](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8230) | 13 | 1 | 5 | H1 |
| [S88 — Bài học đã lưu](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8270) | 13 | 3 | 5 | H1 |
| [S89 — Sổ tay sinh vật biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8305) | 15 | 4 | 8 | H1 |
| [S90 — Tổng kết hành động học biển](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8344) | 14 | 1 | 6 | — |
| [S91 — Tổng quan tác động](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8394) | 27 | 1 | 12 | R-02 |
| [S92 — Chi tiết báo cáo của tôi](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8452) | 16 | 4 | 7 | — |
| [S93 — Chi tiết chiến dịch của tôi](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8495) | 14 | 1 | 5 | ẢNH |
| [S94 — Chi tiết rác đã thu gom](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8535) | 18 | 0 | 4 | — |
| [S95 — Huy hiệu và ghi nhận](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8583) | 17 | 2 | 6 | ẢNH |
| [S96 — Chứng nhận tình nguyện](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8730) | 17 | 1 | 3 | ẢNH |
| [S97 — Xu hướng tác động](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8818) | 22 | 0 | 8 | P1-11 |
| [S98 — Thẻ chia sẻ tác động](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8907) | 15 | 1 | 5 | P1-11 |
| [S99 — Hồ sơ & Cài đặt](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-8942) | 21 | 3 | 14 | R-02, ẢNH |
| [S100 — Tùy chọn tài khoản & Quyền riêng tư](https://www.figma.com/design/mlFNOKWiYUmP1ZccLLCU7T/BLUEGUARD--Backup-?node-id=2590-9072) | 17 | 1 | 8 | P2-01 |

## 5. Thứ tự sửa và kiểm tra lại

1. Sửa cách kế thừa trạng thái của nhóm và thứ tự vẽ. Chạy lại S02, S04, S11, S30, S35 → S33 và S38 → S39 → S41 trước.
2. Sửa chữ động và bố cục tự giãn ở S14, S44, S45, S54, S97 và S98. Chụp từng trạng thái sau thao tác, không chỉ chụp lúc mới vào.
3. Kiểm tra công tắc, ảnh đính kèm và các lớp icon còn lại. Đối chiếu ảnh sau khi tải xong. Thử lưu, quay lại, mở lại từ phiên mới.
4. Chạy lại 100 màn trên Expo Go. Với mỗi lỗi, lưu ảnh trước và sau cùng thiết bị, cỡ chữ và dữ liệu. Chỉ đóng lỗi khi đạt tiêu chí ở bảng trên và màn kế tiếp nhận đúng giá trị.
