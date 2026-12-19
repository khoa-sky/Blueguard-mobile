import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, ListRow, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const STEPS = [
  { time: '09:41', title: 'Đã gửi báo cáo', desc: 'Tọa độ GPS ±4 m · 2 ảnh hiện trường', done: true },
  { time: '10:15', title: 'Đã xác minh', desc: '3 tình nguyện viên gần đó xác nhận', done: true },
  { time: 'Dự kiến', title: 'Chờ dọn dẹp', desc: 'Đã ghép vào chiến dịch Dọn biển Mỹ Khê 21/12', done: false },
];

export default function S48Screen() {
  const router = useRouter();

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Xem kết quả Trước / Sau" onPress={() => router.push('/s49')} />
        </View>
      }
    >
      <ScreenHeader title="Báo cáo BG-001" />

      <Image source={IMAGES.pollutionBottles} style={styles.photo} />

      <Text style={styles.section}>Tiến độ xử lý</Text>
      <View style={styles.timeline}>
        {STEPS.map((step, idx) => (
          <View key={step.title} style={styles.stepRow}>
            <View style={styles.trackCol}>
              <View style={[styles.dot, step.done && styles.dotDone]} />
              {idx < STEPS.length - 1 && <View style={styles.line} />}
            </View>
            <View style={styles.stepBody}>
              <View style={styles.stepTop}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepTime}>{step.time}</Text>
              </View>
              <Text style={styles.stepDesc}>{step.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <ListRow
        title="Bờ Bắc Mỹ Khê"
        subtitle="Chòi cứu hộ số 2 · 16.0544° N, 108.2472° E"
        leftIcon={<MapPin size={19} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s33')}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', height: 180, borderRadius: RADIUS.hero, marginTop: 8 },
  section: { fontFamily: FONTS.headingSemiBold, fontSize: 16, color: COLORS.textPrimary, marginTop: 20, marginBottom: 12 },
  timeline: { gap: 4, marginBottom: 12 },
  stepRow: { flexDirection: 'row', gap: 12, minHeight: 58 },
  trackCol: { alignItems: 'center', width: 16 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.mutedBar, marginTop: 4 },
  dotDone: { backgroundColor: COLORS.oceanTeal },
  line: { width: 2, flex: 1, backgroundColor: COLORS.border, marginVertical: 4 },
  stepBody: { flex: 1, paddingBottom: 12 },
  stepTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stepTitle: { fontFamily: FONTS.headingSemiBold, fontSize: 14, color: COLORS.textPrimary },
  stepTime: { fontFamily: FONTS.bodyMedium, fontSize: 12, color: COLORS.textMuted },
  stepDesc: { fontFamily: FONTS.bodyRegular, fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
