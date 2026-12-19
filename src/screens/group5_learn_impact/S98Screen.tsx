import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const RANGES = ['Tháng 12', 'Quý 4/2026', 'Cả năm'];

export default function S98Screen() {
  const router = useRouter();
  const [range, setRange] = useState('Quý 4/2026');

  const periodTag =
    range === 'Tháng 12'
      ? 'THÁNG 12   /   2026'
      : range === 'Cả năm'
        ? 'CẢ NĂM   /   2026'
        : 'QUÝ IV   /   2026';

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Chia sẻ" onPress={() => router.push('/s91')} />
        </View>
      }
    >
      <ScreenHeader title="Chia sẻ tác động" />

      <View style={styles.storyCard}>
        <Image source={IMAGES.oceanCover} style={styles.storyImg} />
        <View style={styles.scrim} />
        <View style={styles.storyContent}>
          <View style={styles.topRow}>
            <Text style={styles.brand}>BLUEGUARD</Text>
            <Text style={styles.periodTag}>{periodTag}</Text>
          </View>
          <View>
            <Text style={styles.location}>Mỹ Khê</Text>
            <Text style={styles.storyBig}>12 kg</Text>
            <Text style={styles.storyText}>rác đã được đưa khỏi bờ biển</Text>
            <View style={styles.bottomRow}>
              <Text style={styles.author}>Alex Nguyễn</Text>
              <Text style={styles.city}>ĐÀ NẴNG</Text>
            </View>
          </View>
        </View>
      </View>

      <Text style={styles.label}>Thời gian</Text>
      <View style={styles.chipRow}>
        {RANGES.map((item) => {
          const active = range === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setRange(item)}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.note}>Thẻ chỉ hiển thị tên và kết quả thu gom.</Text>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  storyCard: {
    marginTop: 8,
    height: 410,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  storyImg: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(16, 63, 67, 0.44)',
  },
  storyContent: {
    flex: 1,
    padding: 22,
    justifyContent: 'space-between',
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.white, letterSpacing: 1.2 },
  periodTag: { fontFamily: FONTS.bodyMedium, fontSize: 11, color: COLORS.white, letterSpacing: 0.8 },
  location: { fontFamily: FONTS.headingBold, fontSize: 32, color: COLORS.white },
  storyBig: { fontFamily: FONTS.headingBold, fontSize: 60, color: COLORS.white, lineHeight: 68 },
  storyText: { fontFamily: FONTS.bodyMedium, fontSize: 16, color: COLORS.white, marginTop: 4 },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.25)',
  },
  author: { fontFamily: FONTS.bodyMedium, fontSize: 12, color: COLORS.white },
  city: { fontFamily: FONTS.bodySemiBold, fontSize: 11, color: COLORS.white, letterSpacing: 1 },
  label: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 20, marginBottom: 10 },
  chipRow: { flexDirection: 'row', gap: 8 },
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
  note: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 14,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
