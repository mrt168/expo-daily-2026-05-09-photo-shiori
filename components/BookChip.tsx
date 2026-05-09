import { Pressable, StyleSheet, Text } from 'react-native';

import { COLORS, RADIUS, SPACING } from '@/constants/theme';

type Props = {
  label: string;
  onPress?: () => void;
  active?: boolean;
};

export function BookChip({ label, onPress, active }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && styles.active,
        { opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <Text style={[styles.label, active && styles.labelActive]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.paperDark,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.xs,
  },
  active: {
    backgroundColor: COLORS.ribbon,
    borderColor: COLORS.ribbon,
  },
  label: {
    color: COLORS.ink,
    fontSize: 13,
  },
  labelActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
