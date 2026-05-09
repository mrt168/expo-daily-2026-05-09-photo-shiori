import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BookChip } from '@/components/BookChip';
import { COLORS, RADIUS, SPACING } from '@/constants/theme';
import { useShiori } from '@/context/ShioriContext';

const SUGGESTED_KEYWORDS = ['希望', '夜', '静か', '愛', '生きる'];

export default function SearchScreen() {
  const router = useRouter();
  const { shioris } = useShiori();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    const lower = q.toLowerCase();
    return shioris.filter(
      (s) =>
        s.comment.toLowerCase().includes(lower) ||
        s.bookTitle.toLowerCase().includes(lower),
    );
  }, [query, shioris]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title} testID="search-title">検索</Text>
        <Text style={styles.subtitle}>言葉や本タイトルで一節を探す</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={COLORS.muted} />
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={setQuery}
            placeholder="言葉や本タイトルで探す"
            placeholderTextColor={COLORS.muted}
            testID="search-input"
          />
        </View>

        {!query && (
          <>
            <Text style={styles.section}>よく検索されるキーワード</Text>
            <View style={styles.chipsRow}>
              {SUGGESTED_KEYWORDS.map((kw) => (
                <BookChip key={kw} label={kw} onPress={() => setQuery(kw)} />
              ))}
            </View>
          </>
        )}

        {query !== '' && (
          <Text style={styles.section}>
            検索結果 {results.length}件
          </Text>
        )}

        {results.map((s) => (
          <Pressable
            key={s.id}
            style={({ pressed }) => [styles.result, { opacity: pressed ? 0.85 : 1 }]}
            onPress={() => router.push(`/shiori/${s.id}`)}
          >
            <Image source={{ uri: s.imageUri }} style={styles.resultThumb} />
            <View style={styles.resultBody}>
              <Text style={styles.resultText} numberOfLines={2}>
                {s.comment}
              </Text>
              <Text style={styles.resultBook} numberOfLines={1}>
                『{s.bookTitle || '未分類'}』
              </Text>
            </View>
          </Pressable>
        ))}

        {query !== '' && results.length === 0 && (
          <Text style={styles.empty}>該当する一節は見つかりませんでした</Text>
        )}
        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  scroll: { padding: SPACING.md },
  title: { color: COLORS.ink, fontSize: 24, fontWeight: '700', marginTop: SPACING.sm },
  subtitle: { color: COLORS.muted, fontSize: 13, marginBottom: SPACING.lg },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  input: { flex: 1, color: COLORS.ink, fontSize: 15 },
  section: {
    color: COLORS.inkSoft,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
  },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs },
  result: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  resultThumb: { width: 56, height: 70, borderRadius: 6 },
  resultBody: { flex: 1, justifyContent: 'center' },
  resultText: { color: COLORS.ink, fontSize: 14, fontWeight: '600', lineHeight: 20 },
  resultBook: { color: COLORS.muted, fontSize: 11, marginTop: 4 },
  empty: { color: COLORS.muted, textAlign: 'center', paddingVertical: SPACING.lg },
});
