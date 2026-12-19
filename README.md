# BLUEGUARD Mobile — React Native (Expo + TypeScript)

Ứng dụng di động **BLUEGUARD** (*SDG 14 · Life Below Water*) triển khai giao diện **50 màn hình Mobile** khớp hệ thống thiết kế **Ocean Editorial v6.0** từ Figma (`390×844px`, font `Be Vietnam Pro + Inter`, bộ icon `Lucide`).

---

## 1. Cấu trúc thư mục chuẩn

```text
blueguard-mobile/
├── app/                          # Expo Router (định tuyến & 5 tab chính)
│   └── (tabs)/                   # Trang chủ · Dọn rác · Báo cáo · Tác động · Cá nhân
├── src/
│   ├── theme/                    # Design tokens (màu sắc, typography, spacing, radius)
│   ├── components/               # Thành phần UI dùng chung (Button, Input, Toggle, ListRow, Header)
│   ├── data/                     # Dữ liệu mẫu thống nhất (Alex Nguyễn, Mỹ Khê, BG-001, MK-1208)
│   └── screens/                  # 50 màn hình chia đều 5 nhóm
│       ├── group1_onboarding/    # 10 màn: S01, S02, S03, S04, S05, S08, S11, S12, S16, S20
│       ├── group2_home_map/      # 10 màn: S21, S22, S23, S24, S29, S31, S32, S33, S34, S35
│       ├── group3_report/        # 10 màn: S36, S37, S38, S39, S40, S41, S43, S48, S49, S50
│       ├── group4_community/     # 10 màn: S61, S62, S63, S64, S66, S67, S71, S72, S75, S78
│       └── group5_edu_impact/    # 10 màn: S81, S83, S85, S86, S91, S95, S97, S98, S99, S100
├── assets/
│   └── images/                   # Ảnh chụp thực địa từ Figma (0% ảnh AI)
├── app.json
├── babel.config.js
├── package.json
└── tsconfig.json
```

---

## 2. Hướng dẫn chạy dự án

```bash
# 1. Cài đặt thư viện
npm install
# (Trên PowerShell nếu bị chặn script: npm.cmd install)

# 2. Chạy Expo (quét mã QR bằng app Expo Go trên iOS/Android)
npx expo start

# Hoặc mở bản Web trên trình duyệt
npx expo start --web
```
