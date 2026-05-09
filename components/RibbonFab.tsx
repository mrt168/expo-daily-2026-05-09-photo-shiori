import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

type Props = {
  onPress: () => void;
};

export function RibbonFab({ onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.fab, { opacity: pressed ? 0.85 : 1 }]}
      accessibilityLabel="本のページを撮影する"
      testID="capture-fab"
    >
      <Ionicons name="camera" size={28} color="#FFFFFF" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 28,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.ribbon,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.ribbon,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.32,
    shadowRadius: 12,
    elevation: 6,
  },
});
