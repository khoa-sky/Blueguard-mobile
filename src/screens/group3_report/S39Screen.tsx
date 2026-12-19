import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StepProgress, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const AMOUNTS = [
  { id: 'small', title: 'Ít · Dưới 2 kg', sub: 'Vừa 1 túi xách tay, 1 người có thể dọn trong 10 phút' },
  { id: 'medium', title: 'Trung bình · 2 – 10 kg', sub: 'Khoảng 2 – 3 bao tải, cần nhóm nhỏ 3 – 5 người' },
  { id: 'large', title: 'Nhiều · Trên 10 kg', sub: 'Rác trải dài bờ biển, cần chiến dịch cộng đồng' },
];

const CONTEXTS = ['Bãi cát khô', 'Mép thủy triều', 'Ghềnh đá'];

export default function S39Screen() {
  const router = useRouter();
  const [amount, setAmount] = useState('medium');
  const [context, setContext] = useState('Mép thủy triều');

  return (
    <SafeScreen>
      <ScreenHeader title="Bước 3 / 5" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <StepProgress current={3} total={5} />

        <Text style={styles.title}>Có bao nhiêu rác?</Text>
        <Text style={styles.sub}>
          Ước tính nhanh giúp đội tình nguyện chuẩn bị đủ bao tải và nhân lực phù hợp.
        </Text>

        <View style={styles.list}>
          {AMOUNTS.map((item) => {
            const active = amount === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.card, active && styles.cardActive]}
                onPress={() => setAmount(item.id)}
                activeOpacity={0.85}
              >
                <View style={styles.cardBody}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardSub}>{item.sub}</Text>
                </View>
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active && <Check size={14} color={COLORS.white} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.label}>Vị trí bề mặt (tùy chọn)</Text>
        <View style={styles.chipRow}>
          {CONTEXTS.map((item) => {
            const active = context === item;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setContext(item)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Tiếp tục" onPress={() => router.push('/s40')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { fontFamily: FONTS.headingBold, fontSize: 24, color: COLORS.textPrimary, marginTop: 18 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  list: { marginTop: 18, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 15,
  },
  cardActive: { borderColor: COLORS.oceanTeal, backgroundColor: COLORS.mintSoft },
  cardBody: { flex: 1, paddingRight: 10 },
  cardTitle: { fontFamily: FONTS.bodySemiBold, fontSize: 15, color: COLORS.textPrimary },
  cardSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 3, lineHeight: 18 },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { backgroundColor: COLORS.oceanTeal, borderColor: COLORS.oceanTeal },
  label: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginTop: 22,
    marginBottom: 10,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    backgroundColor: COLORS.softIvory,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: RADIUS.full,
  },
  chipActive: { backgroundColor: COLORS.deepTeal, borderColor: COLORS.deepTeal },
  chipText: { fontFamily: FONTS.bodyMedium, fontSize: 13, color: COLORS.textPrimary },
  chipTextActive: { color: COLORS.white },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});

