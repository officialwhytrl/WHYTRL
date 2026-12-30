"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Saved (bookmarked) courses and products, kept in localStorage only —
 * no account needed, nothing leaves the device. The /saved page reads
 * the same store.
 */
export interface SavedItem {
  kind: "course" | "product";
  /** Course name or product slug. */
  id: string;
  title: string;
  href: string;
  savedAt: number;
}

const KEY = "whytrl-saved";
const EVENT = "whytrl-saved-changed";

export function readSaved(): SavedItem[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSaved(items: SavedItem[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // storage unavailable
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useSaved() {
  const [items, setItems] = useState<SavedItem[]>([]);

  useEffect(() => {
    setItems(readSaved());
    const sync = () => setItems(readSaved());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isSaved = useCallback(
    (kind: SavedItem["kind"], id: string) =>
      items.some((i) => i.kind === kind && i.id === id),
    [items],
  );

  const toggle = useCallback((item: Omit<SavedItem, "savedAt">) => {
    const current = readSaved();
    const exists = current.some((i) => i.kind === item.kind && i.id === item.id);
    writeSaved(
      exists
        ? current.filter((i) => !(i.kind === item.kind && i.id === item.id))
        : [{ ...item, savedAt: Date.now() }, ...current],
    );
  }, []);

  const remove = useCallback((kind: SavedItem["kind"], id: string) => {
    writeSaved(readSaved().filter((i) => !(i.kind === kind && i.id === id)));
  }, []);

  return { items, isSaved, toggle, remove };
}
