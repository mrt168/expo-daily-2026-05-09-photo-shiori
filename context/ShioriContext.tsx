import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { SAMPLE_SHIORIS } from '@/data/samples';
import type { Shiori, ShioriContextValue } from '@/types/shiori';

const STORAGE_KEY = 'photo-shiori::shioris-v1';

const Ctx = createContext<ShioriContextValue | null>(null);

function genId(): string {
  return 'sh_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function ShioriProvider({ children }: { children: React.ReactNode }) {
  const [shioris, setShioris] = useState<Shiori[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const hydrate = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const parsed: Shiori[] = raw ? JSON.parse(raw) : [];
      const sorted = parsed.sort((a, b) => b.createdAt - a.createdAt);
      setShioris(sorted);
    } catch (err) {
      console.warn('hydrate failed', err);
      setShioris([]);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const persist = useCallback(async (next: Shiori[]) => {
    setShioris(next);
    try {
      // sample データはストレージに保存しない
      const persistable = next.filter((s) => !s.isSample);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch (err) {
      console.warn('persist failed', err);
    }
  }, []);

  const addShiori = useCallback(
    async (input: { imageUri: string; comment: string; bookTitle: string }) => {
      const next: Shiori[] = [
        {
          id: genId(),
          imageUri: input.imageUri,
          comment: input.comment.slice(0, 40),
          bookTitle: input.bookTitle,
          createdAt: Date.now(),
        },
        ...shioris.filter((s) => !s.isSample),
      ];
      await persist(next);
    },
    [shioris, persist],
  );

  const deleteShiori = useCallback(
    async (id: string) => {
      const next = shioris.filter((s) => s.id !== id);
      await persist(next);
    },
    [shioris, persist],
  );

  // 空の場合はサンプルを混ぜて表示
  const displayed = useMemo<Shiori[]>(() => {
    const real = shioris.filter((s) => !s.isSample);
    if (real.length === 0) return SAMPLE_SHIORIS;
    return real;
  }, [shioris]);

  const recentBookTitles = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const s of displayed) {
      const t = s.bookTitle?.trim();
      if (t && !seen.has(t)) {
        seen.add(t);
        out.push(t);
        if (out.length >= 8) break;
      }
    }
    return out;
  }, [displayed]);

  const value = useMemo<ShioriContextValue>(
    () => ({
      shioris: displayed,
      recentBookTitles,
      hydrated,
      addShiori,
      deleteShiori,
      hydrate,
    }),
    [displayed, recentBookTitles, hydrated, addShiori, deleteShiori, hydrate],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShiori(): ShioriContextValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useShiori must be used inside ShioriProvider');
  return v;
}
