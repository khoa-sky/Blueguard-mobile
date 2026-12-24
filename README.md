# BLUEGUARD Mobile

BLUEGUARD hướng đến việc kết nối cộng đồng trên toàn thế giới để bảo vệ môi trường biển. Người dùng có thể báo điểm rác, theo dõi tiến độ xử lý và đăng ký tham gia các buổi dọn biển.

**Bối cảnh demo** — Nhóm chọn bãi biển Mỹ Khê (Đà Nẵng, Việt Nam) làm ví dụ minh họa các thao tác. Bản Expo triển khai **đầy đủ 100 màn hình** (`S01–S100`) trong bộ thiết kế Figma High-Fi, dùng chuyển cảnh theo từng liên kết Figma và sử dụng dữ liệu mô phỏng.

## Tài liệu và kiểm thử

| Bạn muốn làm gì? | Mở tại đây |
|---|---|
| Cài máy ảo, kiểm tra 100 màn và chạy 18 luồng | [Kiểm thử Android](KIEM-THU-ANDROID.md) |
| Xem tiến độ và việc cần bổ sung | [Hiện trạng dự án](tai-lieu/HIEN-TRANG.md) |
| Xem bản trình diễn và thiết kế | [Video](tai-lieu/video/) · [Phác thảo và đặc tả](tai-lieu/thiet-ke/) |
| Tra kết quả so sánh giao diện web | [Đối chiếu Figma trên web](tai-lieu/DOI-CHIEU-FIGMA-WEB.md) |

## Chạy trên máy cá nhân

Dùng Git, Node.js 24.22.3 và npm 11.19.1 để tái lập môi trường kiểm tra. Không cần tài khoản Figma hoặc khóa API để chạy giao diện.

~~~bash
git clone --branch main https://github.com/khoa-sky/Blueguard-mobile.git
cd Blueguard-mobile
npm ci
npm run web
~~~

Mở địa chỉ Expo in trong terminal. Để so sánh với Figma, đặt khung trình duyệt ở 390 × 844 px. Nhấn giữ giữa mép trên màn hình để mở danh mục 100 màn. Có thể mở trực tiếp các đường dẫn /s21 (trang chủ), /s36 (báo rác) và /s61 (dọn biển) trên cùng địa chỉ.

Chạy npm start để mở Expo và chọn thiết bị tương thích với SDK 58. Trên Windows, nếu PowerShell chặn npm.ps1, dùng npm.cmd thay cho npm.

## Cấu trúc kho

~~~text
app/                 Expo Router, trang đầu và tuyến động [screenId]
src/
  screens/           5 nhóm màn hình và 2 tệp đăng ký tuyến
  components/        Bộ dựng giao diện, menu chuyển màn và thành phần dùng chung
  data/              Dữ liệu mẫu, danh mục màn, bảng ảnh và biểu tượng
  theme/             Màu, phông chữ và khoảng cách
assets/images/       Ảnh cục bộ, gồm bộ ảnh Figma
scripts/             Kiểm tra màn hình và tài nguyên
  android-qa/        Công cụ Android, kịch bản và ảnh Figma tham chiếu
  fixtures/          Dữ liệu Figma dùng khi kiểm tra
tai-lieu/            Hiện trạng, kết quả đối chiếu, tài liệu thiết kế và video
~~~

## Kiểm tra trước khi bàn giao

~~~bash
npm run check
npx expo export --platform web
~~~

Lệnh đầu kiểm tra TypeScript và đối chiếu dữ liệu màn hình, ảnh, biểu tượng, tuyến điều hướng. Lệnh sau xuất bản web vào dist/. Không đưa node_modules, .expo, dist hoặc thông tin đăng nhập vào Git.

Giữ .npmrc và package-lock.json trong kho. Bản Lucide hiện tại khai báo phạm vi React cũ, nên dự án dùng legacy-peer-deps để cài theo tệp khóa.
