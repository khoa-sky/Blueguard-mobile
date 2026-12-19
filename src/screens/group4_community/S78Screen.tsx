import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar, Users } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, StatStrip, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S78Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Tham gia sự kiện sắp tới" onPress={() => router.push('/s62')} />
        </View>
      }
    >
      <ScreenHeader title="CLB Cộng đồng" />

      <HeroPhotoCard
        image={IMAGES.cleanupTeam}
        chipLabel="Đà Nẵng"
        title="CLB Bờ Biển Xanh Đà Nẵng"
        subtitle="Hoạt động định kỳ mỗi sáng Chủ nhật tại Mỹ Khê & Sơn Trà"
        height={200}
      />

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: '320', label: 'Thành viên' },
            { value: '24', label: 'Chiến dịch' },
            { value: '1,4 tấn', label: 'Rác thu gom' },
          ]}
        />
      </View>

      <Text style={styles.section}>Hoạt động gần đây</Text>
      <ListRow
        title="Dọn biển Mỹ Khê · 21/12"
        subtitle="28 / 40 thành viên đã đăng ký"
        leftIcon={<Calendar size={19} color={COLORS.oceanTeal} />}
        onPress={() => router.push('/s62')}
      />
      <ListRow
        title="Nhóm tình nguyện Bắc Mỹ Khê"
        subtitle="18 thành viên hoạt động tuần này"
        leftIcon={<Users size={19} color={COLORS.iconSlate} />}
        showChevron={false}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  statWrap: { marginTop: 18 },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 22, marginBottom: 4 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
