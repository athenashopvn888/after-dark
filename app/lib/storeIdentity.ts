import { presentFaqs } from "./siteConfig.ts";

/** FMD / Master Line identity for After Dark Cannabis (MJ01). Homepage is the NAP hub. */
export const STORE = {
  name: "After Dark Cannabis",
  legalName: "After Dark Cannabis",
  domain: "afterdarkcannabis.com",
  baseUrl: "https://afterdarkcannabis.com",
  homepageUrl: "https://afterdarkcannabis.com/",
  storePagePath: "/weed-dispensary-york",
  visitPath: "/visit",
  visitGuidePath: "/resources/local-guides/jane-street-york-visit-guide",
  hoursPath: "/24-hour-dispensary-york",
  corridorPath: "/jane-and-lawrence-dispensary",
  yorkDeliveryPath: "/weed-delivery-york",
  cannabisDeliveryPath: "/cannabis-delivery-york",
  nativeCigarettesPath: "/native-cigarettes-york",
  nicotineVapePath: "/nicotine-vape-york",
  streetAddress: "1664 Jane Street",
  addressLocality: "York",
  addressRegion: "ON",
  postalCode: "M9N 2S1",
  addressCountry: "CA",
  addressLine: "1664 Jane Street, York, ON M9N 2S1",
  phoneDisplay: "+1 (437) 524-9344",
  phoneIntl: "+14375249344",
  phoneTel: "tel:+14375249344",
  hoursLabel: "Open 24 Hours",
  hoursNote: "Open 24 hours a day, 7 days a week",
  hoursDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const,
  openingHours: "Mo-Su 00:00-23:59",
  latitude: 43.7020642,
  longitude: -79.5038822,
  intersection: "Jane Street just south of Lawrence Avenue West",
  corridor: ["Jane Street", "York", "Weston", "Mount Dennis"] as const,
  schemaImage: "https://afterdarkcannabis.com/wp-content/uploads/2026/04/46Oi5.jpg",
  logoUrl: "https://afterdarkcannabis.com/wp-content/uploads/2026/04/46Oi5.jpg",
  mapsQuery: "1664 Jane Street, York, ON M9N 2S1",
  seoTitleDefault: "Open 24 Hours in York | After Dark Cannabis",
  seoDescription:
    "Open 24 hours, 7 days a week. Visit After Dark Cannabis at 1664 Jane Street, York, ON M9N 2S1. Call +1 (437) 524-9344 for the Jane Street counter. Adults 19+.",
} as const;

