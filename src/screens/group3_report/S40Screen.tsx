import React, { useState } from 'react';
import { ScrollView, View, Text, Image, TextInput, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, WifiOff } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StepProgress, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S40Screen() {
  const router = useRouter();
  const [landmark, setLandmark] = useState('Cách chòi cứu hộ số 2 khoảng 50 m về phía Bắc');

  return (
    <SafeScreen>
      <ScreenHeader title="Bước 4 / 5" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <StepProgress current={4} total={5} />

        <Text style={styles.title}>Điểm rác ở đâu?</Text>
        <Text style={styles.sub}>
          Kiểm tra lại vị trí ghim trên bản đồ và thêm mốc nhận biết dễ tìm.
        </Text>

        <View style={styles.mapCard}>
          <Image source={IMAGES.mykheAerial} style={styles.mapImg} />
          <View style={styles.centerPin}>
            <MapPin size={22} color={COLORS.white} />
          </View>
          <View style={styles.gpsBadge}>
            <Text style={styles.gpsText}>16.0544° N, 108.2472° E · ±4 m</Text>
          </View>
        </View>

        <Text style={styles.label}>Mốc nhận biết gần đó</Text>
        <TextInput
          style={styles.input}
          value={landmark}
          onChangeText={setLandmark}
          placeholder="Ví dụ: Gần lối xuống biển, chòi cứu hộ..."
          placeholderTextColor={COLORS.textMuted}
          multiline
        />

        <View style={styles.offlineBox}>
          <WifiOff size={16} color={COLORS.textSecondary} />
          <Text style={styles.offlineText}>
            Không có mạng? Báo cáo vẫn được lưu an toàn và tự động đồng bộ khi có kết nối.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Xem lại báo cáo" onPress={() => router.push('/s41')} />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { fontFamily: FONTS.headingBold, fontSize: 24, color: COLORS.textPrimary, marginTop: 18 },
  sub: { fontFamily: FONTS.bodyRegular, fontSize: 14, color: COLORS.textSecondary, marginTop: 6, lineHeight: 20 },
  mapCard: {
    marginTop: 16,
    height: 190,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapImg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  centerPin: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.deepTeal,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  gpsBadge: {
    position: 'absolute',
    bottom: 12,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  gpsText: { fontFamily: FONTS.bodyMedium, fontSize: 12, color: COLORS.textPrimary },
  label: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginTop: 18,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: RADIUS.card,
    padding: 14,
    fontFamily: FONTS.bodyRegular,
    fontSize: 14,
    color: COLORS.textPrimary,
    minHeight: 72,
    textAlignVertical: 'top',
  },
  offlineBox: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.softIvory,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 12,
  },
  offlineText: {
    flex: 1,
    fontFamily: FONTS.bodyRegular,
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});


