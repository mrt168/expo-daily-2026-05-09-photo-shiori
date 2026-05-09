import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, RADIUS, SPACING } from '@/constants/theme';
import { useShiori } from '@/context/ShioriContext';

export default function BookDetailScreen() {
  const params = useLocalSearchParams<{ title: string }>();
  const router = useRouter();
  const { shioris } = useShiori();

  const decoded = useMemo(() => {
    try {
      return decodeURIComponent(params.title || '');
    } catch {
      return params.title || '';
    }
  }, [params.title]);

  const items = useMemo(
    () =>
      shioris.filter(
        (s) => (s.bookTitle?.trim() || '未分類') === decoded,
      ),
    [shioris, decoded],
  );

  const handleShareAll = async () => {
    const lines = items
      .map((s, i) => `${i + 1}. 「${s.comment}」`)
      .join('\n');
    const message = `『${decoded}』 マイ名言集（写真しおり）\n\n${lines}`;
    try {
      await Share.share({ message, title: '写真しおり' });
    } catch (err) {
      console.warn('share failed', err);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} testID="book-back">
          <Ionicons name="chevron-back" size={26} color={COLORS.ink} />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          『{decoded}』
        </Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.summary}>
          この本のしおり {items.length}枚
        </Text>

        {items.map((s) => (
          <Pressable
            key={s.id}
            style={styles.row}
            onPress={() => router.push(`/shiori/${s.id}`)}
          >
            <Image source={{ uri: s.imageUri }} style={styles.thumb} />
            <View style={styles.body}>
              <Text style={styles.quote} numberOfLines={3}>
                {s.comment || '（一節未入力）'}
              </Text>
              <Text style={styles.date}>
                {new Date(s.createdAt).toLocaleDateString('ja-JP')}
              </Text>
            </View>
          </Pressable>
        ))}

        {items.length > 0 && (
          <Pressable
            onPress={handleShareAll}
            style={({ pressed }) => [styles.shareAll, pressed && { opacity: 0.85 }]}
            testID="share-all-btn"
          >
            <Ionicons name="share-social-outline" size={18} color={COLORS.ribbon} />
            <Text style={styles.shareAllLabel}>マイ名言集を画像で書き出す</Text>
          </Pressable>
        )}

        {items.length === 0 && (
          <Text style={styles.empty}>この本のしおりはまだありません</Text>
        )}
        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  headerTitle: { color: COLORS.ink, fontSize: 16, fontWeight: '700', flex: 1, textAlign: 'center', marginHorizontal: SPACING.sm },
  scroll: { padding: SPACING.md },
  summary: { color: COLORS.ribbon, fontSize: 13, fontWeight: '700', marginBottom: SPACING.md },
  row: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  thumb: { width: 64, height: 80, borderRadius: 6 },
  body: { flex: 1, justifyContent: 'center' },
  quote: { color: COLORS.ink, fontSize: 14, lineHeight: 20, fontWeight: '500' },
  date: { color: COLORS.muted, fontSize: 11, marginTop: 4 },
  shareAll: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: SPACING.md,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: COLORS.ribbon,
    marginTop: SPACING.lg,
  },
  shareAllLabel: { color: COLORS.ribbon, fontSize: 14, fontWeight: '700' },
  empty: { color: COLORS.muted, textAlign: 'center', paddingVertical: SPACING.xl },
});
