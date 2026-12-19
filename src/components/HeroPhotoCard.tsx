import React from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowUpRight } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

interface HeroPhotoCardProps {
  image: ImageSourcePropType;
  chipLabel?: string;
  title: string;
  subtitle?: string;
  height?: number;
  onPress?: () => void;
}

export function HeroPhotoCard({
  image,
  chipLabel,
  title,
  subtitle,
  height = 200,
  onPress,
}: HeroPhotoCardProps) {
  const Container = onPress ? Pressable : View;

  return (
    <Container onPress={onPress} style={[styles.card, { height }]}>
      <Image source={image} style={styles.image} resizeMode="cover" />
      <View style={styles.scrim} />
      {chipLabel ? (
        <View style={styles.chip}>
          <Text style={styles.chipText}>{chipLabel}</Text>
        </View>
      ) : null}
      <View style={styles.bottom}>
        <View style={styles.textWrap}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {onPress ? <ArrowUpRight size={22} color={COLORS.white} strokeWidth={1.8} /> : null}
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    backgroundColor: COLORS.deepTeal,
    justifyContent: 'space-between',
    padding: 16,
  },
  image: {
    position: 'absolute', top: 0, right: 0, bottom: 0, left: 0,
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute', top: 0, right: 0, bottom: 0, left: 0,
    backgroundColor: 'rgba(10, 32, 36, 0.38)',
  },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.softIvory,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.chip,
  },
  chipText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 12,
    color: COLORS.textPrimary,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontFamily: FONTS.headingBold,
    fontSize: 22,
    color: COLORS.white,
  },
  subtitle: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 13.5,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 3,
  },
});

