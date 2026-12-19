import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const PERIODS = ['3 tháng', '6 tháng', 'Năm'];

const BARS = [
  { label: 'T7', kg: 1.2 },
  { label: 'T8', kg: 1.4 },
  { label: 'T9', kg: 2.1 },
  { label: 'T10', kg: 1.8 },
  { label: 'T11', kg: 2.9 },
  { label: 'T12', kg: 3.8 },
];

export default function S97Screen() {
  const router = useRouter();
  const [period, setPeriod] = useState('6 tháng');
  const maxVal = 3.8;

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Tạo thẻ chia sẻ" onPress={() => router.push('/s98')} />
        </View>
      }
    >
      <ScreenHeader title="Xu hướng tác động" />

      <View style={styles.segment}>
        {PERIODS.map((p) => {
          const active = period === p;
          return (
            <TouchableOpacity
              key={p}
              style={[styles.segBtn, active && styles.segActive]}
              onPress={() => setPeriod(p)}
              activeOpacity={0.8}
            >
              <Text style={[styles.segText, active && styles.segTextActive]}>{p}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.heroStat}>
        <Text style={styles.bigNum}>12 kg</Text>
        <Text style={styles.bigSub}>rác đã thu gom trong {period.toLowerCase()}</Text>
      </View>

      <View style={styles.chartCard}>
        <View style={styles.bars}>
          {BARS.map((item) => {
            const h = Math.max(18, Math.round((item.kg / maxVal) * 110));
            const isCurrent = item.label === 'T12';
            return (
              <View key={item.label} style={styles.barCol}>
                {isCurrent ? (
                  <Text style={styles.barPeak}>3,8 kg</Text>
                ) : (
                  <Text style={styles.barSpacer}> </Text>
                )}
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

      <Text style={styles.highlight}>Tháng 12 thu gom nhiều nhất.</Text>

      <View style={styles.summary}>
        <ListRow title="Báo cáo đã gửi" value="3" showChevron={false} />
        <ListRow title="Chiến dịch tham gia" value="2" showChevron={false} />
        <ListRow title="Rác đã xác minh" value="12 kg" showChevron={false} showDivider={false} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  segment: {
    marginTop: 8,
    flexDirection: 'row',
    backgroundColor: COLORS.stone,
    borderRadius: RADIUS.full,
    padding: 4,
  },
  segBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: RADIUS.full },
  segActive: { backgroundColor: COLORS.deepTeal },
  segText: { fontFamily: FONTS.bodyMedium, fontSize: 13, color: COLORS.textPrimary },
  segTextActive: { color: COLORS.white, fontFamily: FONTS.bodySemiBold },
  heroStat: { marginTop: 18 },
  bigNum: { fontFamily: FONTS.headingBold, fontSize: 41, color: COLORS.textPrimary, lineHeight: 48 },
  bigSub: { fontFamily: FONTS.bodyRegular, fontSize: 15, color: COLORS.textSecondary, marginTop: 4 },
  chartCard: {
    marginTop: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  bars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 154 },
  barCol: { alignItems: 'center', flex: 1, gap: 6 },
  barPeak: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.oceanTeal },
  barSpacer: { fontSize: 12 },
  bar: { width: 24, borderRadius: 6 },
  barLabel: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary },
  barLabelActive: { fontFamily: FONTS.bodySemiBold, color: COLORS.oceanTeal },
  highlight: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  summary: { marginTop: 8 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
