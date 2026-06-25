"use client";

import { useCallback, useSyncExternalStore } from "react";

import { TOTAL_TILES } from "@/data/bingo";

const STORAGE_KEY = "elna-bingo-v2";

function loadCompletedIds(): Set<number> {
  if (typeof window === "undefined") return new Set();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as number[];
    return new Set(parsed);
  } catch {
    return new Set();
  }
}

function saveCompletedIds(ids: Set<number>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

let completedIds = new Set<number>();
let storeVersion = typeof window !== "undefined" ? 1 : 0;

if (typeof window !== "undefined") {
  completedIds = loadCompletedIds();
}

const listeners = new Set<() => void>();

function getSnapshot() {
  return storeVersion;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function useBingoProgress() {
  const version = useSyncExternalStore(subscribe, getSnapshot, () => 0);

  const toggleTile = useCallback((id: number): boolean => {
    const wasCompleted = completedIds.has(id);
    const next = new Set(completedIds);

    if (wasCompleted) {
      next.delete(id);
    } else {
      next.add(id);
    }

    completedIds = next;
    storeVersion += 1;
    saveCompletedIds(next);
    notify();

    return !wasCompleted;
  }, []);

  const resetProgress = useCallback(() => {
    completedIds = new Set();
    storeVersion += 1;
    localStorage.removeItem(STORAGE_KEY);
    notify();
  }, []);

  const completedCount = completedIds.size;
  const isComplete = completedCount === TOTAL_TILES;
  const isHydrated = version > 0;

  return {
    completedIds,
    completedCount,
    isComplete,
    isHydrated,
    toggleTile,
    resetProgress,
  };
}
