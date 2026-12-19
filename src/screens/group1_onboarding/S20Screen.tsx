import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, Users } from 'lucide-react-native';
import { HeroPhotoCard, ListRow, PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { IMAGES } from '@/data/images';
import { COLORS, FONTS, SPACING } from '@/theme/tokens';

export default function S20Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Vào trang chủ" onPress={() => router.replace('/s21')} />
        </View>
      }
    >
      <ScreenHeader />
      <Text style={styles.h1}>Bạn muốn làm gì hôm nay?</Text>
      <Text style={styles.sub}>Chọn một hoạt động để bắt đầu đóng góp cho đại dương.</Text>

      <HeroPhotoCard
        image={IMAGES.pollutionBottles}
        chipLabel="Bắt đầu tại đây"
        title="Báo điểm rác"
        subtitle="Chụp ảnh và ghi lại vị trí ven bờ."
        height={186}
        onPress={() => router.push('/s36')}
      />

      <View style={styles.links}>
        <ListRow
          title="Tham gia dọn biển"
          subtitle="Tìm chiến dịch cuối tuần gần bạn"
          leftIcon={<Users size={20} color={COLORS.iconSlate} strokeWidth={1.65} />}
          onPress={() => router.push('/s61')}
        />
        <ListRow
          title="Khám phá đại dương"
          subtitle="Tìm hiểu rạn san hô và sinh vật biển"
          leftIcon={<BookOpen size={20} color={COLORS.iconSlate} strokeWidth={1.65} />}
          onPress={() => router.push('/s81')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  h1: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, marginBottom: 20 },
  links: { marginTop: 18 },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});