export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.mapsQuery)}`;
const mapsDirectionsDestination = `${STORE.name}, ${STORE.streetAddress}, ${STORE.addressLocality}, ${STORE.addressRegion}`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsDirectionsDestination)}`;
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(STORE.mapsQuery)}&z=16&output=embed`;

export type StoreFaq = { q: string; a: string };

/** Visible homepage FAQs — keep in sync with FAQPage JSON-LD. */
export const HOME_FAQS: StoreFaq[] = [
  {
    q: "Is there a late-night weed dispensary near me in York?",
    a: "After Dark Cannabis is at 1664 Jane Street, York, ON M9N 2S1, and we're open 24 hours. Walk in any time with valid photo ID; adults 19+ only.",
  },
  {
    q: "Is there a dispensary near me in York?",
    a: "Yes. After Dark Cannabis is the walk-in cannabis store at 1664 Jane Street, York, ON M9N 2S1, just south of Lawrence Avenue West. Open 24 hours. Call +1 (437) 524-9344. Address, hours, and map are on this homepage.",
  },
  {
    q: "Is After Dark Cannabis a cannabis store near me on Jane Street?",
    a: "If you are around Jane Street, Jane & Lawrence, Weston, or Mount Dennis, yes — this is the Jane Street York counter. Use the map on this page or the York dispensary page for the walk-in pin.",
  },
  {
    q: "Where can I find cannabis near me in York?",
    a: "Walk in at 1664 Jane Street, York, ON M9N 2S1. After Dark Cannabis is open 24 hours. Call +1 (437) 524-9344. The 24-hour open-now guide covers late-night arrival and ID.",
  },
  {
    q: "What are the hours for After Dark Cannabis?",
    a: "After Dark Cannabis at 1664 Jane Street, York is open 24 hours a day, 7 days a week. Walk in anytime — no appointment needed.",
  },
  {
    q: "Where is After Dark Cannabis located?",
    a: "The walk-in counter is at 1664 Jane Street, York, ON M9N 2S1, just south of Lawrence Avenue West. Call +1 (437) 524-9344. The homepage has the address, hours, map, and directions.",
  },
  {
    q: "How do I get to the Jane Street store by TTC?",
    a: "The 35 Jane bus runs the Jane Street corridor. Ride to the Jane and Lawrence area and walk south to 1664 Jane Street. Check current stop names and late-night frequency in your trip planner before you leave.",
  },
  {
    q: "Is there parking at After Dark Cannabis?",
    a: "Evening and overnight street parking is typically available on Jane Street and the side streets around the block. Read posted signs. This is a Jane Street walk-in, not a mall lot.",
  },
  {
    q: "Do I need ID to shop?",
    a: "Yes. After Dark Cannabis is for adults 19+ with valid government photo ID. Bring ID for every visit, including late-night walk-ins.",
  },
  {
    q: "What cannabis products do you carry?",
    a: "The Jane Street counter carries five flower tiers — Exotic ($10-$12/g), Premium ($7-$10/g), AAA+ ($5-$6/g), AA ($4/g), and Budget ($3/g) — plus edibles, prerolls, vapes, and concentrates when they are on the current menu.",
  },
  {
    q: "What is the cheapest weed at After Dark Cannabis?",
    a: "Budget flower starts at $3/g. AA daily drivers start at $4/g and AAA+ listings are posted from $5-$6/g. Check the live menu before travelling for one exact item.",
  },
  {
    q: "Is After Dark Cannabis open now?",
    a: "Yes. After Dark Cannabis at 1664 Jane Street, York is open 24 hours a day, every day, including after midnight. Call +1 (437) 524-9344 if you need one listed item confirmed before you travel.",
  },
  {
    q: "Is there a 24-hour dispensary on Jane Street in York?",
    a: "After Dark Cannabis is the 24-hour walk-in at 1664 Jane Street, York, ON M9N 2S1, just south of Lawrence Avenue West. Bring government photo ID. Adults 19+ only.",
  },
];

/** Visible /24-hour-dispensary-york FAQs — keep in sync with that page's FAQPage JSON-LD. */
export const HOURS_FAQS: StoreFaq[] = [
  {
    q: "Is After Dark Cannabis open 24 hours?",
    a: "Yes. The Jane Street counter at 1664 Jane Street, York is open 24 hours a day, 7 days a week. There is no last-call close.",
  },
  {
    q: "Is there a 24 hour dispensary near me in York?",
    a: "If you are around Jane Street, Jane & Lawrence, Weston, or Mount Dennis, After Dark Cannabis at 1664 Jane Street, York, ON M9N 2S1 is the 24-hour walk-in. Call +1 (437) 524-9344.",
  },
  {
    q: "Is After Dark Cannabis open now?",
    a: "Yes. After Dark Cannabis is open now, 24 hours a day, including after midnight. Walk in at 1664 Jane Street with government photo ID. Adults 19+ only.",
  },
  {
    q: "Is there a 24hr dispensary near me on Jane Street?",
    a: "Yes. After Dark Cannabis at 1664 Jane Street, just south of Lawrence Avenue West, is a 24hr walk-in. Same door overnight as at noon.",
  },
  {
    q: "Can I walk in after midnight?",
    a: "Yes. Late-night and overnight walk-ins use the same door at 1664 Jane Street. Bring valid government photo ID. Adults 19+ only.",
  },
  {
    q: "Do I need ID for a late-night visit?",
    a: "Yes. Valid government photo ID is required every visit, including overnight. Adults 19+ only — that rule does not loosen after midnight.",
  },
  {
    q: "Is the York dispensary open on holidays?",
    a: "After Dark Cannabis lists open 24 hours, including typical holiday nights. Call +1 (437) 524-9344 if you are travelling for one exact item.",
  },
  {
    q: "Where is the 24-hour York dispensary?",
    a: "1664 Jane Street, York, ON M9N 2S1, just south of Lawrence Avenue West. The homepage is the NAP hub for address, phone, map, and directions.",
  },
  {
    q: "Do late-night visits use a different menu?",
    a: "No. Overnight shoppers see the same flower tiers and categories posted on the live menu. Availability of one exact pack can still change, so call ahead when that pack is the reason for the trip.",
  },
  {
    q: "Is there a 24-hour dispensary at Jane and Lawrence in York?",
    a: "The walk-in is at 1664 Jane Street, just south of the Jane & Lawrence lights in York. After Dark lists open 24 hours at that pin — not a second after-hours door on Lawrence Avenue West.",
  },
  {
    q: "Can I buy Native cigarettes after midnight on Jane Street?",
    a: "Yes, when they are on the current cigarette menu. The 24-hour claim is for the Jane Street walk-in at 1664 Jane Street. Check /native-cigarettes-york and /items/cigarettes before travelling for one pack.",
  },
  {
    q: "Does the 24-hour York walk-in sell nicotine vapes overnight?",
    a: "Nicotine vapes are a listed Jane Street category, separate from THC vapes. Overnight shoppers use the same /items/vapes menu as daytime visits. Start on /nicotine-vape-york, then confirm the live list. Adults 19+. Nicotine is addictive.",
  },
  {
    q: "Is After Dark a 24-hour cannabis delivery service in York?",
    a: "No. Open 24 hours applies to the physical counter at 1664 Jane Street. York-radius drop-off is a separate dispatcher service on /cannabis-delivery-york — not a 24-hour delivery promise.",
  },
];

/** Visible /visit FAQs — keep in sync with that page's FAQPage JSON-LD. */
export const VISIT_FAQS: StoreFaq[] = [
  {
    q: "What is the exact address and phone for After Dark Cannabis?",
    a: "1664 Jane Street, York, ON M9N 2S1. Call +1 (437) 524-9344. The homepage is the NAP hub; this page is the how-to-reach companion.",
  },
  {
    q: "What is the nearest intersection?",
    a: "Jane Street just south of Lawrence Avenue West in York. If a map pin shows a different Jane Street number, you are not at After Dark.",
  },
  {
    q: "Which bus stops near After Dark Cannabis?",
    a: "TTC 35 Jane serves the Jane Street spine. Get off near Jane and Lawrence and walk south to 1664. Confirm live service, because overnight headways change.",
  },
  {
    q: "Where do I park?",
    a: "Use Jane Street and nearby side-street parking after checking the signs. There is no dedicated mall garage attached to the store.",
  },
  {
    q: "Can I walk in from Weston or Mount Dennis?",
    a: "Yes. Weston and Mount Dennis shoppers use the same Jane Street York counter. There is no second After Dark storefront on Weston Road.",
  },
  {
    q: "Is After Dark Cannabis a Mississauga or Etobicoke store?",
    a: "No. The only walk-in counter is 1664 Jane Street in York. Those other city pages are not locations.",
  },
];

/** Visible /weed-dispensary-york FAQs — keep in sync with that page's FAQPage JSON-LD. */
export const WEED_DISPENSARY_FAQS: StoreFaq[] = [
  {
    q: "Is there a weed dispensary in York on Jane Street?",
    a: "Yes. After Dark Cannabis is the walk-in weed dispensary at 1664 Jane Street, York, ON M9N 2S1, just south of Lawrence Avenue West. This page is the York / Jane Street neighbourhood owner for weed. Call +1 (437) 524-9344. Adults 19+.",
  },
  {
    q: "What weed and cannabis can I browse at the Jane Street York walk-in?",
    a: "Adults 19+ can browse Budget, AA, AAA+, Premium, and Exotic flower tiers, plus pre-rolls, edibles, vapes, concentrates, Native cigarettes, nicotine vapes, and accessories. Posted names can change. Call +1 (437) 524-9344 if one listing is the reason for the trip.",
  },
  {
    q: "What is the difference between weed and cannabis at this York store?",
    a: "Weed is everyday language for cannabis. Cannabis is the broader term and can include flower, pre-rolls, edibles, vapes, concentrates, and other formats on the Jane Street menu.",
  },
  {
    q: "What is the difference between bud and flower on the Jane Street menu?",
    a: "Flower is the category term for dried cannabis flower. Bud is a common informal word for the same thing. Both sit in the five flower tiers at 1664 Jane Street.",
  },
  {
    q: "Which flower tiers can I explore at the York weed dispensary?",
    a: "Five posted tiers: Budget from $3/g, AA at $4/g, AAA+ at $5–$6/g, Premium at $7–$10/g, and Exotic at $10–$12/g. Each tier has its own page. This York weed page stays the broad owner.",
  },
  {
    q: "Is After Dark a strain name or the Jane Street store?",
    a: "After Dark Cannabis is the store name at 1664 Jane Street, York. It is not a strain listing. If you want one named flower, call +1 (437) 524-9344 before travelling.",
  },
  {
    q: "Is the York weed hub the same as the 24-hour open-now guide?",
    a: "No. This page owns broad York weed intent for the Jane Street walk-in. Late-night hours and ID live on /24-hour-dispensary-york. Address, phone, and map stay on the homepage.",
  },
  {
    q: "Can I get cannabis delivery instead of walking in at Jane Street?",
    a: "Yes, as a separate dispatcher service. Start on /cannabis-delivery-york, then the York delivery catalog. The 24-hour claim is for the walk-in door, not drop-off.",
  },
  {
    q: "Does the York weed page also cover Native cigarettes and nicotine vapes?",
    a: "Those are listed Jane Street categories at the same door. Neighbourhood guides live on /native-cigarettes-york and /nicotine-vape-york. Live lists stay on /items/cigarettes and /items/vapes. Adults 19+. Nicotine is addictive.",
  },
  {
    q: "Do I need to be 19+ to shop the York weed dispensary?",
    a: "Yes. After Dark Cannabis at 1664 Jane Street is for adults 19+ with valid government photo ID. The same rule applies overnight as at noon.",
  },
];

/** Visible /jane-and-lawrence-dispensary FAQs — keep in sync with that page's FAQPage JSON-LD. */
/** Visible /cannabis-delivery-york FAQs — keep in sync with that page's FAQPage JSON-LD. */
export const DELIVERY_FAQS: StoreFaq[] = [
  {
    q: "Do you offer cannabis delivery in York?",
    a: "Yes. After Dark Cannabis coordinates York-radius drop-off from 1664 Jane Street, York, ON M9N 2S1 when the dispatcher can take the address. Start on this Jane Street delivery page, then send the order from the York delivery catalog. Walk-in stays at the same Jane Street pin.",
  },
  {
    q: "Is York cannabis delivery available 24 hours?",
    a: "No. The Jane Street walk-in at 1664 Jane Street is open 24 hours. Drop-off is a separate dispatcher service. Web Chat can be paused. The dispatcher confirms whether they can take your address at the time you order — do not treat the 24-hour door as a 24-hour delivery promise.",
  },
  {
    q: "What area does After Dark deliver from Jane Street?",
    a: "Drop-off is York-radius from 1664 Jane Street, just south of Lawrence Avenue West. Jane Street, Jane & Lawrence, Weston, and Mount Dennis addresses sit in the same basin, but coverage is confirmed after you send the order. This page does not promise every pin.",
  },
  {
    q: "How do I order cannabis delivery from Jane Street?",
    a: "Browse the York delivery catalog, note product names and weights, then open LIVE ORDER Web Chat. New customers complete a private selfie-with-ID step. The dispatcher confirms availability, delivery details, and next steps. There is a $60 product minimum.",
  },
  {
    q: "Where is the store that handles Jane Street delivery?",
    a: "After Dark Cannabis, 1664 Jane Street, York, ON M9N 2S1. Call +1 (437) 524-9344. The homepage is the NAP hub for address, phone, map, and website. This page explains drop-off; /visit covers 35 Jane and parking for the walk-in.",
  },
  {
    q: "Do I need ID for a York drop-off?",
    a: "Yes. Adults 19+ only. New customers verify with government photo ID in Web Chat. The same 19+ rule applies as the Jane Street walk-in at 1664 Jane Street.",
  },
  {
    q: "Can I get weed delivered to Weston or Mount Dennis?",
    a: "A Weston or Mount Dennis drop-off, if the dispatcher can take the address, still leaves from Jane Street in York. Leftover Weston or Etobicoke URLs are not extra shops. Confirm the address in chat.",
  },
  {
    q: "What is the After Dark delivery minimum?",
    a: "The York delivery catalog lists a $60 product minimum. The dispatcher confirms current availability and details before an order is accepted. Call +1 (437) 524-9344 if you need the Jane Street counter instead.",
  },
];

/** Visible /native-cigarettes-york FAQs — keep in sync with that page's FAQPage JSON-LD. */
export const NATIVE_CIGARETTE_FAQS: StoreFaq[] = [
  {
    q: "Does After Dark Cannabis sell Native cigarettes on Jane Street in York?",
    a: "Yes. Native cigarettes are a listed walk-in category at 1664 Jane Street, York, ON M9N 2S1. This page is the Jane Street / York neighbourhood guide. Use /items/cigarettes for the brands and prices currently posted.",
  },
  {
    q: "Where do I check the current York cigarette menu?",
    a: "Open the live cigarette category at /items/cigarettes. Names, pack styles, and posted prices move. This neighbourhood page does not freeze a brand list or invent stock.",
  },
  {
    q: "Are Native cigarettes sold at the 24-hour Jane Street walk-in?",
    a: "The Jane Street door lists open 24 hours. Cigarette shopping uses that same walk-in when the category is on the current menu. Confirm late-night hours on /24-hour-dispensary-york and the shelf on /items/cigarettes.",
  },
  {
    q: "Do Weston or Mount Dennis shoppers use a different cigarette counter?",
    a: "No. Weston and Mount Dennis walk-ins use 1664 Jane Street in York. There is no second After Dark cigarette counter on Weston Road.",
  },
  {
    q: "Does this page list every cigarette brand on the shelf?",
    a: "No. It explains how to reach the Jane Street cigarette category. The live menu is the only current brand list. Call +1 (437) 524-9344 if one pack is the reason for the trip.",
  },
  {
    q: "Are nicotine pouches on a separate York landing page?",
    a: "When pouches are listed, they appear on the Jane Street cigarette menu at /items/cigarettes. This site does not invent a standalone pouch catalog.",
  },
  {
    q: "Do I need ID to buy cigarettes at After Dark?",
    a: "Yes. Adults 19+ with valid government photo ID. The same rule applies overnight as at noon.",
  },
  {
    q: "Does After Dark sell loose or single cigarettes on Jane Street in York?",
    a: "No. After Dark Cannabis at 1664 Jane Street, York sells Native cigarettes as sealed packs and cartons only. Loose or single cigarettes are not sold. Adults 19+ need valid government photo ID.",
  },
  {
    q: "Is the Jane Street counter at 1664 Jane Street open 24 hours for packs and cartons?",
    a: "Yes. After Dark Cannabis at 1664 Jane Street, York, ON M9N 2S1, just south of Lawrence Avenue West, is open 24 hours daily. Walk in any time with valid government photo ID. Adults 19+.",
  },
  {
    q: "Where do live cigarette pack and carton prices on this York page come from?",
    a: "Product names, photos, and prices on this page come from the store's live cigarette menu. A listed pack or carton is a browsing aid, not a hold. Open a card, check /items/cigarettes, or call +1 (437) 524-9344.",
  },
  {
    q: "Do I need ID to buy Native cigarette packs near Jane and Lawrence?",
    a: "Yes. After Dark Cannabis is for adults 19+ with valid government photo ID. Bring ID for every walk-in at 1664 Jane Street, including overnight visits.",
  },
  {
    q: "Can I walk in from Jane and Lawrence, and is cigarette delivery available in York?",
    a: "Walk in at 1664 Jane Street, York, ON M9N 2S1, just south of Lawrence Avenue West. The 35 Jane bus and street-parking notes are on /visit. The counter is open 24 hours daily. York cannabis delivery is a separate dispatcher service on /cannabis-delivery-york; the dispatcher confirms the address, and overnight drop-off is not listed. Cigarette packs and cartons are sold at the Jane Street walk-in. Call +1 (437) 524-9344. Adults 19+.",
  },
];

/** Visible /nicotine-vape-york FAQs — keep in sync with that page's FAQPage JSON-LD. */
export const NICOTINE_VAPE_FAQS: StoreFaq[] = [
  {
    q: "Does After Dark sell nicotine vapes on Jane Street in York?",
    a: "Yes. Nicotine vapes are a listed category at 1664 Jane Street, York, ON M9N 2S1, kept separate from THC vapes. This page is the Jane Street / York neighbourhood guide. Use /items/vapes for devices currently posted.",
  },
  {
    q: "Where is the live nicotine vape menu for York?",
    a: "Open /items/vapes. That category is the nicotine vape menu. This neighbourhood page does not reprint every device or promise a flavour will stay on the shelf.",
  },
  {
    q: "Are nicotine vapes the same as THC vapes at this Jane Street store?",
    a: "No. Nicotine vapes live at /items/vapes. THC and cannabis vapes live at /items/vape-disposables. Read the label so you are in the right section.",
  },
  {
    q: "Can I buy a nicotine vape after midnight on Jane Street?",
    a: "The walk-in at 1664 Jane Street lists open 24 hours. Overnight shoppers use the same nicotine category as daytime visits. Confirm hours on /24-hour-dispensary-york and the live list on /items/vapes.",
  },
  {
    q: "Does this page show every nicotine vape on the shelf?",
    a: "No. It is a York / Jane Street guide, not a complete catalog. Use /items/vapes for current names. Call +1 (437) 524-9344 if one device is the reason you are travelling.",
  },
  {
    q: "Are nicotine pouches part of this nicotine vape guide?",
    a: "No. When pouches are listed they sit with the cigarette menu at /items/cigarettes, not on this nicotine vape page.",
  },
  {
    q: "Who can buy a nicotine vape at After Dark?",
    a: "Adults 19+ with valid government photo ID. Nicotine is addictive. The same 19+ rule applies after midnight.",
  },
];

export const CORRIDOR_FAQS: StoreFaq[] = [
  {
    q: "Is there a Jane and Lawrence dispensary?",
    a: "Yes. After Dark Cannabis is the walk-in at 1664 Jane Street, York, ON M9N 2S1, just south of the Jane & Lawrence lights. Call +1 (437) 524-9344. The homepage is the NAP hub.",
  },
  {
    q: "Is After Dark Cannabis in Weston?",
    a: "Weston shoppers walk in on Jane Street. There is no second After Dark storefront on Weston Road. The pin is 1664 Jane Street, York.",
  },
  {
    q: "Is there a Mount Dennis cannabis storefront?",
    a: "Mount Dennis is a neighbourhood we serve for walk-in, not a second address. Come to 1664 Jane Street in York. Adults 19+ with government photo ID.",
  },
  {
    q: "Is After Dark Toronto a different store?",
    a: "No. Searches for After Dark Toronto resolve to this York walk-in on Jane Street — 1664 Jane Street, York, ON M9N 2S1. There is no downtown second counter.",
  },
  {
    q: "Where is a cannabis store near me on Jane Street in York?",
    a: "After Dark Cannabis is at 1664 Jane Street, York, just south of Lawrence Avenue West. Open 24 hours. Call +1 (437) 524-9344.",
  },
  {
    q: "Do you have a Mississauga or Etobicoke dispensary?",
    a: "No. Mississauga and Etobicoke URLs are not locations. Weed near Jane Street York still means this one walk-in at 1664 Jane Street.",
  },
];

export function faqPageGraphNode(faqs: StoreFaq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: presentFaqs(faqs).map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function faqPageJsonLd(faqs: StoreFaq[]) {
  return {
    "@context": "https://schema.org",
    ...faqPageGraphNode(faqs),
  };
}

export function websiteGraphNode() {
  return {
    "@type": "WebSite",
    "@id": `${STORE.baseUrl}/#website`,
    url: STORE.homepageUrl,
    name: STORE.name,
    publisher: { "@id": `${STORE.baseUrl}/#store` },
  };
}

