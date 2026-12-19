import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, History } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, StepProgress, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S48Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Tất cả báo cáo của tôi" onPress={() => router.push('/s49')} />
        </View>
      }
    >
      <ScreenHeader
        title="Báo cáo của tôi"
        rightLabel="Bản đồ"
        onRightPress={() => router.push('/s33')}
      />

      <View style={styles.heroWrap}>
        <HeroPhotoCard
          image={IMAGES.pollutionBottles}
          chipLabel="Đã xác minh"
          title="Rác nhựa và lưới cá"
          subtitle="BG-001   ·   08:15 hôm nay   ·   2 – 10 kg"
          height={230}
        />
      </View>

      <View style={styles.rows}>
        <ListRow
          title="Bắc Mỹ Khê, Đà Nẵng"
          subtitle="Gần chòi cứu hộ số 2"
          leftIcon={<MapPin size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s33')}
        />
        <ListRow
          title="Lịch sử cập nhật"
          subtitle="4 hoạt động đã ghi nhận"
          leftIcon={<History size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s49')}
          showDivider={false}
        />
      </View>

      <View style={styles.progressCard}>
        <View style={styles.progressTop}>
          <Text style={styles.progressTitle}>Đang điều phối đội dọn</Text>
          <Text style={styles.progressStep}>3 / 4</Text>
        </View>
        <View style={styles.barWrap}>
          <StepProgress current={3} total={4} />
        </View>
        <Text style={styles.progressSub}>Đội Sơn Trà đã tiếp nhận lúc 09:45.</Text>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  heroWrap: { marginTop: 8 },
  rows: { marginTop: 14 },
  progressCard: {
    marginTop: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  progressTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 17, color: COLORS.textPrimary },
  progressStep: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.oceanTeal },
  barWrap: { marginTop: 12 },
  progressSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 12 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
