import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, Briefcase, ShieldCheck } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S62Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Đăng ký tham gia" onPress={() => router.push('/s63')} />
        </View>
      }
    >
      <ScreenHeader
        title="Chi tiết chiến dịch"
        rightLabel="An toàn"
        onRightPress={() => router.push('/s16')}
      />

      <HeroPhotoCard
        image={IMAGES.cleanupTeam}
        chipLabel="Còn 12 chỗ"
        title="Dọn biển Mỹ Khê"
        subtitle="21/12  ·  08:00 – 10:00  ·  Đà Nẵng"
        height={217}
      />

      <View style={styles.progressWrap}>
        <Text style={styles.progressText}>28 / 40 người tham gia</Text>
        <View style={styles.track}>
          <View style={[styles.fill, { width: '70%' }]} />
        </View>
      </View>

      <View style={styles.list}>
        <ListRow
          title="Chòi cứu hộ số 2, Mỹ Khê"
          subtitle="Tập trung lúc 07:30 tại điểm hẹn"
          leftIcon={<MapPin size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s33')}
        />
        <ListRow
          title="Đã có găng tay và bao tải"
          subtitle="Mang bình nước và giày kín mũi"
          leftIcon={<Briefcase size={19} color={COLORS.iconSlate} />}
          showChevron={false}
        />
        <ListRow
          title="CLB Bờ Biển Xanh Đà Nẵng"
          subtitle="Xem hướng dẫn an toàn"
          leftIcon={<ShieldCheck size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s16')}
          showDivider={false}
        />
      </View>

      <Text style={styles.hint}>Bạn sẽ nhận vé QR ngay sau khi đăng ký.</Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  progressWrap: { marginTop: 18 },
  progressText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  track: {
    height: 7,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.mutedBar,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: COLORS.oceanTeal,
    borderRadius: RADIUS.full,
  },
  list: { marginTop: 14 },
  hint: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 18,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
