import type { AdminOrder, Collection, Customer, JournalPost, Product, Review } from "@/lib/types";

export const products: Product[] = [
  {
    id: "ns-01",
    slug: "engineered-tech-hoodie",
    name: "Engineered Tech Hoodie",
    category: "Men",
    type: "Hoodies",
    price: 189,
    comparePrice: 239,
    currency: "CHF",
    rating: 4.8,
    reviewCount: 214,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Silver", hex: "#c7ccd1" },
      { name: "Electric Blue", hex: "#2e6bff" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: { M: 18, L: 9 },
    featured: true,
    bestseller: true,
    limited: false,
    new: true,
    tags: ["Best Seller", "New"],
    images: [],
    description:
      "A heavyweight technical hoodie built on the Alpine layer system. Storm-dry shell, brushed jersey interior and a sealed hood for zero-compromise wear.",
    materials: "78% organic cotton, 22% recycled polyamide. YKK zippers. Taped seams.",
    story: "Designed in Zurich and field-tested above 2000m. Engineered for the modern mind.",
    release: "2026-08-01",
  },
  {
    id: "ns-02",
    slug: "engineered-parachute-cargo",
    name: "Engineered Parachute Cargo",
    category: "Men",
    type: "Bottoms",
    price: 249,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.7,
    reviewCount: 142,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Dark Gray", hex: "#3a3d42" },
    ],
    sizes: ["28", "30", "32", "34", "36"],
    stock: { "32": 12, "34": 4 },
    featured: true,
    bestseller: true,
    limited: false,
    new: false,
    tags: ["Best Seller"],
    images: [],
    description:
      "Modular cargo trousers with magnetic utility pockets, articulated knees and a technical ripstop shell. Cut wide, tapered at the ankle.",
    materials: "100% recycled ripstop nylon. DWR finish. Adjustable webbing cuffs.",
    story: "Inspired by Alpine rescue gear, rebuilt for the city.",
    release: "2026-05-12",
  },
  {
    id: "ns-03",
    slug: "alpine-field-shell",
    name: "Alpine Field Shell",
    category: "Men",
    type: "Jackets",
    price: 389,
    comparePrice: 449,
    currency: "CHF",
    rating: 4.9,
    reviewCount: 96,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Electric Blue", hex: "#2e6bff" },
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: { M: 7, L: 3 },
    featured: false,
    bestseller: false,
    limited: true,
    new: true,
    tags: ["Limited", "New"],
    images: [],
    description:
      "A 3-layer waterproof field shell with a technical Alpine silhouette. Taped seams, storm hood, and a four-pocket utility front.",
    materials: "3-layer recycled polyamide, 20k/20k waterproof membrane. YKK AquaGuard zips.",
    story: "Drop 03. 50 units per colour. No restock.",
    release: "2026-08-18",
  },
  {
    id: "ns-04",
    slug: "neutral-knit-crew",
    name: "Neutral Knit Crew",
    category: "Men",
    type: "Knitwear",
    price: 159,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.6,
    reviewCount: 178,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Silver", hex: "#c7ccd1" },
      { name: "White", hex: "#f4f4f4" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: { S: 20, M: 16, L: 11 },
    featured: false,
    bestseller: false,
    limited: false,
    new: false,
    tags: [],
    images: [],
    description:
      "A heavyweight merino-blend crew with a boxy, modern cut. Garment-dyed for a deep matte finish that only gets better with wear.",
    materials: "70% traceable merino, 30% recycled polyamide. Ribbed collar and cuffs.",
    story: "The quietest piece in the collection. Wear it like a blank canvas.",
    release: "2026-03-02",
  },
  {
    id: "ns-05",
    slug: "zero-graphic-tee",
    name: "Zero Graphic Tee",
    category: "Men",
    type: "Tees",
    price: 69,
    comparePrice: 89,
    currency: "CHF",
    rating: 4.5,
    reviewCount: 302,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "White", hex: "#f4f4f4" },
      { name: "Dark Gray", hex: "#3a3d42" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: { M: 40, L: 22 },
    featured: true,
    bestseller: true,
    limited: false,
    new: true,
    tags: ["Best Seller", "New"],
    images: [],
    description:
      "A seamless, zero-branding tee in a boxy modern fit. Heavy 240gsm jersey with a dry-hand finish and reinforced collar.",
    materials: "100% organic cotton, 240gsm. Garment pre-shrunk.",
    story: "Neutral by design. No logo. No noise. Just the cut.",
    release: "2026-07-20",
  },
  {
    id: "ns-06",
    slug: "merino-quarter-zip",
    name: "Merino Quarter Zip",
    category: "Men",
    type: "Knitwear",
    price: 179,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.7,
    reviewCount: 88,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Dark Gray", hex: "#3a3d42" },
      { name: "Silver", hex: "#c7ccd1" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: { M: 14, L: 8 },
    featured: false,
    bestseller: false,
    limited: false,
    new: false,
    tags: [],
    images: [],
    description:
      "A technical quarter zip in traceable merino with a bonded collar. Layer it under the shell or wear it alone.",
    materials: "100% traceable merino. Bonded seams. Anti-odour treatment.",
    story: "Temperature-regulating performance for year-round neutral wear.",
    release: "2026-04-11",
  },
  {
    id: "ns-07",
    slug: "glacier-puffer-vest",
    name: "Glacier Puffer Vest",
    category: "Women",
    type: "Outerwear",
    price: 299,
    comparePrice: 349,
    currency: "CHF",
    rating: 4.8,
    reviewCount: 121,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Silver", hex: "#c7ccd1" },
    ],
    sizes: ["XXS", "XS", "S", "M", "L"],
    stock: { S: 9, M: 6 },
    featured: true,
    bestseller: true,
    limited: false,
    new: true,
    tags: ["Best Seller", "New"],
    images: [],
    description:
      "A sculpted puffer vest with a technical baffle pattern. Recycled down insulation, matte shell and a cinchable waist.",
    materials: "100% recycled polyamide shell. 90/10 recycled down. YKK zips.",
    story: "Inspired by Alpine summits and Swiss precision.",
    release: "2026-08-05",
  },
  {
    id: "ns-08",
    slug: "fluid-wide-leg-trouser",
    name: "Fluid Wide-Leg Trouser",
    category: "Women",
    type: "Bottoms",
    price: 199,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.6,
    reviewCount: 93,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "White", hex: "#f4f4f4" },
      { name: "Dark Gray", hex: "#3a3d42" },
    ],
    sizes: ["XXS", "XS", "S", "M", "L"],
    stock: { S: 15, M: 10 },
    featured: false,
    bestseller: false,
    limited: false,
    new: false,
    tags: [],
    images: [],
    description:
      "A fluid wide-leg trouser cut from a double-faced technical crepe. Pleated front, concealed closure, floor-skimming drape.",
    materials: "72% recycled polyamide, 28% elastane. Dry-clean or cold wash.",
    story: "Architectural drape for the modern mind.",
    release: "2026-02-14",
  },
  {
    id: "ns-09",
    slug: "alp-trench-coat",
    name: "Alp Trench Coat",
    category: "Women",
    type: "Outerwear",
    price: 429,
    comparePrice: 499,
    currency: "CHF",
    rating: 4.9,
    reviewCount: 64,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Silver", hex: "#c7ccd1" },
    ],
    sizes: ["XXS", "XS", "S", "M", "L"],
    stock: { S: 5, M: 4 },
    featured: true,
    bestseller: false,
    limited: true,
    new: true,
    tags: ["Limited", "New"],
    images: [],
    description:
      "An architectural trench with a technical shell, bonded storm placket and sculpted shoulders. Limited to 80 pieces worldwide.",
    materials: "3-layer bonded polyamide. Water-repellent DWR. Taped seams.",
    story: "The Alp Trench. Neutral luxury, engineered.",
    release: "2026-08-10",
  },
  {
    id: "ns-10",
    slug: "mono-sculpted-jacket",
    name: "Mono Sculpted Jacket",
    category: "Women",
    type: "Jackets",
    price: 349,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.7,
    reviewCount: 57,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Dark Gray", hex: "#3a3d42" },
    ],
    sizes: ["XXS", "XS", "S", "M", "L"],
    stock: { S: 8, M: 5 },
    featured: false,
    bestseller: false,
    limited: false,
    new: false,
    tags: [],
    images: [],
    description:
      "A cropped sculpted jacket in a matte technical shell. Monolithic lines, sculpted shoulders, minimal hardware.",
    materials: "85% recycled polyamide, 15% elastane. Magnetic placket closure.",
    story: "Monochrome architecture for the body.",
    release: "2026-06-21",
  },
  {
    id: "ns-11",
    slug: "state-cap",
    name: "State Cap",
    category: "Accessories",
    type: "Headwear",
    price: 49,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.6,
    reviewCount: 210,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "White", hex: "#f4f4f4" },
    ],
    sizes: ["One Size"],
    stock: { "One Size": 60 },
    featured: false,
    bestseller: true,
    limited: false,
    new: true,
    tags: ["Best Seller", "New"],
    images: [],
    description:
      "A structured six-panel cap with an embroidered Neutral State cross and a matte adjustable closure.",
    materials: "100% cotton twill. Embroidered crest. Matte metal adjuster.",
    story: "The neutral state of headwear.",
    release: "2026-07-01",
  },
  {
    id: "ns-12",
    slug: "utility-crossbody-bag",
    name: "Utility Crossbody Bag",
    category: "Accessories",
    type: "Bags",
    price: 119,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.8,
    reviewCount: 143,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Silver", hex: "#c7ccd1" },
      { name: "Electric Blue", hex: "#2e6bff" },
    ],
    sizes: ["One Size"],
    stock: { "One Size": 30 },
    featured: true,
    bestseller: true,
    limited: false,
    new: false,
    tags: ["Best Seller"],
    images: [],
    description:
      "A technical crossbody with magnetic utility pockets, hidden phone sleeve and a modular strap system. Water-resistant.",
    materials: "100% recycled ripstop nylon. YKK AquaGuard zips. TPU-coated base.",
    story: "Carry the essentials. Nothing more.",
    release: "2026-04-02",
  },
  {
    id: "ns-13",
    slug: "polar-windbreaker",
    name: "Polar Windbreaker",
    category: "Men",
    type: "Jackets",
    price: 279,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.6,
    reviewCount: 74,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Dark Gray", hex: "#3a3d42" },
      { name: "Silver", hex: "#c7ccd1" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: { S: 12, M: 9, L: 6 },
    featured: false,
    bestseller: false,
    limited: false,
    new: true,
    tags: ["New"],
    images: [],
    description:
      "A featherweight windbreaker with a crisp matte shell, articulated cuffs and a stowable hood. Packs into its own chest pocket.",
    materials: "100% recycled polyamide, 10k windproof membrane. Stowable hood.",
    story: "Built for the unpredictable hour between seasons.",
    release: "2026-08-22",
  },
  {
    id: "ns-14",
    slug: "alpine-base-layer",
    name: "Alpine Base Layer",
    category: "Men",
    type: "Tees",
    price: 89,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.7,
    reviewCount: 167,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "White", hex: "#f4f4f4" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: { S: 25, M: 30, L: 18 },
    featured: false,
    bestseller: false,
    limited: false,
    new: false,
    tags: [],
    images: [],
    description:
      "A technical base layer engineered for the Alpine layer system. Seamless knit, moisture-wicking and four-way stretch.",
    materials: "62% recycled polyester, 33% merino, 5% elastane. Seamless knit.",
    story: "The silent first layer of every Alpine system.",
    release: "2026-01-18",
  },
  {
    id: "ns-15",
    slug: "berlin-scarf",
    name: "Neutral Merino Scarf",
    category: "Accessories",
    type: "Accessories",
    price: 79,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.5,
    reviewCount: 58,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Silver", hex: "#c7ccd1" },
    ],
    sizes: ["One Size"],
    stock: { "One Size": 40 },
    featured: false,
    bestseller: false,
    limited: false,
    new: false,
    tags: [],
    images: [],
    description:
      "A fine-gauge merino scarf with hand-finished edges and a zero-branding silhouette. Warmth without weight.",
    materials: "100% traceable merino, fine gauge. Hand-finished edges.",
    story: "Swiss neutrality, wrapped around the neck.",
    release: "2026-02-28",
  },
  {
    id: "ns-16",
    slug: "trinity-technical-tee",
    name: "Trinity Technical Tee",
    category: "Women",
    type: "Tees",
    price: 79,
    comparePrice: 99,
    currency: "CHF",
    rating: 4.8,
    reviewCount: 132,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "White", hex: "#f4f4f4" },
      { name: "Electric Blue", hex: "#2e6bff" },
    ],
    sizes: ["XXS", "XS", "S", "M", "L"],
    stock: { XS: 18, S: 22, M: 14 },
    featured: true,
    bestseller: false,
    limited: false,
    new: true,
    tags: ["New"],
    images: [],
    description:
      "A sculpted technical tee with a hidden back panel, bonded seams and a weightless drape. The base of the women's system.",
    materials: "88% recycled polyamide, 12% elastane. Bonded seams.",
    story: "Three panels. One seamless silhouette.",
    release: "2026-08-15",
  },
  {
    id: "ns-17",
    slug: "zurich-leather-tote",
    name: "Zurich Tote",
    category: "Accessories",
    type: "Bags",
    price: 259,
    comparePrice: 0,
    currency: "CHF",
    rating: 4.7,
    reviewCount: 41,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Graphite", hex: "#26282c" },
    ],
    sizes: ["One Size"],
    stock: { "One Size": 12 },
    featured: false,
    bestseller: false,
    limited: true,
    new: false,
    tags: ["Limited"],
    images: [],
    description:
      "A structured tote in full-grain Italian leather with a technical interior. Laser-cut handles and a magnetic closure.",
    materials: "Full-grain Italian leather. Recycled ripstop lining. Magnetic closure.",
    story: "Limited to 120 pieces. Architecture you can carry.",
    release: "2026-06-30",
  },
  {
    id: "ns-18",
    slug: "storm-parka",
    name: "Storm Parka",
    category: "Women",
    type: "Outerwear",
    price: 399,
    comparePrice: 459,
    currency: "CHF",
    rating: 4.6,
    reviewCount: 83,
    colors: [
      { name: "Black", hex: "#0b0b0c" },
      { name: "Dark Gray", hex: "#3a3d42" },
    ],
    sizes: ["XXS", "XS", "S", "M", "L"],
    stock: { S: 6, M: 4 },
    featured: false,
    bestseller: false,
    limited: false,
    new: false,
    tags: [],
    images: [],
    description:
      "A knee-length storm parka with a technical membrane, insulated collar and hidden thermal pockets. Alpine-tested.",
    materials: "2-layer recycled polyamide, 15k/15k membrane. Insulated collar.",
    story: "The long winter answer to the Alpine system.",
    release: "2026-05-02",
  },
];

