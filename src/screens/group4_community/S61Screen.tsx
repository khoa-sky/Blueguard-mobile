import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, PlusCircle } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, BottomNav } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S61Screen() {
  const router = useRouter();

  return (
    <SafeScreen footer={<BottomNav active="cleanups" />}>
      <ScreenHeader
        title="Dọn biển"
        showBack={false}
        rightLabel="+ Tạo"
        onRightPress={() => router.push('/s63')}
      />

      <Text style={styles.title}>Cuối tuần ở Đà Nẵng</Text>
      <Text style={styles.sub}>Hai buổi dọn biển đang nhận tình nguyện viên.</Text>

      <View style={styles.heroWrap}>
        <HeroPhotoCard
          image={IMAGES.cleanupTeam}
          chipLabel="Còn 12 chỗ"
          title="Dọn biển Mỹ Khê"
          subtitle="21/12  ·  08:00 – 10:00  ·  Chòi cứu hộ số 2"
          height={246}
          onPress={() => router.push('/s62')}
        />
        <View style={styles.heroMeta}>
          <Text style={styles.heroMetaStrong}>28 / 40 người</Text>
          <Text style={styles.heroMetaLight}>Có sẵn dụng cụ</Text>
        </View>
      </View>

      <Text style={styles.section}>Gần bạn</Text>

      <TouchableOpacity
        style={styles.nearbyCard}
        onPress={() => router.push('/s62')}
        activeOpacity={0.85}
      >
        <Image source={IMAGES.cleanupGather} style={styles.thumb} />
        <View style={styles.nearbyBody}>
          <Text style={styles.nearbyTitle}>Làm sạch ghềnh Sơn Trà</Text>
          <Text style={styles.nearbySub}>22/12  ·  07:30  ·  Còn 6 chỗ</Text>
        </View>
        <ChevronRight size={18} color={COLORS.textMuted} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.proposeBtn}
        onPress={() => router.push('/s63')}
        activeOpacity={0.85}
      >
        <PlusCircle size={18} color={COLORS.deepTeal} />
        <Text style={styles.proposeText}>Đề xuất một buổi dọn biển</Text>
      </TouchableOpacity>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: FONTS.headingBold,
    fontSize: 26,
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  sub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 6,
  },
  heroWrap: {
    marginTop: 16,
  },
  heroMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingHorizontal: 2,
  },
  heroMetaStrong: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  heroMetaLight: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  section: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 19,
    color: COLORS.textPrimary,
    marginTop: 26,
    marginBottom: 12,
  },
  nearbyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 10,
  },
  thumb: {
    width: 80,
    height: 78,
    borderRadius: RADIUS.input,
  },
  nearbyBody: {
    flex: 1,
  },
  nearbyTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  nearbySub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  proposeBtn: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    paddingVertical: 15,
  },
  proposeText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
});
