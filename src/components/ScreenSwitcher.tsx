import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LayoutGrid, X } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { SCREEN_DIRECTORY } from '@/data/mockData';

/** Nút nổi góc trên giúp giảng viên nhảy nhanh tới bất kỳ màn nào trong 50 màn hình */
export function ScreenSwitcher() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const groups = Array.from(new Set(SCREEN_DIRECTORY.map((s) => s.group)));

  return (
    <>
      <Pressable style={styles.trigger} onPress={() => setOpen(true)}>
        <LayoutGrid size={14} color={COLORS.white} />
        <Text style={styles.triggerText}>50 màn</Text>
      </Pressable>

      <Modal visible={open} animationType="slide" transparent>
        <View style={styles.backdrop}>
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Danh mục 50 màn hình BLUEGUARD</Text>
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
  trigger: {
    position: 'absolute',
    right: 12,
    bottom: 92,
    zIndex: 99,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(16, 63, 67, 0.88)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  triggerText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 11,
    color: COLORS.white,
  },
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
