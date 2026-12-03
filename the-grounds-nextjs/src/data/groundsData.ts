export const WEBHOOK_TOKEN =
  "rf_webhook_hOk5M02RLb0GuYePJV_VNQR7mdXu0vbg_DWi7WlfuJ1XTsFQ68bTBt8ySEuRTXsf";
export const WEBHOOK_URL = "/api/crm?token=" + WEBHOOK_TOKEN;
export const N8N_WEBHOOK_URL =
  "https://n8n.srv1625508.hstgr.cloud/webhook/979a4b97-a515-4ee0-96e3-5d0ddb475e99";
export const N8N_AUTH_TOKEN = "fsa_n8n_secret_token_2026_x99a";

export const UNIT_COUNTS_TABLE = [
  {
    home: "3-Bedroom Townhouse",
    avgSize: "2,121 sq ft",
    plot: "1,875 sq ft",
    homes: "634",
    blurredPrice: "AED 2.65M*",
  },
  {
    home: "4-Bedroom Townhouse",
    avgSize: "2,642 sq ft",
    plot: "2,388 sq ft",
    homes: "312",
    blurredPrice: "AED 3.45M*",
  },
  {
    home: "4-Bedroom Semi-Detached Villa",
    avgSize: "3,232 sq ft",
    plot: "2,571 sq ft",
    homes: "96",
    blurredPrice: "AED 4.10M*",
  },
  {
    home: "3-Bedroom Independent Villa",
    avgSize: "3,039 sq ft",
    plot: "3,468 sq ft",
    homes: "18",
    blurredPrice: "AED 4.35M*",
  },
  {
    home: "4-Bedroom Independent Villa",
    avgSize: "3,553 sq ft",
    plot: "3,981 sq ft",
    homes: "21",
    blurredPrice: "AED 5.10M*",
  },
];

export const SOLD_OUT_COMMUNITIES = [
  {
    name: "Athlon",
    image: "/images/the-grounds/gallery-athlon-jog.jpg",
    tag: "SOLD OUT",
    specs: [
      ["Launched", "May 2024"],
      ["Homes sold", "1,000+"],
      ["Sales", "AED 4.1B"],
      ["Sold in", "48 hours"],
    ],
  },
  {
    name: "Haven",
    image: "/images/the-grounds/home-townhouse.jpg",
    tag: "SOLD OUT",
    specs: [
      ["Launched", "2023"],
      ["Homes sold", "786"],
      ["Sales", "AED 3.1B"],
      ["Sold in", "Launch day"],
    ],
  },
  {
    name: "The Wilds",
    image: "/images/the-grounds/gallery-wilds-lagoon.jpg",
    tag: "SOLD OUT",
    specs: [
      ["Launched", "2025"],
      ["Villas sold", "734"],
      ["Sales", "AED 5B"],
      ["Phase 1", "Sold out"],
    ],
  },
];

export const RESALE_KPIS = [
  {
    num: "AED 4.3M",
    desc: "Average Athlon villa resale price over the last 12 months, against launch prices from AED 3.9M",
  },
  {
    num: "1,067",
    desc: "Athlon villa resales registered with DLD in 12 months: an active, liquid market",
  },
  {
    num: "81%",
    desc: "of Athlon launch buyers were UAE expats or overseas nationals",
  },
  {
    num: "82%",
    desc: "were buying an Aldar home for the first time",
  },
];