export const collections: Collection[] = [
  { id: "men", title: "Men", tagline: "Engineered silhouettes", image: "" },
  { id: "women", title: "Women", tagline: "Sculpted minimalism", image: "" },
  { id: "accessories", title: "Accessories", tagline: "Neutral hardware", image: "" },
  { id: "new", title: "New Arrivals", tagline: "Just landed", image: "" },
  { id: "bestsellers", title: "Best Sellers", tagline: "Most worn", image: "" },
  { id: "drops", title: "Limited Drops", tagline: "No restock", image: "" },
];

export const journalPosts: JournalPost[] = [
  {
    id: "j1",
    slug: "the-neutral-state-manifesto",
    title: "The Neutral State Manifesto",
    category: "Philosophy",
    date: "2026-08-12",
    read: "6 min",
    image: "",
    excerpt: "Why a Swiss label refuses to shout. On silence, precision and the luxury of restraint.",
    body: [
      "Neutral State was founded on a simple idea: in a world of noise, silence is the new luxury. Switzerland has built its reputation on precisely this — remaining neutral, precise and quietly excellent while empires rise and fall around it.",
      "We design clothes the same way. No screaming logos, no seasonal gimmicks. Every garment is a study in proportion, material and restraint. If a seam can be hidden, we hide it. If a fabric can do the work of two, we use one.",
      "This is our manifesto: make less, make it perfectly, and let the wearer carry the statement.",
    ],
  },
  {
    id: "j2",
    slug: "field-notes-from-the-alps",
    title: "Field Notes from the Alps",
    category: "Design",
    date: "2026-07-28",
    read: "8 min",
    image: "",
    excerpt: "We test every drop above 2,000 metres. Notes from a season of weather, wind and waterproofing.",
    body: [
      "Every Neutral State shell is field-tested in the Alps before it ever reaches a showroom. Our team carries prototypes on summit pushes, in storms and in the thin, dry air above the treeline.",
      "The Alpine Layer System was born from these trips. Three layers — a zero-branding base, a merino mid-layer and a waterproof shell — designed to be worn in any combination, in any weather, for years.",
      "Precision is not a marketing word for us. It is a working method.",
    ],
  },
  {
    id: "j3",
    slug: "why-we-stopped-printing-logos",
    title: "Why We Stopped Printing Logos",
    category: "Design",
    date: "2026-06-09",
    read: "5 min",
    image: "",
    excerpt: "Zero-branding is not a trend for Neutral State. It is the entire point. Here is why.",
    body: [
      "Walk through any fashion district and you will be shouted at by logos. Neutral State takes the opposite approach: no visible branding on the majority of our garments.",
      "When you remove the logo, the garment itself must earn attention. The cut, the drape, the weight of the fabric. This is a harder standard, and it is exactly the point.",
      "The logo is reserved for the interior — a quiet mark that only the wearer knows is there.",
    ],
  },
  {
    id: "j4",
    slug: "materials-the-alpine-material-bible",
    title: "Materials: The Alpine Material Bible",
    category: "Materials",
    date: "2026-05-22",
    read: "9 min",
    image: "",
    excerpt: "Organic cotton, recycled ripstop and traceable merino. A full breakdown of everything we put into your garments.",
    body: [
      "We publish full material breakdowns on every product page, because transparency is the only neutrality that matters.",
      "Our organic cotton is grown without pesticides and woven in mills powered by renewable energy. Our recycled ripstop is made from post-industrial nylon waste, re-spun and DWR-finished.",
      "Merino is the crown jewel: traceable from farm to yarn, temperature-regulating and entirely biodegradable.",
    ],
  },
  {
    id: "j5",
    slug: "a-day-in-the-zurich-atelier",
    title: "A Day in the Zurich Atelier",
    category: "Studio",
    date: "2026-04-30",
    read: "4 min",
    image: "",
    excerpt: "Inside the studio where every Neutral State pattern is drafted, cut and approved by hand.",
    body: [
      "The atelier sits above a quiet street in Zurich, filled with north light and pattern paper. Every Neutral State piece is drafted here by a team of six pattern makers.",
      "Nothing is digitised blindly. Each pattern is cut in muslin, fitted on a live model, and adjusted by hand before it is ever approved for production.",
      "It is slow. It is expensive. It is the only way we know how to make clothes that outlive seasons.",
    ],
  },
  {
    id: "j6",
    slug: "drop-03-the-layer-system",
    title: "Drop 03: The Layer System",
    category: "Drops",
    date: "2026-08-18",
    read: "3 min",
    image: "",
    excerpt: "Fifty units. Two colours. No restock, ever. Inside our most limited release to date.",
    body: [
      "Drop 03 is our smallest release ever: 50 units of the Alpine Field Shell in two colours, available online only, with no restock.",
      "Deliberate scarcity is not a marketing trick for us — it is a production philosophy. Small runs let us use premium materials and inspect every single garment.",
      "When it is gone, it is gone. That is the neutral way.",
    ],
  },
];

