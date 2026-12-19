import React, { useState } from 'react';
import { ScrollView, View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeScreen, ScreenHeader } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const TABS = ['Tất cả', 'Báo cáo', 'Chiến dịch', 'Thử thách'] as const;

const TODAY_ITEMS = [
  {
    id: 'n1',
    tab: 'Báo cáo',
    title: 'Báo cáo BG-001',
    body: '3 người đã xác nhận điểm rác ở bờ Bắc Mỹ Khê.',
    time: '10 phút trước',
    image: IMAGES.pollutionBottles,
    route: '/s34' as const,
  },
  {
    id: 'n2',
    tab: 'Chiến dịch',
    title: 'Bạn đã có chỗ dọn biển',
    body: 'Hẹn gặp bạn lúc 07:30 ngày 21/12 tại chòi cứu hộ số 2.',
    time: '2 giờ trước',
    image: IMAGES.cleanupTeam,
    route: '/s62' as const,
  },
];

const WEEK_ITEMS = [
  {
    id: 'n3',
    tab: 'Chiến dịch',
    title: 'An toàn khi dọn biển',
    body: 'Xem cách xử lý khi gặp vật sắc nhọn và lưới đánh cá bị bỏ lại.',
    time: 'Hôm qua',
    image: IMAGES.pollutionRocks,
    route: '/s16' as const,
  },
  {
    id: 'n4',
    tab: 'Thử thách',
    title: 'Tuần lễ không nhựa',
    body: 'Bạn đã hoàn thành 2/5 hành động. Ghi nhận thêm để tích điểm.',
    time: '2 ngày trước',
    image: IMAGES.beachClean,
    route: '/s91' as const,
  },
];

export default function S31Screen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Tất cả');
  const [unreadCount, setUnreadCount] = useState(2);

  const filterList = <T extends { tab: string }>(items: T[]) =>
    activeTab === 'Tất cả' ? items : items.filter((i) => i.tab === activeTab);

  const today = filterList(TODAY_ITEMS);
  const week = filterList(WEEK_ITEMS);

  return (
    <SafeScreen scroll={false}>
      <ScreenHeader
        title="Thông báo"
        rightLabel="Đọc hết"
        onRightPress={() => setUnreadCount(0)}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.chipRow}>
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <Pressable
                key={tab}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{tab}</Text>
              </Pressable>
            );
          })}
        </View>

        {today.length > 0 && (
          <>
            <View style={styles.secRow}>
              <Text style={styles.section}>Hôm nay</Text>
              <Text style={styles.unread}>{unreadCount} chưa đọc</Text>
            </View>
            {today.map((item, idx) => (
              <Pressable
                key={item.id}
                style={[styles.row, idx < today.length - 1 && styles.divider]}
                onPress={() => router.push(item.route)}
              >
                <Image source={item.image} style={styles.thumb} />
                <View style={styles.bodyWrap}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowBody}>{item.body}</Text>
                  <Text style={styles.rowTime}>{item.time}</Text>
                </View>
              </Pressable>
            ))}
          </>
        )}

        {week.length > 0 && (
          <>
            <View style={[styles.secRow, { marginTop: 22 }]}>
              <Text style={styles.section}>Tuần này</Text>
            </View>
            {week.map((item, idx) => (
              <Pressable
                key={item.id}
                style={[styles.row, idx < week.length - 1 && styles.divider]}
                onPress={() => router.push(item.route)}
              >
                <Image source={item.image} style={styles.thumb} />
                <View style={styles.bodyWrap}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowBody}>{item.body}</Text>
                  <Text style={styles.rowTime}>{item.time}</Text>
                </View>
              </Pressable>
            ))}
          </>
        )}
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 32 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6, marginBottom: 18 },
  chip: {
    backgroundColor: COLORS.stone,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
  },
  chipActive: { backgroundColor: COLORS.deepTeal },
  chipText: { fontFamily: FONTS.headingSemiBold, fontSize: 12, color: COLORS.textPrimary },
  chipTextActive: { color: COLORS.white },
  secRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  section: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary },
  unread: { fontFamily: FONTS.headingSemiBold, fontSize: 13, color: COLORS.oceanTeal },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, paddingVertical: 14 },
  divider: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  thumb: { width: 56, height: 58, borderRadius: 12 },
  bodyWrap: { flex: 1 },
  rowTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  rowBody: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4, lineHeight: 19 },
  rowTime: { fontFamily: FONTS.headingSemiBold, fontSize: 12, color: COLORS.oceanTeal, marginTop: 6 },
});

