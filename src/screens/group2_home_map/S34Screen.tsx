import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, Users } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S34Screen() {
  const router = useRouter();

  return (
    <SafeScreen scroll={false}>
      <ScreenHeader
        title="Chi tiết điểm rác"
        rightLabel="Báo cáo"
        onRightPress={() => router.push('/s36')}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <HeroPhotoCard
          image={IMAGES.pollutionBottles}
          chipLabel="BG-001"
          title=""
          height={224}
        />

        <View style={styles.statusPill}>
          <Text style={styles.statusText}>Chờ xác minh</Text>
        </View>

        <Text style={styles.title}>Bờ Bắc Mỹ Khê</Text>
        <Text style={styles.sub}>Gần chòi cứu hộ số 2 · Cách bạn 400 m</Text>

        <Text style={styles.desc}>
          Chai nhựa, mảnh xốp và lưới đánh cá trôi dạt dọc mép nước.
        </Text>

        <View style={styles.group}>
          <ListRow
            title="Vị trí trên bản đồ"
            subtitle="16.0544° N, 108.2472° E"
            leftIcon={<MapPin size={20} color={COLORS.iconSlate} />}
            onPress={() => router.push('/s33')}
          />
          <ListRow
            title="3 người đã xác nhận"
            subtitle="Xem tiến trình xử lý"
            leftIcon={<Users size={20} color={COLORS.oceanTeal} />}
            showDivider={false}
          />
        </View>

        <Pressable style={styles.ctaLink} onPress={() => router.push('/s61')}>
          <Text style={styles.ctaLinkText}>Tổ chức dọn biển tại đây  →</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          label="Tôi cũng thấy điểm này"
          onPress={() => router.push('/s36')}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  statusPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.stone,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    marginTop: 14,
  },
  statusText: { fontFamily: FONTS.headingSemiBold, fontSize: 11, color: COLORS.textPrimary },
  title: { fontFamily: FONTS.headingBold, fontSize: 25, color: COLORS.textPrimary, marginTop: 10 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  desc: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 15,
    color: COLORS.textPrimary,
    lineHeight: 22,
    marginTop: 14,
  },
  group: { marginTop: 16 },
  ctaLink: { alignSelf: 'center', paddingVertical: 14, marginTop: 4 },
  ctaLinkText: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.oceanTeal },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});

