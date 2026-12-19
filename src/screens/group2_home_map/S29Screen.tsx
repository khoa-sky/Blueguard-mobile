import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, MapPin, Search, Users } from 'lucide-react-native';
import { ListRow, SafeScreen, ScreenHeader } from '@/components';
import { COLORS, FONTS, RADIUS } from '@/theme/tokens';

export default function S29Screen() {
  const router = useRouter();
  const [query, setQuery] = useState('Mỹ Khê');

  return (
    <SafeScreen>
      <ScreenHeader title="Tìm kiếm" />

      <View style={styles.searchBox}>
        <Search size={18} color={COLORS.iconSlate} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm bãi biển, điểm rác, chiến dịch..."
          style={styles.input}
        />
      </View>

      <Text style={styles.sec}>Kết quả cho "{query || 'Mỹ Khê'}"</Text>

      <ListRow
        title="Bờ Bắc Mỹ Khê · BG-001"
        subtitle="Điểm rác nhựa & lưới cá · Cách 400 m"
        leftIcon={<MapPin size={20} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s34')}
      />
      <ListRow
        title="Dọn biển Mỹ Khê"
        subtitle="21/12 · 07:30 · Còn 12 chỗ"
        leftIcon={<Users size={20} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s62')}
      />
      <ListRow
        title="Sự sống ở rạn san hô"
        subtitle="Bài đọc thực địa · 4 phút"
        leftIcon={<BookOpen size={20} color={COLORS.iconSlate} />}
        onPress={() => router.push('/s83')}
        showDivider={false}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.input,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 18,
  },
  input: { flex: 1, fontFamily: FONTS.bodyRegular, fontSize: 14.5, color: COLORS.textPrimary },
  sec: { fontFamily: FONTS.headingBold, fontSize: 15, color: COLORS.textSecondary, marginBottom: 6 },
});
