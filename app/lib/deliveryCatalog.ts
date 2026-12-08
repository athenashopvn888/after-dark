export const DELIVERY_STORE_ID = "MJ01";

export type DeliveryCatalogProduct = {
  publicProductId: string;
  name: string;
  tier: string;
  category: string;
  strain: string;
  thc: string;
  effects: string[];
  description: string | null;
  images: string[];
  priceOptions: { key: string; label: string; price: number }[];
  offers?: { kind: string; quantity?: number; price?: number; bonus?: string; perUnitPrice?: number; totalPrice?: number; unitWeight?: string; label?: string; title?: string; weight?: string }[];
};

export type DeliveryMenuSource = "live" | "last-good" | "snapshot";

export type ResolvedDeliveryMenu = {
  products: DeliveryCatalogProduct[];
  saved: DeliveryCatalogProduct[] | null;
  source: DeliveryMenuSource;
};

const memory = globalThis as typeof globalThis & { __mj01DeliveryLastGood?: DeliveryCatalogProduct[] };

export function readDeliveryLastGood(): DeliveryCatalogProduct[] | null {
  const saved = memory.__mj01DeliveryLastGood;
  return saved && saved.length > 0 ? saved : null;
}

export function rememberDeliveryMenu(products: DeliveryCatalogProduct[]): void {
  if (products.length > 0) memory.__mj01DeliveryLastGood = products;
}

export function resetDeliveryLastGood(): void {
  memory.__mj01DeliveryLastGood = undefined;
}

function isPricedProduct(entry: unknown): entry is DeliveryCatalogProduct {
  if (!entry || typeof entry !== "object") return false;
  const product = entry as DeliveryCatalogProduct;
  return typeof product.publicProductId === "string"
    && product.publicProductId.length > 0
    && typeof product.name === "string"
    && product.name.trim().length > 0
    && typeof product.tier === "string"
    && product.tier.length > 0
    && Array.isArray(product.images)
    && Array.isArray(product.effects)
    && Array.isArray(product.priceOptions)
    && product.priceOptions.length > 0
    && product.priceOptions.every((option) => option && typeof option.price === "number" && Number.isFinite(option.price));
}

/** Priced rows for this menu. Rows missing an id, name, tier, image list, or price are dropped. */
export function pricedDeliveryProducts(raw: unknown): DeliveryCatalogProduct[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isPricedProduct);
}

function fallbackMenu(saved: DeliveryCatalogProduct[] | null, snapshot: DeliveryCatalogProduct[]): ResolvedDeliveryMenu {
  if (saved && saved.length > 0) return { products: saved, saved, source: "last-good" };
  return { products: snapshot, saved, source: "snapshot" };
}

/**
 * A same-store catalog with any non-empty list of priced products is the menu.
 * Version and import time are not store signals. A count floor of 50 rejected the live 49-product catalog.
 * A failed or unusable read keeps the previous menu, then the shipped snapshot.
 */
export function resolveDeliveryCatalog(input: {
  status: number;
  data: Record<string, unknown> | null;
  storeId: string;
  saved: DeliveryCatalogProduct[] | null;
  snapshot: DeliveryCatalogProduct[];
}): ResolvedDeliveryMenu {
  const { status, data, storeId, saved, snapshot } = input;
  if (!data || data.code === "STORE_NOT_FOUND" || status < 200 || status >= 300 || data.ok === false) {
    return fallbackMenu(saved, snapshot);
  }
  if (data.storeId !== storeId) return fallbackMenu(saved, snapshot);
  const products = pricedDeliveryProducts(data.products);
  if (products.length === 0) return fallbackMenu(saved, snapshot);
  return { products, saved: products, source: "live" };
}
