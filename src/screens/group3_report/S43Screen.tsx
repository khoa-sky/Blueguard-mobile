import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2, MapPin, Clock } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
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

      <View style={styles.imgWrap}>
        <Image source={IMAGES.pollutionBottles} style={styles.img} />
        <View style={styles.badge}>
          <CheckCircle2 size={15} color={COLORS.success} />
          <Text style={styles.badgeText}>Đã ghi nhận trên bản đồ</Text>
        </View>
      </View>

      <Text style={styles.title}>Đã gửi báo cáo #BG-001</Text>
      <Text style={styles.sub}>
        Cảm ơn bạn đã góp phần bảo vệ bờ biển Đà Nẵng. Đội tình nguyện khu vực Mỹ Khê sẽ xác minh trong 30 phút tới.
      </Text>

      <View style={styles.summary}>
        <ListRow
          title="Vị trí báo cáo"
          subtitle="Bờ Bắc Mỹ Khê · Chòi cứu hộ số 2"
          leftIcon={<MapPin size={19} color={COLORS.iconSlate} />}
          showChevron={false}
        />
        <ListRow
          title="Trạng thái hiện tại"
          subtitle="Chờ xác minh · Dự kiến dọn cuối tuần này"
          leftIcon={<Clock size={19} color={COLORS.oceanTeal} />}
          showChevron={false}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  imgWrap: {
    marginTop: 8,
    height: 200,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  img: { width: '100%', height: '100%' },
  badge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  badgeText: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.success },
  title: { fontFamily: FONTS.headingBold, fontSize: 24, color: COLORS.textPrimary, marginTop: 20 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 8, lineHeight: 21 },
  summary: { marginTop: 18 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
