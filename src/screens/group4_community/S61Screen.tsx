import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar, Trophy, Users } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, BottomNav } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S61Screen() {
  const router = useRouter();

  return (
    <SafeScreen footer={<BottomNav active="cleanups" />}>
      <ScreenHeader title="Dọn biển" showBack={false} />

      <Text style={styles.title}>Cuối tuần ở Đà Nẵng</Text>
      <Text style={styles.sub}>Tham gia các đợt dọn rác bờ biển cùng cộng đồng địa phương.</Text>

      <View style={styles.heroWrap}>
        <HeroPhotoCard
          image={IMAGES.cleanupTeam}
          chipLabel="Còn 12 chỗ"
          title="Dọn biển Mỹ Khê"
          subtitle="21/12 · 08:00 – 10:00 · Chòi cứu hộ số 2"
          height={210}
          onPress={() => router.push('/s62')}
        />
      </View>

      <Text style={styles.section}>Chiến dịch gần bạn</Text>
      <ListRow
        title="Dọn rác Ghềnh Đá Sơn Trà"
        subtitle="28/12 · 07:30 · Còn 8 chỗ"
        leftIcon={<Calendar size={19} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s62')}
      />
      <ListRow
        title="Thử thách 7 ngày không nhựa"
        subtitle="142 người đang tham gia · 140 điểm"
        leftIcon={<Trophy size={19} color={COLORS.oceanTeal} />}
        onPress={() => router.push('/s71')}
      />
      <ListRow
        title="CLB Bờ Biển Xanh Đà Nẵng"
        subtitle="320 thành viên · Bảng xếp hạng tháng 12"
        leftIcon={<Users size={19} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s75')}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FONTS.headingBold, fontSize: 24, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  heroWrap: { marginTop: 16 },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 22, marginBottom: 4 },
});
