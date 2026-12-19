import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Minus, Plus } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S67Screen() {
  const router = useRouter();
  const [kg, setKg] = useState(12);
  const [bags, setBags] = useState(6);

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Hoàn tất & xem tác động" onPress={() => router.push('/s91')} />
        </View>
      }
    >
      <ScreenHeader title="Ghi nhận kết quả" />

      <Text style={styles.title}>Tổng kết đợt dọn biển</Text>
      <Text style={styles.sub}>Dọn biển Mỹ Khê · 21/12 · Chòi cứu hộ số 2</Text>

      <Image source={IMAGES.cleanupSort} style={styles.photo} />

      <View style={styles.counterCard}>
        <View style={styles.counterRow}>
          <View>
            <Text style={styles.counterLabel}>Khối lượng rác thu gom</Text>
            <Text style={styles.counterSub}>Ước tính toàn đội</Text>
          </View>
          <View style={styles.stepper}>
            <TouchableOpacity style={styles.stepBtn} onPress={() => setKg(Math.max(1, kg - 1))}>
              <Minus size={16} color={COLORS.deepTeal} />
            </TouchableOpacity>
            <Text style={styles.stepVal}>{kg} kg</Text>
            <TouchableOpacity style={styles.stepBtn} onPress={() => setKg(kg + 1)}>
              <Plus size={16} color={COLORS.deepTeal} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.counterRow}>
          <View>
            <Text style={styles.counterLabel}>Số bao rác đã phân loại</Text>
            <Text style={styles.counterSub}>Nhựa, lưới cá & rác hỗn hợp</Text>
          </View>
          <View style={styles.stepper}>
            <TouchableOpacity style={styles.stepBtn} onPress={() => setBags(Math.max(1, bags - 1))}>
              <Minus size={16} color={COLORS.deepTeal} />
            </TouchableOpacity>
            <Text style={styles.stepVal}>{bags} bao</Text>
            <TouchableOpacity style={styles.stepBtn} onPress={() => setBags(bags + 1)}>
              <Plus size={16} color={COLORS.deepTeal} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FONTS.headingBold, fontSize: 22, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  photo: { width: '100%', height: 185, borderRadius: RADIUS.hero, marginTop: 16 },
  counterCard: {
    marginTop: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  counterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  counterLabel: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.textPrimary },
  counterSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepVal: { fontFamily: FONTS.headingBold, fontSize: 15, color: COLORS.textPrimary, minWidth: 50, textAlign: 'center' },
  divider: { height: 1, backgroundColor: COLORS.divider, marginVertical: 14 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
