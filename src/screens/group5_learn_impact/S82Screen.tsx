import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const LESSONS = [
  { num: '01', title: 'Sự sống ở rạn san hô', sub: 'Bài đọc  ·  4 phút', route: '/s84' as const },
  { num: '02', title: 'Lặn ngắm san hô an toàn', sub: 'Hướng dẫn thực địa  ·  4 phút', route: '/s84' as const },
  { num: '03', title: 'Trắc nghiệm bảo vệ san hô', sub: '3 câu hỏi  ·  2 phút', route: '/s86' as const },
];

export default function S82Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Đọc bài đầu tiên" onPress={() => router.push('/s84')} />
        </View>
      }
    >
      <ScreenHeader title="Chuyên đề" />

      <HeroPhotoCard
        image={IMAGES.oceanSunset}
        chipLabel="Thưởng 30 điểm"
        title="Sinh thái rạn san hô"
        subtitle="3 phần    ·    10 phút"
        height={215}
      />

      <Text style={styles.section}>Lộ trình của bạn</Text>

      <View style={styles.list}>
        {LESSONS.map((item, idx) => (
          <TouchableOpacity
            key={item.num}
            style={[styles.row, idx === LESSONS.length - 1 && styles.rowLast]}
            onPress={() => router.push(item.route)}
            activeOpacity={0.8}
          >
            <Text style={styles.num}>{item.num}</Text>
            <View style={styles.rowBody}>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowSub}>{item.sub}</Text>
            </View>
            <ChevronRight size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.hint}>Hoàn thành chuyên đề để mở khóa huy hiệu.</Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  section: {
    fontFamily: FONTS.headingBold,
    fontSize: 19,
    color: COLORS.textPrimary,
    marginTop: 22,
    marginBottom: 8,
  },
  list: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    paddingHorizontal: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  rowLast: { borderBottomWidth: 0 },
  num: { fontFamily: FONTS.headingBold, fontSize: 19, color: COLORS.oceanTeal, width: 28 },
  rowBody: { flex: 1 },
  rowTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  rowSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 3 },
  hint: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 18,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