export const PROJECT_SPECS: Array<{
  key: string;
  val: string;
  status: "CONFIRMED" | "EXPECTED" | "AT LAUNCH";
}> = [
  { key: "PROJECT NAME", val: "The Grounds by Aldar", status: "CONFIRMED" },
  {
    key: "DEVELOPER",
    val: "Aldar Properties with Dubai Holding. Aldar’s 4th and biggest Dubai community",
    status: "CONFIRMED",
  },
  {
    key: "CONCEPT",
    val: "A wellness and outdoor-living community, with homes, shops, workspaces and green open spaces",
    status: "CONFIRMED",
  },
  {
    key: "LOCATION",
    val: "Next to Dubai Silicon Oasis (DSO), on Dubai’s eastern growth corridor",
    status: "CONFIRMED",
  },
  {
    key: "METRO",
    val: "Near the planned Dubai Metro Blue Line. Dubai Silicon Oasis station expected 2029",
    status: "EXPECTED",
  },
  {
    key: "LAND AREA",
    val: "About 4 million sq m, Aldar’s largest Dubai plot",
    status: "CONFIRMED",
  },
  {
    key: "THIS RELEASE",
    val: "3 BR middle & 4 BR corner townhouses · 3 BR & 4 BR independent villas · 4 BR semi-detached villas",
    status: "CONFIRMED",
  },
  {
    key: "STARTING PRICE",
    val: "From AED 2.65M for 3 BR townhouses. Prices may rise at launch",
    status: "EXPECTED",
  },
  { key: "PHASE 1", val: "About 1,800 homes", status: "EXPECTED" },
  {
    key: "CERTIFICATION",
    val: "LEED-certified community planning",
    status: "EXPECTED",
  },
  {
    key: "LAUNCH",
    val: "Expected early December 2026, Phase 1 first",
    status: "EXPECTED",
  },
  {
    key: "PAYMENT PLAN",
    val: "Expected plan shared with the priority list. Confirmed at launch",
    status: "EXPECTED",
  },
  { key: "HANDOVER", val: "Announced on launch day", status: "AT LAUNCH" },
];

export const HOME_TYPES = [
  {
    image: "/images/the-grounds/home-townhouse.jpg",
    refBadge: "Haven by Aldar",
    eyebrow: "TOWNHOUSES",
    title: "Townhouses for sale in Dubai (3–4BR)",
    desc: "Family townhouses on landscaped streets, with private gardens and covered parking.",
    priceLabel: "STARTING FROM",
    price: "From AED 2.65M",
    priceNote: "Indicative, may change",
    cta: "Get Townhouse Prices",
    modalProject: "Townhouses (3 BR Middle / 4 BR Corner) — Prices & Floor Plans",
  },
  {
    image: "/images/the-grounds/home-semi-detached.jpg",
    refBadge: "Haven by Aldar",
    eyebrow: "SEMI-DETACHED VILLAS",
    title: "Aldar villas in Dubai — Semi-Detached (4BR)",
    desc: "Twin villas that share one wall, with villa-size rooms and a private garden.",
    priceLabel: "PRICE",
    price: "Price at launch",
    priceNote: "Register to get it first",
    cta: "Register to Get It First",
    modalProject: "Semi-Detached Villas (4 BR) — Priority List",
  },
  {
    image: "/images/the-grounds/home-independent-villa.jpg",
    refBadge: "Haven by Aldar",
    eyebrow: "INDEPENDENT VILLAS",
    title: "Villas for sale in Dubai — Independent (3–4BR)",
    desc: "Detached villas on their own plots, with double-height living rooms opening to the garden.",
    priceLabel: "PRICE",
    price: "Price at launch",
    priceNote: "Register to get it first",
    cta: "Register to Get It First",
    modalProject: "Independent Villas (3 & 4 BR) — Priority List",
  },
];

