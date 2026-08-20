export type Category = "Men" | "Women" | "Accessories";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Review {
  user: string;
  city: string;
  rating: number;
  date: string;
  productId: string;
  title: string;
  text: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  type: string;
  price: number;
  comparePrice: number;
  currency: "CHF";
  rating: number;
  reviewCount: number;
  colors: ProductColor[];
  sizes: string[];
  stock: Record<string, number>;
  featured: boolean;
  bestseller: boolean;
  limited: boolean;
  new: boolean;
  tags: string[];
  images: string[];
  description: string;
  materials: string;
  story: string;
  release: string;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  colorHex: string;
  quantity: number;
  category: Category;
}

export interface Collection {
  id: string;
  title: string;
  tagline: string;
  image: string;
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  read: string;
  image: string;
  excerpt: string;
  body: string[];
}

export interface Currency {
  code: string;
  symbol: string;
  rate: number;
  label: string;
}

export interface ShippingRate {
  id: string;
  label: string;
  price: number;
  eta: string;
}

export interface Coupon {
  code: string;
  type: "percent" | "flat";
  value: number;
  label: string;
  minSpend?: number;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
  orders: number;
  spent: number;
  status: "active" | "pending" | "blocked";
  joined: string;
}

export interface AdminOrder {
  id: string;
  customer: string;
  email: string;
  date: string;
  items: number;
  total: number;
  status: "pending" | "paid" | "fulfilled" | "shipped" | "delivered" | "refunded" | "cancelled";
  payment: "stripe" | "paypal" | "applepay" | "googlepay" | "cod";
}

export interface Address {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  country: string;
  phone?: string;
  default: boolean;
}

export interface WishlistItem {
  productId: string;
  addedAt: number;
}

export interface CompareItem {
  productId: string;
  addedAt: number;
}