export const reviews: Review[] = [
  { user: "Lukas R.", city: "Zurich", rating: 5, date: "Aug 2026", productId: "ns-01", title: "Perfect weight, perfect cut", text: "The tech hoodie is my new uniform. Heavy without being stiff, and the brushed interior is unreal." },
  { user: "Mara S.", city: "Geneva", rating: 5, date: "Jul 2026", productId: "ns-07", title: "Warmth without bulk", text: "The Glacier Vest replaced two of my winter layers. Looks incredible styled up or down." },
  { user: "Tom H.", city: "Berlin", rating: 4, date: "Jul 2026", productId: "ns-02", title: "Utility done right", text: "Cargo trousers with actual magnetic pockets that close properly. Sizing runs slightly large." },
  { user: "Ava K.", city: "London", rating: 5, date: "Jun 2026", productId: "ns-09", title: "The best coat I own", text: "The Alp Trench is architecture. I get stopped weekly and it gets better with wear." },
  { user: "Jonas M.", city: "Lucerne", rating: 5, date: "Jun 2026", productId: "ns-05", title: "Finally a clean tee", text: "No logo, heavy fabric, boxy fit. Everything I wanted in a blank tee." },
  { user: "Elena V.", city: "Milan", rating: 5, date: "May 2026", productId: "ns-16", title: "Invisible engineering", text: "The bonded seams are perfect — it looks weightless but holds its shape all day." },
  { user: "David K.", city: "Vienna", rating: 4, date: "May 2026", productId: "ns-04", title: "Quiet luxury", text: "The merino crew is soft, substantial and completely logo-free. Exactly what I wanted." },
  { user: "Sofia N.", city: "Madrid", rating: 5, date: "Apr 2026", productId: "ns-18", title: "Storm-proof", text: "Wore it through three weeks of rain in Madrid. Dry every single day." },
  { user: "Noah B.", city: "Amsterdam", rating: 4, date: "Apr 2026", productId: "ns-12", title: "Daily carry", text: "The crossbody holds everything and nothing more. The magnetic pockets are genuinely useful." },
  { user: "Ingrid F.", city: "Basel", rating: 5, date: "Mar 2026", productId: "ns-08", title: "Drape is everything", text: "The wide-leg trouser hangs like it was made for my body. Architecture in cloth." },
];

