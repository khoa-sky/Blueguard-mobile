import React, { useState } from 'react';
import { ScrollView, View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Check, Search } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const BEACHES = [
  {
    id: 'mykhe',
    name: 'Mỹ Khê, Đà Nẵng',
    cta: 'Chọn Biển Mỹ Khê',
    sub: '200 m · Vị trí hiện tại',
    image: IMAGES.mykheAerial,
  },
  {
    id: 'nonnuoc',
    name: 'Non Nước, Đà Nẵng',
    cta: 'Chọn Biển Non Nước',
    sub: '5,4 km · 2 báo cáo gần đây',
    image: IMAGES.pollutionShore,
  },
  {
    id: 'anbang',
    name: 'An Bàng, Hội An',
    cta: 'Chọn Biển An Bàng',
    sub: '18,2 km · Trạm tình nguyện',
    image: IMAGES.beachClean,
  },
];

export default function S32Screen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('mykhe');
  const activeBeach = BEACHES.find((b) => b.id === selected) ?? BEACHES[0];

  return (
    <SafeScreen scroll={false}>
      <ScreenHeader title="Chọn vị trí" rightLabel="Bản đồ" onRightPress={() => router.push('/s33')} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.searchWrap}>
          <Search size={18} color={COLORS.iconSlate} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Tìm bãi biển, vịnh hoặc bán đảo"
            placeholderTextColor={COLORS.textSecondary}
            style={styles.input}
          />
        </View>

        <View style={styles.mapWrap}>
          <Image source={IMAGES.mykheAerial} style={styles.mapImg} />
          <View style={styles.pinBadge}>
            <Text style={styles.pinText}>GPS · Mỹ Khê</Text>
          </View>
        </View>

        <Text style={styles.secTitle}>Bãi biển đã lưu</Text>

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
                <Image source={beach.image} style={styles.thumb} />
                <View style={styles.cardBody}>
                  <Text style={styles.cardTitle}>{beach.name}</Text>
                  <Text style={styles.cardSub}>{beach.sub}</Text>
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
          label={activeBeach.cta}
          onPress={() => router.push('/s21')}
        />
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
    borderRadius: RADIUS.input,
    paddingHorizontal: 14,
    height: 46,
    marginTop: 6,
  },
  input: { flex: 1, fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textPrimary },
  mapWrap: {
    marginTop: 14,
    height: 176,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  mapImg: { width: '100%', height: '100%' },
  pinBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  pinText: { fontFamily: FONTS.headingSemiBold, fontSize: 11, color: COLORS.textPrimary },
  secTitle: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary, marginTop: 22 },
  list: { marginTop: 12, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 12,
  },
  cardActive: {
    borderColor: COLORS.oceanTeal,
    backgroundColor: COLORS.mintSoft,
  },
  thumb: { width: 64, height: 64, borderRadius: 12 },
  cardBody: { flex: 1 },
  cardTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  cardSub: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary, marginTop: 3 },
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

