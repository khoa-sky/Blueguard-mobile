import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, Search } from 'lucide-react-native';
import { SafeScreen } from '@/components';
import { IMAGES } from '@/data/images';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const TABS = ['Tất cả', 'Bãi biển', 'Báo cáo', 'Chiến dịch'] as const;

const RESULTS = [
  {
    id: 'r1',
    type: 'Bãi biển',
    title: 'Bãi biển Mỹ Khê',
    subtitle: 'Đà Nẵng · 3 điểm ghi nhận',
    image: IMAGES.mykheAerial,
    route: '/s32' as const,
  },
  {
    id: 'r2',
    type: 'Báo cáo',
    title: 'Rác nhựa ở Bắc Mỹ Khê',
    subtitle: 'BG-001 · Cách bạn 400 m',
    image: IMAGES.pollutionBottles,
    route: '/s34' as const,
  },
  {
    id: 'r3',
    type: 'Chiến dịch',
    title: 'Dọn biển Mỹ Khê',
    subtitle: '21/12 · 07:30 · Còn 12 chỗ',
    image: IMAGES.cleanupTeam,
    route: '/s62' as const,
  },
  {
    id: 'r4',
    type: 'Tất cả',
    title: 'Rùa biển xanh',
    subtitle: 'Hồ sơ sinh vật biển',
    image: IMAGES.oceanSunset,
    route: '/s83' as const,
  },
];

export default function S29Screen() {
  const router = useRouter();
  const [query, setQuery] = useState('Mỹ Khê');
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Tất cả');

  const filtered =
    activeTab === 'Tất cả' ? RESULTS : RESULTS.filter((r) => r.type === activeTab);

  return (
    <SafeScreen>
      <View style={styles.topRow}>
        <View style={styles.searchBox}>
          <Search size={18} color={COLORS.iconSlate} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Mỹ Khê"
            placeholderTextColor={COLORS.textMuted}
            style={styles.input}
          />
        </View>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Text style={styles.cancel}>Hủy</Text>
        </Pressable>
      </View>

      <View style={styles.chipRow}>
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <Pressable
              key={tab}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{tab}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.sec}>
        {filtered.length} kết quả cho “{query || 'Mỹ Khê'}”
      </Text>

      <View style={styles.list}>
        {filtered.map((item, idx) => (
          <Pressable
            key={item.id}
            style={[styles.row, idx < filtered.length - 1 && styles.divider]}
            onPress={() => router.push(item.route)}
          >
            <Image source={item.image} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowSub}>{item.subtitle}</Text>
            </View>
            <ChevronRight size={17} color={COLORS.textMuted} />
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.mapLink} onPress={() => router.push('/s33')}>
        <Text style={styles.mapLinkText}>Mở bản đồ khu vực  →</Text>
      </Pressable>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
    marginBottom: 14,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.input,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    paddingHorizontal: 14,
    height: 46,
  },
  input: { flex: 1, fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textPrimary },
  cancel: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.oceanTeal },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
  chip: {
    backgroundColor: COLORS.stone,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
  },
  chipActive: { backgroundColor: COLORS.deepTeal },
  chipText: { fontFamily: FONTS.headingSemiBold, fontSize: 12, color: COLORS.textPrimary },
  chipTextActive: { color: COLORS.white },
  sec: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary, marginBottom: 10 },
  list: { marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 },
  divider: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  thumb: { width: 68, height: 68, borderRadius: 12 },
  rowTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  rowSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 3 },
  mapLink: { alignSelf: 'center', paddingVertical: 14 },
  mapLinkText: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.oceanTeal },
});
