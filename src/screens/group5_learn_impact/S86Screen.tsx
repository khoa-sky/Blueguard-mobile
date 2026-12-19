import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2 } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

const OPTIONS = [
  { id: 'a', label: 'Chạm nhẹ vào san hô để kiểm tra độ cứng của rạn.', correct: false },
  { id: 'b', label: 'Giữ khoảng cách an toàn, không giẫm đạp và dùng kem chống nắng thân thiện biển.', correct: true },
  { id: 'c', label: 'Nhặt một nhánh san hô nhỏ làm kỷ niệm.', correct: false },
];

export default function S86Screen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string>('b');

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton label="Hoàn thành" onPress={() => router.push('/s81')} />
        </View>
      }
    >
      <ScreenHeader title="Trắc nghiệm" />

      <Text style={styles.tag}>CÂU HỎI 1 / 1 · RẠN SAN HÔ</Text>
      <Text style={styles.question}>
        Khi bơi gần rạn san hô, cách nào giúp bảo vệ rạn tốt nhất?
      </Text>

      <View style={styles.list}>
        {OPTIONS.map((opt) => {
          const active = selected === opt.id;
          const isCorrect = active && opt.correct;
          return (
            <TouchableOpacity
              key={opt.id}
              style={[styles.card, active && styles.cardActive, isCorrect && styles.cardCorrect]}
              onPress={() => setSelected(opt.id)}
              activeOpacity={0.85}
            >
              <Text style={styles.cardText}>{opt.label}</Text>
              {isCorrect && <CheckCircle2 size={20} color={COLORS.success} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {selected === 'b' && (
        <View style={styles.feedback}>
          <Text style={styles.feedbackText}>
            Chính xác! San hô rất dễ tổn thương khi bị chạm vào hoặc tiếp xúc với hóa chất chống nắng thông thường.
          </Text>
        </View>
      )}
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  tag: { fontFamily: FONTS.bodySemiBold, fontSize: 11, color: COLORS.oceanTeal, letterSpacing: 0.8, marginTop: 10 },
  question: { fontFamily: FONTS.headingBold, fontSize: 22, color: COLORS.textPrimary, marginTop: 8, lineHeight: 30 },
  list: { marginTop: 22, gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  cardActive: { borderColor: COLORS.deepTeal },
  cardCorrect: { backgroundColor: COLORS.mintSoft, borderColor: COLORS.oceanTeal },
  cardText: { flex: 1, fontFamily: FONTS.bodyMedium, fontSize: 14.5, color: COLORS.textPrimary, lineHeight: 21 },
  feedback: {
    marginTop: 16,
    backgroundColor: COLORS.softIvory,
    borderRadius: RADIUS.card,
    padding: 14,
  },
  feedbackText: { fontFamily: FONTS.bodyRegular, fontSize: 13.5, color: COLORS.textSecondary, lineHeight: 20 },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
