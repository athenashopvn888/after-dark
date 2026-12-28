import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("SixRedLeaf banner stays below the store nav, off TV boards, and wired to the fleet switch", async () => {
  const [navbar, banner, bannerConfig] = await Promise.all([
    readFile(new URL("../app/components/Navbar.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SixRedLeafTopBanner.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/useSixRedLeafBannerConfig.ts", import.meta.url), "utf8"),
  ]);

  const navClose = navbar.indexOf("</nav>");
  const bannerMount = navbar.indexOf("<SixRedLeafTopBanner />");
  assert.ok(navClose >= 0, "Navbar must keep the store menu navigator");
  assert.ok(bannerMount > navClose, "sponsored banner must render below the store menu navigator");

  assert.match(banner, /usePathname\(\)/);
  assert.match(banner, /path === "\/tv"/);
  assert.match(banner, /path === "\/tv2"/);
  assert.match(banner, /path\.startsWith\("\/tv\/"\)/);
  assert.match(banner, /path\.startsWith\("\/tv2\/"\)/);
  assert.match(banner, /const srl = useSixRedLeafBannerConfig\(\);/);
  assert.match(banner, /if \(!srl\.visible\) return null;/);
  assert.match(banner, /href=\{srl\.href\}/);
  assert.match(banner, /srl\.desktopImage \?\? "\/images\/sixredleaf-delivery-desktop\.webp"/);
  assert.match(banner, /srl\.mobileImage \?\? "\/images\/sixredleaf-delivery-mobile\.webp"/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
  assert.match(banner, /Native cigarette carton delivery Toronto - Six Red Leaf \(Sponsored\)/);

  const hookCall = banner.indexOf("const srl = useSixRedLeafBannerConfig();");
  const tvReturn = banner.indexOf("if (isTvBoardPath(pathname)) return null;");
  const hiddenReturn = banner.indexOf("if (!srl.visible) return null;");
  assert.ok(hookCall >= 0 && hookCall < tvReturn, "banner config hook must run before the TV early return");
  assert.ok(tvReturn < hiddenReturn, "TV hiding must stay in place before the fleet switch hide");

  assert.match(bannerConfig, /"use client";/);
  assert.match(
    bannerConfig,
    /https:\/\/xiunwctdcneminuiylip\.supabase\.co\/rest\/v1\/fleet_banner_config\?id=eq\.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image/,
  );
  assert.match(bannerConfig, /sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve/);
  assert.match(bannerConfig, /\["MJ", "MJ01", "after-dark"\]/);
  assert.match(bannerConfig, /https:\/\/sixredleaf\.com\/delivery/);
  assert.match(bannerConfig, /cache: "no-store"/);
  assert.match(bannerConfig, /headers: \{ apikey: CONFIG_KEY \}/);
  assert.match(bannerConfig, /signal: controller\.signal/);
  assert.match(bannerConfig, /setTimeout\(\(\) => controller\.abort\(\), 4000\)/);
  assert.match(bannerConfig, /visible: true/);
  assert.match(bannerConfig, /row\.enabled !== false/);
});
