import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { LEADERBOARD } from '@/data/mockData';

export default function S75Screen() {
  const router = useRouter();
  const [tab, setTab] = useState<'week' | 'month'>('month');

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Xem CLB Bờ Biển Xanh" onPress={() => router.push('/s78')} />
        </View>
      }
    >
      <ScreenHeader title="Bảng xếp hạng" />

      <View style={styles.segment}>
        <TouchableOpacity
          style={[styles.segBtn, tab === 'week' && styles.segActive]}
          onPress={() => setTab('week')}
        >
          <Text style={[styles.segText, tab === 'week' && styles.segTextActive]}>Tuần này</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.segBtn, tab === 'month' && styles.segActive]}
          onPress={() => setTab('month')}
        >
          <Text style={[styles.segText, tab === 'month' && styles.segTextActive]}>Tháng này</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.list}>
        {LEADERBOARD.map((item) => {
          const isUser = item.name.includes('Alex');
          return (
            <View key={item.rank} style={[styles.row, isUser && styles.rowHighlight]}>
              <Text style={styles.rank}>#{item.rank}</Text>
              <View style={styles.body}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>{item.area}</Text>
              </View>
              <Text style={styles.score}>{item.kg} kg</Text>
            </View>
          );
        })}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  segment: {
    marginTop: 8,
    flexDirection: 'row',
    backgroundColor: COLORS.stone,
    borderRadius: RADIUS.full,
    padding: 4,
  },
  segBtn: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: RADIUS.full },
  segActive: { backgroundColor: COLORS.white },
  segText: { fontFamily: FONTS.bodyMedium, fontSize: 13, color: COLORS.textSecondary },
  segTextActive: { color: COLORS.deepTeal, fontFamily: FONTS.bodySemiBold },
  list: { marginTop: 18, gap: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 14,
    gap: 12,
  },
  rowHighlight: { backgroundColor: COLORS.mintSoft, borderColor: COLORS.oceanTeal },
  rank: { fontFamily: FONTS.headingBold, fontSize: 16, color: COLORS.deepTeal, width: 32 },
  body: { flex: 1 },
  name: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textSecondary, marginTop: 2 },
  score: { fontFamily: FONTS.headingBold, fontSize: 15, color: COLORS.oceanTeal },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
