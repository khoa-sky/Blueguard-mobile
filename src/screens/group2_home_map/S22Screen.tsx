import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { IMAGES } from '@/data/images';
import { COLORS, FONTS, RADIUS, SPACING } from '@/theme/tokens';

const SPOTS = [
  {
    id: 'bg-001',
    title: 'Bờ Bắc Mỹ Khê',
    subtitle: '400 m · Rác nhựa',
    status: 'Chờ xác minh',
    imageKey: 'pollutionBottles' as const,
  },
  {
    id: 'bg-002',
    title: 'Đường Võ Nguyên Giáp',
    subtitle: '900 m · Lưới cá',
    status: 'Đã xác minh',
    imageKey: 'pollutionRocks' as const,
  },
  {
    id: 'bg-003',
    title: 'Lối xuống biển số 4',
    subtitle: '1,6 km · 4,5 kg xốp',
    status: 'Đã dọn sạch',
    imageKey: 'pollutionShore' as const,
  },
];

export default function S22Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Mở bản đồ" onPress={() => router.push('/s33')} />
        </View>
      }
    >
      <ScreenHeader title="Điểm rác gần bạn" rightLabel="Báo cáo" onRightPress={() => router.push('/s36')} />

      <View style={styles.mapStrip}>
        <Image source={IMAGES.mykheAerial} style={styles.mapImg} resizeMode="cover" />
        <View style={styles.chip}>
          <Text style={styles.chipText}>Mỹ Khê · Đà Nẵng</Text>
        </View>
      </View>

      <Text style={styles.h2}>3 điểm đã ghi nhận</Text>
      <Text style={styles.sub}>Cập nhật 10 phút trước</Text>

      <View style={{ marginTop: 10 }}>
        {SPOTS.map((spot, i) => (
          <Pressable
            key={spot.id}
            style={[styles.row, i < SPOTS.length - 1 && styles.divider]}
            onPress={() => router.push('/s34')}
          >
            <Image source={IMAGES[spot.imageKey]} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{spot.title}</Text>
              <Text style={styles.desc}>{spot.subtitle}</Text>
              <View style={styles.statusPill}>
                <Text style={styles.status}>{spot.status}</Text>
              </View>
            </View>
            <ChevronRight size={17} color={COLORS.textMuted} />
          </Pressable>
        ))}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  mapStrip: {
    height: 160,
    borderRadius: RADIUS.card,
    overflow: 'hidden',
    padding: 12,
    justifyContent: 'flex-end',
    marginBottom: 18,
  },
  mapImg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.chip,
  },
  chipText: { fontFamily: FONTS.headingSemiBold, fontSize: 12, color: COLORS.textPrimary },
  h2: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  divider: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  thumb: { width: 72, height: 76, borderRadius: 12 },
  title: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary },
  desc: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  statusPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.stone,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    marginTop: 6,
  },
  status: { fontFamily: FONTS.headingSemiBold, fontSize: 11, color: COLORS.textPrimary },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});

