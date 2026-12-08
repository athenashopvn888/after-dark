import menu from "../delivery/delivery-menu.json" with { type: "json" };
import {
  DELIVERY_STORE_ID,
  readDeliveryLastGood,
  rememberDeliveryMenu,
  resolveDeliveryCatalog,
  type DeliveryCatalogProduct,
} from "./deliveryCatalog.ts";

const CATALOG_URL = `https://milestone-1-demo.vercel.app/api/catalog?store=${encodeURIComponent(DELIVERY_STORE_ID)}`;

export const shippedDeliveryMenu = menu.products as DeliveryCatalogProduct[];

type CatalogFetch = (input: string, init?: RequestInit) => Promise<Response>;

/** Server read. Never throws: a failed or unusable payload serves the in-process menu, else the shipped snapshot. */
export async function loadDeliveryMenu(fetchImpl: CatalogFetch = fetch): Promise<DeliveryCatalogProduct[]> {
  const saved = readDeliveryLastGood();
  let status = 0;
  let data: Record<string, unknown> | null = null;
  try {
    const response = await fetchImpl(CATALOG_URL, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(15000),
    } as RequestInit);
    status = response.status;
    try {
      data = JSON.parse(await response.text()) as Record<string, unknown>;
    } catch {
      data = null;
    }
  } catch {
    status = 0;
    data = null;
  }
  const decided = resolveDeliveryCatalog({
    status,
    data,
    storeId: DELIVERY_STORE_ID,
    saved,
    snapshot: shippedDeliveryMenu,
  });
  if (decided.source === "live") rememberDeliveryMenu(decided.products);
  return decided.products;
}
