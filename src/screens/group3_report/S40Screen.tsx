import React, { useState } from 'react';
import { ScrollView, View, Text, Image, TextInput, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, AlertCircle } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, StepProgress, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

export default function S40Screen() {
  const router = useRouter();
  const [landmark, setLandmark] = useState('Gần chòi cứu hộ số 2');

  return (
    <SafeScreen>
      <ScreenHeader title="Bước 4 / 5" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <StepProgress current={4} total={5} />

        <Text style={styles.title}>Điểm rác ở đâu?</Text>

        <View style={styles.mapCard}>
          <Image source={IMAGES.mykheAerial} style={styles.mapImg} />
          <View style={styles.gpsBadge}>
            <Text style={styles.gpsText}>GPS ±4 m</Text>
          </View>
          <View style={styles.centerPin}>
            <MapPin size={22} color={COLORS.white} />
          </View>
        </View>

        <Text style={styles.placeTitle}>Bắc Mỹ Khê, Đà Nẵng</Text>
        <Text style={styles.coords}>16.0598° B, 108.2465° Đ    ·    GPS ±4 m</Text>

        <View style={styles.landmarkBox}>
          <TextInput
            style={styles.input}
            value={landmark}
            onChangeText={setLandmark}
            placeholder="Mốc nhận diện tại bãi biển"
            placeholderTextColor={COLORS.textMuted}
          />
          <Text style={styles.inputHint}>Mốc nhận diện tại bãi biển</Text>
        </View>

        <View style={styles.nearbyBox}>
          <AlertCircle size={18} color={COLORS.oceanTeal} />
          <Text style={styles.nearbyText}>
            {'Có một điểm rác cách bạn 45 m.\nKiểm tra để tránh gửi trùng.'}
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
  title: { fontFamily: FONTS.headingBold, fontSize: 26, color: COLORS.textPrimary, marginTop: 18 },
  mapCard: {
    marginTop: 16,
    height: 220,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapImg: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  gpsBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  gpsText: { fontFamily: FONTS.bodySemiBold, fontSize: 12, color: COLORS.textPrimary },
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
  placeTitle: { fontFamily: FONTS.headingBold, fontSize: 20, color: COLORS.textPrimary, marginTop: 18 },
  coords: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  landmarkBox: {
    marginTop: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: RADIUS.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  input: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
    padding: 0,
  },
  inputHint: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 3 },
  nearbyBox: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.mintSoft,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  nearbyText: {
    flex: 1,
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    color: COLORS.textPrimary,
    lineHeight: 19,
  },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
