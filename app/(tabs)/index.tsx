import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyHint } from '@/components/EmptyHint';
import { RibbonFab } from '@/components/RibbonFab';
import { ShioriCard } from '@/components/ShioriCard';
import { COLORS, SPACING } from '@/constants/theme';
import { useShiori } from '@/context/ShioriContext';

export default function HomeScreen() {
  const router = useRouter();
  const { shioris, hydrated } = useShiori();
  const realShioris = shioris.filter((s) => !s.isSample);
  const hasReal = realShioris.length > 0;

  const todayCount = shioris.filter((s) => {
    const d = new Date(s.createdAt);
    const today = new Date();
    return (
      d.getFullYear() === today.getFullYear() &&
      d.getMonth() === today.getMonth() &&
      d.getDate() === today.getDate()
    );
  }).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title} testID="home-title">写真しおり</Text>
            <Text style={styles.subtitle}>
              {hydrated ? `本日 ${todayCount}枚 / 全${shioris.length}枚のしおり` : '読み込み中…'}
            </Text>
          </View>
          <View style={styles.brandIcon}>
            <Ionicons name="bookmark" size={20} color={COLORS.ribbon} />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        >
          {!hasReal && hydrated && <EmptyHint />}
          <View style={styles.grid}>
            {shioris.map((s) => (
              <ShioriCard
                key={s.id}
                shiori={s}
                onPress={() => router.push(`/shiori/${s.id}`)}
              />
            ))}
          </View>
          <View style={{ height: 100 }} />
        </ScrollView>
      </View>
      <RibbonFab onPress={() => router.push('/camera')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  container: { flex: 1 },
  header: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: COLORS.ink,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 1,
  },
  subtitle: {
    color: COLORS.muted,
    marginTop: 2,
    fontSize: 13,
  },
  brandIcon: {
    backgroundColor: '#FFE7E2',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
