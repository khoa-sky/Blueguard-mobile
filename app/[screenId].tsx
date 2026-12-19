import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PrimaryButton, SafeScreen, ScreenHeader } from '@/components';
import { SCREEN_DIRECTORY } from '@/data/mockData';
import { COLORS, FONTS } from '@/theme/tokens';
import { REGISTRY_PART_1 } from '@/screens/registryPart1';
import { REGISTRY_PART_2 } from '@/screens/registryPart2';

const ALL_SCREENS: Record<string, React.ComponentType> = {
  ...REGISTRY_PART_1,
  ...REGISTRY_PART_2,
};

export default function DynamicScreen() {
  const { screenId } = useLocalSearchParams<{ screenId: string }>();
  const router = useRouter();
  const key = (screenId || 's01').toLowerCase();
  const ScreenComponent = ALL_SCREENS[key];

  if (ScreenComponent) {
    return <ScreenComponent />;
  }

  const meta = SCREEN_DIRECTORY.find((s) => s.id === key);

  return (
    <SafeScreen>
      <ScreenHeader title={meta ? `${meta.code} · ${meta.title}` : key.toUpperCase()} />
      <View style={styles.box}>
        <Text style={styles.code}>{meta ? meta.code : key.toUpperCase()}</Text>
        <Text style={styles.title}>{meta ? meta.title : 'Màn hình đang chờ hoàn thiện'}</Text>
        <Text style={styles.desc}>
          Khung màn hình đã nối sẵn Router. Mở menu "50 màn" góc dưới phải để chuyển nhanh.
        </Text>
        <PrimaryButton label="Về Trang chủ (S21)" onPress={() => router.replace('/s21')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 40,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    gap: 12,
  },
  code: {
    fontFamily: FONTS.headingBold,
    fontSize: 13,
    color: COLORS.oceanTeal,
  },
  title: {
    fontFamily: FONTS.headingBold,
    fontSize: 22,
    color: COLORS.textPrimary,
  },
  desc: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
});