/** LocalBusiness + CannabisStore NAP node for neighbourhood LPs. Same @id as the homepage store. */
export function localBusinessNapGraphNode() {
  return {
    ...cannabisStoreGraphNode(),
    "@type": ["LocalBusiness", "CannabisStore"],
  };
}

export function cannabisStoreGraphNode() {
  return {
    "@type": "CannabisStore",
    "@id": `${STORE.baseUrl}/#store`,
    name: "After Dark Cannabis Dispensary Weed Delivery",
    alternateName: STORE.name,
    sameAs: ["https://www.google.com/maps/place/?q=place_id:ChIJha2UQegxK4gRAGK9yMNa6Fo"],
    legalName: STORE.legalName,
    description:
      "24-hour walk-in cannabis dispensary at 1664 Jane Street in York, ON. Jane Street / Weston / Mount Dennis corridor. Flower tiers, edibles, prerolls, and vapes. Adults 19+.",
    url: STORE.homepageUrl,
    telephone: STORE.phoneIntl,
    image: STORE.schemaImage,
    logo: STORE.logoUrl,
    priceRange: "$3 - $12/g",
    openingHours: STORE.openingHours,
    hasMap: mapsSearchUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: STORE.streetAddress,
      addressLocality: STORE.addressLocality,
      addressRegion: STORE.addressRegion,
      postalCode: STORE.postalCode,
      addressCountry: STORE.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: STORE.latitude,
      longitude: STORE.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...STORE.hoursDays],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: STORE.phoneIntl,
      contactType: "customer service",
      areaServed: `${STORE.addressLocality}, ${STORE.addressRegion}`,
      availableLanguage: ["en"],
    },
    areaServed: STORE.corridor.map((name) => ({
      "@type": name === "York" ? "City" : "Place",
      name,
    })),
    knowsAbout: [
      "dispensary near me",
      "cannabis store near me",
      "24-hour dispensary York",
      "Jane Street cannabis store",
      "York walk-in dispensary",
    ],
  };
}

export function breadcrumbGraphNode(items: ReadonlyArray<{ name: string; item: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

export function webpageGraphNode({
  id,
  name,
  description,
}: {
  id: string;
  name: string;
  description: string;
}) {
  return {
    "@type": "WebPage",
    "@id": id,
    url: id,
    name,
    description,
    isPartOf: { "@id": `${STORE.baseUrl}/#website` },
    about: { "@id": `${STORE.baseUrl}/#store` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".nap"],
    },
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
