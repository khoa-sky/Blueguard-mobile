import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, Fish, HelpCircle } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, BottomNav } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const TABS = ['Tất cả', 'Rạn san hô', 'Sinh vật biển'];

export default function S81Screen() {
  const router = useRouter();
  const [tab, setTab] = useState('Tất cả');

  return (
    <SafeScreen footer={<BottomNav active="impact" />}>
      <ScreenHeader title="Khám phá biển" />

      <HeroPhotoCard
        image={IMAGES.oceanSunset}
        chipLabel="Bài học nổi bật · 4 phút"
        title="Rạn san hô Sơn Trà & hệ sinh thái ven bờ"
        subtitle="Hiểu cách rác nhựa ảnh hưởng đến san hô và cách bảo vệ rạn."
        height={200}
        onPress={() => router.push('/s82')}
      />

      <View style={styles.chipRow}>
        {TABS.map((item) => {
          const active = tab === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setTab(item)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.section}>Thư viện kiến thức</Text>
      <ListRow
        title="Rạn san hô Sơn Trà"
        subtitle="Bài đọc 4 phút · Hệ sinh thái ven bờ"
        leftIcon={<BookOpen size={19} color={COLORS.oceanTeal} />}
        onPress={() => router.push('/s82')}
      />
      <ListRow
        title="Rùa biển xanh (Chelonia mydas)"
        subtitle="Hồ sơ loài · Nguy cấp · Biển Đông"
        leftIcon={<Fish size={19} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s84')}
      />
      <ListRow
        title="Trắc nghiệm bảo vệ rạn san hô"
        subtitle="3 câu hỏi nhanh · +30 điểm kiến thức"
        leftIcon={<HelpCircle size={19} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s86')}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  chipRow: { flexDirection: 'row', gap: 8, marginTop: 16 },
  chip: {
    backgroundColor: COLORS.softIvory,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
  },
  chipActive: { backgroundColor: COLORS.deepTeal, borderColor: COLORS.deepTeal },
  chipText: { fontFamily: FONTS.bodyMedium, fontSize: 13, color: COLORS.textPrimary },
  chipTextActive: { color: COLORS.white },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 20, marginBottom: 4 },
});
