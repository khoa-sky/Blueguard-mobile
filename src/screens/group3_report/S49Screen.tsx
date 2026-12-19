import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, StatStrip, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S49Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Chia sẻ kết quả" onPress={() => router.push('/s98')} />
        </View>
      }
    >
      <ScreenHeader
        title="Kết quả dọn biển"
        rightLabel="Bản đồ"
        onRightPress={() => router.push('/s33')}
      />

      <Text style={styles.title}>Bắc Mỹ Khê</Text>
      <Text style={styles.sub}>BG-001    ·    3 người xác minh đã sạch</Text>

      <View style={styles.compareRow}>
        <View style={styles.compareCard}>
          <Image source={IMAGES.pollutionBottles} style={styles.compareImg} />
          <View style={styles.tag}>
            <Text style={styles.tagText}>Trước</Text>
          </View>
        </View>
        <View style={styles.compareCard}>
          <Image source={IMAGES.beachClean} style={styles.compareImg} />
          <View style={styles.tag}>
            <Text style={styles.tagText}>Sau</Text>
          </View>
        </View>
      </View>

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: '12 kg', label: 'Rác đã thu gom' },
            { value: '18', label: 'Tình nguyện viên' },
            { value: '250 m', label: 'Bờ biển đã dọn' },
          ]}
        />
      </View>

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Ghi chú của đội dọn biển</Text>
        <Text style={styles.noteBody}>
          Đã thu gom chai nhựa và lưới đánh cá dọc bờ biển, gần chòi cứu hộ số 2.
        </Text>
      </View>

      <Text style={styles.shareHint}>Công khai ảnh và tên bãi biển</Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FONTS.headingBold, fontSize: 27, color: COLORS.textPrimary, marginTop: 6 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  compareRow: { flexDirection: 'row', gap: 10, marginTop: 18 },
  compareCard: { flex: 1, height: 210, borderRadius: RADIUS.card, overflow: 'hidden', position: 'relative' },
  compareImg: { width: '100%', height: '100%' },
  tag: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  tagText: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.textPrimary },
  statWrap: { marginTop: 20 },
  noteCard: {
    marginTop: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  noteTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 18, color: COLORS.textPrimary },
  noteBody: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 8, lineHeight: 21 },
  shareHint: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 16,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
