import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Award } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StatStrip, ListRow, BottomNav } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const BARS = [
  { label: 'T8', kg: 1.4 },
  { label: 'T9', kg: 2.1 },
  { label: 'T10', kg: 1.8 },
  { label: 'T11', kg: 2.9 },
  { label: 'T12', kg: 3.8 },
];

export default function S91Screen() {
  const router = useRouter();
  const maxVal = 3.8;

  return (
    <SafeScreen footer={<BottomNav active="impact" />}>
      <ScreenHeader title="Tác động của tôi" showBack={false} />

      <View style={styles.heroCard}>
        <Image source={IMAGES.oceanCover} style={styles.heroImg} />
        <View style={styles.scrim} />
        <View style={styles.heroContent}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>MỸ KHÊ  /  ĐÀ NẴNG</Text>
          </View>
          <View>
            <Text style={styles.heroBig}>18 m²</Text>
            <Text style={styles.heroSub}>bờ biển bạn góp phần làm sạch</Text>
          </View>
        </View>
      </View>

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: '12 kg', label: 'Đã thu gom' },
            { value: '3', label: 'Báo cáo' },
            { value: '2', label: 'Chiến dịch' },
          ]}
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.section}>Nhật ký tháng 12</Text>
        <TouchableOpacity onPress={() => router.push('/s97')} activeOpacity={0.7}>
          <Text style={styles.trendLink}>Xu hướng  →</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.chartCard}>
        <View style={styles.chartRow}>
          <View style={styles.chartLeft}>
            <Text style={styles.chartVal}>3,8 kg</Text>
            <Text style={styles.chartSub}>Rác đã thu gom</Text>
          </View>
          <View style={styles.bars}>
            {BARS.map((item) => {
              const h = Math.max(16, Math.round((item.kg / maxVal) * 76));
              const isCurrent = item.label === 'T12';
              return (
                <View key={item.label} style={styles.barCol}>
                  <View
                    style={[
                      styles.bar,
                      { height: h, backgroundColor: isCurrent ? COLORS.deepTeal : COLORS.mutedBar },
                    ]}
                  />
                  <Text style={[styles.barLabel, isCurrent && styles.barLabelActive]}>
                    {item.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      <View style={styles.links}>
        <ListRow
          title="Người bảo vệ biển"
          subtitle="Xem bộ huy hiệu của bạn"
          leftIcon={<Award size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s95')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    marginTop: 6,
    height: 247,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  heroImg: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(16, 63, 67, 0.38)',
  },
  heroContent: {
    flex: 1,
    padding: 18,
    justifyContent: 'space-between',
  },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(247, 244, 238, 0.92)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  chipText: { fontFamily: FONTS.bodySemiBold, fontSize: 11, color: COLORS.textPrimary },
  heroBig: { fontFamily: FONTS.headingBold, fontSize: 47, color: COLORS.white, lineHeight: 54 },
  heroSub: { fontFamily: FONTS.bodyMedium, fontSize: 16, color: COLORS.white, marginTop: 4 },
  statWrap: { marginTop: 16 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 10,
  },
  section: { fontFamily: FONTS.headingBold, fontSize: 21, color: COLORS.textPrimary },
  trendLink: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.oceanTeal },
  chartCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  chartRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 },
  chartLeft: { justifyContent: 'center', paddingBottom: 14 },
  chartVal: { fontFamily: FONTS.headingBold, fontSize: 28, color: COLORS.textPrimary },
  chartSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  bars: { flex: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 96 },
  barCol: { alignItems: 'center', flex: 1, gap: 6 },
  bar: { width: 18, borderRadius: 6 },
  barLabel: { fontFamily: FONTS.bodyRegular, fontSize: 11, color: COLORS.textSecondary },
  barLabelActive: { fontFamily: FONTS.bodySemiBold, color: COLORS.deepTeal },
  links: { marginTop: 12 },
});
