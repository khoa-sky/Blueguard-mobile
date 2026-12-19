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
          <PrimaryButton label="Xem chi tiết sự kiện" onPress={() => router.push('/s62')} />
        </View>
      }
    >
      <ScreenHeader title="Chiến dịch sắp tới" rightLabel="Tất cả" onRightPress={() => router.push('/s61')} />

      <HeroPhotoCard
        image={IMAGES.cleanupTeam}
        chipLabel={`Còn ${evt.spotsLeft} chỗ`}
        title={evt.title}
        subtitle={evt.date}
        height={208}
        onPress={() => router.push('/s62')}
      />

      <Text style={styles.cap}>{evt.joined} / {evt.capacity} người đã đăng ký</Text>

      <View style={{ marginTop: 8 }}>
        <ListRow
          title={evt.meetingPoint}
          subtitle="Tập trung lúc 07:30 tại điểm hẹn"
          leftIcon={<MapPin size={20} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s33')}
        />
        <ListRow
          title={evt.date}
          subtitle="Thời lượng dự kiến 2 giờ 30 phút"
          leftIcon={<CalendarDays size={20} color={COLORS.iconSlate} />}
          showChevron={false}
        />
        <ListRow
          title={evt.organizer}
          subtitle={evt.gear}
          leftIcon={<ShieldCheck size={20} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s16')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  cap: { fontFamily: FONTS.headingSemiBold, fontSize: 13.5, color: COLORS.oceanTeal, marginTop: 16 },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});
