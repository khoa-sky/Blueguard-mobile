import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '@/theme/tokens';

interface ScreenHeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightLabel?: string;
  onRightPress?: () => void;
  rightElement?: React.ReactNode;
  dark?: boolean;
}

export function ScreenHeader({
  title,
  showBack = true,
  onBack,
  rightLabel,
  onRightPress,
  rightElement,
  dark = false,
}: ScreenHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) return onBack();
    if (router.canGoBack()) router.back();
    else router.replace('/s21');
  };

  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {showBack ? (
          <Pressable
            onPress={handleBack}
            style={[styles.backBtn, dark && styles.backBtnDark]}
            hitSlop={8}
          >
            <ChevronLeft size={20} color={dark ? COLORS.white : COLORS.iconSlate} strokeWidth={1.8} />
          </Pressable>
        ) : null}
      </View>

      {title ? (
        <Text style={[styles.title, dark && styles.titleDark]} numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View style={{ flex: 1 }} />
      )}

      <View style={[styles.side, styles.rightSide]}>
        {rightElement ? (
          rightElement
        ) : rightLabel ? (
          <Pressable onPress={onRightPress} hitSlop={8}>
            <Text style={[styles.rightText, dark && styles.titleDark]}>{rightLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    minHeight: 56,
  },
  side: {
    width: 76,
    alignItems: 'flex-start',
  },
  rightSide: {
    alignItems: 'flex-end',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnDark: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderColor: 'rgba(255,255,255,0.28)',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontFamily: FONTS.headingBold,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  titleDark: {
    color: COLORS.white,
  },
  rightText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 13.5,
    color: COLORS.oceanTeal,
  },
});
