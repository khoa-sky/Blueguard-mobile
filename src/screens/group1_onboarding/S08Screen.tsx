import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin } from 'lucide-react-native';
import { PrimaryButton, SafeScreen, ScreenHeader, StepProgress } from '@/components';
import { IMAGES } from '@/data/images';
import { COLORS, FONTS, RADIUS, SPACING } from '@/theme/tokens';

export default function S08Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Cho phép khi dùng ứng dụng" onPress={() => router.push('/s11')} />
          <Pressable style={styles.skipBtn} onPress={() => router.push('/s11')}>
            <Text style={styles.skipText}>Để sau</Text>
          </Pressable>
        </View>
      }
    >
      <ScreenHeader title="Vị trí" />
      <StepProgress current={1} total={3} />

      <View style={styles.mapCard}>
        <Image source={IMAGES.mykheAerial} style={styles.mapImg} resizeMode="cover" />
        <View style={styles.pinBadge}>
          <MapPin size={18} color={COLORS.deepTeal} />
        </View>
        <View style={styles.chip}>
          <Text style={styles.chipText}>Đà Nẵng  ·  Mỹ Khê</Text>
        </View>
      </View>

      <Text style={styles.h1}>Có gì gần bạn?</Text>
      <Text style={styles.sub}>
        Dùng vị trí để tìm buổi dọn biển gần nhất{'\n'}và ghim đúng nơi bạn phát hiện rác.{'\n'}Bạn vẫn có thể chọn vị trí bằng tay.
      </Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  mapCard: {
    height: 256,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    backgroundColor: COLORS.mintSurface,
    justifyContent: 'space-between',
    padding: 16,
    marginBottom: 24,
  },
  mapImg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  pinBadge: {
    alignSelf: 'center',
    marginTop: 76,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.chip,
  },
  chipText: { fontFamily: FONTS.headingSemiBold, fontSize: 12, color: COLORS.textPrimary },
  h1: { fontFamily: FONTS.headingBold, fontSize: 29, color: COLORS.textPrimary },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 15, lineHeight: 23, color: COLORS.textSecondary, marginTop: 10 },
  footer: { paddingHorizontal: SPACING.xl, paddingBottom: 16, gap: 6 },
  skipBtn: { paddingVertical: 12, alignItems: 'center' },
  skipText: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.oceanTeal },
});

