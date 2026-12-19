import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const LOG_ACTIONS = [
  {
    id: 'reusable',
    title: 'Dùng bình cá nhân và túi vải',
    subtitle: 'Thay đồ nhựa dùng một lần',
  },
  {
    id: 'report',
    title: 'Gửi báo cáo điểm rác',
    subtitle: 'Chụp ảnh và ghi lại vị trí',
  },
  {
    id: 'cleanup',
    title: 'Tham gia dọn biển',
    subtitle: 'Tìm buổi dọn biển gần bạn',
  },
  {
    id: 'learn',
    title: 'Học về đại dương',
    subtitle: 'Đọc cẩm nang và làm trắc nghiệm',
  },
];

export default function S75Screen() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string>('reusable');

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Xác nhận  ·  +20 điểm" onPress={() => router.push('/s78')} />
        </View>
      }
    >
      <ScreenHeader title="Ghi nhận hôm nay" />

      <Text style={styles.title}>Bạn đã làm gì hôm nay?</Text>
      <Text style={styles.sub}>Tuần lễ không nhựa  ·  2/5 hành động</Text>

      <View style={styles.list}>
        {LOG_ACTIONS.map((item) => {
          const active = selectedId === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, active && styles.cardActive]}
              onPress={() => setSelectedId(item.id)}
              activeOpacity={0.85}
            >
              <View style={[styles.radio, active && styles.radioActive]}>
                {active && <Check size={14} color={COLORS.white} />}
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSub}>{item.subtitle}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.hint}>
        Thói quen dùng bình và túi cá nhân được tính điểm một lần mỗi ngày.
      </Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: FONTS.headingBold,
    fontSize: 24,
    color: COLORS.textPrimary,
    marginTop: 6,
  },
  sub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 6,
  },
  list: {
    marginTop: 22,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  cardActive: {
    backgroundColor: COLORS.mintSoft,
    borderColor: COLORS.oceanTeal,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: {
    backgroundColor: COLORS.oceanTeal,
    borderColor: COLORS.oceanTeal,
  },
  cardBody: { flex: 1 },
  cardTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  cardSub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  hint: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 22,
    lineHeight: 19,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