export const FLOOR_PLAN_CARDS = [
  {
    id: "3br-middle",
    pill: "3 BR MIDDLE TOWNHOUSE",
    sub: "Townhouse · middle of the row",
    communities: ["Haven", "Athlon"],
    image: "/images/the-grounds/floorplans/fp_haven_3bm_g.webp",
    images: {
      Haven: {
        Ground: "/images/the-grounds/floorplans/fp_haven_3bm_g.webp",
        First: "/images/the-grounds/floorplans/fp_haven_3bm_f.webp",
      },
      Athlon: {
        Ground: "/images/the-grounds/floorplans/fp_athlon_3bm_g.webp",
        First: "/images/the-grounds/floorplans/fp_athlon_3bm_f.webp",
      },
    } as Record<string, { Ground: string; First: string }>,
    beds: "3",
    specs: {
      Haven: ["2,281 sq ft", "1,808 sq ft"],
      Athlon: ["2,277 sq ft", "1,810 sq ft"],
    } as Record<string, [string, string]>,
    desc: "Private garden at the back, parking at the front. The lowest-priced way into an Aldar community.",
    cta: "GET THE 3 BR MIDDLE PLAN →",
    modalProject: "3 BR Middle Townhouse Plan",
  },
  {
    id: "4br-corner",
    pill: "4 BR CORNER TOWNHOUSE",
    sub: "Townhouse · end of the row",
    communities: ["Haven", "Athlon"],
    image: "/images/the-grounds/floorplans/fp_haven_4bc_g.webp",
    images: {
      Haven: {
        Ground: "/images/the-grounds/floorplans/fp_haven_4bc_g.webp",
        First: "/images/the-grounds/floorplans/fp_haven_4bc_f.webp",
      },
      Athlon: {
        Ground: "/images/the-grounds/floorplans/fp_athlon_4bc_g.webp",
        First: "/images/the-grounds/floorplans/fp_athlon_4bc_f.webp",
      },
    } as Record<string, { Ground: string; First: string }>,
    beds: "4",
    specs: {
      Haven: ["3,105 sq ft", "2,809 sq ft"],
      Athlon: ["3,105 sq ft", "2,812 sq ft"],
    } as Record<string, [string, string]>,
    desc: "Corner plot with a side garden, more light and space, and a fourth bedroom.",
    cta: "GET THE 4 BR CORNER PLAN →",
    modalProject: "4 BR Corner Townhouse Plan",
  },
  {
    id: "3br-villa",
    pill: "3 BR INDEPENDENT VILLA",
    sub: "Villa · detached, on its own plot",
    communities: ["Haven", "Athlon", "The Wilds"],
    image: "/images/the-grounds/floorplans/fp_haven_3bv_g.webp",
    images: {
      Haven: {
        Ground: "/images/the-grounds/floorplans/fp_haven_3bv_g.webp",
        First: "/images/the-grounds/floorplans/fp_haven_3bv_f.webp",
      },
      Athlon: {
        Ground: "/images/the-grounds/floorplans/fp_athlon_3bv_g.webp",
        First: "/images/the-grounds/floorplans/fp_athlon_3bv_f.webp",
      },
      "The Wilds": {
        Ground: "/images/the-grounds/floorplans/fp_wilds_3bv_g.webp",
        First: "/images/the-grounds/floorplans/fp_wilds_3bv_f.webp",
      },
    } as Record<string, { Ground: string; First: string }>,
    beds: "3",
    specs: {
      Haven: ["2,959 sq ft", "3,584 sq ft"],
      Athlon: ["2,964 sq ft", "3,590 sq ft"],
      "The Wilds": ["2,972 sq ft", "3,610 sq ft"],
    } as Record<string, [string, string]>,
    desc: "A detached villa with garden on three sides and parking for two cars.",
    cta: "GET THE 3 BR VILLA PLAN →",
    modalProject: "3 BR Independent Villa Plan",
  },
  {
    id: "4br-villa",
    pill: "4 BR INDEPENDENT VILLA",
    sub: "Villa · detached, on its own plot",
    communities: ["Haven", "Athlon", "The Wilds"],
    image: "/images/the-grounds/floorplans/fp_haven_4bv_g.webp",
    images: {
      Haven: {
        Ground: "/images/the-grounds/floorplans/fp_haven_4bv_g.webp",
        First: "/images/the-grounds/floorplans/fp_haven_4bv_f.webp",
      },
      Athlon: {
        Ground: "/images/the-grounds/floorplans/fp_athlon_4bv_g.webp",
        First: "/images/the-grounds/floorplans/fp_athlon_4bv_f.webp",
      },
      "The Wilds": {
        Ground: "/images/the-grounds/floorplans/fp_wilds_4bv_g.webp",
        First: "/images/the-grounds/floorplans/fp_wilds_4bv_f.webp",
      },
    } as Record<string, { Ground: string; First: string }>,
    beds: "4",
    specs: {
      Haven: ["3,341 sq ft", "4,155 sq ft"],
      Athlon: ["3,360 sq ft", "4,180 sq ft"],
      "The Wilds": ["3,380 sq ft", "4,210 sq ft"],
    } as Record<string, [string, string]>,
    desc: "The largest home in this launch: four bedrooms, a bigger plot and garden on three sides.",
    cta: "GET THE 4 BR VILLA PLAN →",
    modalProject: "4 BR Independent Villa Plan",
  },
];

