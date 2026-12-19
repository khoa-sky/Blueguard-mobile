import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark, ChevronRight } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, HeroPhotoCard, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const TABS = ['San hô', 'Rùa biển', 'Lưới ma', 'An toàn'];

export default function S81Screen() {
  const router = useRouter();
  const [tab, setTab] = useState('San hô');

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Báo điểm rác ven biển" onPress={() => router.push('/s31')} />
        </View>
      }
    >
      <ScreenHeader
        title="Khám phá biển"
        rightLabel="Đã lưu"
        onRightPress={() => router.push('/s82')}
      />

      <HeroPhotoCard
        image={IMAGES.oceanSunset}
        chipLabel="Bài đọc nổi bật"
        title="Sự sống ở rạn san hô"
        subtitle="Ghi chép Sơn Trà   ·   4 phút đọc"
        height={240}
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
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.section}>Góc khám phá</Text>

      <TouchableOpacity
        style={styles.thumbRow}
        onPress={() => router.push('/s82')}
        activeOpacity={0.8}
      >
        <Image source={IMAGES.oceanSunset} style={styles.thumb} />
        <View style={styles.thumbBody}>
          <Text style={styles.rowTitle}>Học về rạn san hô</Text>
          <Text style={styles.rowSub}>3 phần   ·   10 phút   ·   +30 điểm</Text>
        </View>
        <ChevronRight size={18} color={COLORS.textMuted} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.thumbRow}
        onPress={() => router.push('/s84')}
        activeOpacity={0.8}
      >
        <Image source={IMAGES.oceanCover} style={styles.thumb} />
        <View style={styles.thumbBody}>
          <Text style={styles.rowTitle}>Bộ sưu tập sinh vật</Text>
          <Text style={styles.rowSub}>4 sinh vật biển tiêu biểu</Text>
        </View>
        <ChevronRight size={18} color={COLORS.textMuted} />
      </TouchableOpacity>

      <ListRow
        title="Tiếp tục đọc"
        subtitle="3 nội dung đã lưu"
        leftIcon={<Bookmark size={19} color={COLORS.oceanTeal} />}
        onPress={() => router.push('/s86')}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  chip: {
    backgroundColor: COLORS.softIvory,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
  },
  chipActive: { backgroundColor: COLORS.deepTeal, borderColor: COLORS.deepTeal },
  chipText: { fontFamily: FONTS.bodyMedium, fontSize: 12, color: COLORS.textPrimary },
  chipTextActive: { color: COLORS.white },
  section: {
    fontFamily: FONTS.headingBold,
    fontSize: 19,
    color: COLORS.textPrimary,
    marginTop: 22,
    marginBottom: 10,
  },
  thumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  thumb: { width: 80, height: 65, borderRadius: RADIUS.sm },
  thumbBody: { flex: 1 },
  rowTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  rowSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
