import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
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

const SAMPLE_BOOK_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
       <rect width="600" height="800" fill="#F2EAD3"/>
       <text x="60" y="200" font-family="serif" font-size="22" fill="#3D2E0E">第一章</text>
       <text x="60" y="280" font-family="serif" font-size="18" fill="#3D2E0E">「撮るだけで残る、</text>
       <text x="60" y="310" font-family="serif" font-size="18" fill="#3D2E0E">  あなたの一節。」</text>
     </svg>`,
  );

export default function CameraScreen() {
  const router = useRouter();
  const { addShiori, recentBookTitles } = useShiori();

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [busy, setBusy] = useState(false);

  const pickFromLibrary = async () => {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (perm.status !== 'granted') {
        Alert.alert('写真ライブラリへのアクセス権限が必要です');
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 0.8,
      });
      if (!res.canceled && res.assets[0]?.uri) {
        setImageUri(res.assets[0].uri);
      }
    } catch (err) {
      console.warn('pickFromLibrary failed', err);
      Alert.alert('画像の取得に失敗しました');
    }
  };

  const useSample = () => {
    setImageUri(SAMPLE_BOOK_IMAGE);
  };

  const handleSave = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await addShiori({
        imageUri: imageUri ?? SAMPLE_BOOK_IMAGE,
        comment: comment.trim(),
        bookTitle: bookTitle.trim(),
      });
      router.back();
    } catch (err) {
      console.warn('save failed', err);
      Alert.alert('保存に失敗しました');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} testID="camera-close">
          <Ionicons name="close" size={26} color={COLORS.ink} />
        </Pressable>
        <Text style={styles.title}>ページを撮る</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.previewBox}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.preview} resizeMode="cover" />
          ) : (
            <View style={styles.placeholder}>
              <Ionicons name="book-outline" size={56} color={COLORS.muted} />
              <Text style={styles.placeholderText}>本のページを選んでください</Text>
              <Text style={styles.placeholderHint}>
                {Platform.OS === 'web'
                  ? 'Webではサンプル画像で動作確認できます'
                  : '写真ライブラリ・カメラから選べます'}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.85 : 1 }]}
            onPress={pickFromLibrary}
            testID="pick-library"
          >
            <Ionicons name="image-outline" size={20} color={COLORS.ink} />
            <Text style={styles.actionLabel}>ライブラリから</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.85 : 1 }]}
            onPress={useSample}
            testID="use-sample"
          >
            <Ionicons name="sparkles-outline" size={20} color={COLORS.ink} />
            <Text style={styles.actionLabel}>サンプルを使う</Text>
          </Pressable>
        </View>

        <Text style={styles.label}>一言感想（最大40文字）</Text>
        <TextInput
          value={comment}
          onChangeText={(t) => setComment(t.slice(0, 40))}
          placeholder="心に残った一節を…"
          placeholderTextColor={COLORS.muted}
          style={styles.input}
          multiline
          maxLength={40}
          testID="comment-input"
        />
        <Text style={styles.counter}>{comment.length}/40</Text>

        <Text style={styles.label}>本タイトル（任意）</Text>
        <TextInput
          value={bookTitle}
          onChangeText={setBookTitle}
          placeholder="例) 夜と霧"
          placeholderTextColor={COLORS.muted}
          style={styles.input}
          testID="book-input"
        />
        {recentBookTitles.length > 0 && (
          <View style={styles.chipsRow}>
            {recentBookTitles.slice(0, 6).map((t) => (
              <BookChip
                key={t}
                label={t}
                active={bookTitle === t}
                onPress={() => setBookTitle(t)}
              />
            ))}
          </View>
        )}

        <Pressable
          onPress={handleSave}
          disabled={busy}
          style={({ pressed }) => [
            styles.saveBtn,
            (pressed || busy) && { opacity: 0.85 },
          ]}
          testID="save-shiori"
        >
          <Text style={styles.saveLabel}>{busy ? '保存中…' : '保存する'}</Text>
        </Pressable>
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
  title: { color: COLORS.ink, fontSize: 16, fontWeight: '700' },
  scroll: { padding: SPACING.md, paddingBottom: SPACING.xxl },
  previewBox: {
    aspectRatio: 3 / 4,
    backgroundColor: COLORS.paperDark,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  preview: { width: '100%', height: '100%' },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
  },
  placeholderText: { color: COLORS.muted, fontSize: 14, fontWeight: '600' },
  placeholderHint: { color: COLORS.muted, fontSize: 11 },
  actionsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionLabel: { color: COLORS.ink, fontSize: 13, fontWeight: '600' },
  label: {
    color: COLORS.inkSoft,
    fontSize: 13,
    fontWeight: '700',
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.ink,
    padding: SPACING.md,
    fontSize: 15,
    minHeight: 44,
  },
  counter: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'right',
    marginTop: 2,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
  },
  saveBtn: {
    backgroundColor: COLORS.ribbon,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: SPACING.lg,
    shadowColor: COLORS.ribbon,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.32,
    shadowRadius: 8,
  },
  saveLabel: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
