import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING } from '@/constants/theme';
import type { Shiori } from '@/types/shiori';

type Props = {
  shiori: Shiori;
  onPress?: () => void;
  width?: number | `${number}%`;
};

export function ShioriCard({ shiori, onPress, width = '48%' }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { width: width as any, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <Image source={{ uri: shiori.imageUri }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.comment} numberOfLines={2}>
          {shiori.comment || '（一節）'}
        </Text>
        {shiori.bookTitle ? (
          <Text style={styles.book} numberOfLines={1}>
            『{shiori.bookTitle}』
          </Text>
        ) : (
          <Text style={[styles.book, styles.bookEmpty]}>未分類</Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: {
    width: '100%',
    aspectRatio: 3 / 4,
    backgroundColor: COLORS.paperDark,
  },
  body: {
    padding: SPACING.sm,
    gap: 4,
  },
  comment: {
    color: COLORS.ink,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  book: {
    color: COLORS.muted,
    fontSize: 11,
  },
  bookEmpty: {
    fontStyle: 'italic',
  },
});