export const adminOrders: AdminOrder[] = [
  { id: "NS-10482", customer: "Lukas R.", email: "lukas@example.com", date: "2026-08-19", items: 3, total: 438, status: "paid", payment: "stripe" },
  { id: "NS-10481", customer: "Mara S.", email: "mara@example.com", date: "2026-08-19", items: 1, total: 299, status: "fulfilled", payment: "applepay" },
  { id: "NS-10480", customer: "Tom H.", email: "tom@example.com", date: "2026-08-18", items: 2, total: 318, status: "shipped", payment: "paypal" },
  { id: "NS-10479", customer: "Ava K.", email: "ava@example.com", date: "2026-08-18", items: 1, total: 429, status: "pending", payment: "stripe" },
  { id: "NS-10478", customer: "Jonas M.", email: "jonas@example.com", date: "2026-08-17", items: 4, total: 427, status: "delivered", payment: "googlepay" },
  { id: "NS-10477", customer: "Elena V.", email: "elena@example.com", date: "2026-08-16", items: 1, total: 79, status: "delivered", payment: "stripe" },
  { id: "NS-10476", customer: "David K.", email: "david@example.com", date: "2026-08-15", items: 2, total: 338, status: "refunded", payment: "stripe" },
  { id: "NS-10475", customer: "Sofia N.", email: "sofia@example.com", date: "2026-08-14", items: 1, total: 399, status: "shipped", payment: "paypal" },
  { id: "NS-10474", customer: "Noah B.", email: "noah@example.com", date: "2026-08-12", items: 2, total: 238, status: "delivered", payment: "stripe" },
  { id: "NS-10473", customer: "Ingrid F.", email: "ingrid@example.com", date: "2026-08-11", items: 1, total: 199, status: "cancelled", payment: "cod" },
];

