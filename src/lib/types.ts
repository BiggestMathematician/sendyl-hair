// Types alignés sur les futures collections Payload CMS

export type Category = "perruque" | "soin";
export type Texture = "lisse" | "ondulee" | "bouclee" | "coily" | "body-wave";
export type WigType = "lace-front" | "full-lace" | "glueless" | "headband" | "closure";
export type LaceType = "hd" | "transparente" | "medium-brown" | "aucune";
export type Availability = "en-stock" | "stock-faible" | "rupture" | "precommande";

export interface Visual {
  // Clé de texture pré-rendue (public/textures) ou URL d'une photo réelle
  src: string;
  alt: string;
  tone: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  collection: string;
  price: number;
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  visuals: Visual[];
  video?: string;
  lengthInches?: number;
  color: string;
  colorHex: string;
  texture?: Texture;
  wigType?: WigType;
  laceType?: LaceType;
  density?: string;
  capSize?: string;
  volume?: string;
  specs: { label: string; value: string }[];
  care: string[];
  stock: number;
  isNew?: boolean;
  bestSeller?: boolean;
  featured?: boolean;
  complementary?: string[];
  publishedAt: string;
}

export interface Collection {
  slug: string;
  name: string;
  description: string;
  tone: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  status: "approved" | "pending" | "rejected";
  placeholder?: boolean;
}

export type PromoKind = "percent" | "fixed" | "free-shipping";

export interface PromoCode {
  code: string;
  kind: PromoKind;
  value: number;
  minSubtotal?: number;
  active: boolean;
  description: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  carrier: string;
  delay: string;
  price: number;
}

export interface Bundle {
  id: string;
  name: string;
  productIds: string[];
  discountPercent: number;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export type OrderStatus = "payee" | "en-preparation" | "expediee" | "livree" | "remboursee" | "annulee";

export interface Address {
  firstName: string;
  lastName: string;
  line1: string;
  line2?: string;
  postalCode: string;
  city: string;
  country: string;
  phone?: string;
}

export interface OrderLine {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  number: string;
  email: string;
  createdAt: string;
  status: OrderStatus;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode?: string;
  shippingMethod: string;
  address: Address;
  tracking?: { carrier: string; number: string; events: { date: string; label: string }[] };
  paymentRef: string;
}

export interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  createdAt: string;
  newsletter: boolean;
  address?: Address;
}
