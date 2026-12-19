import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

interface PrimaryButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'dangerSoft' | 'white';
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  style?: ViewStyle;
}

export function PrimaryButton({
  label,
  onPress,
  variant = 'primary',
  rightIcon,
  leftIcon,
  style,
}: PrimaryButtonProps) {
  const bg =
    variant === 'primary'
      ? COLORS.deepTeal
      : variant === 'dangerSoft'
      ? COLORS.dangerSoft
      : COLORS.white;

  const txtColor =
    variant === 'primary'
      ? COLORS.white
      : variant === 'dangerSoft'
      ? COLORS.danger
      : COLORS.deepTeal;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg },
        variant === 'secondary' && styles.secondaryBorder,
        pressed && styles.pressed,
        style,
      ]}
    >
      {leftIcon ? <View style={styles.iconLeft}>{leftIcon}</View> : null}
      <Text style={[styles.label, { color: txtColor }]}>{label}</Text>
      {rightIcon ? <View style={styles.iconRight}>{rightIcon}</View> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 54,
    borderRadius: RADIUS.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  secondaryBorder: {
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pressed: {
    opacity: 0.88,
  },
  label: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    position: 'absolute',
    right: 18,
  },
});
