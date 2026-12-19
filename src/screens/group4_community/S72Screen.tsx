import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const ACTIONS = [
  {
    id: 'reusable',
    title: 'Dùng bình cá nhân và túi vải',
    subtitle: 'Thay chai và túi nhựa dùng một lần',
  },
  {
    id: 'report',
    title: 'Báo điểm rác mới',
    subtitle: 'Chụp ảnh và đánh dấu trên bản đồ',
  },
  {
    id: 'learn',
    title: 'Tìm hiểu về biển',
    subtitle: 'Hoàn thành một bài học trong thư viện',
  },
];

export default function S72Screen() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string>('reusable');

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Đặt mục tiêu cho tuần" onPress={() => router.push('/s75')} />
        </View>
      }
    >
      <ScreenHeader title="Chi tiết thử thách" />

      <HeroPhotoCard
        image={IMAGES.oceanSunset}
        chipLabel="7 ngày"
        title="Tuần lễ không nhựa"
        subtitle="15 – 21/12  ·  20 điểm mỗi hành động"
        height={220}
      />

      <Text style={styles.section}>Chọn một việc hôm nay</Text>

      <View style={styles.list}>
        {ACTIONS.map((item) => {
          const active = selectedId === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.row, active && styles.rowActive]}
              onPress={() => setSelectedId(item.id)}
              activeOpacity={0.85}
            >
              <View style={[styles.radio, active && styles.radioActive]}>
                {active && <Check size={14} color={COLORS.white} />}
              </View>
              <View style={styles.rowBody}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowSub}>{item.subtitle}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.rewardCard}>
        <Text style={styles.rewardTitle}>Hoàn thành 5 hành động</Text>
        <Text style={styles.rewardSub}>Nhận 100 điểm và huy hiệu của tuần.</Text>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  section: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 19,
    color: COLORS.textPrimary,
    marginTop: 22,
    marginBottom: 12,
  },
  list: { gap: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  rowActive: {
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
  rowBody: { flex: 1 },
  rowTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  rowSub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  rewardCard: {
    marginTop: 18,
    backgroundColor: COLORS.mintSurface,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  rewardTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  rewardSub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
