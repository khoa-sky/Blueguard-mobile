import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { IMAGES } from '@/data/images';
import { USER } from '@/data/mockData';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S03Screen() {
  const router = useRouter();
  const [email, setEmail] = useState(USER.email);
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeScreen>
      <ScreenHeader title="BLUEGUARD" />

      <View style={styles.banner}>
        <Image source={IMAGES.beachClean} style={styles.bannerImg} resizeMode="cover" />
        <View style={styles.bannerScrim} />
        <Text style={styles.h1}>Mừng bạn trở lại</Text>
        <Text style={styles.sub}>Đăng nhập để xem hoạt động của bạn.</Text>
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
          <View style={styles.passwordWrap}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              style={styles.passwordInput}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={8}>
              <Text style={styles.toggleText}>{showPassword ? 'Ẩn' : 'Hiện'}</Text>
            </Pressable>
          </View>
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
            Chưa có tài khoản?  <Text style={styles.bottomBold}>Đăng ký</Text>
          </Text>
        </Pressable>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 128,
    borderRadius: RADIUS.card,
    overflow: 'hidden',
    padding: 20,
    justifyContent: 'flex-end',
    marginBottom: 22,
  },
  bannerImg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  bannerScrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(16, 63, 67, 0.56)' },
  h1: { fontFamily: FONTS.headingBold, fontSize: 29, color: COLORS.white },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 15, color: 'rgba(255,255,255,0.92)', marginTop: 4 },
  form: { gap: 16 },
  field: { gap: 6 },
  label: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.textPrimary },
  input: {
    height: 50,
    borderRadius: RADIUS.input,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    fontFamily: FONTS.bodyRegular,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  passwordWrap: {
    height: 50,
    borderRadius: RADIUS.input,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    fontFamily: FONTS.bodyRegular,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  toggleText: { fontFamily: FONTS.headingSemiBold, fontSize: 13, color: COLORS.oceanTeal },
  forgot: { alignSelf: 'flex-end' },
  forgotText: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.oceanTeal },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 6 },
  line: { flex: 1, height: 1, backgroundColor: COLORS.border },
  orText: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary },
  ssoRow: { flexDirection: 'row', gap: 12 },
  bottomLink: { alignItems: 'center', paddingVertical: 12 },
  bottomText: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary },
  bottomBold: { fontFamily: FONTS.headingBold, color: COLORS.oceanTeal },
});
