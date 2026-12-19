import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AlertTriangle, ShieldAlert, Waves } from 'lucide-react-native';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { COLORS, FONTS, RADIUS, SPACING } from '@/theme/tokens';

const RULES = [
  {
    icon: AlertTriangle,
    color: COLORS.danger,
    bg: COLORS.dangerSoft,
    title: 'Vật sắc nhọn',
    desc: 'Tránh chạm tay vào kim tiêm, lưỡi câu hoặc mảnh kính. Báo vị trí cho người điều phối.',
  },
  {
    icon: ShieldAlert,
    color: COLORS.warning,
    bg: COLORS.warningSoft,
    title: 'Hóa chất và thùng lạ',
    desc: 'Không mở nắp hay di chuyển. Giữ khoảng cách và báo ngay cho đội phụ trách.',
  },
  {
    icon: Waves,
    color: COLORS.oceanTeal,
    bg: COLORS.mintSoft,
    title: 'Thủy triều và ghềnh đá',
    desc: 'Kiểm tra giờ nước lên, mang giày có độ bám và đi cùng nhóm.',
  },
];

export default function S16Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Đã hiểu" onPress={() => router.push('/s20')} />
        </View>
      }
    >
      <ScreenHeader title="An toàn ven biển" />
      <Text style={styles.h1}>Trước khi xuống biển</Text>
      <Text style={styles.sub}>Chỉ thu gom khi bạn thấy an toàn.</Text>

      <View style={styles.list}>
        {RULES.map((r) => {
          const Icon = r.icon;
          return (
            <View key={r.title} style={styles.row}>
              <View style={[styles.iconBox, { backgroundColor: r.bg }]}>
                <Icon size={20} color={r.color} strokeWidth={1.8} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{r.title}</Text>
                <Text style={styles.desc}>{r.desc}</Text>
              </View>
            </View>
          );
        })}
      </View>

      <Pressable style={styles.guideLink} onPress={() => router.push('/s81')}>
        <Text style={styles.guideLinkText}>Xem hướng dẫn an toàn đầy đủ</Text>
      </Pressable>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  h1: { fontFamily: FONTS.headingBold, fontSize: 29, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 15, color: COLORS.textSecondary, marginTop: 6, marginBottom: 22 },
  list: { gap: 18 },
  row: {
    flexDirection: 'row',
    gap: 14,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.chip,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary },
  desc: { fontFamily: FONTS.bodyRegular, fontSize: 13, lineHeight: 20, color: COLORS.textSecondary, marginTop: 4 },
  guideLink: { alignItems: 'center', paddingVertical: 18 },
  guideLinkText: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.oceanTeal },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});
