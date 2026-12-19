import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Award } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const BADGES = [
  { title: 'Người bảo vệ biển', sub: 'Dọn biển 2 lần', status: 'Đã đạt', progress: 1 },
  { title: 'Độc giả đại dương', sub: 'Đọc 3 bài về hệ sinh thái', status: '2 / 3', progress: 0.67 },
  { title: 'Người giữ bờ biển', sub: 'Dọn biển 5 lần', status: '2 / 5', progress: 0.4 },
];

export default function S95Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Khám phá thử thách" onPress={() => router.push('/s71')} />
        </View>
      }
    >
      <ScreenHeader title="Huy hiệu của tôi" />

      <View style={styles.medalCard}>
        <View style={styles.medalCircle}>
          <Award size={40} color={COLORS.deepTeal} />
        </View>
        <Text style={styles.medalTitle}>Người bảo vệ biển</Text>
        <Text style={styles.medalSub}>Đạt ngày 12/12/2026</Text>
        <TouchableOpacity
          style={styles.medalLink}
          onPress={() => router.push('/s98')}
          activeOpacity={0.7}
        >
          <Text style={styles.medalLinkText}>Xem huy hiệu  →</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.section}>Bộ sưu tập</Text>
        <Text style={styles.sectionMeta}>1 / 3 huy hiệu</Text>
      </View>

      <View style={styles.list}>
        {BADGES.map((b) => (
          <View key={b.title} style={styles.row}>
            <View style={styles.rowTop}>
              <Text style={styles.rowTitle}>{b.title}</Text>
              <Text style={styles.rowStatus}>{b.status}</Text>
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
    padding: 24,
    alignItems: 'center',
  },
  medalCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medalTitle: { fontFamily: FONTS.headingBold, fontSize: 24, color: COLORS.textPrimary, marginTop: 14 },
  medalSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  medalLink: { marginTop: 10, paddingVertical: 4 },
  medalLinkText: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.oceanTeal },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 10,
  },
  section: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary },
  sectionMeta: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.oceanTeal },
  list: { gap: 10 },
  row: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  rowStatus: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.oceanTeal },
  rowSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  track: {
    height: 6,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.mutedBar,
    marginTop: 10,
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: COLORS.oceanTeal, borderRadius: RADIUS.full },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
