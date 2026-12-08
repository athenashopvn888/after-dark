import assert from "node:assert/strict";
import test from "node:test";
import {
  readDeliveryLastGood,
  rememberDeliveryMenu,
  resetDeliveryLastGood,
  resolveDeliveryCatalog,
  type DeliveryCatalogProduct,
} from "../app/lib/deliveryCatalog.ts";
import { loadDeliveryMenu, shippedDeliveryMenu } from "../app/lib/deliveryCatalogLoad.ts";

const STORE = "MJ01";

function product(id: string, extra: Record<string, unknown> = {}): DeliveryCatalogProduct {
  return {
    publicProductId: id,
    name: `Flower ${id}`,
    tier: "Exotics",
    category: "Indica",
    strain: "Indica",
    thc: "20%",
    effects: [],
    description: null,
    images: [`https://example.com/${id}.webp`],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
    ...extra,
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(`p${index + 1}`)),
    ...extra,
  };
}

const snapshot = [product("snap")];

function decide(status: number, data: Record<string, unknown> | null, saved: DeliveryCatalogProduct[] | null = null) {
  return resolveDeliveryCatalog({ status, data, storeId: STORE, saved, snapshot });
}

test("a 49-product same-store catalog is the live menu", () => {
  const decided = decide(200, catalog(49));
  assert.equal(decided.source, "live");
  assert.equal(decided.products.length, 49);
  assert.equal(decided.products[0]?.publicProductId, "p1");
  assert.equal(decided.saved?.length, 49);
});

test("a failed fetch keeps the last good menu, and a cold failure uses the snapshot", () => {
  const live = decide(200, catalog(49));
  const failed = decide(500, null, live.saved);
  assert.equal(failed.source, "last-good");
  assert.equal(failed.products.length, 49);
  assert.equal(failed.products[0]?.publicProductId, "p1");
  assert.equal(failed.saved, live.saved);

  const cold = decide(0, null, null);
  assert.equal(cold.source, "snapshot");
  assert.equal(cold.products[0]?.publicProductId, "snap");

  resetDeliveryLastGood();
  assert.equal(readDeliveryLastGood(), null);
  rememberDeliveryMenu(live.products);
  const fromMemory = decide(0, null, readDeliveryLastGood());
  assert.equal(fromMemory.source, "last-good");
  assert.equal(fromMemory.products.length, 49);
  resetDeliveryLastGood();
});

test("another store, an empty list, and unpriced rows do not replace the menu", () => {
  const live = decide(200, catalog(49));
  const other = decide(200, catalog(1, { storeId: "ZZZ99", products: [product("other-store")] }), live.saved);
  assert.equal(other.source, "last-good");
  assert.equal(other.products.length, 49);
  assert.equal(other.products.some((item) => item.publicProductId === "other-store"), false);

  const coldOther = decide(200, { ok: true, storeId: "ZZZ99", products: [product("other-store")] }, null);
  assert.equal(coldOther.source, "snapshot");

  const empty = decide(200, { ok: true, storeId: STORE, products: [] }, live.saved);
  assert.equal(empty.source, "last-good");
  assert.equal(empty.products.length, 49);

  const mixed = decide(200, {
    ok: true,
    storeId: STORE,
    products: [product("ok"), { publicProductId: "x", name: "No price", tier: "Budget", images: [], effects: [] }],
  });
  assert.equal(mixed.source, "live");
  assert.deepEqual(mixed.products.map((item) => item.publicProductId), ["ok"]);
});

test("the loader serves a 49-product payload and keeps it when a later fetch fails", async () => {
  resetDeliveryLastGood();
  let calls = 0;
  const fetchImpl: typeof fetch = async () => {
    calls += 1;
    if (calls === 1) return new Response(JSON.stringify(catalog(49)), { status: 200 });
    throw new Error("catalog fetch failed");
  };
  try {
    const first = await loadDeliveryMenu(fetchImpl);
    assert.equal(first.length, 49);
    assert.equal(readDeliveryLastGood()?.length, 49);
    const second = await loadDeliveryMenu(fetchImpl);
    assert.equal(second.length, 49);
    assert.equal(second[0]?.publicProductId, "p1");
    assert.equal(shippedDeliveryMenu.length, 63);
  } finally {
    resetDeliveryLastGood();
  }
});
