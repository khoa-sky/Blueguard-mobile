import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Layers, MapPin, Users, CalendarPlus } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S34Screen() {
  const router = useRouter();

  return (
    <SafeScreen>
      <ScreenHeader
        title="Chi tiết điểm rác"
        rightLabel="Báo cáo"
        onRightPress={() => router.push('/s36')}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <HeroPhotoCard
          image={IMAGES.pollutionBottles}
          chipLabel="BG-001 · Chờ xác minh"
          title="Bờ Bắc Mỹ Khê"
          subtitle="Chòi cứu hộ số 2 · Cách 400 m"
          height={210}
        />

        <Text style={styles.desc}>
          Phát hiện cụm chai nhựa, túi nilon và mảnh lưới đánh cá trôi dạt dọc mép nước sau đợt triều cường sáng nay.
        </Text>

        <View style={styles.group}>
          <ListRow
            title="Phân loại rác"
            subtitle="Rác nhựa · Lưới & ngư cụ (ước tính 5 – 8 kg)"
            leftIcon={<Layers size={20} color={COLORS.iconSlate} />}
          />
          <ListRow
            title="Tọa độ GPS"
            subtitle="16.0544° N, 108.2472° E · Sai số ±4 m"
            leftIcon={<MapPin size={20} color={COLORS.iconSlate} />}
          />
          <ListRow
            title="3 người đã xác nhận"
            subtitle="Cập nhật gần nhất 15 phút trước"
            leftIcon={<Users size={20} color={COLORS.oceanTeal} />}
          />
        </View>

        <View style={styles.actionRow}>
          <ListRow
            title="Tổ chức dọn biển tại đây"
            subtitle="Tạo chiến dịch cộng đồng hoặc ghép nhóm gần nhất"
            leftIcon={<CalendarPlus size={20} color={COLORS.deepTeal} />}
            onPress={() => router.push('/s61')}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          label="Tôi cũng thấy điểm rác này"
          onPress={() => router.push('/s36')}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  desc: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 21,
    marginTop: 16,
  },
  group: { marginTop: 14 },
  actionRow: { marginTop: 8 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});

