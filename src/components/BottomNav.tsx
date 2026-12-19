import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BarChart3, Home, Plus, User, Users } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export type BottomTabKey = 'home' | 'cleanups' | 'report' | 'impact' | 'profile';

export function BottomNav({ active }: { active: BottomTabKey }) {
  const router = useRouter();

  const go = (path: string) => router.replace(path as never);

  return (
    <View style={styles.bar}>
      <Pressable style={styles.tab} onPress={() => go('/s21')}>
        <View style={[styles.pill, active === 'home' && styles.pillActive]}>
          <Home size={20} color={active === 'home' ? COLORS.deepTeal : COLORS.textMuted} strokeWidth={1.7} />
        </View>
        <Text style={[styles.lbl, active === 'home' && styles.lblActive]}>Trang chủ</Text>
      </Pressable>

      <Pressable style={styles.tab} onPress={() => go('/s61')}>
        <View style={[styles.pill, active === 'cleanups' && styles.pillActive]}>
          <Users size={20} color={active === 'cleanups' ? COLORS.deepTeal : COLORS.textMuted} strokeWidth={1.7} />
        </View>
        <Text style={[styles.lbl, active === 'cleanups' && styles.lblActive]}>Dọn rác</Text>
      </Pressable>

      <Pressable style={styles.fabWrap} onPress={() => go('/s36')}>
        <View style={styles.fab}>
          <Plus size={24} color={COLORS.white} strokeWidth={2.2} />
        </View>
        <Text style={[styles.lbl, styles.lblActive]}>Báo cáo</Text>
      </Pressable>

      <Pressable style={styles.tab} onPress={() => go('/s91')}>
        <View style={[styles.pill, active === 'impact' && styles.pillActive]}>
          <BarChart3 size={20} color={active === 'impact' ? COLORS.deepTeal : COLORS.textMuted} strokeWidth={1.7} />
        </View>
        <Text style={[styles.lbl, active === 'impact' && styles.lblActive]}>Tác động</Text>
      </Pressable>

      <Pressable style={styles.tab} onPress={() => go('/s99')}>
        <View style={[styles.pill, active === 'profile' && styles.pillActive]}>
          <User size={20} color={active === 'profile' ? COLORS.deepTeal : COLORS.textMuted} strokeWidth={1.7} />
        </View>
        <Text style={[styles.lbl, active === 'profile' && styles.lblActive]}>Cá nhân</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
    paddingBottom: 14,
    paddingHorizontal: 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  pillActive: {
    backgroundColor: COLORS.stone,
  },
  fabWrap: {
    flex: 1,
    alignItems: 'center',
    marginTop: -22,
    gap: 4,
  },
  fab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.deepTeal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lbl: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  lblActive: {
    fontFamily: FONTS.headingSemiBold,
    color: COLORS.deepTeal,
  },
});
