import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Clock, Share2 } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S43Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Theo dõi báo cáo" onPress={() => router.push('/s48')} />
        </View>
      }
    >
      <ScreenHeader
        title="Đã tiếp nhận"
        rightLabel="Trang chủ"
        onRightPress={() => router.replace('/s21')}
      />

      <View style={styles.heroWrap}>
        <HeroPhotoCard
          image={IMAGES.beachClean}
          chipLabel="BG-001"
          title="Đã gửi báo cáo"
          subtitle="Bắc Mỹ Khê   ·   Chòi cứu hộ số 2"
          height={240}
        />
      </View>

      <Text style={styles.title}>Tiếp theo là gì?</Text>
      <Text style={styles.sub}>
        Người ở gần sẽ xác nhận điểm rác. Bạn sẽ nhận thông báo khi có cập nhật.
      </Text>

      <View style={styles.summary}>
        <ListRow
          title="Tiến trình xử lý"
          subtitle="Đã tiếp nhận lúc 08:15"
          leftIcon={<Clock size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s48')}
        />
        <ListRow
          title="Xem trước bản chia sẻ"
          subtitle="Ảnh và vị trí, không kèm tên bạn"
          leftIcon={<Share2 size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s49')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  heroWrap: { marginTop: 8 },
  title: { fontFamily: FONTS.headingBold, fontSize: 22, color: COLORS.textPrimary, marginTop: 22 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 8, lineHeight: 21 },
  summary: { marginTop: 18 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
