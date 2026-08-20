"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CompareItem } from "@/lib/types";

const MAX_COMPARE = 4;

interface CompareState {
  items: CompareItem[];
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
  has: (productId: string) => boolean;
  count: () => number;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (productId) =>
        set((state) => {
          const exists = state.items.some((i) => i.productId === productId);
          if (exists) {
            return { items: state.items.filter((i) => i.productId !== productId) };
          }
          if (state.items.length >= MAX_COMPARE) {
            return state;
          }
          return { items: [...state.items, { productId, addedAt: Date.now() }] };
        }),
      remove: (productId) =>
        set((state) => ({ items: state.items.filter((i) => i.productId !== productId) })),
      clear: () => set({ items: [] }),
      has: (productId) => get().items.some((i) => i.productId === productId),
      count: () => get().items.length,
    }),
    { name: "ns-compare" }
  )
);