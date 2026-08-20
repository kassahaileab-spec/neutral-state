"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RecentlyViewedState {
  items: string[];
  add: (productId: string) => void;
  clear: () => void;
}

const MAX_ITEMS = 12;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      items: [],
      add: (productId) =>
        set((state) => {
          const filtered = state.items.filter((id) => id !== productId);
          return { items: [productId, ...filtered].slice(0, MAX_ITEMS) };
        }),
      clear: () => set({ items: [] }),
    }),
    { name: "ns-recently-viewed" }
  )
);