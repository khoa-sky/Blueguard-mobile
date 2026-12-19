import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const RANGES = ['Tháng 12', 'Quý 4', 'Cả năm 2026'];

export default function S98Screen() {
  const router = useRouter();
  const [range, setRange] = useState('Tháng 12');

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Chia sẻ ngay" onPress={() => router.push('/s91')} />
        </View>
      }
    >
      <ScreenHeader title="Chia sẻ tác động" />

      <View style={styles.storyCard}>
        <Image source={IMAGES.oceanCover} style={styles.storyImg} />
        <View style={styles.scrim} />
        <View style={styles.storyContent}>
          <Text style={styles.brand}>BLUEGUARD · {range.toUpperCase()}</Text>
          <View>
            <Text style={styles.storyBig}>12 kg</Text>
            <Text style={styles.storyText}>
              Mỹ Khê · 12 kg rác đã được đưa khỏi bờ biển · Alex Nguyễn
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.label}>Chọn mốc thời gian</Text>
      <View style={styles.chipRow}>
        {RANGES.map((item) => {
          const active = range === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setRange(item)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  storyCard: {
    marginTop: 8,
    height: 360,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  storyImg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  scrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(16, 63, 67, 0.42)' },
  storyContent: {
    flex: 1,
    padding: 22,
    justifyContent: 'space-between',
  },
  brand: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.white, letterSpacing: 1.2 },
  storyBig: { fontFamily: FONTS.headingBold, fontSize: 44, color: COLORS.white },
  storyText: { fontFamily: FONTS.bodyMedium, fontSize: 15, color: COLORS.white, marginTop: 6, lineHeight: 22 },
  label: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.textPrimary, marginTop: 20, marginBottom: 10 },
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
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});