export const INSIDE_HOME_TABS: Record<
  string,
  {
    title: string;
    sub: string;
    beds: string;
    area: string;
    sqft: string;
    down: string;
    plan: string;
    note: string;
    floorplanImage: string;
    floorplanBadge: string;
    thumbs: Array<{ src: string; cap: string }>;
  }
> = {
  Haven: {
    title: "5 BR villa",
    sub: "Haven by Aldar · Serenity cluster",
    beds: "5",
    area: "413 m²",
    sqft: "4,445 sq ft",
    down: "5%",
    plan: "60/40",
    note: "Serenity has 153 homes: 116 standard villas and 37 premium villas, from 3 to 5 bedrooms.",
    floorplanImage: "/images/the-grounds/inside-floorplan-5br.jpg",
    floorplanBadge: "HAVEN · 5 BR GROUND FLOOR · FURNISHED",
    thumbs: [
      {
        src: "/images/the-grounds/inside-pool-terrace.jpg",
        cap: "Haven villa with private pool terrace",
      },
      {
        src: "/images/the-grounds/home-independent-villa.jpg",
        cap: "Double-height living & garden facade",
      },
      {
        src: "/images/the-grounds/inside-thumb-3.jpg",
        cap: "Masterplan cluster aerial",
      },
    ],
  },
  Athlon: {
    title: "4 BR villa",
    sub: "Athlon by Aldar · Active Living cluster",
    beds: "4",
    area: "312 m²",
    sqft: "3,360 sq ft",
    down: "5%",
    plan: "60/40",
    note: "Athlon launched in May 2024 with 1,000+ homes sold in 48 hours around central cycling and running loops.",
    floorplanImage: "/images/the-grounds/fp-4br-villa.jpg",
    floorplanBadge: "ATHLON · 4 BR VILLA LAYOUT",
    thumbs: [
      {
        src: "/images/the-grounds/gallery-athlon-jog.jpg",
        cap: "Athlon by Aldar — Active Living tracks",
      },
      {
        src: "/images/the-grounds/gallery-athlon-bike.jpg",
        cap: "Athlon by Aldar — Cycling loops",
      },
      {
        src: "/images/the-grounds/gallery-athlon-nature.jpg",
        cap: "Athlon by Aldar — Nature trails",
      },
    ],
  },
  "The Wilds": {
    title: "4 BR nature villa",
    sub: "The Wilds by Aldar · Woodland cluster",
    beds: "4",
    area: "348 m²",
    sqft: "3,745 sq ft",
    down: "10%",
    plan: "65/35",
    note: "The Wilds launched in 2025 with 734 villas sold out in Phase 1 along shaded nature trails.",
    floorplanImage: "/images/the-grounds/fp-3br-villa.jpg",
    floorplanBadge: "THE WILDS · 4 BR NATURE VILLA",
    thumbs: [
      {
        src: "/images/the-grounds/gallery-wilds-lagoon.jpg",
        cap: "The Wilds by Aldar — Resort lagoon",
      },
      {
        src: "/images/the-grounds/gallery-wilds-park.jpg",
        cap: "The Wilds by Aldar — Green spine & pavilions",
      },
      {
        src: "/images/the-grounds/home-independent-villa.jpg",
        cap: "The Wilds by Aldar — Woodland villa",
      },
    ],
  },
};

