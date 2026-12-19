import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Award, TrendingUp } from 'lucide-react-native';
import { HeroPhotoCard, ListRow, PrimaryButton, SafeScreen, ScreenHeader, StatStrip } from '@/components';
import { IMAGES } from '@/data/images';
import { MONTHLY_WASTE, USER } from '@/data/mockData';
import { COLORS, FONTS, SPACING } from '@/theme/tokens';

export default function S24Screen() {
  const router = useRouter();
  const maxKg = Math.max(...MONTHLY_WASTE.map((m) => m.kg));

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Xem chi tiết tác động" onPress={() => router.push('/s91')} />
        </View>
      }
    >
      <ScreenHeader title="Tác động của bạn" />

      <HeroPhotoCard
        image={IMAGES.oceanCover}
        chipLabel={USER.rank}
        title={`${USER.stats.wasteKg} rác đã thu gom`}
        subtitle={`Góp phần làm sạch ${USER.stats.cleanArea} bờ biển Mỹ Khê`}
        height={176}
      />

      <StatStrip
        items={[
          { value: String(USER.stats.reports), label: 'Báo cáo' },
          { value: String(USER.stats.cleanups), label: 'Chiến dịch' },
          { value: `${USER.stats.points}`, label: 'Điểm xanh' },
        ]}
      />

      <Text style={styles.sec}>Lượng rác theo tháng</Text>
      <View style={styles.chart}>
        {MONTHLY_WASTE.map((m) => (
          <View key={m.month} style={styles.barCol}>
            <View
              style={[
                styles.bar,
                {
                  height: Math.max(18, Math.round((m.kg / maxKg) * 90)),
                  backgroundColor: m.active ? COLORS.deepTeal : COLORS.mutedBar,
                },
              ]}
            />
            <Text style={styles.barLbl}>{m.month}</Text>
          </View>
        ))}
      </View>

      <ListRow
        title="Huy hiệu & ghi nhận"
        subtitle="Người bảo vệ biển · Cấp 3"
        leftIcon={<Award size={20} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s95')}
      />
      <ListRow
        title="Xu hướng 6 tháng"
        subtitle="Tăng 32% so với tháng trước"
        leftIcon={<TrendingUp size={20} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s97')}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  sec: { fontFamily: FONTS.headingBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 18, marginBottom: 10 },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 118,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  barCol: { flex: 1, alignItems: 'center', gap: 6 },
  bar: { width: 24, borderRadius: 6 },
  barLbl: { fontFamily: FONTS.bodyMedium, fontSize: 11.5, color: COLORS.textSecondary },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});
