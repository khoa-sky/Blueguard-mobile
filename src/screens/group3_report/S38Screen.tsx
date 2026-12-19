import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Sparkles, Check, ShieldAlert } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StepProgress, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const CATEGORIES = [
  { id: 'plastic', title: 'Rác nhựa', sub: 'Chai nhựa, túi nilon, hộp xốp, ống hút' },
  { id: 'nets', title: 'Lưới & ngư cụ', sub: 'Lưới đánh cá, dây thừng, phao xốp' },
  { id: 'metal', title: 'Kim loại & thủy tinh', sub: 'Lon nước, mảnh chai vỡ, sắt gỉ' },
  { id: 'mixed', title: 'Rác hỗn hợp', sub: 'Vải vụn, gỗ mục, rác sinh hoạt trôi dạt' },
];

export default function S38Screen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(['plastic', 'nets']);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <SafeScreen>
      <ScreenHeader title="Bước 2 / 5" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <StepProgress current={2} total={5} />

        <Text style={styles.title}>Bạn thấy loại rác nào?</Text>

        <View style={styles.aiBanner}>
          <Sparkles size={16} color={COLORS.oceanTeal} />
          <Text style={styles.aiBannerText}>
            AI gợi ý: Nhựa và lưới đánh cá · Độ tin cậy 94%
          </Text>
        </View>

        <View style={styles.list}>
          {CATEGORIES.map((cat) => {
            const active = selected.includes(cat.id);
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.card, active && styles.cardActive]}
                onPress={() => toggle(cat.id)}
                activeOpacity={0.85}
              >
                <View style={styles.cardBody}>
                  <Text style={styles.cardTitle}>{cat.title}</Text>
                  <Text style={styles.cardSub}>{cat.sub}</Text>
                </View>
                <View style={[styles.check, active && styles.checkActive]}>
                  {active && <Check size={14} color={COLORS.white} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.safetyWrap}>
          <ListRow
            title="Lưu ý an toàn khi gặp vật sắc nhọn"
            subtitle="Xem hướng dẫn nhận biết mảnh thủy tinh, hóa chất"
            leftIcon={<ShieldAlert size={20} color={COLORS.warning} />}
            onPress={() => router.push('/s16')}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Ước tính lượng rác" onPress={() => router.push('/s39')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { fontFamily: FONTS.headingBold, fontSize: 24, color: COLORS.textPrimary, marginTop: 18 },
  aiBanner: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.mintSoft,
    borderRadius: RADIUS.card,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  aiBannerText: { fontFamily: FONTS.bodyMedium, fontSize: 13, color: COLORS.textPrimary, flex: 1 },
  list: { marginTop: 16, gap: 10 },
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
  cardBody: { flex: 1 },
  cardTitle: { fontFamily: FONTS.bodySemiBold, fontSize: 15, color: COLORS.textPrimary },
  cardSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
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
  safetyWrap: { marginTop: 16 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});

