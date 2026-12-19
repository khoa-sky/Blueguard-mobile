import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, HeroPhotoCard, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const SCHEDULE = [
  {
    step: '01',
    title: '08:00   Hướng dẫn an toàn',
    subtitle: 'Gặp điều phối viên và nhận dụng cụ.',
  },
  {
    step: '02',
    title: '08:15   Dọn khu Bắc Chòi 2',
    subtitle: 'CLB Bờ Biển Xanh Đà Nẵng phụ trách.',
  },
  {
    step: '03',
    title: '10:00   Cân và phân loại rác',
    subtitle: 'Ghi nhận số giờ và khối lượng thu gom.',
  },
];

export default function S67Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Ghi nhận kết quả dọn biển" onPress={() => router.push('/s91')} />
        </View>
      }
    >
      <ScreenHeader
        title="Điểm danh"
        rightLabel="Chi tiết"
        onRightPress={() => router.push('/s62')}
      />

      <HeroPhotoCard
        image={IMAGES.cleanupSort}
        chipLabel="Mỹ Khê  /  21.12"
        title="Đã điểm danh"
        subtitle="Alex Nguyễn  ·  Nhóm Bắc Chòi 2"
        height={222}
      />

      <Text style={styles.section}>Lịch trình sáng nay</Text>

      <View style={styles.timeline}>
        {SCHEDULE.map((item, idx) => (
          <View
            key={item.step}
            style={[styles.row, idx < SCHEDULE.length - 1 && styles.rowBorder]}
          >
            <Text style={styles.stepNum}>{item.step}</Text>
            <View style={styles.rowBody}>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowSub}>{item.subtitle}</Text>
            </View>
          </View>
        ))}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  section: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 19,
    color: COLORS.textPrimary,
    marginTop: 24,
    marginBottom: 8,
  },
  timeline: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    paddingVertical: 16,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  stepNum: {
    fontFamily: FONTS.headingBold,
    fontSize: 19,
    color: COLORS.oceanTeal,
    width: 28,
  },
  rowBody: { flex: 1 },
  rowTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  rowSub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
