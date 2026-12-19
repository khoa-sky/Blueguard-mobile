import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S82Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Làm trắc nghiệm nhanh" onPress={() => router.push('/s86')} />
        </View>
      }
    >
      <ScreenHeader
        title="Bài học"
        rightLabel="Lưu"
        onRightPress={() => {}}
      />

      <Image source={IMAGES.oceanSunset} style={styles.hero} />

      <Text style={styles.tag}>HỆ SINH THÁI · 4 PHÚT ĐỌC</Text>
      <Text style={styles.title}>Rạn san hô Sơn Trà</Text>

      <Text style={styles.para}>
        Bán đảo Sơn Trà sở hữu hơn 190 loài san hô cứng và mềm, là nơi cư trú và sinh sản của hàng trăm loài cá rạn, giáp xác và rùa biển quý hiếm tại miền Trung Việt Nam.
      </Text>
      <Text style={styles.para}>
        Khi túi nilon hoặc mảnh lưới đánh cá trôi dạt mắc vào rạn, san hô bị che khuất ánh sáng và dễ tổn thương bởi vi khuẩn. Chỉ một buổi dọn rác ven bờ cũng giúp giảm đáng kể nguy cơ rác trôi xuống vùng nước nông.
      </Text>
      <Text style={styles.para}>
        Khi lặn ngắm hoặc bơi gần rạn, giữ khoảng cách tối thiểu 1 mét, không giẫm đạp lên san hô và ưu tiên kem chống nắng thân thiện với đại dương.
      </Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: 210, borderRadius: RADIUS.hero, marginTop: 6 },
  tag: { fontFamily: FONTS.bodySemiBold, fontSize: 11, color: COLORS.oceanTeal, letterSpacing: 0.8, marginTop: 18 },
  title: { fontFamily: FONTS.headingBold, fontSize: 24, color: COLORS.textPrimary, marginTop: 6 },
  para: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 15,
    color: COLORS.textInk,
    lineHeight: 24,
    marginTop: 14,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
