import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS } from '@/theme/tokens';

interface StepProgressProps {
  current: number;
  total?: number;
}

export function StepProgress({ current, total = 5 }: StepProgressProps) {
  return (
    <View style={styles.row}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.seg,
            { backgroundColor: i < current ? COLORS.oceanTeal : COLORS.mintSurface },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 16,
  },
  seg: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
});
