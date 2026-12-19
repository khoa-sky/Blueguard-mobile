import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, Trash2 } from 'lucide-react-native';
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
        <Text style={styles.bannerTitle}>2 bản nháp chờ gửi</Text>
        <Text style={styles.bannerSub}>
          {'Ảnh và tọa độ được lưu trên thiết bị.\nỨng dụng sẽ gửi khi có mạng.'}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Đã lưu trên máy</Text>

      <View style={styles.list}>
        <TouchableOpacity
          style={styles.draftRow}
          onPress={() => router.push('/s41')}
          activeOpacity={0.85}
        >
          <Image source={IMAGES.pollutionBottles} style={styles.thumb} />
          <View style={styles.draftBody}>
            <Text style={styles.draftTitle}>Bắc Mỹ Khê · Nhựa</Text>
            <Text style={styles.draftSub}>4 phút trước  ·  2 ảnh  ·  GPS ±4 m</Text>
          </View>
          <ChevronRight size={18} color={COLORS.iconSlate} />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.draftRow}
          onPress={() => router.push('/s41')}
          activeOpacity={0.85}
        >
          <Image source={IMAGES.pollutionRocks} style={styles.thumb} />
          <View style={styles.draftBody}>
            <Text style={styles.draftTitle}>Ghềnh Sơn Trà · Lưới cá</Text>
            <Text style={styles.draftSub}>25 phút trước  ·  1 ảnh  ·  GPS ±6 m</Text>
          </View>
          <ChevronRight size={18} color={COLORS.iconSlate} />
        </TouchableOpacity>
      </View>

      <View style={styles.manageWrap}>
        <ListRow
          title="Quản lý bản nháp"
          subtitle="Chọn bản nháp để xóa"
          leftIcon={<Trash2 size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s41')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginTop: 10,
    backgroundColor: COLORS.deepTeal,
    borderRadius: RADIUS.hero,
    padding: 20,
  },
  bannerTitle: { fontFamily: FONTS.headingBold, fontSize: 23, color: COLORS.white },
  bannerSub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginTop: 8,
    lineHeight: 21,
  },
  sectionTitle: {
    fontFamily: FONTS.headingBold,
    fontSize: 20,
    color: COLORS.textPrimary,
    marginTop: 24,
    marginBottom: 12,
  },
  list: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    paddingHorizontal: 14,
  },
  draftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
  },
  thumb: { width: 64, height: 64, borderRadius: RADIUS.sm },
  draftBody: { flex: 1 },
  draftTitle: { fontFamily: FONTS.bodySemiBold, fontSize: 15, color: COLORS.textPrimary },
  draftSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  divider: { height: 1, backgroundColor: COLORS.border },
  manageWrap: { marginTop: 16 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
