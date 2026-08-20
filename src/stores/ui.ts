"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UiState {
  mobileMenuOpen: boolean;
  searchOpen: boolean;
  quickViewProduct: string | null;
  sizeGuideOpen: boolean;
  compareOpen: boolean;
  newsletterOpen: boolean;
  currency: string;
  language: string;
  cookieConsent: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (id: string | null) => void;
  setSizeGuideOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  setNewsletterOpen: (open: boolean) => void;
  setCurrency: (currency: string) => void;
  setLanguage: (language: string) => void;
  setCookieConsent: (accepted: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      mobileMenuOpen: false,
      searchOpen: false,
      quickViewProduct: null,
      sizeGuideOpen: false,
      compareOpen: false,
      newsletterOpen: false,
      currency: "CHF",
      language: "en",
      cookieConsent: false,
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      setQuickViewProduct: (quickViewProduct) => set({ quickViewProduct }),
      setSizeGuideOpen: (sizeGuideOpen) => set({ sizeGuideOpen }),
      setCompareOpen: (compareOpen) => set({ compareOpen }),
      setNewsletterOpen: (newsletterOpen) => set({ newsletterOpen }),
      setCurrency: (currency) => set({ currency }),
      setLanguage: (language) => set({ language }),
      setCookieConsent: (cookieConsent) => set({ cookieConsent }),
    }),
    {
      name: "ns-ui",
      partialize: (state) => ({
        currency: state.currency,
        language: state.language,
        cookieConsent: state.cookieConsent,
      }),
    }
  )
);