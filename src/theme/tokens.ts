// BLUEGUARD — Ocean Editorial v6.0 Design Tokens (đồng bộ 100% Figma Variables Page 01)

export const COLORS = {
  // Primary & Accent
  deepTeal: '#103F43',     // CTA chính, tiêu đề chính, tab đang chọn
  oceanTeal: '#006E69',    // Link, toggle bật, trạng thái chọn
  iconSlate: '#344B52',    // Nét icon Lucide mặc định

  // Surfaces
  canvas: '#F7F4EE',       // Nền mặc định 100% màn hình
  white: '#FFFFFF',        // Nền thẻ, ô nhập liệu, nút phụ
  mintSurface: '#D7E4DE',  // Thẻ hồ sơ, thẻ nổi bật nhẹ
  mintSoft: '#DAEEE5',     // Chip/badge tone ocean
  softIvory: '#F9F8F2',    // Chip nhãn trên ảnh thật
  stone: '#EFEBE2',        // Nền nút thao tác nhanh, pill phụ
  mutedBar: '#DFD9CE',     // Cột biểu đồ kỳ trước
  toggleOff: '#879C98',    // Nền toggle tắt

  // Borders & Dividers
  border: '#E6E0D5',       // Đường kẻ đáy List Row, viền thẻ
  divider: '#F0ECE3',      // Đường ngăn mảnh trong thẻ
  inputBorder: '#D1E1D9',  // Viền ô nhập liệu mặc định

  // Text
  textPrimary: '#103F43',
  textInk: '#1C2E31',
  textSecondary: '#51696B',
  textMuted: '#858E92',

  // Semantic Status
  success: '#176B65',
  successSoft: '#E0F0E8',
  warning: '#8A431C',
  warningSoft: '#FAE8C9',
  danger: '#A83B36',
  dangerSoft: '#FBE7E1',

  // Dark / Camera
  cameraDark: '#111618',
  cameraBar: '#1B2225',
} as const;

export const FONTS = {
  headingBold: 'BeVietnamPro_700Bold',
  headingSemiBold: 'BeVietnamPro_600SemiBold',
  headingMedium: 'BeVietnamPro_500Medium',
  headingRegular: 'BeVietnamPro_400Regular',
  bodyRegular: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const RADIUS = {
  sm: 8,
  input: 13,
  chip: 14,
  card: 16,
  hero: 18,
  sheet: 24,
  full: 999,
} as const;
