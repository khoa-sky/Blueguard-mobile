import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const LEADERS = [
  { rank: '02', name: 'Hải Đăng', area: 'Biển Mỹ Khê', kg: '21 kg', isUser: false },
  { rank: '03', name: 'Thảo Vy', area: 'Bãi Non Nước', kg: '16,4 kg', isUser: false },
  { rank: '04', name: 'Alex Nguyễn · Bạn', area: 'Biển Mỹ Khê', kg: '12 kg', isUser: true },
  { rank: '05', name: 'Quốc Bảo', area: 'Vịnh Đà Nẵng', kg: '9,8 kg', isUser: false },
];

export default function S78Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Xem thử thách tuần này" onPress={() => router.push('/s71')} />
        </View>
      }
    >
      <ScreenHeader title="Bảng xếp hạng" />

      <View style={styles.topRow}>
        <Text style={styles.city}>Đà Nẵng</Text>
        <Text style={styles.month}>Tháng 12 / 2026</Text>
      </View>
      <Text style={styles.sub}>Khối lượng thu gom đã được xác nhận.</Text>

      <View style={styles.leaderHero}>
        <Image source={IMAGES.oceanCover} style={styles.leaderBg} />
        <View style={styles.leaderScrim} />
        <View style={styles.leaderContent}>
          <View style={styles.leaderTop}>
            <Text style={styles.leaderName}>Minh Anh</Text>
            <Text style={styles.leaderKg}>28,5 kg</Text>
          </View>
          <Text style={styles.leaderSub}>Sơn Trà  ·  4 buổi</Text>
        </View>
      </View>

      <View style={styles.list}>
        {LEADERS.map((item) => (
          <View
            key={item.rank}
            style={[styles.row, item.isUser && styles.rowHighlight]}
          >
            <Text style={styles.rank}>{item.rank}</Text>
            <View style={styles.body}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.area}>{item.area}</Text>
            </View>
            <Text style={styles.kg}>{item.kg}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.hint}>Chỉ hiển thị tên công khai và số kg đã xác minh.</Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  city: {
    fontFamily: FONTS.headingBold,
    fontSize: 27,
    color: COLORS.textPrimary,
  },
  month: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 13,
    color: COLORS.oceanTeal,
  },
  sub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 6,
  },
  leaderHero: {
    marginTop: 18,
    height: 112,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  leaderBg: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  leaderScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(16, 63, 67, 0.72)',
  },
  leaderContent: {
    paddingHorizontal: 18,
  },
  leaderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leaderName: {
    fontFamily: FONTS.headingBold,
    fontSize: 19,
    color: COLORS.white,
  },
  leaderKg: {
    fontFamily: FONTS.headingBold,
    fontSize: 19,
    color: COLORS.white,
  },
  leaderSub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.white,
    opacity: 0.9,
    marginTop: 8,
  },
  list: {
    marginTop: 16,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  rowHighlight: {
    backgroundColor: COLORS.mintSoft,
    borderColor: COLORS.oceanTeal,
  },
  rank: {
    fontFamily: FONTS.headingBold,
    fontSize: 16,
    color: COLORS.oceanTeal,
    width: 28,
  },
  body: { flex: 1 },
  name: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  area: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  kg: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  hint: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 20,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
