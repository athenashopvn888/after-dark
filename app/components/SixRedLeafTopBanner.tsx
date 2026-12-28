"use client";

import { usePathname } from "next/navigation";
import styles from "./SixRedLeafTopBanner.module.css";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

const BANNER_ALT = "Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)";

function isTvBoardPath(pathname: string | null): boolean {
  if (!pathname) return false;
  const path = (pathname.split("?")[0].split("#")[0] || "/").replace(/\/+$/, "") || "/";
  return path === "/tv" || path === "/tv2" || path.startsWith("/tv/") || path.startsWith("/tv2/");
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const srl = useSixRedLeafBannerConfig();
  if (isTvBoardPath(pathname)) return null;
  if (!srl.visible) return null;

  return (
    <aside className={styles.wrap} data-sixredleaf-top-banner="" aria-label="Sponsored">
      <a
        className={styles.link}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
      >
        <span className={styles.frame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.desktop}
            src={srl.desktopImage ?? "/images/sixredleaf-delivery-desktop.webp"}
            alt={BANNER_ALT}
            width={1440}
            height={480}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.mobile}
            src={srl.mobileImage ?? "/images/sixredleaf-delivery-mobile.webp"}
            alt={BANNER_ALT}
            width={800}
            height={800}
          />
        </span>
      </a>
    </aside>
  );
}
