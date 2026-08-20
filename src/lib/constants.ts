export const SITE = {
  name: "Neutral State",
  tagline: "Engineered in Switzerland. Worn by the modern mind.",
  origin: "Switzerland",
  baseCurrency: "CHF",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://neutralstate.example.com",
  email: "hello@neutralstate.example.com",
  supportEmail: "support@neutralstate.example.com",
  phone: "+41 44 000 00 00",
  address: {
    line1: "Limmatstrasse 21",
    line2: "8005 Zürich",
    country: "Switzerland",
  },
  social: {
    instagram: "https://instagram.com/neutralstate",
    tiktok: "https://tiktok.com/@neutralstate",
    youtube: "https://youtube.com/@neutralstate",
    pinterest: "https://pinterest.com/neutralstate",
  },
} as const;

export const CURRENCIES = [
  { code: "CHF", symbol: "CHF", rate: 1, label: "Swiss Franc" },
  { code: "EUR", symbol: "€", rate: 1.03, label: "Euro" },
  { code: "USD", symbol: "$", rate: 1.12, label: "US Dollar" },
  { code: "GBP", symbol: "£", rate: 0.86, label: "British Pound" },
  { code: "JPY", symbol: "¥", rate: 172, label: "Japanese Yen" },
] as const;

export const SHIPPING_RATES = [
  { id: "swiss", label: "Switzerland — A-Post", price: 8, eta: "1–2 business days" },
  { id: "eu", label: "European Union — Standard", price: 15, eta: "3–5 business days" },
  { id: "us", label: "United States — Express", price: 25, eta: "4–6 business days" },
  { id: "world", label: "Rest of World — Standard", price: 35, eta: "7–12 business days" },
] as const;

export const TAX_RATES: Record<string, number> = {
  swiss: 0.077,
  eu: 0.2,
  us: 0,
  world: 0,
};

export const COUPONS = [
  { code: "NEUTRAL10", type: "percent" as const, value: 10, label: "10% off your order" },
  { code: "SWISS15", type: "percent" as const, value: 15, label: "15% off Switzerland" },
  { code: "FREE50", type: "flat" as const, value: 50, label: "CHF 50 off orders over CHF 300", minSpend: 300 },
  { code: "DROP25", type: "percent" as const, value: 25, label: "25% off limited drops" },
];

export const FREE_SHIPPING_THRESHOLD = 150;

export const REWARDS = {
  pointsPerChf: 10,
  signupBonus: 250,
};

export const COUNTRIES = [
  "Switzerland",
  "Austria",
  "Belgium",
  "France",
  "Germany",
  "Italy",
  "Liechtenstein",
  "Luxembourg",
  "Netherlands",
  "Spain",
  "Sweden",
  "Denmark",
  "United States",
  "Canada",
  "United Kingdom",
  "Japan",
  "South Korea",
  "Australia",
  "United Arab Emirates",
] as const;

export const SIZE_GUIDE = {
  men: [
    ["Size", "Chest (cm)", "Waist (cm)", "Sleeve (cm)"],
    ["XS", "86–91", "71–76", "60"],
    ["S", "91–96", "76–81", "62"],
    ["M", "96–102", "81–86", "63"],
    ["L", "102–108", "86–91", "65"],
    ["XL", "108–114", "91–97", "67"],
  ],
  women: [
    ["Size", "Chest (cm)", "Waist (cm)", "Hip (cm)"],
    ["XXS", "76–81", "58–63", "84–89"],
    ["XS", "81–86", "63–68", "89–94"],
    ["S", "86–91", "68–73", "94–99"],
    ["M", "91–97", "73–79", "99–105"],
    ["L", "97–103", "79–85", "105–111"],
  ],
};

export const INSTAGRAM_FEED = [
  { user: "@neutralstate", caption: "Drop 03 — Alpine Layer System", image: "" },
  { user: "@neutralstate", caption: "Zurich, 07:00. Neutral by design.", image: "" },
  { user: "@neutralstate", caption: "The Mono Sculpted Jacket", image: "/images/editorial/zh5.png" },
  { user: "@neutralstate", caption: "Engineered for the modern mind", image: "" },
  { user: "@neutralstate", caption: "Field notes from the Alps", image: "" },
  { user: "@neutralstate", caption: "Wearable silence.", image: "" },
];

export const FAQ = [
  {
    q: "Where is Neutral State based?",
    a: "Neutral State is a Swiss label — engineered in Zurich and designed across the Alpine region. Switzerland, the world's neutral state, is the soul of everything we make.",
  },
  {
    q: "How long does shipping take?",
    a: "Swiss orders arrive in 1–2 business days via A-Post. European Union 3–5 days, United States 4–6 days, Rest of World 7–12 days. Orders over CHF 150 ship free worldwide.",
  },
  {
    q: "What is your return policy?",
    a: "You have 30 days from delivery to return unworn items in original packaging for a full refund or exchange. Limited drops are exchange-only.",
  },
  {
    q: "How do I find my size?",
    a: "Every product page includes a size guide with measurements in cm and inches. Our cut is modern and boxy — we recommend sizing down if you prefer a cleaner fit.",
  },
  {
    q: "Do you ship internationally with duties included?",
    a: "Yes. Duties and taxes are calculated at checkout for EU and US orders, so the price you see is the price you pay.",
  },
  {
    q: "Are materials responsibly sourced?",
    a: "We use certified organic cotton, recycled nylon, and traceable merino. Every garment lists its full material breakdown on the product page.",
  },
];

export const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Men", href: "/shop/men" },
  { label: "Women", href: "/shop/women" },
  { label: "Accessories", href: "/shop/accessories" },
  { label: "Limited Drops", href: "/collection/drops" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
] as const;