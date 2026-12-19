import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin } from 'lucide-react-native';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { IMAGES } from '@/data/images';
import { COLORS, FONTS, RADIUS, SPACING } from '@/theme/tokens';

export default function S12Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Chọn Mỹ Khê" onPress={() => router.push('/s16')} />
        </View>
      }
    >
      <ScreenHeader title="Bãi biển của bạn" />

      <View style={styles.mapBox}>
        <Image source={IMAGES.mykheAerial} style={styles.img} resizeMode="cover" />
        <View style={styles.chip}>
          <Text style={styles.chipText}>Đà Nẵng</Text>
        </View>
        <View style={styles.pin}>
          <MapPin size={20} color={COLORS.deepTeal} />
        </View>
      </View>

      <Text style={styles.h1}>Bãi biển Mỹ Khê</Text>
      <Text style={styles.sub}>
        Theo dõi điểm rác mới, cảnh báo thủy triều và lịch dọn biển cuối tuần ngay tại bãi biển quen thuộc của bạn.
      </Text>

      <View style={styles.meta}>
        <Text style={styles.metaText}>3 điểm rác đang theo dõi · 1 sự kiện cuối tuần này</Text>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  mapBox: {
    height: 310,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    padding: 14,
    marginBottom: 22,
  },
  img: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.chip,
  },
  chipText: { fontFamily: FONTS.headingSemiBold, fontSize: 12, color: COLORS.textPrimary },
  pin: {
    alignSelf: 'center',
    marginTop: 86,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, lineHeight: 22, color: COLORS.textSecondary, marginTop: 8 },
  meta: {
    marginTop: 18,
    backgroundColor: COLORS.mintSurface,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  metaText: { fontFamily: FONTS.headingSemiBold, fontSize: 13, color: COLORS.textPrimary },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});

