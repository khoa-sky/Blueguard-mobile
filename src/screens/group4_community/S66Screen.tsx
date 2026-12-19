import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { QrCode } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S66Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Hoàn tất điểm danh" onPress={() => router.push('/s67')} />
        </View>
      }
    >
      <ScreenHeader
        title="Vé điểm danh"
        rightLabel="Chi tiết"
        onRightPress={() => router.push('/s62')}
      />

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Dọn biển Mỹ Khê</Text>
        <Text style={styles.bannerSub}>07:30  ·  21/12  ·  Chòi cứu hộ số 2</Text>
      </View>

      <View style={styles.qrCard}>
        <View style={styles.qrBox}>
          <QrCode size={140} color={COLORS.deepTeal} strokeWidth={1.5} />
        </View>
        <Text style={styles.code}>MK-1208</Text>
        <Text style={styles.attendee}>Alex Nguyễn  ·  1 suất</Text>
      </View>

      <View style={styles.gearCard}>
        <View style={styles.gearBody}>
          <Text style={styles.gearLabel}>Dụng cụ tại trạm</Text>
          <Text style={styles.gearTitle}>Găng tay và bao tải</Text>
        </View>
        <View style={styles.gearBadge}>
          <Text style={styles.gearBadgeText}>Đã giữ chỗ</Text>
        </View>
      </View>

      <Text style={styles.hint}>
        Đưa mã này cho điều phối viên tại chòi số 2 để điểm danh và nhận dụng cụ.
      </Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginTop: 8,
    backgroundColor: COLORS.deepTeal,
    borderRadius: RADIUS.hero,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  bannerTitle: {
    fontFamily: FONTS.headingBold,
    fontSize: 23,
    color: COLORS.white,
  },
  bannerSub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginTop: 6,
  },
  qrCard: {
    marginTop: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.hero,
    paddingVertical: 22,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  qrBox: {
    padding: 18,
    backgroundColor: COLORS.softIvory,
    borderRadius: RADIUS.card,
  },
  code: {
    fontFamily: FONTS.headingBold,
    fontSize: 23,
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  attendee: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  gearCard: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  gearBody: { flex: 1 },
  gearLabel: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  gearTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginTop: 3,
  },
  gearBadge: {
    backgroundColor: COLORS.mintSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.chip,
  },
  gearBadgeText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 12,
    color: COLORS.textPrimary,
  },
  hint: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 18,
    lineHeight: 19,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
