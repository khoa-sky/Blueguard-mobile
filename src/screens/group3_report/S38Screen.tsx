import React, { useState } from 'react';
import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Check, ShieldAlert } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StepProgress, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const CATEGORIES = [
  { id: 'plastic', title: 'Rác nhựa', sub: 'Chai lọ, túi nilon, hộp xốp' },
  { id: 'nets', title: 'Lưới và ngư cụ', sub: 'Lưới cá, dây câu, phao' },
  { id: 'metal', title: 'Kim loại và thủy tinh', sub: 'Lon, mảnh kính, nắp chai' },
  { id: 'mixed', title: 'Rác hỗn hợp', sub: 'Vải, cao su, gỗ vụn' },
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
        <Text style={styles.sub}>Kiểm tra các loại rác nhận diện từ ảnh.</Text>

        <View style={styles.aiCard}>
          <Image source={IMAGES.pollutionBottles} style={styles.aiThumb} />
          <View style={styles.aiBody}>
            <Text style={styles.aiTitle}>Nhựa và lưới đánh cá</Text>
            <Text style={styles.aiSub}>Gợi ý từ ảnh  ·  Chọn nhiều loại</Text>
          </View>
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

        <TouchableOpacity
          style={styles.safetyBox}
          onPress={() => router.push('/s16')}
          activeOpacity={0.85}
        >
          <ShieldAlert size={18} color={COLORS.warning} />
          <Text style={styles.safetyText}>
            {'Có vật sắc nhọn hoặc hóa chất?\nXem hướng dẫn an toàn.'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Tiếp tục" onPress={() => router.push('/s39')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary, marginTop: 18 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  aiCard: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.mintSoft,
    borderRadius: RADIUS.card,
    padding: 12,
  },
  aiThumb: { width: 64, height: 64, borderRadius: RADIUS.sm },
  aiBody: { flex: 1 },
  aiTitle: { fontFamily: FONTS.bodySemiBold, fontSize: 15, color: COLORS.textPrimary },
  aiSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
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
  cardSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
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
  safetyBox: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.warningSoft,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  safetyText: {
    flex: 1,
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    color: COLORS.warning,
    lineHeight: 19,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
