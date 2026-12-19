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

      <Text style={styles.title}>Bờ Bắc Mỹ Khê đã sạch</Text>
      <Text style={styles.sub}>Báo cáo #BG-001 · Hoàn thành ngày 21/12</Text>

      <View style={styles.compareRow}>
        <View style={styles.compareCard}>
          <Image source={IMAGES.pollutionBottles} style={styles.compareImg} />
          <View style={styles.tag}>
            <Text style={styles.tagText}>Trước</Text>
          </View>
        </View>
        <View style={styles.compareCard}>
          <Image source={IMAGES.beachClean} style={styles.compareImg} />
          <View style={[styles.tag, styles.tagAfter]}>
            <Text style={[styles.tagText, styles.tagAfterText]}>Sau</Text>
          </View>
        </View>
      </View>

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: '12 kg', label: 'Rác thu gom' },
            { value: '18 TNV', label: 'Tham gia' },
            { value: '250 m', label: 'Bờ biển sạch' },
          ]}
        />
      </View>

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Ghi chú từ CLB Bờ Biển Xanh Đà Nẵng</Text>
        <Text style={styles.noteBody}>
          Toàn bộ rác nhựa và mảnh lưới đánh cá tại Chòi cứu hộ số 2 đã được phân loại và bàn giao cho đơn vị tái chế địa phương.
        </Text>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FONTS.headingBold, fontSize: 22, color: COLORS.textPrimary, marginTop: 6 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  compareRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  compareCard: { flex: 1, height: 190, borderRadius: RADIUS.card, overflow: 'hidden', position: 'relative' },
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
  tagAfter: { backgroundColor: COLORS.deepTeal },
  tagText: { fontFamily: FONTS.bodySemiBold, fontSize: 11, color: COLORS.textPrimary },
  tagAfterText: { color: COLORS.white },
  statWrap: { marginTop: 18 },
  noteCard: {
    marginTop: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  noteTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.textPrimary },
  noteBody: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
