import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Camera, Image as ImageIcon, FileText, ChevronRight } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StepProgress, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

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
        <Text style={styles.sub}>
          Chụp ảnh hiện trường để AI nhận diện loại rác và tự động gắn tọa độ GPS chính xác.
        </Text>

        <TouchableOpacity
          style={styles.draftCard}
          onPress={() => router.push('/s50')}
          activeOpacity={0.85}
        >
          <View style={styles.draftIcon}>
            <FileText size={18} color={COLORS.oceanTeal} />
          </View>
          <View style={styles.draftBody}>
            <Text style={styles.draftTitle}>Tiếp tục bản nháp (1)</Text>
            <Text style={styles.draftSub}>Bờ Bắc Mỹ Khê · Lưu lúc 09:15 hôm nay</Text>
          </View>
          <ChevronRight size={18} color={COLORS.iconSlate} />
        </TouchableOpacity>

        <View style={styles.options}>
          <ListRow
            title="Chụp ảnh hiện trường"
            subtitle="Khuyên dùng · Tự động khóa GPS & gợi ý phân loại"
            leftIcon={<Camera size={20} color={COLORS.deepTeal} />}
            onPress={() => router.push('/s37')}
          />
          <ListRow
            title="Chọn từ thư viện ảnh"
            subtitle="Tải lên ảnh đã chụp trước đó tại bãi biển"
            leftIcon={<ImageIcon size={20} color={COLORS.iconSlate} />}
            onPress={() => router.push('/s37')}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Mở camera chụp ảnh" onPress={() => router.push('/s37')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary, marginTop: 18 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 8, lineHeight: 21 },
  draftCard: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.mintSoft,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  draftIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  draftBody: { flex: 1 },
  draftTitle: { fontFamily: FONTS.bodySemiBold, fontSize: 14, color: COLORS.textPrimary },
  draftSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  options: { marginTop: 16 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});

