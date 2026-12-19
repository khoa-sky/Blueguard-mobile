import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { USER } from '@/data/mockData';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S04Screen() {
  const router = useRouter();
  const [name, setName] = useState(USER.name);
  const [email, setEmail] = useState(USER.email);
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(true);

  return (
    <SafeScreen>
      <ScreenHeader title="BLUEGUARD" />
      <Text style={styles.h1}>Tạo tài khoản</Text>
      <Text style={styles.sub}>Dùng email để lưu lại những lần góp sức.</Text>

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Họ và tên</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Mật khẩu</Text>
          <View style={styles.passwordWrap}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              style={styles.passwordInput}
            />
            <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={8}>
              <Text style={styles.toggleText}>{showPassword ? 'Ẩn' : 'Hiện'}</Text>
            </Pressable>
          </View>
          <Text style={styles.hint}>Ít nhất 8 ký tự, gồm cả chữ và số.</Text>
        </View>

        <Pressable style={styles.checkRow} onPress={() => setAgree(!agree)}>
          <View style={[styles.box, agree && styles.boxOn]}>
            {agree ? <Check size={13} color={COLORS.white} strokeWidth={2.5} /> : null}
          </View>
          <Text style={styles.checkText}>Tôi đồng ý với điều khoản và chính sách bảo mật.</Text>
        </Pressable>

        <PrimaryButton label="Đăng ký" onPress={() => router.push('/s05')} />

        <View style={styles.dividerRow}>
          <View style={styles.line} />
          <Text style={styles.orText}>Hoặc tiếp tục với</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.ssoRow}>
          <PrimaryButton
            label="Google"
            variant="secondary"
            onPress={() => router.push('/s05')}
            style={{ flex: 1 }}
          />
          <PrimaryButton
            label="Apple"
            variant="secondary"
            onPress={() => router.push('/s05')}
            style={{ flex: 1 }}
          />
        </View>

        <Pressable style={styles.bottomLink} onPress={() => router.push('/s03')}>
          <Text style={styles.bottomText}>
            Đã có tài khoản?  <Text style={styles.bottomBold}>Đăng nhập</Text>
          </Text>
        </Pressable>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  h1: { fontFamily: FONTS.headingBold, fontSize: 29, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 15, color: COLORS.textSecondary, marginTop: 6, marginBottom: 22 },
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
  hint: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textSecondary },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 4 },
  box: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxOn: { backgroundColor: COLORS.oceanTeal, borderColor: COLORS.oceanTeal },
  checkText: { flex: 1, fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textPrimary },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 4 },
  line: { flex: 1, height: 1, backgroundColor: COLORS.border },
  orText: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary },
  ssoRow: { flexDirection: 'row', gap: 12 },
  bottomLink: { alignItems: 'center', paddingVertical: 10 },
  bottomText: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary },
  bottomBold: { fontFamily: FONTS.headingBold, color: COLORS.oceanTeal },
});
