# BLUEGUARD Mobile — React Native (Expo + TypeScript)

Ứng dụng di động **BLUEGUARD** (*SDG 14 · Life Below Water*) triển khai giao diện **50 màn hình Mobile** khớp hệ thống thiết kế **Ocean Editorial v6.0** từ Figma (`390×844px`, font `Be Vietnam Pro + Inter`, bộ icon `Lucide`).

---

## 1. Cấu trúc thư mục

```text
blueguard-mobile/
├── app/                          # Expo Router (định tuyến màn hình)
│   ├── (tabs)/                   # 5 tab chính: Trang chủ · Dọn rác · Báo cáo · Tác động · Cá nhân
│   ├── onboarding/               # Luồng S01–S20
│   ├── report/                   # Luồng S36–S50
│   ├── community/                # Luồng S61–S78
│   └── impact/                   # Luồng S81–S100
├── src/
│   ├── theme/                    # Design tokens (màu sắc, typography, spacing, radius)
│   ├── components/
│   │   ├── ui/                   # Button, Input, Toggle, ListRow, Chip, StatStrip, HeroCard
│   │   └── layout/               # ScreenHeader, BottomNav, SafeScreen
│   ├── data/                     # Dữ liệu mẫu thống nhất (Alex Nguyễn, Mỹ Khê, BG-001, MK-1208)
│   └── screens/
│       ├── group1_onboarding/    # 10 màn: S01, S02, S03, S04, S05, S08, S11, S12, S16, S20
│       ├── group2_home_map/      # 10 màn: S21, S22, S23, S24, S29, S31, S32, S33, S34, S35
│       ├── group3_report/        # 10 màn: S36, S37, S38, S39, S40, S41, S43, S48, S49, S50
│       ├── group4_community/     # 10 màn: S61, S62, S63, S64, S66, S67, S71, S72, S75, S78
│       └── group5_edu_impact/    # 10 màn: S81, S83, S85, S86, S91, S95, S97, S98, S99, S100
├── assets/
│   ├── images/                   # Ảnh chụp thực địa từ dự án Figma (0% ảnh AI)
│   └── fonts/                    # Font tùy chỉnh (nếu cần bổ sung offline)
├── app.json                      # Cấu hình Expo
├── package.json                  # Danh sách thư viện (Expo Router, Lucide, Google Fonts)
└── tsconfig.json                 # Cấu hình TypeScript & alias @/*
```

---

## 2. Hướng dẫn chạy dự án (Windows / macOS)

```bash
# 1. Cài đặt thư viện
npm install
# (Trên PowerShell nếu bị chặn script, dùng: npm.cmd install)

# 2. Khởi chạy Expo Dev Server (quét mã QR bằng app Expo Go trên iOS/Android)
npx expo start

# Hoặc mở nhanh bản Web trên trình duyệt
npx expo start --web
```

---

## 3. Phân công 50 màn hình theo 5 nhóm

| Nhóm | Thư mục | 10 màn hình phụ trách |
| :--- | :--- | :--- |
| **Nhóm 1** | `src/screens/group1_onboarding/` | `S01, S02, S03, S04, S05, S08, S11, S12, S16, S20` |
| **Nhóm 2** | `src/screens/group2_home_map/` | `S21, S22, S23, S24, S29, S31, S32, S33, S34, S35` |
| **Nhóm 3** | `src/screens/group3_report/` | `S36, S37, S38, S39, S40, S41, S43, S48, S49, S50` |
| **Nhóm 4** | `src/screens/group4_community/` | `S61, S62, S63, S64, S66, S67, S71, S72, S75, S78` |
| **Nhóm 5** | `src/screens/group5_edu_impact/` | `S81, S83, S85, S86, S91, S95, S97, S98, S99, S100` |
