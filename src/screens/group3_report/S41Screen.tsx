import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, StepProgress, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S41Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Gửi báo cáo" onPress={() => router.push('/s43')} />
        </View>
      }
    >
      <ScreenHeader
        title="Bước 5 / 5"
        rightLabel="Lưu nháp"
        onRightPress={() => router.push('/s50')}
      />
      <StepProgress current={5} total={5} />

      <Text style={styles.title}>Xem lại báo cáo</Text>

      <View style={styles.heroWrap}>
        <HeroPhotoCard
          image={IMAGES.pollutionBottles}
          chipLabel="Sửa ảnh"
          title="Bắc Mỹ Khê"
          subtitle="Chòi cứu hộ số 2 · 2 ảnh"
          height={185}
          onPress={() => router.push('/s37')}
        />
      </View>

      <View style={styles.rows}>
        <ListRow title="Phân loại" value="Nhựa và lưới cá" showChevron={false} />
        <ListRow title="Ước tính" value="2 – 10 kg" showChevron={false} />
        <ListRow title="Vị trí" value="Bắc Mỹ Khê" showChevron={false} />
        <ListRow title="An toàn" value="Không có vật sắc nhọn" showChevron={false} />
        <ListRow title="Hiển thị" value="Ẩn danh" showChevron={false} />
        <ListRow
          title="Ghi chú"
          subtitle="Rác dọc mép triều sau đợt sóng lớn sáng nay"
          showChevron={false}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FONTS.headingBold, fontSize: 24, color: COLORS.textPrimary, marginTop: 16 },
  heroWrap: { marginTop: 14 },
  rows: { marginTop: 12 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
