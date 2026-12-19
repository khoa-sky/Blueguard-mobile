import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, CheckCircle2, Calendar, Award } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, ListRow } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S31Screen() {
  const router = useRouter();

  return (
    <SafeScreen>
      <ScreenHeader title="Thông báo" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.section}>Hôm nay</Text>
        <ListRow
          title="BG-001 · Đã có 3 người xác nhận"
          subtitle="Bờ Bắc Mỹ Khê · 15 phút trước"
          leftIcon={<Image source={IMAGES.pollutionBottles} style={styles.thumb} />}
          value="Mới"
          onPress={() => router.push('/s34')}
        />
        <ListRow
          title="Nhắc lịch: Dọn biển Mỹ Khê"
          subtitle="Chủ nhật 21/12 · 08:00 tại Chòi cứu hộ số 2"
          leftIcon={<Image source={IMAGES.cleanupTeam} style={styles.thumb} />}
          onPress={() => router.push('/s62')}
        />

        <Text style={styles.section}>Tuần này</Text>
        <ListRow
          title="Báo cáo BG-003 đã được dọn sạch"
          subtitle="CLB Bờ Biển Xanh Đà Nẵng · 2 ngày trước"
          leftIcon={<CheckCircle2 size={20} color={COLORS.success} />}
          onPress={() => router.push('/s34')}
        />
        <ListRow
          title="Mở khóa huy hiệu Người bảo vệ biển"
          subtitle="Hoàn thành 2 đợt dọn rác đã xác minh"
          leftIcon={<Award size={20} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s95')}
        />
        <ListRow
          title="Sự kiện mới gần Biển Mỹ Khê"
          subtitle="Dọn rác Ghềnh Đá Sơn Trà · Thứ 7 tuần sau"
          leftIcon={<Calendar size={20} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s61')}
        />

        <View style={styles.noteBox}>
          <Bell size={16} color={COLORS.textSecondary} />
          <Text style={styles.noteText}>
            Bạn có thể tùy chỉnh loại thông báo trong mục Cài đặt cá nhân.
          </Text>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  thumb: { width: 28, height: 28, borderRadius: 6 },
  scroll: { paddingHorizontal: 20, paddingBottom: 32 },
  section: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 13,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: 16,
    marginBottom: 8,
  },
  noteBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.softIvory,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    marginTop: 20,
  },
  noteText: {
    flex: 1,
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});

