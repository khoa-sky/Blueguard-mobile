import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const TASKS = [
  { id: 'bottle', title: 'Mang bình nước cá nhân thay chai nhựa', done: true },
  { id: 'bag', title: 'Dùng túi vải khi đi chợ hoặc siêu thị', done: true },
  { id: 'straw', title: 'Từ chối ống hút và ly nhựa dùng một lần', done: false },
];

export default function S72Screen() {
  const router = useRouter();
  const [checkedIds, setCheckedIds] = useState<string[]>(['bottle', 'bag']);

  const toggle = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Xem bảng xếp hạng" onPress={() => router.push('/s75')} />
        </View>
      }
    >
      <ScreenHeader title="Chi tiết thử thách" />

      <Text style={styles.title}>7 ngày không nhựa dùng một lần</Text>
      <Text style={styles.sub}>
        Giảm thiểu rác nhựa ngay từ thói quen hằng ngày trước khi chúng trôi ra đại dương.
      </Text>

      <View style={styles.progressCard}>
        <View style={styles.progressTop}>
          <Text style={styles.progressLabel}>Tiến độ của bạn</Text>
          <Text style={styles.progressVal}>5 / 7 ngày</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: '71%' }]} />
        </View>
      </View>

      <Text style={styles.section}>Nhiệm vụ hôm nay</Text>
      <View style={styles.list}>
        {TASKS.map((task) => {
          const active = checkedIds.includes(task.id);
          return (
            <TouchableOpacity
              key={task.id}
              style={[styles.row, active && styles.rowActive]}
              onPress={() => toggle(task.id)}
              activeOpacity={0.85}
            >
              <View style={[styles.box, active && styles.boxActive]}>
                {active && <Check size={14} color={COLORS.white} />}
              </View>
              <Text style={styles.rowText}>{task.title}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FONTS.headingBold, fontSize: 22, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  progressCard: {
    marginTop: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressLabel: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.textPrimary },
  progressVal: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.oceanTeal },
  track: { height: 7, borderRadius: RADIUS.full, backgroundColor: COLORS.mutedBar, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: COLORS.oceanTeal, borderRadius: RADIUS.full },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary, marginTop: 22, marginBottom: 10 },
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
  rowActive: { backgroundColor: COLORS.mintSoft, borderColor: COLORS.oceanTeal },
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxActive: { backgroundColor: COLORS.oceanTeal, borderColor: COLORS.oceanTeal },
  rowText: { flex: 1, fontFamily: FONTS.bodyMedium, fontSize: 14, color: COLORS.textPrimary },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
