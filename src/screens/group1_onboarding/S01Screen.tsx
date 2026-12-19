import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components';
import { IMAGES } from '@/data/images';
import { COLORS, FONTS, SPACING } from '@/theme/tokens';

export default function S01Screen() {
  const router = useRouter();

  return (
    <View style={styles.root}>
      <Image source={IMAGES.oceanCover} style={styles.bg} resizeMode="cover" />
      <View style={styles.scrim} />
      <SafeAreaView style={styles.safe}>
        <Text style={styles.brand}>BLUEGUARD</Text>

        <View style={styles.bottom}>
          <Text style={styles.hero}>Biển sạch hơn{'\n'}từ nơi bạn đứng.</Text>
          <Text style={styles.sub}>
            Báo điểm rác, tìm nhóm dọn biển và xem bờ biển thay đổi sau mỗi lần góp sức.
          </Text>

          <PrimaryButton
            label="Bắt đầu"
            variant="white"
            onPress={() => router.push('/s02')}
            style={{ marginTop: 28 }}
          />
          <Pressable onPress={() => router.push('/s03')} style={styles.linkBtn}>
            <Text style={styles.linkText}>Tôi đã có tài khoản</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.deepTeal },
  bg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  scrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(10, 32, 36, 0.56)' },
  safe: {
    flex: 1,
    maxWidth: 430,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingTop: 24,
    paddingBottom: 28,
  },
  brand: {
    textAlign: 'center',
    fontFamily: FONTS.headingBold,
    fontSize: 14,
    letterSpacing: 2.2,
    color: COLORS.white,
  },
  bottom: { gap: 10 },
  hero: {
    fontFamily: FONTS.headingBold,
    fontSize: 34,
    lineHeight: 42,
    color: COLORS.white,
  },
  sub: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.88)',
  },
  linkBtn: { paddingVertical: 14, alignItems: 'center' },
  linkText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 14.5,
    color: COLORS.white,
  },
});

