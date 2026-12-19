import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { USER } from '@/data/mockData';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S05Screen() {
  const router = useRouter();
  const [digits, setDigits] = useState(['2', '3', '4', '']);

  const pressKey = (k: string) => {
    if (k === '⌫') {
      const idx = digits.findLastIndex((d) => d !== '');
      if (idx >= 0) {
        const next = [...digits];
        next[idx] = '';
        setDigits(next);
      }
      return;
    }
    const idx = digits.findIndex((d) => d === '');
    if (idx >= 0) {
      const next = [...digits];
      next[idx] = k;
      setDigits(next);
    }
  };

  return (
    <SafeScreen>
      <ScreenHeader title="Xác minh email" />
      <Text style={styles.h1}>Nhập mã xác minh</Text>
      <Text style={styles.sub}>Mã gồm 4 số đã được gửi đến</Text>
      <Text style={styles.email}>{USER.email}</Text>

      <View style={styles.otpRow}>
        {digits.map((d, i) => (
          <View key={i} style={[styles.otpBox, d ? styles.otpFilled : null]}>
            <Text style={styles.otpText}>{d}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.resend}>Gửi lại mã sau 45 giây</Text>

      <PrimaryButton label="Xác minh" onPress={() => router.push('/s08')} />

      <View style={styles.keypad}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k, idx) =>
          k ? (
            <Pressable key={idx} style={styles.key} onPress={() => pressKey(k)}>
              <Text style={styles.keyText}>{k}</Text>
            </Pressable>
          ) : (
            <View key={idx} style={styles.keyEmpty} />
          )
        )}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  h1: { fontFamily: FONTS.headingBold, fontSize: 29, color: COLORS.textPrimary, marginTop: 8 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 15, color: COLORS.textSecondary, marginTop: 6 },
  email: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.oceanTeal, marginTop: 4 },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginTop: 28, marginBottom: 16 },
  otpBox: {
    flex: 1,
    height: 62,
    borderRadius: RADIUS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpFilled: { borderColor: COLORS.oceanTeal },
  otpText: { fontFamily: FONTS.headingBold, fontSize: 29, color: COLORS.textPrimary },
  resend: { textAlign: 'center', fontFamily: FONTS.bodyMedium, fontSize: 14, color: COLORS.textSecondary, marginBottom: 24 },
  keypad: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 26 },
  key: {
    width: '31%',
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyEmpty: { width: '31%', height: 52 },
  keyText: { fontFamily: FONTS.headingSemiBold, fontSize: 21, color: COLORS.textPrimary },
});
