import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { FileText, Award, BadgeCheck, Settings, ShieldCheck } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StatStrip, ListRow, BottomNav } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S99Screen() {
  const router = useRouter();

  return (
    <SafeScreen footer={<BottomNav active="profile" />}>
      <ScreenHeader title="Hồ sơ" showBack={false} />

      <View style={styles.bannerWrap}>
        <Image source={IMAGES.mykheAerial} style={styles.bannerImg} />
        <View style={styles.locChip}>
          <Text style={styles.locChipText}>Mỹ Khê  ·  Đà Nẵng</Text>
        </View>
      </View>

      <View style={styles.identity}>
        <Image source={IMAGES.avatarAlex} style={styles.avatar} />
        <Text style={styles.name}>Alex Nguyễn</Text>
        <Text style={styles.role}>Người bảo vệ biển</Text>
      </View>

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: '12 kg', label: 'Đã thu gom' },
            { value: '3', label: 'Báo cáo' },
            { value: '2', label: 'Chiến dịch' },
          ]}
        />
      </View>

      <View style={styles.menu}>
        <ListRow
          title="Báo cáo của tôi"
          leftIcon={<FileText size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s48')}
        />
        <ListRow
          title="Huy hiệu và danh hiệu"
          leftIcon={<Award size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s95')}
        />
        <ListRow
          title="Chứng nhận tình nguyện"
          leftIcon={<BadgeCheck size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s98')}
        />
        <ListRow
          title="Tài khoản và quyền riêng tư"
          leftIcon={<Settings size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s100')}
        />
        <ListRow
          title="Hướng dẫn an toàn"
          leftIcon={<ShieldCheck size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s16')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  bannerWrap: {
    marginTop: 6,
    height: 135,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  bannerImg: { width: '100%', height: '100%' },
  locChip: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    backgroundColor: 'rgba(247, 244, 238, 0.92)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  locChipText: { fontFamily: FONTS.bodySemiBold, fontSize: 11, color: COLORS.textPrimary },
  identity: {
    marginTop: -44,
    paddingHorizontal: 12,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    borderColor: COLORS.canvas,
  },
  name: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary, marginTop: 10 },
  role: { fontFamily: FONTS.bodySemiBold, fontSize: 14, color: COLORS.oceanTeal, marginTop: 2 },
  statWrap: { marginTop: 16 },
  menu: { marginTop: 14 },
});
