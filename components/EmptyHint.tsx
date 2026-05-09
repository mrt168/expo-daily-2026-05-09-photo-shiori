import { StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING } from '@/constants/theme';

export function EmptyHint() {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>まだしおりがありません</Text>
      <Text style={styles.body}>
        下のサンプルは『写真しおり』の使い方デモです。{'\n'}
        右下の赤いボタンから、本のページを撮ってあなただけのしおりを作りましょう。
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: COLORS.paperDark,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    color: COLORS.ink,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  body: {
    color: COLORS.inkSoft,
    fontSize: 12,
    lineHeight: 18,
  },
});
