import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { QrCode, MapPin, Clock } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S64Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Điểm danh tại bãi biển" onPress={() => router.push('/s66')} />
        </View>
      }
    >
      <ScreenHeader
        title="Vé tham gia"
        rightLabel="Dọn biển"
        onRightPress={() => router.replace('/s61')}
      />

      <View style={styles.ticket}>
        <Text style={styles.ticketTag}>VÉ TÌNH NGUYỆN VIÊN</Text>
        <Text style={styles.ticketTitle}>Dọn biển Mỹ Khê</Text>
        <Text style={styles.ticketCode}>Mã vé: BG-MK-2112</Text>

        <View style={styles.qrBox}>
          <QrCode size={136} color={COLORS.deepTeal} strokeWidth={1.5} />
        </View>

        <Text style={styles.ticketHint}>Xuất trình mã QR này cho đội trưởng khi đến điểm hẹn.</Text>
      </View>

      <View style={styles.info}>
        <ListRow
          title="Chòi cứu hộ số 2, Mỹ Khê"
          subtitle="Đà Nẵng · Điểm tập trung chính"
          leftIcon={<MapPin size={19} color={COLORS.iconSlate} />}
          showChevron={false}
        />
        <ListRow
          title="Chủ nhật, 21/12 · 08:00 – 10:00"
          subtitle="Có mặt trước 15 phút để nhận dụng cụ"
          leftIcon={<Clock size={19} color={COLORS.iconSlate} />}
          showChevron={false}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  ticket: {
    marginTop: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.hero,
    padding: 22,
    alignItems: 'center',
  },
  ticketTag: { fontFamily: FONTS.bodySemiBold, fontSize: 11, color: COLORS.oceanTeal, letterSpacing: 1 },
  ticketTitle: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary, marginTop: 6 },
  ticketCode: { fontFamily: FONTS.bodyMedium, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  qrBox: {
    marginVertical: 20,
    padding: 18,
    backgroundColor: COLORS.softIvory,
    borderRadius: RADIUS.card,
  },
  ticketHint: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textMuted, textAlign: 'center' },
  info: { marginTop: 16 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
