import React, { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Globe, Database } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, ListRow, Toggle, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S100Screen() {
  const router = useRouter();
  const [anonymous, setAnonymous] = useState(true);
  const [nearbyAlert, setNearbyAlert] = useState(true);
  const [offlineDraft, setOfflineDraft] = useState(true);

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton
            label="Đăng xuất"
            variant="dangerSoft"
            onPress={() => router.replace('/s01')}
          />
        </View>
      }
    >
      <ScreenHeader title="Tùy chọn tài khoản" />

      <View style={styles.mintCard}>
        <Image source={IMAGES.avatarAlex} style={styles.avatar} />
        <View style={styles.mintBody}>
          <Text style={styles.name}>Alex Nguyễn</Text>
          <Text style={styles.sub}>Mỹ Khê, Đà Nẵng · alex@blueguard.vn</Text>
        </View>
      </View>

      <Text style={styles.section}>Quyền riêng tư & thông báo</Text>
      <ListRow
        title="Báo cáo ẩn danh"
        subtitle="Ẩn tên của bạn trên bản đồ điểm rác công khai"
        rightElement={<Toggle value={anonymous} onValueChange={setAnonymous} />}
        showChevron={false}
      />
      <ListRow
        title="Điểm rác gần Mỹ Khê"
        subtitle="Nhận cảnh báo khi có điểm rác mới trong 5 km"
        rightElement={<Toggle value={nearbyAlert} onValueChange={setNearbyAlert} />}
        showChevron={false}
      />
      <ListRow
        title="Lưu nháp ngoại tuyến"
        subtitle="Tự động lưu ảnh và GPS khi mất sóng biển"
        rightElement={<Toggle value={offlineDraft} onValueChange={setOfflineDraft} />}
        showChevron={false}
      />

      <Text style={styles.section}>Ứng dụng</Text>
      <ListRow
        title="Ngôn ngữ & trợ năng"
        subtitle="Tiếng Việt · Cỡ chữ tiêu chuẩn"
        leftIcon={<Globe size={19} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s02')}
      />
      <ListRow
        title="Dữ liệu báo cáo"
        subtitle="Quản lý bản nháp ngoại tuyến (2)"
        leftIcon={<Database size={19} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s50')}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  mintCard: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.mintSurface,
    borderRadius: RADIUS.hero,
    padding: 16,
  },
  avatar: { width: 52, height: 52, borderRadius: 26 },
  mintBody: { flex: 1 },
  name: { fontFamily: FONTS.headingBold, fontSize: 16, color: COLORS.textPrimary },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 12.5, color: COLORS.textSecondary, marginTop: 2 },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 15, color: COLORS.textPrimary, marginTop: 20, marginBottom: 4 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
