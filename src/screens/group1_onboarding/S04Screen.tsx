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
  const [agree, setAgree] = useState(true);

  return (
    <SafeScreen>
      <ScreenHeader title="BLUEGUARD" />
      <Text style={styles.h1}>Tạo tài khoản</Text>
      <Text style={styles.sub}>Dùng email để lưu lại các báo cáo và giờ tình nguyện của bạn.</Text>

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
          <TextInput value="••••••••••••" secureTextEntry style={styles.input} />
          <Text style={styles.hint}>Ít nhất 8 ký tự, gồm chữ cái và số.</Text>
        </View>

        <Pressable style={styles.checkRow} onPress={() => setAgree(!agree)}>
          <View style={[styles.box, agree && styles.boxOn]}>
            {agree ? <Check size={13} color={COLORS.white} strokeWidth={2.5} /> : null}
          </View>
          <Text style={styles.checkText}>Tôi đồng ý với điều khoản và chính sách bảo mật.</Text>
        </Pressable>

        <PrimaryButton label="Đăng ký" onPress={() => router.push('/s05')} />

        <Pressable style={styles.bottomLink} onPress={() => router.push('/s03')}>
          <Text style={styles.bottomText}>
            Đã có tài khoản? <Text style={styles.bottomBold}>Đăng nhập</Text>
          </Text>
        </Pressable>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  h1: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary, marginTop: 4 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, marginBottom: 22 },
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
  hint: { fontFamily: FONTS.bodyRegular, fontSize: 12, color: COLORS.textMuted },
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
  checkText: { flex: 1, fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary },
  bottomLink: { alignItems: 'center', paddingVertical: 10 },
  bottomText: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary },
  bottomBold: { fontFamily: FONTS.headingBold, color: COLORS.textPrimary },
});
