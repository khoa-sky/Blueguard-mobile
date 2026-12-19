import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Sparkles } from 'lucide-react-native';
import { SafeScreen, ScreenHeader } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S37Screen() {
  const router = useRouter();

  return (
    <SafeScreen backgroundColor={COLORS.cameraDark}>
      <ScreenHeader title="Mỹ Khê · GPS ±4 m" dark />

      <View style={styles.viewfinder}>
        <Image source={IMAGES.pollutionBottles} style={styles.photo} />

        {/* Clean AI suggestion pill */}
        <View style={styles.aiPill}>
          <Sparkles size={15} color={COLORS.oceanTeal} />
          <Text style={styles.aiText}>Gợi ý: Rác nhựa 94% · Lưới cá</Text>
        </View>
      </View>

      {/* Bottom shutter deck */}
      <View style={styles.deck}>
        <TouchableOpacity onPress={() => router.push('/s38')} activeOpacity={0.8}>
          <Image source={IMAGES.pollutionShore} style={styles.thumb} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.shutterOuter}
          onPress={() => router.push('/s38')}
          activeOpacity={0.85}
        >
          <View style={styles.shutterInner} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.useBtn}
          onPress={() => router.push('/s38')}
          activeOpacity={0.85}
        >
          <Text style={styles.useText}>Dùng ảnh</Text>
        </TouchableOpacity>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  viewfinder: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  photo: { width: '100%', height: '100%' },
  aiPill: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.full,
  },
  aiText: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.textPrimary },
  deck: {
    height: 112,
    backgroundColor: COLORS.cameraBar,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  shutterOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.white,
  },
  useBtn: {
    backgroundColor: COLORS.oceanTeal,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.full,
  },
  useText: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.white },
});

