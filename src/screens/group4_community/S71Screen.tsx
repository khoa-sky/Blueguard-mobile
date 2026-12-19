import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Flame, CheckCircle2, Sparkles } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, BottomNav } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S71Screen() {
  const router = useRouter();

  return (
    <SafeScreen footer={<BottomNav active="cleanups" />}>
      <ScreenHeader
        title="Thử thách"
        rightLabel="Xếp hạng"
        onRightPress={() => router.push('/s75')}
      />

      <HeroPhotoCard
        image={IMAGES.beachClean}
        chipLabel="Đang diễn ra · 5/7 ngày"
        title="7 ngày không nhựa dùng một lần"
        subtitle="142 thành viên tham gia · +140 điểm thử thách"
        height={200}
        onPress={() => router.push('/s72')}
      />

      <Text style={styles.section}>Thử thách tháng 12</Text>
      <ListRow
        title="7 ngày không nhựa dùng một lần"
        subtitle="Hoàn thành 5 / 7 ngày · Đang giữ chuỗi"
        leftIcon={<Flame size={19} color={COLORS.warning} />}
        value="71%"
        onPress={() => router.push('/s72')}
      />
      <ListRow
        title="Báo cáo 3 điểm rác ven biển"
        subtitle="Đã hoàn thành 3 / 3 báo cáo xác minh"
        leftIcon={<CheckCircle2 size={19} color={COLORS.success} />}
        value="Xong"
        onPress={() => router.push('/s72')}
      />
      <ListRow
        title="Đọc 3 bài học hệ sinh thái biển"
        subtitle="Hoàn thành 1 / 3 bài học trong thư viện"
        leftIcon={<Sparkles size={19} color={COLORS.oceanTeal} />}
        value="33%"
        onPress={() => router.push('/s81')}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 22, marginBottom: 4 },
});