export const adminCustomers: Customer[] = [
  { id: "C-001", email: "lukas@example.com", name: "Lukas R.", orders: 6, spent: 1840, status: "active", joined: "2025-11-02" },
  { id: "C-002", email: "mara@example.com", name: "Mara S.", orders: 4, spent: 1220, status: "active", joined: "2025-12-14" },
  { id: "C-003", email: "tom@example.com", name: "Tom H.", orders: 3, spent: 980, status: "active", joined: "2026-01-09" },
  { id: "C-004", email: "ava@example.com", name: "Ava K.", orders: 5, spent: 2150, status: "active", joined: "2025-10-21" },
  { id: "C-005", email: "jonas@example.com", name: "Jonas M.", orders: 2, spent: 506, status: "pending", joined: "2026-03-30" },
  { id: "C-006", email: "elena@example.com", name: "Elena V.", orders: 1, spent: 79, status: "active", joined: "2026-06-15" },
  { id: "C-007", email: "david@example.com", name: "David K.", orders: 2, spent: 497, status: "blocked", joined: "2026-02-08" },
  { id: "C-008", email: "sofia@example.com", name: "Sofia N.", orders: 3, spent: 1070, status: "active", joined: "2026-01-27" },
  { id: "C-009", email: "noah@example.com", name: "Noah B.", orders: 2, spent: 357, status: "active", joined: "2026-04-19" },
  { id: "C-010", email: "ingrid@example.com", name: "Ingrid F.", orders: 1, spent: 199, status: "pending", joined: "2026-07-01" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.type === product.type))
    .slice(0, limit);
}

