import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { USER } from '@/data/mockData';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S03Screen() {
  const router = useRouter();
  const [email, setEmail] = useState(USER.email);
  const [password, setPassword] = useState('••••••••••••');

  return (
    <SafeScreen>
      <ScreenHeader title="BLUEGUARD" />

      <View style={styles.banner}>
        <Text style={styles.h1}>Mừng bạn trở lại</Text>
        <Text style={styles.sub}>Đăng nhập để xem hoạt động bảo vệ biển của bạn.</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Mật khẩu</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
          />
        </View>

        <Pressable style={styles.forgot} onPress={() => router.push('/s05')}>
          <Text style={styles.forgotText}>Quên mật khẩu?</Text>
        </Pressable>

        <PrimaryButton label="Đăng nhập" onPress={() => router.push('/s08')} />

        <View style={styles.dividerRow}>
          <View style={styles.line} />
          <Text style={styles.orText}>Hoặc tiếp tục với</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.ssoRow}>
          <PrimaryButton
            label="Google"
            variant="secondary"
            onPress={() => router.push('/s08')}
            style={{ flex: 1 }}
          />
          <PrimaryButton
            label="Apple"
            variant="secondary"
            onPress={() => router.push('/s08')}
            style={{ flex: 1 }}
          />
        </View>

        <Pressable style={styles.bottomLink} onPress={() => router.push('/s04')}>
          <Text style={styles.bottomText}>
            Chưa có tài khoản? <Text style={styles.bottomBold}>Đăng ký</Text>
          </Text>
        </Pressable>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: COLORS.mintSurface,
    borderRadius: RADIUS.card,
    padding: 20,
    marginBottom: 22,
  },
  h1: { fontFamily: FONTS.headingBold, fontSize: 25, color: COLORS.textPrimary },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 13.5, color: COLORS.textSecondary, marginTop: 4 },
  form: { gap: 16 },
  field: { gap: 6 },
  label: { fontFamily: FONTS.headingSemiBold, fontSize: 13, color: COLORS.textPrimary },
  input: {
    height: 50,
    borderRadius: RADIUS.input,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    fontFamily: FONTS.bodyRegular,
    fontSize: 14.5,
    color: COLORS.textPrimary,
  },
  forgot: { alignSelf: 'flex-end' },
  forgotText: { fontFamily: FONTS.headingSemiBold, fontSize: 13, color: COLORS.oceanTeal },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 6 },
  line: { flex: 1, height: 1, backgroundColor: COLORS.border },
  orText: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textMuted },
  ssoRow: { flexDirection: 'row', gap: 12 },
  bottomLink: { alignItems: 'center', paddingVertical: 12 },
  bottomText: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary },
  bottomBold: { fontFamily: FONTS.headingBold, color: COLORS.textPrimary },
});
