import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar, MapPin, UserMinus } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S64Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Mở vé QR điểm danh" onPress={() => router.push('/s66')} />
        </View>
      }
    >
      <ScreenHeader
        title="Vé của tôi"
        rightLabel="Trang chủ"
        onRightPress={() => router.replace('/s21')}
      />

      <HeroPhotoCard
        image={IMAGES.beachClean}
        chipLabel="Mã vé  MK-1208"
        title="Bạn đã có chỗ!"
        subtitle="Hẹn Alex lúc 07:30  ·  Ngày 21/12"
        height={236}
      />

      <View style={styles.info}>
        <ListRow
          title="Dọn biển Mỹ Khê"
          subtitle="08:00 – 10:00  ·  1 tình nguyện viên"
          leftIcon={<Calendar size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s62')}
        />
        <ListRow
          title="Chòi cứu hộ số 2"
          subtitle="Xem bản đồ điểm tập trung"
          leftIcon={<MapPin size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s33')}
        />
        <ListRow
          title="Bạn không thể tham gia?"
          subtitle="Nhường suất cho người đang chờ"
          leftIcon={<UserMinus size={19} color={COLORS.iconSlate} />}
          onPress={() => router.replace('/s61')}
          showDivider={false}
        />
      </View>

      <Text style={styles.hint}>Xuất trình vé QR để nhận dụng cụ tại điểm hẹn.</Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  info: { marginTop: 16 },
  hint: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 22,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
