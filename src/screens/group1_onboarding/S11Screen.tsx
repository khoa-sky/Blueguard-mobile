import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { IMAGES } from '@/data/images';
import { COLORS, FONTS, RADIUS, SPACING } from '@/theme/tokens';

const TOPICS = [
  { id: 'cleanup', title: 'Dọn biển', sub: 'Sự kiện cuối tuần', img: IMAGES.cleanupTeam },
  { id: 'marine', title: 'Sinh vật biển', sub: 'Rùa & rạn san hô', img: IMAGES.oceanCover },
  { id: 'learn', title: 'Khám phá biển', sub: 'Cẩm nang thực địa', img: IMAGES.beachClean },
  { id: 'plastic', title: 'Giảm rác nhựa', sub: 'Thử thách hàng tuần', img: IMAGES.pollutionBottles },
];

export default function S11Screen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(['cleanup', 'marine', 'learn']);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label={`Tiếp tục với ${selected.length} chủ đề`} onPress={() => router.push('/s12')} />
        </View>
      }
    >
      <ScreenHeader title="Sở thích" rightLabel="Bỏ qua" onRightPress={() => router.push('/s12')} />
      <Text style={styles.h1}>Bạn thích hoạt động gì?</Text>
      <Text style={styles.sub}>Chọn chủ đề để xem gợi ý phù hợp quanh vùng biển của bạn.</Text>

      <View style={styles.grid}>
        {TOPICS.map((t) => {
          const on = selected.includes(t.id);
          return (
            <Pressable key={t.id} style={styles.item} onPress={() => toggle(t.id)}>
              <View style={[styles.photoWrap, on && styles.photoWrapOn]}>
                <Image source={t.img} style={styles.photo} resizeMode="cover" />
                <View style={[styles.check, on && styles.checkOn]}>
                  {on ? <Check size={13} color={COLORS.white} strokeWidth={2.5} /> : null}
                </View>
              </View>
              <Text style={styles.title}>{t.title}</Text>
              <Text style={styles.desc}>{t.sub}</Text>
            </Pressable>
          );
        })}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  h1: { fontFamily: FONTS.headingBold, fontSize: 25, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 14 },
  item: { width: '47.5%' },
  photoWrap: {
    height: 146,
    borderRadius: RADIUS.card,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    marginBottom: 8,
  },
  photoWrapOn: { borderColor: COLORS.oceanTeal },
  photo: { width: '100%', height: '100%' },
  check: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: { backgroundColor: COLORS.oceanTeal },
  title: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  desc: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textSecondary, marginTop: 2 },
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});
