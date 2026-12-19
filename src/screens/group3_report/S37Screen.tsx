import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S37Screen() {
  const router = useRouter();

  return (
    <SafeScreen backgroundColor={COLORS.cameraDark}>
      <ScreenHeader title="Mỹ Khê  ·  GPS ±4 m" dark />

      <View style={styles.viewfinder}>
        <Image source={IMAGES.pollutionBottles} style={styles.photo} />

        <View style={styles.topChip}>
          <Text style={styles.topChipText}>1 / 5   ·   Ảnh hiện trường</Text>
        </View>

        <View style={styles.bottomCaptionWrap}>
          <Text style={styles.bottomCaption}>Giữ điểm rác trong khung hình</Text>
        </View>
      </View>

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

      <TouchableOpacity
        style={styles.libraryWrap}
        onPress={() => router.push('/s38')}
        activeOpacity={0.8}
      >
        <Text style={styles.libraryText}>Chọn ảnh từ thư viện</Text>
      </TouchableOpacity>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  viewfinder: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  photo: { width: '100%', height: '100%' },
  topChip: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  topChipText: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.textPrimary },
  bottomCaptionWrap: {
    position: 'absolute',
    bottom: 18,
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  bottomCaption: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    color: COLORS.white,
    backgroundColor: 'rgba(17, 22, 24, 0.55)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  deck: {
    height: 96,
    backgroundColor: COLORS.cameraBar,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  shutterOuter: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.white,
  },
  useBtn: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.full,
  },
  useText: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.textPrimary },
  libraryWrap: {
    backgroundColor: COLORS.cameraBar,
    alignItems: 'center',
    paddingBottom: 16,
    paddingTop: 2,
  },
  libraryText: { fontFamily: FONTS.bodyMedium, fontSize: 14, color: COLORS.white },
});
