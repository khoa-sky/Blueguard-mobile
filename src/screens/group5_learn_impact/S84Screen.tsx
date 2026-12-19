import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const STEPS = [
  {
    num: '01',
    title: 'Giữ cơ thể nổi ngang',
    body: 'Nhìn phía dưới và để chân vịt cách xa những nhánh san hô.',
  },
  {
    num: '02',
    title: 'Đừng đứng lên rạn',
    body: 'Khi cần nghỉ, hãy rời khu vực có san hô theo hướng dẫn của nhóm.',
  },
  {
    num: '03',
    title: 'Để sinh vật ở lại biển',
    body: 'Không nhặt san hô hay kéo lưới mắc trong rạn. Báo cho người phụ trách.',
  },
];

export default function S84Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Làm trắc nghiệm" onPress={() => router.push('/s86')} />
        </View>
      }
    >
      <ScreenHeader title="Bài học thực địa" />

      <View style={styles.metaRow}>
        <Text style={styles.partLabel}>Phần 2 / 3</Text>
        <Text style={styles.timeLabel}>4 phút</Text>
      </View>
      <View style={styles.track}>
        <View style={styles.fill} />
      </View>

      <Image source={IMAGES.oceanCover} style={styles.hero} />

      <Text style={styles.title}>Lặn ngắm san hô an toàn</Text>

      <View style={styles.stepList}>
        {STEPS.map((step, idx) => (
          <View
            key={step.num}
            style={[styles.stepRow, idx === STEPS.length - 1 && styles.stepRowLast]}
          >
            <Text style={styles.stepNum}>{step.num}</Text>
            <View style={styles.stepBody}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepText}>{step.body}</Text>
            </View>
          </View>
        ))}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  partLabel: { fontFamily: FONTS.bodySemiBold, fontSize: 14, color: COLORS.oceanTeal },
  timeLabel: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary },
  track: {
    height: 6,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.mutedBar,
    marginTop: 10,
    overflow: 'hidden',
  },
  fill: {
    width: '66%',
    height: '100%',
    backgroundColor: COLORS.oceanTeal,
    borderRadius: RADIUS.full,
  },
  hero: { width: '100%', height: 183, borderRadius: RADIUS.hero, marginTop: 16 },
  title: {
    fontFamily: FONTS.headingBold,
    fontSize: 23,
    color: COLORS.textPrimary,
    marginTop: 18,
    marginBottom: 8,
  },
  stepList: { marginTop: 4 },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  stepRowLast: { borderBottomWidth: 0 },
  stepNum: { fontFamily: FONTS.headingBold, fontSize: 19, color: COLORS.oceanTeal, width: 28 },
  stepBody: { flex: 1 },
  stepTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  stepText: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 19,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
