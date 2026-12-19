import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Award, BookOpen, Sparkles } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S71Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Ghi nhận hôm nay" onPress={() => router.push('/s75')} />
        </View>
      }
    >
      <ScreenHeader
        title="Thử thách"
        rightLabel="Xếp hạng"
        onRightPress={() => router.push('/s78')}
      />

      <Text style={styles.title}>Tuần lễ không nhựa</Text>
      <Text style={styles.sub}>15 – 21/12  ·  142 người bạn ở Đà Nẵng</Text>

      <View style={styles.heroWrap}>
        <HeroPhotoCard
          image={IMAGES.beachClean}
          chipLabel="Đang tham gia"
          title="2 / 5"
          subtitle="Còn 3 hành động để hoàn thành"
          height={220}
          onPress={() => router.push('/s72')}
        />
      </View>

      <View style={styles.list}>
        <ListRow
          title="Thể lệ và phần thưởng"
          subtitle="Mỗi hành động được cộng 20 điểm"
          leftIcon={<BookOpen size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s72')}
        />
        <ListRow
          title="Người bảo vệ biển"
          subtitle="Huy hiệu của Alex"
          leftIcon={<Award size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s91')}
        />
        <ListRow
          title="Điểm xanh của tôi"
          subtitle="Xem lịch sử tích lũy"
          leftIcon={<Sparkles size={19} color={COLORS.oceanTeal} />}
          value="140 điểm"
          onPress={() => router.push('/s91')}
          showDivider={false}
        />
      </View>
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
  heroWrap: { marginTop: 18 },
  list: { marginTop: 16 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
