import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import {
  Alert,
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

export default function ShioriDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { shioris, deleteShiori } = useShiori();
  const shiori = useMemo(() => shioris.find((s) => s.id === id), [shioris, id]);

  if (!shiori) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Text style={styles.empty}>このしおりは見つかりません</Text>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backLabel}>戻る</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const date = new Date(shiori.createdAt);
  const dateStr = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;

  const handleShare = async () => {
    try {
      const message = `『${shiori.bookTitle || '無題の本'}』より\n\n「${shiori.comment || ''}」\n\n— 写真しおり (photo-shiori)`;
      await Share.share({ message, title: '写真しおり' });
    } catch (err) {
      console.warn('share failed', err);
    }
  };

  const handleDelete = () => {
    if (shiori.isSample) {
      Alert.alert('サンプルしおりは削除できません');
      return;
    }
    Alert.alert('削除しますか？', 'このしおりを完全に削除します', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '削除',
        style: 'destructive',
        onPress: async () => {
          await deleteShiori(shiori.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} testID="detail-back">
          <Ionicons name="chevron-back" size={26} color={COLORS.ink} />
        </Pressable>
        <Text style={styles.headerTitle} testID="detail-title">しおり詳細</Text>
        <Pressable onPress={handleDelete} testID="delete-btn">
          <Ionicons name="trash-outline" size={22} color={COLORS.muted} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.imageBox}>
          <Image source={{ uri: shiori.imageUri }} style={styles.image} resizeMode="cover" />
        </View>

        <View style={styles.quoteBox}>
          <Text style={styles.openQuote}>"</Text>
          <Text style={styles.quote}>{shiori.comment || '（一節未入力）'}</Text>
          <Text style={styles.bookTitle}>『{shiori.bookTitle || '未分類'}』より</Text>
          <Text style={styles.date}>{dateStr}</Text>
        </View>

        <Pressable
          onPress={handleShare}
          style={({ pressed }) => [styles.shareBtn, pressed && { opacity: 0.85 }]}
          testID="share-btn"
        >
          <Ionicons name="share-social" size={20} color="#FFFFFF" />
          <Text style={styles.shareLabel}>画像で書き出してシェア</Text>
        </Pressable>

        <Pressable
          onPress={() => {
            const t = encodeURIComponent(shiori.bookTitle || '未分類');
            router.push(`/book/${t}`);
          }}
          style={styles.linkBtn}
        >
          <Text style={styles.linkLabel}>マイ名言集を見る</Text>
        </Pressable>

        <View style={{ height: SPACING.xl }} />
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
  headerTitle: { color: COLORS.ink, fontSize: 16, fontWeight: '700' },
  scroll: { padding: SPACING.md, alignItems: 'center' },
  imageBox: {
    aspectRatio: 3 / 4,
    width: '90%',
    backgroundColor: COLORS.paperDark,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  image: { width: '100%', height: '100%' },
  quoteBox: { width: '100%', alignItems: 'center', paddingHorizontal: SPACING.md },
  openQuote: {
    color: COLORS.ribbon,
    fontSize: 56,
    lineHeight: 56,
    fontWeight: '700',
    marginBottom: -8,
  },
  quote: {
    color: COLORS.ink,
    fontSize: 20,
    lineHeight: 32,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  bookTitle: { color: COLORS.indigo, fontSize: 14, fontWeight: '600' },
  date: { color: COLORS.muted, fontSize: 12, marginTop: 4 },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.ribbon,
    borderRadius: 999,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 14,
    marginTop: SPACING.xl,
  },
  shareLabel: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  linkBtn: {
    paddingVertical: SPACING.md,
  },
  linkLabel: { color: COLORS.indigo, fontSize: 13, fontWeight: '600' },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    paddingVertical: SPACING.xl,
  },
  backBtn: {
    alignSelf: 'center',
    backgroundColor: COLORS.ribbon,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 999,
  },
  backLabel: { color: '#FFFFFF', fontWeight: '700' },
});
