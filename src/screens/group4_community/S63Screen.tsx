import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { User, Calendar } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, ListRow, Toggle, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S63Screen() {
  const router = useRouter();
  const [borrowGear, setBorrowGear] = useState(true);
  const [remind, setRemind] = useState(true);

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Xác nhận đăng ký" onPress={() => router.push('/s64')} />
        </View>
      }
    >
      <ScreenHeader title="Đăng ký tham gia" />

      <View style={styles.summaryCard}>
        <Calendar size={18} color={COLORS.oceanTeal} />
        <View style={styles.summaryBody}>
          <Text style={styles.summaryTitle}>Dọn biển Mỹ Khê</Text>
          <Text style={styles.summarySub}>Chủ nhật 21/12 · 08:00 – 10:00 · Chòi cứu hộ số 2</Text>
        </View>
      </View>

      <Text style={styles.section}>Thông tin tình nguyện viên</Text>
      <ListRow
        title="Alex Nguyễn"
        subtitle="Thành viên Cấp 3 · Biển Mỹ Khê, Đà Nẵng"
        leftIcon={<User size={19} color={COLORS.iconSlate} />}
        showChevron={false}
      />

      <Text style={styles.section}>Tùy chọn chuẩn bị</Text>
      <ListRow
        title="Mượn găng tay & bao tải"
        subtitle="Nhận trực tiếp tại điểm tập trung"
        rightElement={<Toggle value={borrowGear} onValueChange={setBorrowGear} />}
        showChevron={false}
      />
      <ListRow
        title="Nhắc lịch trước 2 giờ"
        subtitle="Gửi thông báo lúc 06:00 sáng Chủ nhật"
        rightElement={<Toggle value={remind} onValueChange={setRemind} />}
        showChevron={false}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.mintSoft,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  summaryBody: { flex: 1 },
  summaryTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  summarySub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary, marginTop: 22, marginBottom: 4 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
