import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, ChevronDown, ChevronRight, MapPin, Plus, Search } from 'lucide-react-native';
import { BottomNav, HeroPhotoCard, SafeScreen, StatStrip } from '@/components';
import { IMAGES } from '@/data/images';
import { CLEANUP_EVENTS, POLLUTION_SPOTS, USER } from '@/data/mockData';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S21Screen() {
  const router = useRouter();
  const spot = POLLUTION_SPOTS[0];
  const evt = CLEANUP_EVENTS[0];

  return (
    <SafeScreen footer={<BottomNav active="home" />}>
      {/* Top location + search + notification */}
      <View style={styles.topBar}>
        <Pressable style={styles.locBtn} onPress={() => router.push('/s32')}>
          <MapPin size={16} color={COLORS.iconSlate} strokeWidth={1.7} />
          <Text style={styles.locText}>{USER.location}</Text>
          <ChevronDown size={15} color={COLORS.textMuted} />
        </Pressable>

        <View style={styles.topActions}>
          <Pressable style={styles.circleBtn} onPress={() => router.push('/s29')}>
            <Search size={19} color={COLORS.iconSlate} strokeWidth={1.7} />
          </Pressable>
          <Pressable style={styles.circleBtn} onPress={() => router.push('/s31')}>
            <Bell size={19} color={COLORS.iconSlate} strokeWidth={1.7} />
            <View style={styles.dot} />
          </Pressable>
        </View>
      </View>

      <Text style={styles.greet}>Chào buổi sáng, {USER.shortName}</Text>

      <HeroPhotoCard
        image={IMAGES.mykheAerial}
        chipLabel="27°C  ·  Triều thấp"
        title="Bờ biển Mỹ Khê"
        subtitle="Mở bản đồ điểm rác"
        height={206}
        onPress={() => router.push('/s33')}
      />

      <View style={{ marginTop: 8 }}>
        <StatStrip
          items={[
            { value: '3 điểm', label: 'Gần bạn' },
            { value: USER.stats.wasteKg, label: 'Đã thu gom' },
            { value: USER.stats.challengeProgress, label: 'Thử thách' },
          ]}
        />
      </View>

      <View style={styles.secHeader}>
        <Text style={styles.secTitle}>Quanh bạn</Text>
        <Pressable onPress={() => router.push('/s24')}>
          <Text style={styles.secLink}>Tác động</Text>
        </Pressable>
      </View>

      <Pressable style={styles.mediaRow} onPress={() => router.push('/s22')}>
        <Image source={IMAGES.pollutionBottles} style={styles.thumb} />
        <View style={{ flex: 1 }}>
          <Text style={styles.rowTitle}>Điểm rác cách bạn 400 m</Text>
          <Text style={styles.rowSub}>{spot.title} · {spot.status}</Text>
        </View>
        <ChevronRight size={17} color={COLORS.textMuted} />
      </Pressable>

      <Pressable style={styles.mediaRow} onPress={() => router.push('/s23')}>
        <Image source={IMAGES.cleanupTeam} style={styles.thumb} />
        <View style={{ flex: 1 }}>
          <Text style={styles.rowTitle}>{evt.title}</Text>
          <Text style={styles.rowSub}>21/12 · 07:30 · Còn {evt.spotsLeft} chỗ</Text>
        </View>
        <ChevronRight size={17} color={COLORS.textMuted} />
      </Pressable>

      <Pressable style={styles.quickBtn} onPress={() => router.push('/s36')}>
        <Plus size={19} color={COLORS.iconSlate} strokeWidth={1.8} />
        <Text style={styles.quickText}>Thao tác nhanh</Text>
        <ChevronRight size={17} color={COLORS.textMuted} />
      </Pressable>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  locBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  locText: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.textPrimary },
  topActions: { flexDirection: 'row', gap: 10 },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D97736',
  },
  greet: { fontFamily: FONTS.headingBold, fontSize: 27, color: COLORS.textPrimary, marginTop: 4, marginBottom: 16 },
  secHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 8,
  },
  secTitle: { fontFamily: FONTS.headingBold, fontSize: 19, color: COLORS.textPrimary },
  secLink: { fontFamily: FONTS.headingSemiBold, fontSize: 13.5, color: COLORS.oceanTeal },
  mediaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  thumb: { width: 54, height: 54, borderRadius: 12 },
  rowTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
  rowSub: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textSecondary, marginTop: 2 },
  quickBtn: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.stone,
    borderRadius: RADIUS.chip,
    paddingHorizontal: 16,
    height: 50,
  },
  quickText: { flex: 1, fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary },
});
