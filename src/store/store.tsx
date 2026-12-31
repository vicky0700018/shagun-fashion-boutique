import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { createSeed, DEFAULT_ADMIN } from "./seed";
import type {
  Activity,
  Category,
  CategoryGroup,
  Collection,
  EnquiryChannel,
  EnquiryStatus,
  Product,
  ProductStatus,
  PromoBanner,
  StoreData,
  StoreEnquiry,
  WhyItem,
} from "./types";

const DATA_KEY = "shagun-store-v1";
const SESSION_KEY = "shagun-admin-session";

type Rec = Record<string, unknown>;
const isRec = (v: unknown): v is Rec => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown, fallback = ""): string => (typeof v === "string" ? v : fallback);
const strList = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
const bool = (v: unknown, fallback: boolean): boolean => (typeof v === "boolean" ? v : fallback);

function list<T>(value: unknown, parse: (v: Rec) => T | null, fallback: T[]): T[] {
  if (!Array.isArray(value)) return fallback;
  const out: T[] = [];
  for (const item of value) {
    if (!isRec(item)) continue;
    const parsed = parse(item);
    if (parsed) out.push(parsed);
  }
  return out;
}

function parseProduct(v: Rec): Product | null {
  const id = str(v["id"]);
  const name = str(v["name"]);
  if (!id || !name) return null;
  const rawStatus = v["status"];
  const status: ProductStatus =
    rawStatus === "out-of-stock" || rawStatus === "hidden" ? rawStatus : "available";
  const product: Product = {
    id,
    name,
    categoryId: str(v["categoryId"]),
    description: str(v["description"]),
    image: str(v["image"]),
    gallery: strList(v["gallery"]),
    colours: strList(v["colours"]),
    sizes: strList(v["sizes"]),
    varieties: strList(v["varieties"]),
    status,
    isNew: bool(v["isNew"], false),
    createdAt: typeof v["createdAt"] === "number" ? v["createdAt"] : 0,
  };
  const price = str(v["price"]).trim();
  if (price) product.price = price;
  return product;
}

function parseCategory(v: Rec): Category | null {
  const id = str(v["id"]);
  const name = str(v["name"]);
  if (!id || !name) return null;
  const rawGroup = v["group"];
  const group: CategoryGroup =
    rawGroup === "western" || rawGroup === "materials" ? rawGroup : "ethnic";
  return {
    id,
    name,
    description: str(v["description"]),
    image: str(v["image"]),
    group,
    enabled: bool(v["enabled"], true),
  };
}

function parseCollection(v: Rec): Collection | null {
  const id = str(v["id"]);
  const title = str(v["title"]);
  if (!id || !title) return null;
  return {
    id,
    title,
    description: str(v["description"]),
    image: str(v["image"]),
    productIds: strList(v["productIds"]),
    active: bool(v["active"], true),
  };
}

function parsePromo(v: Rec): PromoBanner | null {
  const id = str(v["id"]);
  if (!id) return null;
  return {
    id,
    title: str(v["title"]),
    text: str(v["text"]),
    image: str(v["image"]),
    ctaText: str(v["ctaText"]),
    link: str(v["link"], "/new-arrivals"),
    active: bool(v["active"], true),
  };
}

function parseWhy(v: Rec): WhyItem | null {
  const id = str(v["id"]);
  if (!id) return null;
  return { id, title: str(v["title"]), text: str(v["text"]) };
}

function parseActivity(v: Rec): Activity | null {
  const id = str(v["id"]);
  if (!id) return null;
  return { id, text: str(v["text"]), at: typeof v["at"] === "number" ? v["at"] : 0 };
}

function parseEnquiry(v: Rec): StoreEnquiry | null {
  const id = str(v["id"]);
  const customerName = str(v["customerName"]);
  if (!id || !customerName) return null;
  const rawStatus = v["status"];
  const status: EnquiryStatus =
    rawStatus === "contacted" ||
    rawStatus === "confirmed" ||
    rawStatus === "completed" ||
    rawStatus === "cancelled"
      ? rawStatus
      : "new";
  const rawChannel = v["channel"];
  const channel: EnquiryChannel =
    rawChannel === "whatsapp" || rawChannel === "walk-in" || rawChannel === "call"
      ? rawChannel
      : "website";
  const productId = str(v["productId"]).trim();
  const preferredColour = str(v["preferredColour"]).trim();
  const preferredSize = str(v["preferredSize"]).trim();
  return {
    id,
    customerName,
    phone: str(v["phone"]),
    productName: str(v["productName"]),
    channel,
    status,
    notes: str(v["notes"]),
    createdAt: typeof v["createdAt"] === "number" ? v["createdAt"] : 0,
    ...(productId ? { productId } : {}),
    ...(preferredColour ? { preferredColour } : {}),
    ...(preferredSize ? { preferredSize } : {}),
  };
}

