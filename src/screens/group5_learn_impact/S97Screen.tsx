import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { MONTHLY_WASTE } from '@/data/mockData';

const PERIODS = ['3 tháng', '6 tháng', 'Năm'];

export default function S97Screen() {
  const router = useRouter();
  const [period, setPeriod] = useState('6 tháng');
  const maxVal = Math.max(...MONTHLY_WASTE.map((m) => m.kg));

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
            >
              <Text style={[styles.segText, active && styles.segTextActive]}>{p}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Khối lượng rác thu gom ({period})</Text>
        <View style={styles.bars}>
          {MONTHLY_WASTE.map((item) => {
            const h = Math.max(18, Math.round((item.kg / maxVal) * 110));
            const isCurrent = item.month === 'Th12';
            return (
              <View key={item.month} style={styles.barCol}>
                <Text style={styles.barVal}>{item.kg} kg</Text>
                <View
                  style={[
                    styles.bar,
                    { height: h, backgroundColor: isCurrent ? COLORS.deepTeal : COLORS.mutedBar },
                  ]}
                />
                <Text style={[styles.barLabel, isCurrent && styles.barLabelActive]}>
                  {item.month}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.summary}>
        <ListRow title="Tổng rác đã xác minh" value="12 kg" showChevron={false} />
        <ListRow title="Tháng cao nhất" value="Th12 · 4,2 kg" showChevron={false} />
        <ListRow title="Khu vực đóng góp chính" value="Biển Mỹ Khê" showChevron={false} showDivider={false} />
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
  segActive: { backgroundColor: COLORS.white },
  segText: { fontFamily: FONTS.bodyMedium, fontSize: 13, color: COLORS.textSecondary },
  segTextActive: { color: COLORS.deepTeal, fontFamily: FONTS.bodySemiBold },
  chartCard: {
    marginTop: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  chartTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 14.5, color: COLORS.textPrimary, marginBottom: 16 },
  bars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 150 },
  barCol: { alignItems: 'center', flex: 1, gap: 6 },
  barVal: { fontFamily: FONTS.bodyMedium, fontSize: 10.5, color: COLORS.textSecondary },
  bar: { width: 24, borderRadius: 6 },
  barLabel: { fontFamily: FONTS.bodyRegular, fontSize: 11.5, color: COLORS.textMuted },
  barLabelActive: { fontFamily: FONTS.bodySemiBold, color: COLORS.deepTeal },
  summary: { marginTop: 16 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
