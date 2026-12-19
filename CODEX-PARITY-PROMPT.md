# PROMPT GIAO VIỆC CHO CODEX — ĐỒNG BỘ 100% ẢNH GỐC & ICON FIGMA (TỪNG MÀN 1:1)

## 1. Mục tiêu
Chỉnh sửa lại toàn bộ **50 màn hình** trong `D:\Project Figma\blueguard-mobile\src\screens\` sao cho **khớp 100% với bản Figma High-Fi (`05 · Prototype High-Fi`)** về:
- **Ảnh gốc:** Dùng đúng ảnh gốc từ `FIGMA_IMAGES` trong `src/data/images.ts` (đã tải sẵn đủ 20 ảnh gốc từ Figma vào `assets/images/figma/`).
- **Tỉ lệ & vị trí ảnh:** Khóa đúng chiều cao (`h`) / tỉ lệ khung (`w / h`) và `resizeMode="cover"` như thông số trong `figma-assets-and-icons.json`.
- **Icon:** Bổ sung đầy đủ 100% icon Lucide (`lucide-react-native`, `strokeWidth={1.65}`) theo đúng danh sách `icons` trong `figma-assets-and-icons.json` (không được thiếu icon ở bất kỳ nút, thẻ, hàng danh sách hay thanh điều hướng nào).

## 2. Tài nguyên đã chuẩn bị sẵn trong repo
1. `assets/images/figma/fig_<12-char-hash>.jpg|.png` — 20 ảnh gốc tải trực tiếp từ Figma.
2. `src/data/images.ts` — đã export `FIGMA_IMAGES['<12-char-hash>']`.
3. `figma-assets-and-icons.json` — chứa dữ liệu gốc của đủ **50 màn hình**, mỗi màn có:
   - `frameId` trên Figma (`fileKey: mlFNOKWiYUmP1ZccLLCU7T`)
   - `imgs`: danh sách từng ảnh trong màn gồm `{ name, hash, w, h, y }` → tra `FIGMA_IMAGES[hash.slice(0, 12)]` để lấy **đúng 100% ảnh gốc của màn đó**!
   - `icons`: danh sách từng icon trong màn gồm `{ name, w, h, y }`.

## 3. QUY TRÌNH BẮT BUỘC (LÀM XONG MÀN NÀO SO 1:1 MÀN ĐÓ RỒI MỚI QUA MÀN MỚI)
Với **từng màn hình một** (theo thứ tự `S01` → `S100`):
1. Đọc thông số của màn đó trong `figma-assets-and-icons.json`.
2. Nếu có Figma MCP, đối chiếu thêm với ảnh chụp gốc của `frameId` tương ứng trên Figma (`mlFNOKWiYUmP1ZccLLCU7T`).
3. Cập nhật file `SxxScreen.tsx`:
   - Thay toàn bộ ảnh bằng đúng `FIGMA_IMAGES[hash.slice(0, 12)]` và đúng chiều cao `h` / tỉ lệ gốc.
   - Bổ sung đủ toàn bộ icon trong `icons` đúng vị trí `y`, đúng kích thước `w × h` và đúng màu (`COLORS.iconSlate` / `COLORS.deepTeal` / `COLORS.oceanTeal` / `COLORS.white`).
   - Không dùng `StyleSheet.absoluteFillObject` (dùng `position: 'absolute', top: 0, right: 0, bottom: 0, left: 0`).
4. **Tự kiểm tra màn vừa sửa** so với đặc tả Figma (`imgs` đủ số lượng & đúng hash, `icons` đủ số lượng & đúng vị trí, không lỗi TypeScript) → **đạt 100% rồi mới chuyển sang màn tiếp theo**.

## 4. Kiểm định cuối cùng
1. Chạy kiểm tra TypeScript trên `src/` và `app/` đảm bảo **0 lỗi**.
2. Chạy `npx expo export --platform android --output-dir .expo-verify-dist --clear` đảm bảo đóng gói thành công 100% (sau đó xóa thư mục `.expo-verify-dist`).
3. Commit sạch và push lên nhánh `main`.
