import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, RADIUS, SPACING } from '@/constants/theme';
import { useShiori } from '@/context/ShioriContext';
import type { BookBucket, Shiori } from '@/types/shiori';

function bucketByBook(shioris: Shiori[]): BookBucket[] {
  const map = new Map<string, BookBucket>();
  for (const s of shioris) {
    const title = s.bookTitle?.trim() || '未分類';
    if (!map.has(title)) {
      map.set(title, { bookTitle: title, count: 0, shioris: [] });
    }
    const b = map.get(title)!;
    b.count += 1;
    b.shioris.push(s);
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

export default function BooksScreen() {
  const router = useRouter();
  const { shioris } = useShiori();
  const books = useMemo(() => bucketByBook(shioris), [shioris]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title} testID="books-title">マイ名言集</Text>
        <Text style={styles.subtitle}>本ごとに集めた、あなたの一節</Text>
        {books.map((b) => (
          <Pressable
            key={b.bookTitle}
            style={({ pressed }) => [styles.row, { opacity: pressed ? 0.85 : 1 }]}
            onPress={() => router.push(`/book/${encodeURIComponent(b.bookTitle)}`)}
          >
            <View style={styles.thumbStack}>
              {b.shioris.slice(0, 3).map((s, i) => (
                <Image
                  key={s.id}
                  source={{ uri: s.imageUri }}
                  style={[styles.thumb, { left: i * 18, zIndex: 3 - i }]}
                />
              ))}
            </View>
            <View style={styles.body}>
              <Text style={styles.bookTitle} numberOfLines={1}>
                『{b.bookTitle}』
              </Text>
              <Text style={styles.count}>{b.count}枚の一節</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
          </Pressable>
        ))}
        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  scroll: { padding: SPACING.md },
  title: {
    color: COLORS.ink,
    fontSize: 24,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginBottom: SPACING.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  thumbStack: {
    width: 90,
    height: 60,
    position: 'relative',
    marginRight: SPACING.md,
  },
  thumb: {
    position: 'absolute',
    top: 0,
    width: 50,
    height: 60,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.paper,
  },
  body: { flex: 1 },
  bookTitle: { color: COLORS.ink, fontSize: 15, fontWeight: '600' },
  count: { color: COLORS.ribbon, fontSize: 12, marginTop: 2, fontWeight: '600' },
});
