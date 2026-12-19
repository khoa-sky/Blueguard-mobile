import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, StatStrip, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S84Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Về thư viện" onPress={() => router.push('/s81')} />
        </View>
      }
    >
      <ScreenHeader title="Sinh vật biển" />

      <Image source={IMAGES.oceanCover} style={styles.hero} />

      <Text style={styles.title}>Rùa biển xanh (Chelonia mydas)</Text>
      <Text style={styles.sub}>Loài ăn cỏ biển giữ cân bằng cho rạn san hô và thảm cỏ biển.</Text>

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: 'Nguy cấp', label: 'Tình trạng' },
            { value: 'Rạn san hô', label: 'Môi trường' },
            { value: 'Biển Đông', label: 'Phân bố' },
          ]}
        />
      </View>

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Ghi chú bảo tồn</Text>
        <Text style={styles.noteBody}>
          Rùa biển thường nhầm túi nilon trôi nổi là sứa biển. Việc thu gom rác nhựa tại Mỹ Khê và Sơn Trà trực tiếp bảo vệ nguồn thức ăn tự nhiên của loài này.
        </Text>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: 210, borderRadius: RADIUS.hero, marginTop: 6 },
  title: { fontFamily: FONTS.headingBold, fontSize: 22, color: COLORS.textPrimary, marginTop: 18 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  statWrap: { marginTop: 18 },
  noteCard: {
    marginTop: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  noteTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.textPrimary },
  noteBody: { fontFamily: FONTS.bodyRegular, fontSize: 13.5, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
