import React, { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ShieldCheck } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, ListRow, Toggle, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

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
        <Image source={IMAGES.cleanupTeam} style={styles.eventThumb} />
        <View style={styles.summaryBody}>
          <Text style={styles.summaryTitle}>Dọn biển Mỹ Khê</Text>
          <Text style={styles.summarySub}>21/12  ·  08:00 – 10:00  ·  Chòi số 2</Text>
        </View>
      </View>

      <Text style={styles.section}>Thông tin của bạn</Text>

      <View style={styles.profileCard}>
        <Image source={IMAGES.avatarAlex} style={styles.avatar} />
        <View style={styles.profileBody}>
          <Text style={styles.profileName}>Alex Nguyễn</Text>
          <Text style={styles.profilePhone}>0905 ••• 418</Text>
        </View>
        <View style={styles.slotBadge}>
          <Text style={styles.slotText}>1 suất</Text>
        </View>
      </View>

      <View style={styles.list}>
        <ListRow
          title="Nhận dụng cụ tại trạm"
          subtitle="Găng tay, kẹp gắp và bao tải"
          rightElement={<Toggle value={borrowGear} onValueChange={setBorrowGear} />}
          showChevron={false}
        />
        <ListRow
          title="Nhắc tôi lúc 07:00"
          subtitle="Trước giờ tập trung 30 phút"
          rightElement={<Toggle value={remind} onValueChange={setRemind} />}
          showChevron={false}
        />
        <ListRow
          title="Quy định an toàn"
          subtitle="Đọc trước khi xác nhận tham gia"
          leftIcon={<ShieldCheck size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s16')}
          showDivider={false}
        />
      </View>

      <Text style={styles.hint}>
        Khi xác nhận, bạn đồng ý tuân thủ hướng dẫn của điều phối viên tại bãi biển.
      </Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 10,
  },
  eventThumb: {
    width: 80,
    height: 94,
    borderRadius: RADIUS.input,
  },
  summaryBody: { flex: 1 },
  summaryTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  summarySub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  section: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 19,
    color: COLORS.textPrimary,
    marginTop: 22,
    marginBottom: 12,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.mintSurface,
    borderRadius: RADIUS.card,
    padding: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.full,
  },
  profileBody: { flex: 1 },
  profileName: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  profilePhone: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  slotBadge: {
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.chip,
  },
  slotText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 12,
    color: COLORS.textPrimary,
  },
  list: { marginTop: 14 },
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
