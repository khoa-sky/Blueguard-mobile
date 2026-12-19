import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CalendarDays, MapPin, ShieldCheck } from 'lucide-react-native';
import { HeroPhotoCard, ListRow, PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { IMAGES } from '@/data/images';
import { CLEANUP_EVENTS } from '@/data/mockData';
import { COLORS, FONTS, SPACING } from '@/theme/tokens';

export default function S23Screen() {
  const router = useRouter();
  const evt = CLEANUP_EVENTS[0];

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Xem chi tiết chiến dịch" onPress={() => router.push('/s62')} />
        </View>
      }
    >
      <ScreenHeader title="Chiến dịch sắp tới" rightLabel="Tham gia" onRightPress={() => router.push('/s62')} />

      <HeroPhotoCard
        image={IMAGES.cleanupTeam}
        chipLabel={`Còn ${evt.spotsLeft} chỗ`}
        title="Dọn biển Mỹ Khê"
        subtitle="21/12 · 08:00 – 10:00"
        height={224}
        onPress={() => router.push('/s62')}
      />

      <Text style={styles.cap}>28 / 40 người đã đăng ký</Text>

      <View style={{ marginTop: 8 }}>
        <ListRow
          title="07:30 tại chòi cứu hộ số 2"
          subtitle="Bãi biển Mỹ Khê, Đà Nẵng"
          leftIcon={<MapPin size={20} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s33')}
        />
        <ListRow
          title="Dụng cụ được phát tại chỗ"
          subtitle="Găng tay, kẹp gắp và túi phân loại"
          leftIcon={<ShieldCheck size={20} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s16')}
        />
        <ListRow
          title="Thông tin chiến dịch"
          subtitle="Xem lịch trình và đơn vị tổ chức"
          leftIcon={<CalendarDays size={20} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s62')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  cap: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 18 },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});
