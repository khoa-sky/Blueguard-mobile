import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Award } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const BADGES = [
  { title: 'Người bảo vệ biển', sub: 'Hoàn thành 2 đợt dọn rác đã xác minh', progress: 1, done: true },
  { title: 'Độc giả đại dương', sub: 'Hoàn thành 3 bài học hệ sinh thái (1/3)', progress: 0.33, done: false },
  { title: 'Người giữ bờ biển', sub: 'Hoàn thành 5 đợt dọn rác đã xác minh (2/5)', progress: 0.4, done: false },
];

export default function S95Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Chia sẻ thành tích" onPress={() => router.push('/s98')} />
        </View>
      }
    >
      <ScreenHeader title="Huy hiệu & ghi nhận" />

      <View style={styles.medalCard}>
        <View style={styles.medalCircle}>
          <Award size={36} color={COLORS.deepTeal} />
        </View>
        <Text style={styles.medalTag}>ĐÃ ĐẠT · CẤP 3</Text>
        <Text style={styles.medalTitle}>Người bảo vệ biển</Text>
        <Text style={styles.medalSub}>Ghi nhận 12 kg rác đã thu gom tại Mỹ Khê, Đà Nẵng.</Text>
      </View>

      <Text style={styles.section}>Tiến độ huy hiệu</Text>
      <View style={styles.list}>
        {BADGES.map((b) => (
          <View key={b.title} style={styles.row}>
            <View style={styles.rowTop}>
              <Text style={styles.rowTitle}>{b.title}</Text>
              <Text style={[styles.rowStatus, b.done && styles.rowDone]}>
                {b.done ? 'Đã đạt' : `${Math.round(b.progress * 100)}%`}
              </Text>
            </View>
            <Text style={styles.rowSub}>{b.sub}</Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${Math.round(b.progress * 100)}%` }]} />
            </View>
          </View>
        ))}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  medalCard: {
    marginTop: 8,
    backgroundColor: COLORS.mintSurface,
    borderRadius: RADIUS.hero,
    padding: 22,
    alignItems: 'center',
  },
  medalCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medalTag: { fontFamily: FONTS.bodySemiBold, fontSize: 11, color: COLORS.oceanTeal, marginTop: 12, letterSpacing: 0.8 },
  medalTitle: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary, marginTop: 4 },
  medalSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, textAlign: 'center', marginTop: 4 },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 22, marginBottom: 10 },
  list: { gap: 10 },
  row: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 14.5, color: COLORS.textPrimary },
  rowStatus: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.textMuted },
  rowDone: { color: COLORS.success },
  rowSub: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textSecondary, marginTop: 3 },
  track: { height: 6, borderRadius: RADIUS.full, backgroundColor: COLORS.mutedBar, marginTop: 10, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: COLORS.oceanTeal, borderRadius: RADIUS.full },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
