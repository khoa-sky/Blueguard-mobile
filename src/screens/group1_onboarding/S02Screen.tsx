import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { IMAGES } from '@/data/images';
import { COLORS, FONTS, RADIUS, SPACING } from '@/theme/tokens';

export default function S02Screen() {
  const router = useRouter();
  const [lang, setLang] = useState<'vi' | 'en'>('vi');

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Tiếp tục" onPress={() => router.push('/s03')} />
        </View>
      }
    >
      <ScreenHeader />
      <View style={styles.heroWrap}>
        <Image source={IMAGES.mykheAerial} style={styles.heroImg} resizeMode="cover" />
        <View style={styles.chip}>
          <Text style={styles.chipText}>Mỹ Khê · Đà Nẵng</Text>
        </View>
      </View>

      <Text style={styles.h1}>Chọn ngôn ngữ</Text>
      <Text style={styles.sub}>Bạn có thể đổi lại bất cứ lúc nào trong phần Cài đặt.</Text>

      <View style={styles.list}>
        {[
          { key: 'vi' as const, title: 'Tiếng Việt', desc: 'Mặc định · Cộng đồng ven biển Việt Nam' },
          { key: 'en' as const, title: 'English', desc: 'International coastal community' },
        ].map((item) => {
          const active = lang === item.key;
          return (
            <Pressable
              key={item.key}
              onPress={() => setLang(item.key)}
              style={[styles.card, active && styles.cardActive]}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.desc}</Text>
              </View>
              <View style={[styles.radio, active && styles.radioActive]}>
                {active ? <Check size={14} color={COLORS.white} strokeWidth={2.5} /> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
    height: 196,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    marginBottom: 22,
    justifyContent: 'flex-end',
    padding: 14,
  },
  heroImg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.chip,
  },
  chipText: { fontFamily: FONTS.headingSemiBold, fontSize: 12, color: COLORS.textPrimary },
  h1: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, marginBottom: 20 },
  list: { gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  cardActive: { borderColor: COLORS.oceanTeal, backgroundColor: COLORS.mintSoft },
  cardTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15.5, color: COLORS.textPrimary },
  cardDesc: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textSecondary, marginTop: 2 },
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
  footer: { paddingHorizontal: SPACING.xl, paddingVertical: 16 },
});