export function getFrequentlyBoughtTogether(product: Product, limit = 2): Product[] {
  return products.filter((p) => p.id !== product.id && p.price < product.price).slice(0, limit);
}

export function getCollectionProducts(id: string): Product[] {
  switch (id) {
    case "men":
      return products.filter((p) => p.category === "Men");
    case "women":
      return products.filter((p) => p.category === "Women");
    case "accessories":
      return products.filter((p) => p.category === "Accessories");
    case "new":
      return products.filter((p) => p.new);
    case "bestsellers":
      return products.filter((p) => p.bestseller);
    case "drops":
      return products.filter((p) => p.limited);
    case "all":
    default:
      return products;
  }
}

export function getCategories(): string[] {
  return ["Men", "Women", "Accessories"];
}

export function getProductTypes(): string[] {
  return [...new Set(products.map((p) => p.type))].sort();
}

export function getColors(): { name: string; hex: string }[] {
  const map = new Map<string, { name: string; hex: string }>();
  products.forEach((p) =>
    p.colors.forEach((c) => {
      if (!map.has(c.name)) map.set(c.name, c);
    })
  );
  return [...map.values()];
}

export function getReviewsForProduct(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}

export function getJournalPost(slug: string): JournalPost | undefined {
  return journalPosts.find((p) => p.slug === slug);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) => {
    const haystack = [p.name, p.type, p.category, p.description, p.materials, ...p.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}