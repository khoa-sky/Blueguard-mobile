import React, { useState } from 'react';
import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, Check } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const BEACHES = [
  { id: 'mykhe', name: 'Bãi biển Mỹ Khê', sub: 'Sơn Trà, Đà Nẵng · Cách 1,2 km', spots: '2 điểm rác cần xử lý' },
  { id: 'sontra', name: 'Bán đảo Sơn Trà', sub: 'Bãi Đá Đen · Cách 4,8 km', spots: '1 điểm rác chờ xác minh' },
  { id: 'manthai', name: 'Bãi biển Mân Thái', sub: 'Sơn Trà, Đà Nẵng · Cách 2,6 km', spots: 'Đã dọn sạch tuần này' },
];

export default function S32Screen() {
  const router = useRouter();
  const [selected, setSelected] = useState('mykhe');
  const activeBeach = BEACHES.find((b) => b.id === selected) ?? BEACHES[0];

  return (
    <SafeScreen>
      <ScreenHeader title="Chọn vị trí" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Khu vực biển theo dõi</Text>
        <Text style={styles.sub}>
          BLUEGUARD sẽ ưu tiên hiển thị điểm rác và chiến dịch dọn biển gần khu vực này.
        </Text>

        <View style={styles.mapWrap}>
          <Image source={IMAGES.mykheAerial} style={styles.mapImg} />
          <View style={styles.pinBadge}>
            <MapPin size={14} color={COLORS.white} />
            <Text style={styles.pinText}>{activeBeach.name}</Text>
          </View>
        </View>

        <View style={styles.list}>
          {BEACHES.map((beach) => {
            const isSelected = beach.id === selected;
            return (
              <TouchableOpacity
                key={beach.id}
                style={[styles.card, isSelected && styles.cardActive]}
                onPress={() => setSelected(beach.id)}
                activeOpacity={0.85}
              >
                <View style={styles.cardBody}>
                  <Text style={styles.cardTitle}>{beach.name}</Text>
                  <Text style={styles.cardSub}>{beach.sub}</Text>
                  <Text style={styles.cardMeta}>{beach.spots}</Text>
                </View>
                <View style={[styles.radio, isSelected && styles.radioActive]}>
                  {isSelected && <Check size={14} color={COLORS.white} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          label={`Chọn ${activeBeach.name}`}
          onPress={() => router.push('/s21')}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { fontFamily: FONTS.headingBold, fontSize: 22, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  mapWrap: {
    marginTop: 16,
    height: 170,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  mapImg: { width: '100%', height: '100%' },
  pinBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.deepTeal,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  pinText: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.white },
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
  cardActive: {
    borderColor: COLORS.oceanTeal,
    backgroundColor: COLORS.mintSoft,
  },
  cardBody: { flex: 1 },
  cardTitle: { fontFamily: FONTS.bodySemiBold, fontSize: 15, color: COLORS.textPrimary },
  cardSub: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  cardMeta: { fontFamily: FONTS.bodyMedium, fontSize: 12, color: COLORS.oceanTeal, marginTop: 4 },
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
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});

