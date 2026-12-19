import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2 } from 'lucide-react-native';
import { SafeScreen, ScreenHeader, PrimaryButton } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';
import { IMAGES } from '@/data/images';

const OPTIONS = [
  {
    id: 'A',
    label: 'Giữ người nổi ngang và tránh để chân vịt chạm rạn.',
    correct: true,
  },
  {
    id: 'B',
    label: 'Đứng nghỉ trên một nhánh san hô cứng.',
    correct: false,
  },
  {
    id: 'C',
    label: 'Nhặt vài mảnh san hô nhỏ để mang về.',
    correct: false,
  },
];

export default function S86Screen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string>('A');
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    if (!checked) {
      setChecked(true);
    } else {
      router.push('/s81');
    }
  };

  return (
    <SafeScreen
      footer={
        <View style={styles.footer}>
          <PrimaryButton
            label={checked ? 'Hoàn thành' : 'Kiểm tra đáp án'}
            onPress={handleCheck}
          />
        </View>
      }
    >
      <ScreenHeader
        title="Trắc nghiệm"
        rightLabel="Đã lưu"
        onRightPress={() => router.push('/s81')}
      />

      <View style={styles.heroCard}>
        <Image source={IMAGES.oceanCover} style={styles.heroImg} />
        <View style={styles.scrim} />
        <View style={styles.heroContent}>
          <View style={styles.heroTop}>
            <Text style={styles.heroMeta}>Câu 3 / 3</Text>
            <Text style={styles.heroPoints}>+30 điểm</Text>
          </View>
          <Text style={styles.question}>
            Khi bơi gần rạn, cách nào giúp bảo vệ san hô?
          </Text>
        </View>
      </View>

      <View style={styles.list}>
        {OPTIONS.map((opt) => {
          const active = selected === opt.id;
          const isCorrect = checked && active && opt.correct;
          return (
            <TouchableOpacity
              key={opt.id}
              style={[
                styles.card,
                active && styles.cardActive,
                isCorrect && styles.cardCorrect,
              ]}
              onPress={() => {
                setSelected(opt.id);
                setChecked(false);
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.letter}>{opt.id}</Text>
              <Text style={styles.cardText}>{opt.label}</Text>
              {isCorrect && <CheckCircle2 size={20} color={COLORS.success} />}
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={styles.guideLink}
        onPress={() => router.push('/s84')}
        activeOpacity={0.7}
      >
        <Text style={styles.guideLinkText}>Xem lại bài hướng dẫn</Text>
      </TouchableOpacity>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    marginTop: 6,
    height: 186,
    borderRadius: RADIUS.hero,
    overflow: 'hidden',
    position: 'relative',
  },
  heroImg: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(16, 63, 67, 0.52)',
  },
  heroContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroMeta: { fontFamily: FONTS.bodySemiBold, fontSize: 15, color: COLORS.white },
  heroPoints: { fontFamily: FONTS.bodySemiBold, fontSize: 14, color: COLORS.white },
  question: {
    fontFamily: FONTS.headingBold,
    fontSize: 23,
    color: COLORS.white,
    lineHeight: 30,
  },
  list: { marginTop: 20, gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: 16,
  },
  cardActive: { borderColor: COLORS.deepTeal, borderWidth: 1.5 },
  cardCorrect: { backgroundColor: COLORS.mintSoft, borderColor: COLORS.oceanTeal },
  letter: { fontFamily: FONTS.headingBold, fontSize: 18, color: COLORS.oceanTeal, width: 22 },
  cardText: {
    flex: 1,
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    color: COLORS.textPrimary,
    lineHeight: 21,
  },
  guideLink: { alignItems: 'center', marginTop: 20, paddingVertical: 8 },
  guideLinkText: { fontFamily: FONTS.bodySemiBold, fontSize: 14, color: COLORS.oceanTeal },
  footer: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.canvas },
});
