import type { Metadata, Viewport } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@/components/speed-insights";
import { ThemeProvider } from "@/components/providers";
import { Splash } from "@/components/layout/splash";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { QuickViewModal } from "@/components/cart/quick-view";
import { SizeGuideModal } from "@/components/cart/size-guide";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { CompareBar } from "@/components/layout/compare-bar";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { NewsletterPopup } from "@/components/layout/newsletter-popup";
import { GoogleAnalytics } from "@/components/analytics";
import { SITE } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Neutral State — Engineered for the Modern Mind",
    template: "%s · Neutral State",
  },
  description:
    "Premium Swiss streetwear engineered for the modern mind. Zero-branding, technical precision and luxury minimalism. Shop men, women and accessories.",
  keywords: [
    "Neutral State",
    "Swiss streetwear",
    "technical clothing",
    "minimal fashion",
    "luxury streetwear",
    "limited drops",
    "engineered clothing",
  ],
  authors: [{ name: "Neutral State" }],
  creator: "Neutral State",
  publisher: "Neutral State",
  openGraph: {
    type: "website",
    siteName: "Neutral State",
    title: "Neutral State — Engineered for the Modern Mind",
    description:
      "Premium Swiss streetwear engineered for the modern mind. Zero-branding, technical precision and luxury minimalism.",
    url: SITE.url,
    locale: "en_CH",
    images: [
      {
        url: "/logo/logo-white.png",
        width: 1200,
        height: 630,
        alt: "Neutral State",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Neutral State — Engineered for the Modern Mind",
    description:
      "Premium Swiss streetwear engineered for the modern mind. Zero-branding, technical precision and luxury minimalism.",
    images: ["/logo/logo-white.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "fashion",
};

export const viewport: Viewport = {
  themeColor: "#050506",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <Splash>
            <GoogleAnalytics />
            <Header />
            <main id="main" className="min-h-screen pb-14 lg:pb-0">
              {children}
            </main>
            <Footer />
            <MobileBottomNav />
            <MobileMenu />
            <CartDrawer />
            <QuickViewModal />
            <SizeGuideModal />
            <SearchOverlay />
            <CompareBar />
            <CookieConsent />
            <NewsletterPopup />
          </Splash>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}