/** Rebuilds store data from anything found in browser storage, falling back to the demo data. */
export function parseStoreData(raw: string | null): StoreData {
  const seed = createSeed();
  if (!raw) return seed;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return seed;
  }
  if (!isRec(parsed)) return seed;
  const hero = isRec(parsed["hero"]) ? parsed["hero"] : {};
  const content = isRec(parsed["content"]) ? parsed["content"] : {};
  const admin = isRec(parsed["admin"]) ? parsed["admin"] : {};
  return {
    products: list(parsed["products"], parseProduct, seed.products),
    categories: list(parsed["categories"], parseCategory, seed.categories),
    collections: list(parsed["collections"], parseCollection, seed.collections),
    hero: {
      image: str(hero["image"], seed.hero.image),
      heading: str(hero["heading"], seed.hero.heading),
      description: str(hero["description"], seed.hero.description),
      primaryCta: str(hero["primaryCta"], seed.hero.primaryCta),
      secondaryCta: str(hero["secondaryCta"], seed.hero.secondaryCta),
    },
    promos: list(parsed["promos"], parsePromo, seed.promos),
    content: {
      aboutIntro: str(content["aboutIntro"], seed.content.aboutIntro),
      aboutBody: str(content["aboutBody"], seed.content.aboutBody),
      address: str(content["address"], seed.content.address),
      phone: str(content["phone"], seed.content.phone),
      instagram: str(content["instagram"], seed.content.instagram),
      footerDescription: str(content["footerDescription"], seed.content.footerDescription),
      whyChoose: list(content["whyChoose"], parseWhy, seed.content.whyChoose),
    },
    admin: {
      username: str(admin["username"], DEFAULT_ADMIN.username) || DEFAULT_ADMIN.username,
      password: str(admin["password"], DEFAULT_ADMIN.password) || DEFAULT_ADMIN.password,
      name: str(admin["name"], DEFAULT_ADMIN.name),
    },
    enquiries: list(parsed["enquiries"], parseEnquiry, seed.enquiries),
    activity: list(parsed["activity"], parseActivity, seed.activity),
  };
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

interface StoreContextValue {
  data: StoreData;
  /** False until browser storage has been read; admin screens wait for it. */
  hydrated: boolean;
  loggedIn: boolean;
  /** Applies a change and saves it. Returns false when the browser storage is full. */
  update: (change: (data: StoreData) => StoreData, log?: string) => boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoreData>(createSeed);
  const [hydrated, setHydrated] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const dataRef = useRef(data);

  useEffect(() => {
    const read = () => {
      let raw: string | null = null;
      let session = false;
      try {
        raw = window.localStorage.getItem(DATA_KEY);
        session = window.localStorage.getItem(SESSION_KEY) === "1";
      } catch {
        // Storage can be blocked; the demo data still works for this visit.
      }
      const next = parseStoreData(raw);
      dataRef.current = next;
      setData(next);
      setLoggedIn(session);
      setHydrated(true);
    };
    read();
    const onStorage = (event: StorageEvent) => {
      if (event.key === DATA_KEY || event.key === SESSION_KEY || event.key === null) read();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((change: (d: StoreData) => StoreData, log?: string) => {
    let next = change(dataRef.current);
    if (log) {
      const entry: Activity = { id: newId("a"), text: log, at: Date.now() };
      next = { ...next, activity: [entry, ...next.activity].slice(0, 30) };
    }
    try {
      window.localStorage.setItem(DATA_KEY, JSON.stringify(next));
    } catch {
      return false;
    }
    dataRef.current = next;
    setData(next);
    return true;
  }, []);

  const login = useCallback((username: string, password: string) => {
    const admin = dataRef.current.admin;
    if (username.trim() !== admin.username || password !== admin.password) return false;
    try {
      window.localStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Without storage the session lasts until the page is reloaded.
    }
    setLoggedIn(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // Nothing to clear.
    }
    setLoggedIn(false);
  }, []);

  const resetDemo = useCallback(() => {
    const seed = createSeed();
    try {
      window.localStorage.removeItem(DATA_KEY);
    } catch {
      // Nothing to clear.
    }
    dataRef.current = seed;
    setData(seed);
  }, []);

  const value = useMemo(
    () => ({ data, hydrated, loggedIn, update, login, logout, resetDemo }),
    [data, hydrated, loggedIn, update, login, logout, resetDemo],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
