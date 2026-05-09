import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, RADIUS, SPACING } from '@/constants/theme';
import { useShiori } from '@/context/ShioriContext';
import type { MonthBucket, Shiori } from '@/types/shiori';

function bucketByMonth(shioris: Shiori[]): MonthBucket[] {
  const map = new Map<string, MonthBucket>();
  for (const s of shioris) {
    const d = new Date(s.createdAt);
    const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
    if (!map.has(key)) {
      map.set(key, {
        year: d.getFullYear(),
        month: d.getMonth() + 1,
        count: 0,
        shioris: [],
      });
    }
    const bucket = map.get(key)!;
    bucket.count += 1;
    bucket.shioris.push(s);
  }
  return Array.from(map.values()).sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    return b.month - a.month;
  });
}

export default function GalleryScreen() {
  const router = useRouter();
  const { shioris } = useShiori();
  const buckets = useMemo(() => bucketByMonth(shioris), [shioris]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title} testID="gallery-title">月別ギャラリー</Text>
        <Text style={styles.subtitle}>あなたの読書旅をカレンダーで振り返る</Text>
        {buckets.length === 0 ? (
          <Text style={styles.empty}>まだしおりがありません</Text>
        ) : (
          buckets.map((b) => (
            <View key={`${b.year}-${b.month}`} style={styles.monthBox}>
              <View style={styles.monthHeader}>
                <Text style={styles.monthTitle}>
                  {b.year}年 {b.month}月
                </Text>
                <Text style={styles.monthCount}>{b.count}枚</Text>
              </View>
              <View style={styles.monthGrid}>
                {b.shioris.map((s) => (
                  <Pressable
                    key={s.id}
                    style={styles.thumb}
                    onPress={() => router.push(`/shiori/${s.id}`)}
                  >
                    <Image source={{ uri: s.imageUri }} style={styles.thumbImage} />
                  </Pressable>
                ))}
              </View>
            </View>
          ))
        )}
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
  empty: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: SPACING.xl,
  },
  monthBox: { marginBottom: SPACING.lg },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  monthTitle: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '600',
  },
  monthCount: {
    color: COLORS.ribbon,
    fontSize: 13,
    fontWeight: '600',
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  thumb: {
    width: '32%',
    aspectRatio: 1,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
    backgroundColor: COLORS.paperDark,
  },
  thumbImage: { width: '100%', height: '100%' },
});
