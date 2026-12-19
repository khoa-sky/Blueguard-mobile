import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Award, Leaf } from 'lucide-react-native';
import { HeroPhotoCard, ListRow, PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { IMAGES } from '@/data/images';
import { MONTHLY_WASTE } from '@/data/mockData';
import { COLORS, FONTS, SPACING } from '@/theme/tokens';

export default function S24Screen() {
  const router = useRouter();
  const maxKg = Math.max(...MONTHLY_WASTE.map((m) => m.kg));

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Mở bảng tác động đầy đủ" onPress={() => router.push('/s91')} />
        </View>
      }
    >
      <ScreenHeader title="Tác động của tôi" />

      <HeroPhotoCard
        image={IMAGES.oceanCover}
        title="12 kg"
        subtitle="rác đã thu gom qua 2 chiến dịch"
        height={204}
      />

      <View style={styles.secRow}>
        <Text style={styles.sec}>Lượng rác thu gom</Text>
        <Pressable onPress={() => router.push('/s97')}>
          <Text style={styles.secLink}>Chi tiết</Text>
        </Pressable>
      </View>

      <View style={styles.chart}>
        {MONTHLY_WASTE.map((m) => (
          <View key={m.month} style={styles.barCol}>
            {m.active && <Text style={styles.barVal}>3,8 kg</Text>}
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

      <View style={{ marginTop: 8 }}>
        <ListRow
          title="140 điểm thưởng"
          subtitle="Lịch sử nhận điểm"
          leftIcon={<Award size={20} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s95')}
        />
        <ListRow
          title="Tuần lễ không nhựa"
          subtitle="Đã làm 2 trong 5 hành động"
          leftIcon={<Leaf size={20} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s91')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  secRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 12,
  },
  sec: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary },
  secLink: { fontFamily: FONTS.headingSemiBold, fontSize: 13, color: COLORS.oceanTeal },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 132,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  barCol: { flex: 1, alignItems: 'center', gap: 6 },
  barVal: { fontFamily: FONTS.headingSemiBold, fontSize: 12, color: COLORS.oceanTeal },
  bar: { width: 26, borderRadius: 6 },
  barLbl: { fontFamily: FONTS.bodyMedium, fontSize: 12, color: COLORS.textSecondary },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});
