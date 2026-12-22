import React from 'react';
import { translate } from '@/data/translate';
import { useFocusEffect } from 'expo-router';
import { Image, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { SvgXml, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { FIGMA_IMAGES } from '@/data/images';
import { COLORS, FONTS } from '@/theme/tokens';

const statusIcons = `<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="66" height="14" viewBox="0 0 66 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="status-icons">
<path id="Vector" d="M3 9H2C1.44772 9 1 9.44772 1 10V12C1 12.5523 1.44772 13 2 13H3C3.55228 13 4 12.5523 4 12V10C4 9.44772 3.55228 9 3 9Z" fill="white"/>
<path id="Vector_2" d="M8 7H7C6.44772 7 6 7.44772 6 8V12C6 12.5523 6.44772 13 7 13H8C8.55228 13 9 12.5523 9 12V8C9 7.44772 8.55228 7 8 7Z" fill="white"/>
<path id="Vector_3" d="M13 4H12C11.4477 4 11 4.44772 11 5V12C11 12.5523 11.4477 13 12 13H13C13.5523 13 14 12.5523 14 12V5C14 4.44772 13.5523 4 13 4Z" fill="white"/>
<path id="Vector_4" d="M18 2H17C16.4477 2 16 2.44772 16 3V12C16 12.5523 16.4477 13 17 13H18C18.5523 13 19 12.5523 19 12V3C19 2.44772 18.5523 2 18 2Z" fill="white"/>
<path id="Vector_5" d="M26 5.5C28.8 3 33.2 3 36 5.5M28.2 8C29.8 6.5 32.2 6.5 33.8 8M31 10.8H31.02" stroke-width="1.6" stroke-linecap="round" stroke="white"/>
<path id="Vector_6" d="M44.5 2.5H59.5C60.8807 2.5 62 3.61929 62 5V9C62 10.3807 60.8807 11.5 59.5 11.5H44.5C43.1193 11.5 42 10.3807 42 9V5C42 3.61929 43.1193 2.5 44.5 2.5Z" stroke-width="1.3" stroke="white"/>
<path id="Vector_7" d="M57 4.5H45C44.4477 4.5 44 4.94772 44 5.5V8.5C44 9.05228 44.4477 9.5 45 9.5H57C57.5523 9.5 58 9.05228 58 8.5V5.5C58 4.94772 57.5523 4.5 57 4.5Z" fill="white"/>
<path id="Vector_8" d="M65 6C65 5.44772 64.5523 5 64 5C63.4477 5 63 5.44772 63 6V8C63 8.55228 63.4477 9 64 9C64.5523 9 65 8.55228 65 8V6Z" fill="white"/>
</g>
</svg>`;

export default function S01Screen() {
  const router = useRouter();
  const [, refresh] = React.useReducer(count => count + 1, 0);
  useFocusEffect(React.useCallback(() => { refresh(); }, []));
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scale = Math.min(width / 390, (height - insets.top - insets.bottom) / 776, height / 844);
  const bottom = Math.max(insets.bottom, 24 * scale);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      {/* Both reef layers in frame 6:5 have the same dimensions and SHA-1. */}
      {['Real Underwater Coral Photo', 'Pexels / 4610202 · reef'].map(name => (
        <Image key={name} accessible={false} source={FIGMA_IMAGES['771207511227']}
          style={styles.bg} resizeMode="cover" />
      ))}
      <Svg width="100%" height="100%" style={styles.bg} pointerEvents="none">
        <Defs>
          <LinearGradient id="surface" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0" stopColor="#002830" stopOpacity={66 / 255} />
            <Stop offset="1" stopColor="#00272d" stopOpacity={240 / 255} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#surface)" />
      </Svg>
      {Platform.OS === 'web' && (
        <>
          <View pointerEvents="none" style={styles.status}>
            <Text style={{ fontFamily: FONTS.bodySemiBold, fontSize: 14, color: COLORS.white }}>9:41</Text>
            <SvgXml xml={statusIcons} width={66} height={14} />
          </View>
          <View pointerEvents="none" style={styles.indicator}>
            <View style={{ width: 134, height: 5, borderRadius: 99, backgroundColor: '#ffffff73' }} />
          </View>
        </>
      )}
      <Text style={[styles.brand, { top: Math.max(insets.top, 44 * scale) + 25 * scale + (Platform.OS === 'web' ? 1 : 0) }]}>BLUEGUARD</Text>
      <View style={{ width: 390, height: 383, position: 'absolute', bottom,
        transformOrigin: 'bottom center', transform: [{ scale }] }}>
        <Text style={styles.hero}>{translate('Biển sạch hơn')}</Text>
        <Text style={styles.italic}>{translate('từ nơi bạn đứng.')}</Text>
        <Text style={styles.sub}>{translate('Báo điểm rác, tìm nhóm dọn biển và\nxem bờ biển thay đổi sau mỗi lần góp sức.')}</Text>
        <Pressable accessibilityRole="button" style={[styles.button, styles.primary]} onPress={() => router.push('/s02')}>
          <Text style={styles.label}>{translate('Bắt đầu')}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" style={[styles.button, styles.link]} onPress={() => router.push('/s03')}>
          <Text style={styles.linkText}>{translate('Tôi đã có tài khoản')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  status: { position: 'absolute', top: 0, width: '100%', height: 44, paddingHorizontal: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  indicator: { position: 'absolute', bottom: 0, width: '100%', height: 24, alignItems: 'center', justifyContent: 'center' },
  root: { flex: 1, alignItems: 'center', backgroundColor: COLORS.deepTeal },
  bg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  brand: { position: 'absolute', fontFamily: 'BeVietnamPro_800ExtraBold', fontSize: 15, lineHeight: 22, letterSpacing: 0.75, color: COLORS.white },
  hero: { top: Platform.OS === 'web' ? 2 : 0, marginLeft: 22, fontFamily: FONTS.headingBold, fontSize: 40, lineHeight: 50, letterSpacing: -1.2, color: COLORS.white },
  italic: { marginLeft: 22, marginTop: 4, fontFamily: 'Lora_400Regular_Italic', fontSize: 38, lineHeight: 48, letterSpacing: -1.14, color: COLORS.white },
  sub: { top: Platform.OS === 'web' ? 1 : 0, marginLeft: 23, marginTop: 26, fontFamily: 'BeVietnamPro_500Medium', fontSize: 15, lineHeight: 22, color: COLORS.white },
  button: { marginHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  primary: { marginTop: 72, height: 54, backgroundColor: COLORS.white, borderRadius: 16 },
  label: { fontFamily: FONTS.headingSemiBold, fontSize: 15, lineHeight: 22, color: COLORS.deepTeal },
  link: { marginTop: 16, height: 46 },
  linkText: { fontFamily: FONTS.headingSemiBold, fontSize: 14, lineHeight: 21, color: COLORS.white },
});
