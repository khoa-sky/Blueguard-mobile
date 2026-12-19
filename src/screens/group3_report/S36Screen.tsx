import React from 'react';
import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Image as ImageIcon, ShieldAlert, ChevronRight } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StepProgress, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S36Screen() {
  const router = useRouter();

  return (
    <SafeScreen>
      <ScreenHeader
        title="Bước 1 / 5"
        rightLabel="Bản nháp"
        onRightPress={() => router.push('/s50')}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <StepProgress current={1} total={5} />

        <Text style={styles.title}>Báo điểm rác</Text>
        <Text style={styles.sub}>Chụp toàn cảnh để đội dọn biển dễ tìm vị trí.</Text>

        <View style={styles.heroWrap}>
          <HeroPhotoCard
            image={IMAGES.pollutionShore}
            chipLabel="Mỹ Khê  ·  Đà Nẵng"
            title="Thêm ảnh hiện trường"
            height={211}
            onPress={() => router.push('/s37')}
          />
        </View>

        <View style={styles.options}>
          <ListRow
            title="Chọn từ thư viện"
            subtitle="Dùng ảnh đã chụp trước đó"
            leftIcon={<ImageIcon size={20} color={COLORS.deepTeal} />}
            onPress={() => router.push('/s37')}
          />

          <TouchableOpacity
            style={styles.draftRow}
            onPress={() => router.push('/s50')}
            activeOpacity={0.85}
          >
            <Image source={IMAGES.pollutionBottles} style={styles.draftThumb} />
            <View style={styles.draftBody}>
              <Text style={styles.draftTitle}>Tiếp tục bản nháp</Text>
              <Text style={styles.draftSub}>Bắc Mỹ Khê  ·  12 phút trước</Text>
            </View>
            <ChevronRight size={18} color={COLORS.iconSlate} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.safetyBox}
          onPress={() => router.push('/s16')}
          activeOpacity={0.85}
        >
          <ShieldAlert size={18} color={COLORS.warning} />
          <Text style={styles.safetyText}>
            {'Giữ khoảng cách với vật sắc nhọn.\nXem cách ghi nhận an toàn.'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Mở máy ảnh" onPress={() => router.push('/s37')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { fontFamily: FONTS.headingBold, fontSize: 28, color: COLORS.textPrimary, marginTop: 18 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  heroWrap: { marginTop: 16 },
  options: { marginTop: 14 },
  draftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  draftThumb: { width: 56, height: 56, borderRadius: RADIUS.sm },
  draftBody: { flex: 1 },
  draftTitle: { fontFamily: FONTS.bodySemiBold, fontSize: 15, color: COLORS.textPrimary },
  draftSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 3 },
  safetyBox: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.warningSoft,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  safetyText: {
    flex: 1,
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    color: COLORS.warning,
    lineHeight: 19,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
