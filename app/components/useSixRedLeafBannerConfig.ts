"use client";

import { useEffect, useState } from "react";

const CONFIG_URL =
  "https://xiunwctdcneminuiylip.supabase.co/rest/v1/fleet_banner_config?id=eq.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image";
const CONFIG_KEY = "sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve";

export const SRL_STORE_IDS: string[] = ["MJ", "MJ01", "after-dark"];

const DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type BannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_SRL_BANNER_CONFIG: BannerConfig = {
  visible: false,
  href: DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmpty(value: unknown): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

export function parseSixRedLeafBannerConfig(
  rows: unknown,
  storeIds: string[] = SRL_STORE_IDS,
): BannerConfig {
  if (!Array.isArray(rows) || rows.length === 0) return HIDDEN_SRL_BANNER_CONFIG;
  const row = rows[0];
  if (!row || typeof row !== "object") return HIDDEN_SRL_BANNER_CONFIG;

  const record = row as Record<string, unknown>;
  if (record.enabled !== true) return HIDDEN_SRL_BANNER_CONFIG;
  if (record.disabled_stores != null && !Array.isArray(record.disabled_stores)) {
    return HIDDEN_SRL_BANNER_CONFIG;
  }

  const mine = new Set(storeIds.map((id) => id.trim().toLowerCase()).filter(Boolean));
  const disabled = Array.isArray(record.disabled_stores)
    ? record.disabled_stores.map((id) => String(id).trim().toLowerCase())
    : [];
  if (disabled.some((id) => mine.has(id))) return HIDDEN_SRL_BANNER_CONFIG;

  return {
    visible: true,
    href: nonEmpty(record.href) ?? DEFAULT_HREF,
    desktopImage: nonEmpty(record.desktop_image),
    mobileImage: nonEmpty(record.mobile_image),
  };
}

export function useSixRedLeafBannerConfig(storeIds: string[] = SRL_STORE_IDS): BannerConfig {
  const [config, setConfig] = useState<BannerConfig>(HIDDEN_SRL_BANNER_CONFIG);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    let cancelled = false;

    fetch(CONFIG_URL, {
      cache: "no-store",
      headers: { apikey: CONFIG_KEY },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((rows) => {
        if (!cancelled) setConfig(parseSixRedLeafBannerConfig(rows, storeIds));
      })
      .catch(() => {
        if (!cancelled) setConfig(HIDDEN_SRL_BANNER_CONFIG);
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [storeIds]);

  return config;
}