export const DRIVE_TIMES = [
  { place: "Dubai Silicon Oasis", sub: "Offices, schools, Silicon Central mall", time: "5" },
  { place: "Dubai Academic City", sub: "Universities and campuses", time: "5" },
  { place: "Nad Al Sheba", sub: "Across the road", time: "5" },
  { place: "Meydan & MBR City", sub: "Racecourse, Meydan One", time: "12" },
  { place: "Global Village", sub: "Seasonal entertainment", time: "15" },
  { place: "Dubai Festival City", sub: "Mall and waterfront", time: "15" },
  { place: "Downtown Dubai", sub: "Burj Khalifa, Dubai Mall", time: "20" },
  { place: "DXB Airport", sub: "Dubai International", time: "20" },
];

export const FAQS = [
  {
    q: "Is this an official Aldar project?",
    a: "Yes. The Grounds is by Aldar Properties with Dubai Holding, on a 4 million sq m plot next to Dubai Silicon Oasis. FS Real Estate Advisory is a Dubai brokerage that works with Aldar; this page is not Aldar’s own website.",
  },
  {
    q: "What is the project called?",
    a: "The community is named The Grounds by Aldar, developed in joint venture with Dubai Holding.",
  },
  {
    q: "When does it launch?",
    a: "Phase 1 is expected to launch in early December 2026. Priority-list registrants receive the official date, brochure and plot map first.",
  },
  {
    q: "What homes are in this launch?",
    a: "Five low-rise residential types are confirmed: 3 BR middle townhouses, 4 BR corner townhouses, 3 BR independent villas, 4 BR semi-detached villas, and 4 BR independent villas.",
  },
  {
    q: "What is The Grounds by Aldar price?",
    a: "Indicative from AED 2.65M for a 3-bedroom townhouse, up to ~AED 5M for independent villas. Official prices at launch.",
  },
  {
    q: "Where are these Aldar townhouses in Dubai located?",
    a: "Next to Dubai Silicon Oasis and Academic City, East Dubai.",
  },
  {
    q: "What is The Grounds by Aldar payment plan?",
    a: "Indicative 5% down on a 60/40 plan, based on Aldar's recent Dubai launches. Confirmed at launch.",
  },
  {
    q: "Can foreigners buy Aldar villas in Dubai?",
    a: "Yes — freehold for all nationalities.",
  },
  {
    q: "Does it qualify for the Golden Visa?",
    a: "Yes. Properties valued at AED 2 million or above can qualify buyers for the 10-year UAE Golden Visa, subject to UAE immigration rules.",
  },
  {
    q: "How much did Aldar’s last townhouses and villas cost?",
    a: "At Athlon (May 2024), 3 BR townhouses launched from AED 2.8M, 4 BR townhouses from AED 3.6M, 3 BR villas from AED 3.9M, and 4 BR villas from AED 4.6M.",
  },
  {
    q: "Have Aldar’s Dubai homes held their value?",
    a: "Yes. Athlon has recorded over 1,000 DLD resale transactions in 12 months with an average villa resale price of AED 4.3M against launch prices from AED 3.9M.",
  },
  {
    q: "Is the payment plan different for villas?",
    a: "In prior Aldar launches, standard townhouses and villas followed a 60/40 or 65/35 structure while larger premium villas ran 70/30. Aldar confirms exact terms on launch day.",
  },
  {
    q: "Can you alert me to Aldar launch events and offers?",
    a: "Yes. Joining the priority list subscribes you to direct WhatsApp updates for The Grounds launch date, EOI window, brochure and price list.",
  },
  {
    q: "Does registering cost anything?",
    a: "No. Registering on the priority list is completely free and carries no obligation.",
  },
];
