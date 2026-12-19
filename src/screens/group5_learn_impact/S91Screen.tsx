import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TrendingUp, Award } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, StatStrip, ListRow, BottomNav } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';
import { MONTHLY_WASTE } from '@/data/mockData';

export default function S91Screen() {
  const router = useRouter();
  const maxVal = Math.max(...MONTHLY_WASTE.map((m) => m.kg));

  return (
    <SafeScreen footer={<BottomNav active="impact" />}>
      <ScreenHeader title="Tác động của tôi" showBack={false} />

      <HeroPhotoCard
        image={IMAGES.oceanCover}
        chipLabel="Tháng 12 · Mỹ Khê"
        title="18 m² bờ biển bạn góp phần làm sạch"
        subtitle="Alex Nguyễn · Cấp 3 · Người bảo vệ biển"
        height={190}
      />

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: '12 kg', label: 'Rác thu gom' },
            { value: '3', label: 'Báo cáo' },
            { value: '2', label: 'Chiến dịch' },
          ]}
        />
      </View>

      <Text style={styles.section}>Lượng rác thu gom 6 tháng</Text>
      <View style={styles.chartCard}>
        <View style={styles.bars}>
          {MONTHLY_WASTE.map((item) => {
            const h = Math.max(16, Math.round((item.kg / maxVal) * 96));
            const isCurrent = item.month === 'Th12';
            return (
              <View key={item.month} style={styles.barCol}>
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

      <View style={styles.links}>
        <ListRow
          title="Xu hướng 6 tháng"
          subtitle="So sánh khối lượng rác và số chiến dịch"
          leftIcon={<TrendingUp size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s97')}
        />
        <ListRow
          title="Huy hiệu & ghi nhận"
          subtitle="Đã đạt Người bảo vệ biển · 2 huy hiệu tiếp theo"
          leftIcon={<Award size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s95')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  statWrap: { marginTop: 16 },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 20, marginBottom: 10 },
  chartCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  bars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 120 },
  barCol: { alignItems: 'center', flex: 1, gap: 8 },
  bar: { width: 24, borderRadius: 6 },
  barLabel: { fontFamily: FONTS.bodyRegular, fontSize: 11.5, color: COLORS.textMuted },
  barLabelActive: { fontFamily: FONTS.bodySemiBold, color: COLORS.deepTeal },
  links: { marginTop: 14 },
});
