import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2 } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StatStrip, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S66Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Ghi nhận kết quả dọn biển" onPress={() => router.push('/s67')} />
        </View>
      }
    >
      <ScreenHeader title="Đang diễn ra" />

      <View style={styles.liveBanner}>
        <CheckCircle2 size={18} color={COLORS.success} />
        <Text style={styles.liveText}>Đã điểm danh lúc 07:55 · Chòi cứu hộ số 2</Text>
      </View>

      <Image source={IMAGES.cleanupGather} style={styles.photo} />

      <Text style={styles.title}>Dọn biển Mỹ Khê</Text>
      <Text style={styles.sub}>Nhóm Bắc Mỹ Khê · 18 tình nguyện viên đang hoạt động</Text>

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: '18', label: 'TNV có mặt' },
            { value: '45 phút', label: 'Thời gian' },
            { value: '6 bao', label: 'Đã thu gom' },
          ]}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  liveBanner: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.successSoft,
    borderRadius: RADIUS.card,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  liveText: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.success, flex: 1 },
  photo: { width: '100%', height: 210, borderRadius: RADIUS.hero, marginTop: 14 },
  title: { fontFamily: FONTS.headingBold, fontSize: 22, color: COLORS.textPrimary, marginTop: 16 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  statWrap: { marginTop: 18 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
