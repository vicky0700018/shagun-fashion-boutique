export type ProductStatus = "available" | "out-of-stock" | "hidden";
export type CategoryGroup = "ethnic" | "western" | "materials";

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  image: string;
  gallery: string[];
  colours: string[];
  sizes: string[];
  varieties: string[];
  status: ProductStatus;
  isNew: boolean;
  price?: string;
  createdAt: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  group: CategoryGroup;
  enabled: boolean;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  productIds: string[];
  active: boolean;
}

export interface HeroBanner {
  image: string;
  heading: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface PromoBanner {
  id: string;
  title: string;
  text: string;
  image: string;
  ctaText: string;
  link: string;
  active: boolean;
}

export interface WhyItem {
  id: string;
  title: string;
  text: string;
}

export interface SiteContent {
  aboutIntro: string;
  aboutBody: string;
  address: string;
  phone: string;
  instagram: string;
  footerDescription: string;
  whyChoose: WhyItem[];
}

export interface AdminAccount {
  username: string;
  password: string;
  name: string;
}

export type EnquiryStatus = "new" | "contacted" | "confirmed" | "completed" | "cancelled";
export type EnquiryChannel = "whatsapp" | "walk-in" | "call" | "website";

export interface StoreEnquiry {
  id: string;
  customerName: string;
  phone: string;
  productId?: string;
  productName: string;
  preferredColour?: string;
  preferredSize?: string;
  channel: EnquiryChannel;
  status: EnquiryStatus;
  notes: string;
  createdAt: number;
}

export interface Activity {
  id: string;
  text: string;
  at: number;
}

export interface StoreData {
  products: Product[];
  categories: Category[];
  collections: Collection[];
  hero: HeroBanner;
  promos: PromoBanner[];
  content: SiteContent;
  admin: AdminAccount;
  enquiries: StoreEnquiry[];
  activity: Activity[];
}
