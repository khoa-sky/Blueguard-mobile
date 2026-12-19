import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StepProgress, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const AMOUNTS = [
  { id: 'small', title: 'Ít', sub: 'Dưới 2 kg' },
  { id: 'medium', title: 'Vừa', sub: '2 – 10 kg' },
  { id: 'large', title: 'Nhiều', sub: 'Trên 10 kg' },
];

const CONTEXT_ITEMS = [
  { id: 'wave', title: 'Sát mép sóng', sub: 'Thủy triều có thể cuốn rác đi' },
  { id: 'grabber', title: 'Cần dụng cụ gắp', sub: 'Rác mắc trong kẽ đá hoặc bụi cây' },
  { id: 'sharp', title: 'Có vật sắc nhọn', sub: 'Kim loại gỉ, mảnh kính hoặc kim tiêm' },
];

export default function S39Screen() {
  const router = useRouter();
  const [amount, setAmount] = useState('medium');
  const [contexts, setContexts] = useState<string[]>(['wave']);

  const toggleContext = (id: string) => {
    setContexts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <SafeScreen>
      <ScreenHeader title="Bước 3 / 5" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <StepProgress current={3} total={5} />

        <Text style={styles.title}>Có bao nhiêu rác?</Text>
        <Text style={styles.sub}>Ước lượng để đội dọn biển chuẩn bị dụng cụ.</Text>

        <View style={styles.amountRow}>
          {AMOUNTS.map((item) => {
            const active = amount === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.amountCard, active && styles.amountCardActive]}
                onPress={() => setAmount(item.id)}
                activeOpacity={0.85}
              >
                <Text style={[styles.amountTitle, active && styles.amountTitleActive]}>
                  {item.title}
                </Text>
                <Text style={[styles.amountSub, active && styles.amountSubActive]}>
                  {item.sub}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Tại hiện trường</Text>
        <View style={styles.list}>
          {CONTEXT_ITEMS.map((item) => {
            const active = contexts.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.card, active && styles.cardActive]}
                onPress={() => toggleContext(item.id)}
                activeOpacity={0.85}
              >
                <View style={styles.cardBody}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardSub}>{item.sub}</Text>
                </View>
                <View style={[styles.check, active && styles.checkActive]}>
                  {active && <Check size={14} color={COLORS.white} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.safetyLink}
          onPress={() => router.push('/s16')}
          activeOpacity={0.8}
        >
          <Text style={styles.safetyLinkText}>Hướng dẫn an toàn tại bãi biển</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Tiếp tục" onPress={() => router.push('/s40')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary, marginTop: 18 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  amountRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
  amountCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  amountCardActive: {
    backgroundColor: COLORS.deepTeal,
    borderColor: COLORS.deepTeal,
  },
  amountTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 17, color: COLORS.textPrimary },
  amountTitleActive: { color: COLORS.white },
  amountSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  amountSubActive: { color: '#C9EEE0' },
  sectionTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 19,
    color: COLORS.textPrimary,
    marginTop: 26,
    marginBottom: 12,
  },
  list: { gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  cardActive: { borderColor: COLORS.oceanTeal, backgroundColor: COLORS.mintSoft },
  cardBody: { flex: 1, paddingRight: 10 },
  cardTitle: { fontFamily: FONTS.bodySemiBold, fontSize: 15, color: COLORS.textPrimary },
  cardSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 3 },
  check: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkActive: { backgroundColor: COLORS.oceanTeal, borderColor: COLORS.oceanTeal },
  safetyLink: { marginTop: 18, alignSelf: 'flex-start', paddingVertical: 4 },
  safetyLinkText: { fontFamily: FONTS.bodySemiBold, fontSize: 14, color: COLORS.oceanTeal },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
