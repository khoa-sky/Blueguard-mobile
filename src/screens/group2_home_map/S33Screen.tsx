import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, SlidersHorizontal, MapPin, ChevronRight } from 'lucide-react-native';
import { SafeScreen, BottomNav } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const FILTERS = ['Danh sách', 'Chờ xác minh', 'Đã dọn sạch'];

export default function S33Screen() {
  const router = useRouter();
  const [filter, setFilter] = useState('Danh sách');

  return (
    <SafeScreen scroll={false}>
      <View style={styles.mapContainer}>
        <Image source={IMAGES.mykheAerial} style={styles.mapBg} />
        <View style={styles.mapTint} />

        {/* Floating search + filter */}
        <View style={styles.topOverlay}>
          <View style={styles.searchRow}>
            <TouchableOpacity
              style={styles.searchBar}
              onPress={() => router.push('/s35')}
              activeOpacity={0.85}
            >
              <Search size={18} color={COLORS.iconSlate} />
              <Text style={styles.searchText}>Tìm bãi biển hoặc mã báo cáo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.filterBtn}
              onPress={() => router.push('/s35')}
              activeOpacity={0.85}
            >
              <SlidersHorizontal size={18} color={COLORS.deepTeal} />
            </TouchableOpacity>
          </View>

          <View style={styles.chipRow}>
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setFilter(item)}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Clickable coastline pins */}
        <TouchableOpacity
          style={[styles.pin, { top: '38%', left: '24%' }]}
          onPress={() => router.push('/s34')}
        >
          <MapPin size={14} color={COLORS.white} />
          <Text style={styles.pinLabel}>BG-001</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.pin, styles.pinSecondary, { top: '50%', left: '58%' }]}
          onPress={() => router.push('/s34')}
        >
          <MapPin size={14} color={COLORS.white} />
          <Text style={styles.pinLabel}>BG-002</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.pin, styles.pinSuccess, { top: '28%', left: '62%' }]}
          onPress={() => router.push('/s34')}
        >
          <MapPin size={14} color={COLORS.white} />
          <Text style={styles.pinLabel}>BG-003</Text>
        </TouchableOpacity>

        {/* Bottom preview card */}
        <TouchableOpacity
          style={styles.previewCard}
          onPress={() => router.push('/s34')}
          activeOpacity={0.9}
        >
          <Image source={IMAGES.pollutionBottles} style={styles.previewImg} />
          <View style={styles.previewBody}>
            <Text style={styles.previewTitle}>Bắc Mỹ Khê</Text>
            <Text style={styles.previewSub}>BG-001 · Cách bạn 400 m</Text>
            <View style={styles.previewFooter}>
              <View style={styles.statusPill}>
                <Text style={styles.statusText}>Chờ xác minh</Text>
              </View>
              <Text style={styles.detailLink}>Xem chi tiết  →</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <BottomNav active="home" />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  mapContainer: { flex: 1, position: 'relative' },
  mapBg: { width: '100%', height: '100%' },
  mapTint: {
    position: 'absolute', top: 0, right: 0, bottom: 0, left: 0,
    backgroundColor: 'rgba(16, 63, 67, 0.14)',
  },
  topOverlay: {
    position: 'absolute',
    top: 14,
    left: 16,
    right: 16,
    gap: 10,
  },
  searchRow: { flexDirection: 'row', gap: 10 },
  searchBar: {
    flex: 1,
    height: 46,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.full,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchText: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textMuted },
  filterBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipRow: { flexDirection: 'row', gap: 8 },
  chip: {
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: { backgroundColor: COLORS.deepTeal, borderColor: COLORS.deepTeal },
  chipText: { fontFamily: FONTS.bodyMedium, fontSize: 13, color: COLORS.textPrimary },
  chipTextActive: { color: COLORS.white },
  pin: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.warning,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  pinSecondary: { backgroundColor: COLORS.deepTeal },
  pinSuccess: { backgroundColor: COLORS.success },
  pinLabel: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.white },
  previewCard: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.hero,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  previewImg: { width: 88, height: 100, borderRadius: RADIUS.card },
  previewBody: { flex: 1 },
  previewTitle: { fontFamily: FONTS.headingBold, fontSize: 18, color: COLORS.textPrimary },
  previewSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  previewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  statusPill: {
    backgroundColor: COLORS.stone,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  statusText: { fontFamily: FONTS.headingSemiBold, fontSize: 11, color: COLORS.textPrimary },
  detailLink: { fontFamily: FONTS.headingSemiBold, fontSize: 13, color: COLORS.oceanTeal },
});


