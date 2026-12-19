import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/theme/tokens';

export interface StatItem {
  value: string;
  label: string;
}

export function StatStrip({ items }: { items: StatItem[] }) {
  return (
    <View style={styles.row}>
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 ? <View style={styles.sep} /> : null}
          <View style={styles.cell}>
            <Text style={styles.val}>{item.value}</Text>
            <Text style={styles.lbl}>{item.label}</Text>
          </View>
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  cell: {
    flex: 1,
    alignItems: 'center',
  },
  sep: {
    width: 1,
    height: 34,
    backgroundColor: COLORS.border,
  },
  val: {
    fontFamily: FONTS.headingBold,
    fontSize: 19,
    color: COLORS.textPrimary,
  },
  lbl: {
    fontFamily: FONTS.bodyRegular,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
});
