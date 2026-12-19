import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { COLORS, FONTS } from '@/theme/tokens';

interface ListRowProps {
  title: string;
  subtitle?: string;
  value?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  showChevron?: boolean;
  onPress?: () => void;
  showDivider?: boolean;
}

export function ListRow({
  title,
  subtitle,
  value,
  leftIcon,
  rightElement,
  showChevron = true,
  onPress,
  showDivider = true,
}: ListRowProps) {
  const Container = onPress ? Pressable : View;

  return (
    <Container
      onPress={onPress}
      style={[styles.row, showDivider && styles.divider]}
    >
      {leftIcon ? <View style={styles.left}>{leftIcon}</View> : null}
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {value ? <Text style={styles.value}>{value}</Text> : null}
      {rightElement ? (
        <View style={styles.right}>{rightElement}</View>
      ) : showChevron && onPress ? (
        <ChevronRight size={17} color={COLORS.textMuted} strokeWidth={1.65} />
      ) : null}
    </Container>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    gap: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  left: {
    width: 24,
    alignItems: 'center',
  },
  body: {
    flex: 1,
  },
  title: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  value: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 13,
    color: COLORS.oceanTeal,
    marginRight: 4,
  },
  right: {
    marginLeft: 4,
  },
});
