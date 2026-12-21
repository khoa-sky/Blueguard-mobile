import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { SCREEN_DIRECTORY } from '@/data/mockData';

/** Nút nổi góc trên giúp giảng viên nhảy nhanh tới bất kỳ màn nào trong 100 màn hình */
export function ScreenSwitcher() {
  const [open, setOpen] = useState(false);
  const router = useRouter();



  const groups = Array.from(new Set(SCREEN_DIRECTORY.map((s) => s.group)));

  return (
    <>
      <Pressable accessibilityLabel="Danh mục 100 màn" testID="screen-menu" style={styles.trigger} onLongPress={() => setOpen(true)} />

      <Modal visible={open} animationType="slide" transparent>
        <View style={styles.backdrop}>
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Danh mục 100 màn hình BLUEGUARD</Text>
              <Pressable onPress={() => setOpen(false)} style={styles.closeBtn}>
                <X size={20} color={COLORS.iconSlate} />
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              {groups.map((g) => (
                <View key={g} style={styles.group}>
                  <Text style={styles.groupTitle}>{g}</Text>
                  <View style={styles.grid}>
                    {SCREEN_DIRECTORY.filter((s) => s.group === g).map((s) => (
                      <Pressable
                        key={s.id}
                        style={styles.item}
                        onPress={() => {
                          setOpen(false);
                          router.push(`/${s.id}` as never);
                        }}
                      >
                        <Text style={styles.itemCode}>{s.code}</Text>
                        <Text style={styles.itemName} numberOfLines={1}>
                          {s.title}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  // Long-press the status area to open the review menu without covering the design.
  trigger: { position: 'absolute', top: 0, alignSelf: 'center', width: 120, height: 44, zIndex: 99 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(16, 30, 34, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '82%',
    backgroundColor: COLORS.canvas,
    borderTopLeftRadius: RADIUS.sheet,
    borderTopRightRadius: RADIUS.sheet,
    padding: 20,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetTitle: {
    fontFamily: FONTS.headingBold,
    fontSize: 17,
    color: COLORS.textPrimary,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  group: {
    marginBottom: 16,
  },
  groupTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 13,
    color: COLORS.oceanTeal,
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  item: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
  },
  itemCode: {
    fontFamily: FONTS.headingBold,
    fontSize: 12,
    color: COLORS.oceanTeal,
  },
  itemName: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    color: COLORS.textPrimary,
    marginTop: 2,
  },
});
