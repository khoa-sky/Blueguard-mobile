import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { WifiOff } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S50Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Đồng bộ ngay" onPress={() => router.push('/s43')} />
        </View>
      }
    >
      <ScreenHeader
        title="Bản nháp"
        rightLabel="Trang chủ"
        onRightPress={() => router.replace('/s21')}
      />

      <View style={styles.banner}>
        <WifiOff size={18} color={COLORS.warning} />
        <View style={styles.bannerBody}>
          <Text style={styles.bannerTitle}>2 bản nháp chờ gửi</Text>
          <Text style={styles.bannerSub}>
            Đã lưu ảnh và tọa độ GPS trên thiết bị. Bấm đồng bộ khi có mạng ổn định.
          </Text>
        </View>
      </View>

      <View style={styles.list}>
        <ListRow
          title="Bờ Bắc Mỹ Khê · Chòi số 2"
          subtitle="Rác nhựa · Lưu lúc 09:15 hôm nay"
          leftIcon={<Image source={IMAGES.pollutionBottles} style={styles.thumb} />}
          onPress={() => router.push('/s41')}
        />
        <ListRow
          title="Ghềnh Đá Sơn Trà"
          subtitle="Lưới & ngư cụ · Lưu hôm qua"
          leftIcon={<Image source={IMAGES.pollutionRocks} style={styles.thumb} />}
          onPress={() => router.push('/s41')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: COLORS.warningSoft,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  bannerBody: { flex: 1 },
  bannerTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.warning },
  bannerSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 3, lineHeight: 19 },
  list: { marginTop: 16 },
  thumb: { width: 28, height: 28, borderRadius: 6 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
