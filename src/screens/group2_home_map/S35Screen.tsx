import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, Check } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton, ListRow } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const AREAS = ['Mỹ Khê', 'Sơn Trà', 'Mân Thái'];
const STATUSES = ['Chờ xác minh', 'Đã xác minh', 'Đã dọn sạch'];
const DISTANCES = ['1 km', '5 km', '10 km', 'Tất cả'];

export default function S35Screen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('Mỹ Khê');
  const [statuses, setStatuses] = useState<string[]>(['Chờ xác minh', 'Đã xác minh']);
  const [distance, setDistance] = useState('5 km');

  const toggleStatus = (item: string) => {
    setStatuses((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const resetAll = () => {
    setQuery('');
    setArea('Mỹ Khê');
    setStatuses(['Chờ xác minh', 'Đã xác minh']);
    setDistance('5 km');
  };

  return (
    <SafeScreen scroll={false}>
      <ScreenHeader title="Bộ lọc bản đồ" rightLabel="Đặt lại" onRightPress={resetAll} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.searchWrap}>
          <Search size={18} color={COLORS.iconSlate} />
          <TextInput
            style={styles.input}
            placeholder="Khu vực hoặc mã báo cáo"
            placeholderTextColor={COLORS.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <Text style={styles.label}>Khu vực</Text>
        <View style={styles.chipRow}>
          {AREAS.map((item) => {
            const active = area === item;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setArea(item)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.label}>Tình trạng</Text>
        <View style={styles.checkList}>
          {STATUSES.map((item, idx) => {
            const checked = statuses.includes(item);
            return (
              <TouchableOpacity
                key={item}
                style={[styles.checkRow, idx === STATUSES.length - 1 && { borderBottomWidth: 0 }]}
                onPress={() => toggleStatus(item)}
              >
                <Text style={styles.checkLabel}>{item}</Text>
                <View style={[styles.checkbox, checked && styles.checkboxActive]}>
                  {checked && <Check size={14} color={COLORS.white} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.label}>Khoảng cách</Text>
        <View style={styles.chipRow}>
          {DISTANCES.map((item) => {
            const active = distance === item;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setDistance(item)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ marginTop: 18 }}>
          <ListRow
            title="Xem danh sách điểm rác"
            subtitle="Nhựa, lưới, ngư cụ và xốp"
            onPress={() => router.push('/s22')}
            showDivider={false}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Hiển thị 3 điểm phù hợp" onPress={() => router.push('/s33')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: RADIUS.card,
    paddingHorizontal: 14,
    height: 48,
    marginTop: 6,
  },
  input: { flex: 1, fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textPrimary },
  label: {
    fontFamily: FONTS.headingBold,
    fontSize: 20,
    color: COLORS.textPrimary,
    marginTop: 22,
    marginBottom: 10,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    backgroundColor: COLORS.softIvory,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: RADIUS.full,
  },
  chipActive: { backgroundColor: COLORS.deepTeal, borderColor: COLORS.deepTeal },
  chipText: { fontFamily: FONTS.bodyMedium, fontSize: 14, color: COLORS.textPrimary },
  chipTextActive: { color: COLORS.white },
  checkList: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  checkLabel: { fontFamily: FONTS.bodyRegular, fontSize: 15, color: COLORS.textPrimary },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: { backgroundColor: COLORS.oceanTeal, borderColor: COLORS.oceanTeal },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});

