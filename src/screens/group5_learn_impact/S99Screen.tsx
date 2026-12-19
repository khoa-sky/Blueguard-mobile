import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { FileText, Award, BookOpen, Settings, ShieldCheck } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StatStrip, ListRow, BottomNav } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S99Screen() {
  const router = useRouter();

  return (
    <SafeScreen footer={<BottomNav active="profile" />}>
      <ScreenHeader title="Hồ sơ" showBack={false} />

      <View style={styles.profileCard}>
        <Image source={IMAGES.avatarAlex} style={styles.avatar} />
        <View style={styles.profileBody}>
          <Text style={styles.name}>Alex Nguyễn</Text>
          <Text style={styles.role}>Người bảo vệ biển · Cấp 3</Text>
          <Text style={styles.loc}>Biển Mỹ Khê, Đà Nẵng</Text>
        </View>
      </View>

      <View style={styles.statWrap}>
        <StatStrip
          items={[
            { value: '12 kg', label: 'Rác thu gom' },
            { value: '3', label: 'Báo cáo' },
            { value: '2', label: 'Chiến dịch' },
          ]}
        />
      </View>

      <View style={styles.menu}>
        <ListRow
          title="Báo cáo của tôi"
          subtitle="Theo dõi tiến độ xử lý & kết quả Trước/Sau"
          leftIcon={<FileText size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s48')}
        />
        <ListRow
          title="Huy hiệu & danh hiệu"
          subtitle="Đã đạt Người bảo vệ biển"
          leftIcon={<Award size={19} color={COLORS.oceanTeal} />}
          onPress={() => router.push('/s95')}
        />
        <ListRow
          title="Thư viện khám phá biển"
          subtitle="Rạn san hô Sơn Trà & sinh vật biển"
          leftIcon={<BookOpen size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s81')}
        />
        <ListRow
          title="Tài khoản & quyền riêng tư"
          subtitle="Báo cáo ẩn danh, thông báo, ngoại tuyến"
          leftIcon={<Settings size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s100')}
        />
        <ListRow
          title="Hướng dẫn an toàn"
          subtitle="Lưu ý khi báo cáo và thu gom rác ven biển"
          leftIcon={<ShieldCheck size={19} color={COLORS.iconSlate} />}
          onPress={() => router.push('/s16')}
          showDivider={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.hero,
    padding: 16,
  },
  avatar: { width: 62, height: 62, borderRadius: 31 },
  profileBody: { flex: 1 },
  name: { fontFamily: FONTS.headingBold, fontSize: 18, color: COLORS.textPrimary },
  role: { fontFamily: FONTS.bodySemiBold, fontSize: 13, color: COLORS.oceanTeal, marginTop: 2 },
  loc: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textSecondary, marginTop: 2 },
  statWrap: { marginTop: 16 },
  menu: { marginTop: 14 },
});
