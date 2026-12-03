"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PhoneInputWithCountry from "@/components/PhoneInputWithCountry";
import { validatePhoneForCountry, type CountryCode } from "@/lib/phoneUtils";
import PriorityQuizCard, {
  dispatchLeadWebhooks,
} from "@/components/PriorityQuizCard";
import {
  DRIVE_TIMES,
  FAQS,
  FLOOR_PLAN_CARDS,
  HOME_TYPES,
  INSIDE_HOME_TABS,
  PROJECT_SPECS,
  RESALE_KPIS,
  SOLD_OUT_COMMUNITIES,
  UNIT_COUNTS_TABLE,
} from "@/data/groundsData";

const GALLERY_GRID_ITEMS = [
  {
    src: "/images/the-grounds/gallery-wilds-lagoon.jpg",
    cap: "The Wilds by Aldar — Resort lagoon",
    badge: "THE WILDS",
    cls: "col-span-2 h-[230px] md:col-span-1 md:row-span-2 md:h-[454px]",
  },
  {
    src: "/images/the-grounds/gallery-athlon-kids.jpg",
    cap: "Athlon by Aldar — Family parks",
    badge: "ATHLON",
    cls: "h-[155px] md:h-[220px]",
  },
  {
    src: "/images/the-grounds/gallery-athlon-padel.jpg",
    cap: "Athlon by Aldar — Padel & sports courts",
    badge: "ATHLON",
    cls: "h-[155px] md:h-[220px]",
  },
  {
    src: "/images/the-grounds/gallery-haven-semi.jpg",
    cap: "Haven by Aldar — Semi-detached villas",
    badge: "HAVEN",
    cls: "h-[155px] md:h-[220px]",
  },
  {
    src: "/images/the-grounds/gallery-athlon-jog.jpg",
    cap: "Athlon by Aldar — Running tracks",
    badge: "ATHLON",
    cls: "h-[155px] md:h-[220px]",
  },
  {
    src: "/images/the-grounds/gallery-haven-pool.jpg",
    cap: "Haven by Aldar — Central clubhouse & pool",
    badge: "HAVEN",
    cls: "col-span-2 h-[200px] md:col-span-1 md:h-[220px]",
  },
  {
    src: "/images/the-grounds/gallery-wilds-park.jpg",
    cap: "The Wilds by Aldar — Green spine & pavilions",
    badge: "THE WILDS",
    cls: "h-[155px] md:h-[220px]",
  },
  {
    src: "/images/the-grounds/gallery-athlon-nature.jpg",
    cap: "Athlon by Aldar — Nature trails",
    badge: "ATHLON",
    cls: "h-[155px] md:h-[220px]",
  },
];

const ATHLON_LAUNCH_GROUPS: Array<{
  group: string;
  rows: Array<[string, string, string, string]>;
}> = [
  {
    group: "TOWNHOUSES",
    rows: [
      ["3 BR townhouse", "2,277 sq ft", "AED 1,230", "AED 2.8M"],
      ["4 BR townhouse", "3,105 sq ft", "AED 1,159", "AED 3.6M"],
    ],
  },
  {
    group: "VILLAS",
    rows: [
      ["3 BR villa", "2,964 sq ft", "AED 1,316", "AED 3.9M"],
      ["4 BR villa", "3,360 sq ft", "AED 1,369", "AED 4.6M"],
      ["5 BR villa", "4,441 sq ft", "AED 1,351", "AED 6M"],
      ["6 BR premium villa", "8,769 sq ft", "AED 1,756", "AED 15.4M"],
    ],
  },
];

const COMPARISON_ROWS: Array<{
  community: string;
  location: string;
  developer: string;
  homes: string;
  from: string;
  note: string;
  handover: string;
  highlight: boolean;
}> = [
  {
    community: "The Grounds",
    location: "Next to DSO",
    developer: "Aldar & Dubai Holding",
    homes: "Townhouses, villas",
    from: "from AED 2.65M",
    note: "starting, may change",
    handover: "At launch",
    highlight: true,
  },
  {
    community: "Athlon",
    location: "Dubailand",
    developer: "Aldar & Dubai Holding",
    homes: "Townhouses, villas",
    from: "AED 2.8M",
    note: "at launch",
    handover: "Q2 2028",
    highlight: false,
  },
  {
    community: "The Acres",
    location: "Dubailand",
    developer: "Meraas",
    homes: "Villas only",
    from: "~AED 5.09M",
    note: "",
    handover: "~Q1 2028",
    highlight: false,
  },
  {
    community: "Sobha Elwood",
    location: "Dubailand",
    developer: "Sobha",
    homes: "Villas only",
    from: "~AED 7.9M",
    note: "",
    handover: "~Q4 2027",
    highlight: false,
  },
];

export default function GroundsByAldarPage() {
  const router = useRouter();
  const selloutsCarouselRef = useRef<HTMLDivElement | null>(null);
  const [selloutsSlide, setSelloutsSlide] = useState(0);

  // Floor plan states per card id
  const [fpState, setFpState] = useState<
    Record<string, { comm: string; floor: "Ground" | "First" }>
  >({
    "3br-middle": { comm: "Haven", floor: "Ground" },
    "4br-corner": { comm: "Haven", floor: "Ground" },
    "3br-villa": { comm: "Haven", floor: "Ground" },
    "4br-villa": { comm: "Haven", floor: "Ground" },
  });

  // Inside an Aldar home states
  const [insideTab, setInsideTab] = useState("Haven");
  const [insideThumbIdx, setInsideThumbIdx] = useState(0);

  // FAQ state (first open by default)
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({ 0: true });

  // Lightbox state
  const [lightbox, setLightbox] = useState<{ src: string; cap: string } | null>(
    null
  );

  // Lead Modal state
  const [modalProject, setModalProject] = useState<string | null>(null);
  const [modalName, setModalName] = useState("");
  const [modalCountry, setModalCountry] = useState<CountryCode>("AE");
  const [modalPhone, setModalPhone] = useState("");
  const [modalEmail, setModalEmail] = useState("");
  const [modalMsg, setModalMsg] = useState<{
    text: string;
    type: "error" | "success";
  } | null>(null);
  const [modalSubmitting, setModalSubmitting] = useState(false);

  // Add-on 3: Documents toggle short form state
  const [docChoice, setDocChoice] = useState<
    "Brochure" | "Floor Plans" | "Master Plan"
  >("Brochure");
  const [docName, setDocName] = useState("");
  const [docCountry, setDocCountry] = useState<CountryCode>("AE");
  const [docPhone, setDocPhone] = useState("");
  const [docEmail, setDocEmail] = useState("");
  const [docMsg, setDocMsg] = useState<{
    text: string;
    type: "error" | "success";
  } | null>(null);
  const [docSubmitting, setDocSubmitting] = useState(false);

  // Footer quick subscribe
  const [footerCountry, setFooterCountry] = useState<CountryCode>("AE");
  const [footerPhone, setFooterPhone] = useState("");
  const [footerMsg, setFooterMsg] = useState<{
    text: string;
    type: "error" | "success";
  } | null>(null);

  const activeInside = INSIDE_HOME_TABS[insideTab] ?? INSIDE_HOME_TABS.Haven;

  function scrollSelloutsTo(index: number) {
    const el = selloutsCarouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(SOLD_OUT_COMMUNITIES.length, index));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
      setSelloutsSlide(clamped);
    }
  }

  function handleSelloutsScroll() {
    const el = selloutsCarouselRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    let bestIdx = 0;
    let bestDist = Infinity;
    const targetLeft = el.scrollLeft + 24;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - targetLeft);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setSelloutsSlide(bestIdx);
  }

  function submitLeadAndRedirect({
    name,
    country,
    phone,
    email,
    project,
    setMsg,
    setSubmitting,
  }: {
    name: string;
    country: CountryCode;
    phone: string;
    email: string;
    project: string;
    setMsg: (msg: { text: string; type: "error" | "success" } | null) => void;
    setSubmitting: (v: boolean) => void;
  }) {
    if (!name.trim()) {
      setMsg({ text: "Please enter your full name.", type: "error" });
      return;
    }
    const phoneCheck = validatePhoneForCountry(phone, country);
    if (!phoneCheck.valid) {
      setMsg({
        text: phoneCheck.error,
        type: "error",
      });
      return;
    }
    setSubmitting(true);
    setMsg({ text: "Thank you! Redirecting...", type: "success" });

    dispatchLeadWebhooks({
      name: name.trim(),
      phone: phoneCheck.e164,
      email: email.trim(),
      project,
      form_name: project,
      source_url: typeof window !== "undefined" ? window.location.href : "",
    });

    setTimeout(() => {
      router.push("/thank-you");
    }, 600);
  }

  function handleModalSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitLeadAndRedirect({
      name: modalName,
      country: modalCountry,
      phone: modalPhone,
      email: modalEmail,
      project: modalProject || "The Grounds by Aldar",
      setMsg: setModalMsg,
      setSubmitting: setModalSubmitting,
    });
  }

  function handleDocSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitLeadAndRedirect({
      name: docName,
      country: docCountry,
      phone: docPhone,
      email: docEmail,
      project: `The Grounds by Aldar — Document Request (${docChoice})`,
      setMsg: setDocMsg,
      setSubmitting: setDocSubmitting,
    });
  }

  function handleFooterSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const phoneCheck = validatePhoneForCountry(footerPhone, footerCountry);
    if (!phoneCheck.valid) {
      setFooterMsg({
        text: phoneCheck.error,
        type: "error",
      });
      return;
    }
    dispatchLeadWebhooks({
      name: "WhatsApp Broadcast Subscriber",
      phone: phoneCheck.e164,
      project: "The Grounds by Aldar — Footer Subscribe",
      form_name: "Footer Subscribe",
      extra_requirements: ["Subscription: WhatsApp Broadcast"],
      source_url: typeof window !== "undefined" ? window.location.href : "",
    });
    setFooterMsg({
      text: "Subscribed! You will receive launch updates on WhatsApp.",
      type: "success",
    });
    setFooterPhone("");
  }

  return (
    <div id="top" className="min-h-screen bg-[#F6F2E7] text-[#141517]">
      {/* ================= HEADER (Overlaid inside Hero) ================= */}
      <header className="absolute top-0 left-0 right-0 z-50 h-[80px] md:h-[100px] bg-gradient-to-b from-[#111214]/75 to-transparent">
        <div className="max-w-[1240px] mx-auto px-4 md:px-6 h-full flex items-center justify-between gap-3 md:gap-6">
          <a href="#top" className="flex items-center shrink-0" aria-label="FS Real Estate Advisory">
            <img
              src="/images/Logo-light.png"
              alt="FS Real Estate Advisory"
              className="h-[46px] md:h-[72px] w-auto object-contain"
            />
          </a>

          <ul className="hidden md:flex md:flex-row items-center gap-6">
            {[
              ["#sellouts", "Aldar sell-outs"],
              ["#project", "The project"],
              ["#homes", "Homes"],
              ["#floorplans", "Floor plans"],
              ["#location", "Location"],
              ["#pricing", "Pricing"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-[13.5px] font-medium text-white/90 hover:text-[#CAA24B] transition-colors whitespace-nowrap"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setModalProject("The Grounds by Aldar — Priority List")}
            className="inline-flex items-center justify-center px-4 py-2.5 md:px-5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[10.5px] md:text-[11.5px] font-bold tracking-[0.06em] md:tracking-[0.08em] uppercase transition-all shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>JOIN THE PRIORITY LIST</span>
            <span className="hidden md:inline">&nbsp;&rarr;</span>
          </button>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[800px] flex items-center pt-[104px] md:pt-[124px] pb-[60px] text-white bg-[#111214] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-[1.03]"
          style={{
            backgroundImage: "url('/images/the-grounds/hero-lagoon.jpg')",
            filter: "brightness(1.02) saturate(1.06)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(17, 18, 20, 0.68) 0%, rgba(17, 18, 20, 0.36) 52%, rgba(17, 18, 20, 0.14) 100%)",
          }}
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-12 items-center">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#011E2E]/75 border border-white/15 text-[11px] font-bold tracking-[0.1em] uppercase mb-4">
              <span className="w-[7px] h-[7px] rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399]" />
              <span>EXPECTED DEC 2026 &middot; PRIORITY LIST OPEN</span>
            </div>

            <div className="inline-block bg-[#CAA24B] text-[#111214] font-display text-[20px] font-extrabold tracking-[0.06em] uppercase px-4.5 py-2 rounded-lg mb-5">
              THE GROUNDS BY ALDAR
            </div>

            <h1 className="font-display text-[clamp(34px,4.4vw,54px)] font-extrabold leading-[1.08] text-white mb-4 max-w-[580px]">
              The Grounds by Aldar — Townhouses &amp; Villas Next to Dubai Silicon Oasis
            </h1>

            <p className="text-[16.5px] text-white/90 leading-relaxed max-w-[520px] mb-7">
              The newest Aldar properties in Dubai — 3 and 4 bedroom townhouses and villas, built big, planned for wellness.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full items-stretch">
              <div className="bg-[#111214]/85 backdrop-blur-md border border-[#CAA24B]/30 rounded-xl p-4">
                <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-white/70 mb-1">
                  STARTING FROM
                </div>
                <div className="font-display text-[22px] font-extrabold text-white leading-tight mb-1">
                  AED 2.65M
                </div>
                <div className="text-[11px] text-white/75">
                  Indicative, may change
                </div>
              </div>
              <div className="bg-[#111214]/85 backdrop-blur-md border border-[#CAA24B]/30 rounded-xl p-4">
                <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-white/70 mb-1">
                  HOMES
                </div>
                <div className="font-display text-[22px] font-extrabold text-white leading-tight mb-1">
                  3–4 BR
                </div>
                <div className="text-[11px] text-white/75">
                  Townhouses &amp; villas
                </div>
              </div>
              <div className="bg-[#111214]/85 backdrop-blur-md border border-[#CAA24B]/30 rounded-xl p-4">
                <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-white/70 mb-1">
                  DEVELOPER
                </div>
                <div className="font-display text-[22px] font-extrabold text-white leading-tight mb-1">
                  Aldar
                </div>
                <div className="text-[11px] text-white/75">
                  with Dubai Holding
                </div>
              </div>
            </div>
          </div>

          <PriorityQuizCard
            title="Find your home in 3 questions"
            subtitle="We match you to the right townhouse or villa and send the launch details on WhatsApp first."
            projectLabel="The Grounds by Aldar"
          />
        </div>
      </section>

      {/* ================= TICKER BAR ================= */}
      <div className="bg-[#111214] text-white py-3.5 overflow-hidden border-t border-white/10">
        <div className="flex items-center gap-9 whitespace-nowrap w-max animate-ticker">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="inline-flex items-center gap-9 font-display text-[13.5px] font-semibold"
            >
              <span>Aldar Dubai new launch</span>
              <span className="text-[#CAA24B] text-[10px]">&#9670;</span>
              <span>Priority list open</span>
              <span className="text-[#CAA24B] text-[10px]">&#9670;</span>
              <span>Indicative from AED 2.65M</span>
              <span className="text-[#CAA24B] text-[10px]">&#9670;</span>
              <span>Next to Dubai Silicon Oasis</span>
              <span className="text-[#CAA24B] text-[10px]">&#9670;</span>
              <span>Expected December 2026</span>
              <span className="text-[#CAA24B] text-[10px]">&#9670;</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= ALDAR IN DUBAI / SELL-OUTS ================= */}
      <section className="py-[88px]" id="sellouts">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            ALDAR IN DUBAI
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            Three communities. Three
            <br />
            sell-outs. One more coming.
          </h2>
          <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
            Athlon, Haven and The Wilds — Aldar properties in Dubai that sold out fast. The Grounds is next. Priority list members hear first.
          </p>

          <div
            ref={selloutsCarouselRef}
            onScroll={handleSelloutsScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-px-6 gap-4 pb-2 -mx-6 px-6 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4.5 mt-9"
          >
            {SOLD_OUT_COMMUNITIES.map((c) => (
              <div
                key={c.name}
                className="shrink-0 w-[75vw] max-w-[295px] snap-start md:w-auto md:max-w-none border border-[#E2D9C5] rounded-xl overflow-hidden bg-white flex flex-col shadow-[0_4px_20px_rgba(17,18,20,0.06)]"
              >
                <div className="relative h-[210px] bg-[#111214] overflow-hidden">
                  <img
                    src={c.image}
                    alt={`Aldar ${c.name}`}
                    className="w-full h-full object-cover brightness-75"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-3 bg-gradient-to-b from-black/15 to-black/45">
                    <small className="text-[10px] tracking-[0.25em] uppercase opacity-90 mb-1">
                      ALDAR
                    </small>
                    <strong className="font-display text-2xl font-extrabold tracking-[0.06em] uppercase">
                      {c.name}
                    </strong>
                  </div>
                  <span className="absolute left-3.5 bottom-3.5 bg-white text-[#141517] text-[10px] font-extrabold tracking-[0.08em] px-2.5 py-1 rounded">
                    {c.tag}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-[20px] font-extrabold mb-3.5 font-display">
                    {c.name}
                  </h3>
                  <ul className="mb-4.5 flex-1">
                    {c.specs.map(([k, v]) => (
                      <li
                        key={k}
                        className="flex justify-between items-center py-2 border-b border-[#E2D9C5] text-[13px]"
                      >
                        <span className="text-[#6E6B62]">{k}</span>
                        <strong className="font-bold">{v}</strong>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#homes"
                    className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-[#141517] border-[1.5px] border-[#CAA24B] hover:bg-[#EFE6D5] text-[12px] font-bold tracking-[0.08em] uppercase transition-all"
                  >
                    SEE THE HOMES
                  </a>
                </div>
              </div>
            ))}

            {/* The Grounds (Next) */}
            <div className="shrink-0 w-[75vw] max-w-[295px] snap-start md:w-auto md:max-w-none border border-[#111214] rounded-xl overflow-hidden bg-[#111214] text-white flex flex-col shadow-[0_4px_20px_rgba(17,18,20,0.06)]">
              <div className="relative h-[210px] next-card-stripe overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-3">
                  <strong className="font-display text-2xl font-extrabold tracking-[0.06em]">
                    NEXT
                  </strong>
                  <small className="text-[10px] tracking-[0.15em] uppercase opacity-90 mt-1">
                    BY ALDAR &middot; 2026
                  </small>
                </div>
                <span className="absolute left-3.5 bottom-3.5 bg-white/20 border border-white/35 text-white text-[10px] font-extrabold tracking-[0.08em] px-2.5 py-1 rounded">
                  COMING SOON
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-[20px] font-extrabold mb-3.5 font-display">
                  The Grounds
                </h3>
                <ul className="mb-4.5 flex-1">
                  {[
                    ["Launch", "Dec 2026 (expected)"],
                    ["Homes", "Townhouses & villas"],
                    ["From", "AED 2.65M*"],
                    ["Status", "Priority list open"],
                  ].map(([k, v]) => (
                    <li
                      key={k}
                      className="flex justify-between items-center py-2 border-b border-white/15 text-[13px]"
                    >
                      <span className="text-white/70">{k}</span>
                      <strong className="font-bold">{v}</strong>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    setModalProject("The Grounds by Aldar — Priority List")
                  }
                  className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
                >
                  JOIN THE PRIORITY LIST &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Mobile carousel controls & indicators */}
          <div className="mt-4 flex items-center justify-between md:hidden">
            <div className="flex items-center gap-2" aria-label="Carousel slide indicators">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollSelloutsTo(idx)}
                  aria-label={`View community card ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    selloutsSlide === idx
                      ? "w-6 bg-[#CAA24B]"
                      : "w-2 bg-[#141517]/25"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSelloutsTo(selloutsSlide - 1)}
                disabled={selloutsSlide === 0}
                aria-label="Previous community"
                className="w-8 h-8 rounded-full border border-[#E2D9C5] bg-white text-[#141517] flex items-center justify-center text-sm font-bold disabled:opacity-40 cursor-pointer"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={() => scrollSelloutsTo(selloutsSlide + 1)}
                disabled={selloutsSlide === SOLD_OUT_COMMUNITIES.length}
                aria-label="Next community"
                className="w-8 h-8 rounded-full border border-[#E2D9C5] bg-white text-[#141517] flex items-center justify-center text-sm font-bold disabled:opacity-40 cursor-pointer"
              >
                &rarr;
              </button>
            </div>
          </div>

          <div className="flex justify-between items-end mt-11 mb-4 gap-4 flex-wrap">
            <h3 className="text-[20px] font-extrabold font-display">
              After the sell-out: how Athlon homes are holding up
            </h3>
            <span className="text-[10.5px] font-bold tracking-[0.12em] text-[#CAA24B] uppercase">
              ATHLON TOWNHOUSES &amp; VILLAS
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#E2D9C5] rounded-xl bg-white overflow-hidden">
            {RESALE_KPIS.map((k, idx) => (
              <div
                key={k.num}
                className={`p-4 sm:p-6 ${
                  idx % 2 === 0 ? "border-r border-[#E2D9C5]" : ""
                } ${idx < 2 ? "border-b border-[#E2D9C5]" : ""} lg:border-b-0 ${
                  idx < RESALE_KPIS.length - 1
                    ? "lg:border-r lg:border-[#E2D9C5]"
                    : "lg:border-r-0"
                }`}
              >
                <div className="font-display text-[24px] sm:text-[32px] whitespace-nowrap font-extrabold text-[#111214] leading-none mb-2">
                  {k.num}
                </div>
                <p className="text-[12.5px] text-[#46453F] leading-snug">
                  {k.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[11.5px] text-[#6E6B62] mt-3.5 leading-relaxed">
            Launch figures as reported by Aldar and market sources. Resale figures are DLD transactions for the trailing 12 months as published by Bayut (mid-2026). Past sales and resale prices do not guarantee future performance.
          </p>
        </div>
      </section>

      {/* ================= THE PROJECT / WHAT WE KNOW SO FAR ================= */}
      <section className="py-[88px] bg-[#EFE6D5]" id="project">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            THE PROJECT
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            The Grounds by Aldar — What We Know So Far
          </h2>
          <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
            Aldar and Dubai Holding announced this community in February 2026 and have now named it The Grounds. Here is every detail, tagged by how firm it is today.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-10 mt-9 items-start">
            <div>
              <div className="bg-white border border-[#E2D9C5] rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(17,18,20,0.06)]">
                {PROJECT_SPECS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 sm:grid-cols-[135px_1fr_auto] gap-2 sm:gap-4 items-center px-5 py-3.5 border-b last:border-b-0 border-[#E2D9C5] text-[13.5px]"
                  >
                    <div className="text-[10.5px] font-bold tracking-[0.08em] text-[#6E6B62] uppercase">
                      {row.key}
                    </div>
                    <div className="font-semibold text-[#141517]">{row.val}</div>
                    <div>
                      <span
                        className={`inline-block text-[10px] font-extrabold tracking-[0.06em] uppercase px-2.5 py-1 rounded-full whitespace-nowrap ${
                          row.status === "CONFIRMED"
                            ? "bg-[#E3F1E5] text-[#1F6E3D]"
                            : row.status === "EXPECTED"
                            ? "bg-[#FEF3DC] text-[#9A6300]"
                            : "bg-[#F3EAD6] text-[#7A5C1B]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 flex-wrap my-4 text-[12px] text-[#6E6B62]">
                <span className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E3F1E5] text-[#1F6E3D] text-[10px] font-extrabold">
                    CONFIRMED
                  </span>
                  announced by Aldar
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3DC] text-[#9A6300] text-[10px] font-extrabold">
                    EXPECTED
                  </span>
                  pre-launch guidance
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F3EAD6] text-[#7A5C1B] text-[10px] font-extrabold">
                    AT LAUNCH
                  </span>
                  released on launch day
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setModalProject(
                    "The Grounds by Aldar — Price List & Payment Plan"
                  )
                }
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
              >
                GET THE PRICE LIST &amp; PAYMENT PLAN &rarr;
              </button>
            </div>

            <div>
              <div className="bg-white border border-[#E2D9C5] rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(17,18,20,0.06)] mb-4">
                <div className="overflow-hidden h-[200px] md:h-[280px]">
                  <img
                    src="/images/the-grounds/aerial-render.jpg"
                    alt="Aerial render from Aldar's pre-launch creative"
                    className="w-full h-full object-cover object-bottom md:object-center scale-[1.03] md:scale-100"
                  />
                </div>
                <div className="p-4 text-[12.5px] text-[#6E6B62] leading-snug">
                  Aerial render from Aldar’s pre-launch creative: low-rise streets of townhouses and villas around green corridors.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  [
                    "Wellness",
                    "Parks, trails and quiet green streets planned around family life",
                  ],
                  [
                    "Fitness",
                    "Tracks, courts and clubhouses in the style of Athlon",
                  ],
                  [
                    "LEED planned",
                    "Sustainable community design, like Athlon and The Wilds",
                  ],
                ].map(([t, d]) => (
                  <div
                    key={t}
                    className="bg-white border border-[#E2D9C5] rounded-xl p-4"
                  >
                    <h4 className="text-[15px] font-extrabold text-[#111214] mb-1.5 font-display">
                      {t}
                    </h4>
                    <p className="text-[12px] text-[#46453F] leading-snug">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= THE HOMES ================= */}
      <section className="py-[88px]" id="homes">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            THE HOMES
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            Aldar Townhouses in Dubai — Built Big
          </h2>
          <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
            Off-plan villas in Dubai from Aldar&apos;s newest community — generous plots, family sizes.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-9">
            {HOME_TYPES.map((h) => (
              <div
                key={h.title}
                className="bg-white border border-[#E2D9C5] rounded-xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(17,18,20,0.06)] group"
              >
                <div className="relative h-[250px] overflow-hidden">
                  <img
                    src={h.image}
                    alt={h.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 bg-white/95 text-[#141517] text-[11px] font-bold px-2.5 py-1 rounded">
                    {h.refBadge}
                  </span>
                </div>
                <div className="p-5.5 flex flex-col flex-1">
                  <span className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#CAA24B] mb-1.5">
                    {h.eyebrow}
                  </span>
                  <h3 className="text-[20px] font-extrabold mb-2 font-display">
                    {h.title}
                  </h3>
                  <p className="text-[13.5px] text-[#46453F] mb-4.5 flex-1">
                    {h.desc}
                  </p>
                  <div className="border-t border-[#E2D9C5] pt-3.5 mb-4">
                    <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#6E6B62] mb-0.5">
                      {h.priceLabel}
                    </div>
                    <div className="font-display text-[21px] font-extrabold text-[#111214]">
                      {h.price}
                    </div>
                    <div className="text-[11.5px] text-[#CAA24B] font-semibold">
                      {h.priceNote}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalProject(h.modalProject)}
                    className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-[#141517] border-[1.5px] border-[#CAA24B] hover:bg-[#EFE6D5] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
                  >
                    {h.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ADD-ON 1: UNIT COUNTS & SIZES TABLE ================= */}
      <section className="pb-[88px] pt-2">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            UNIT COUNTS &amp; SIZES
          </span>
          <h2 className="font-display text-[clamp(26px,3.2vw,36px)] font-extrabold leading-[1.15] text-[#141517] mb-6">
            Five Home Types — Sizes, Plots &amp; Number of Homes
          </h2>

          <div className="bg-white border border-[#E2D9C5] rounded-xl p-5 sm:p-7 shadow-[0_4px_20px_rgba(17,18,20,0.06)]">
            <div className="md:hidden divide-y divide-[#E2D9C5]">
              {UNIT_COUNTS_TABLE.map((row) => (
                <div key={row.home} className="py-4 first:pt-1 last:pb-1">
                  <div className="font-display text-[15.5px] font-bold text-[#141517] mb-2.5">
                    {row.home}
                  </div>
                  <div className="space-y-2 text-[13.5px]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[#6E6B62]">Average size</span>
                      <span className="font-medium text-[#141517] tabular-nums">
                        {row.avgSize}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[#6E6B62]">Plot</span>
                      <span className="font-medium text-[#141517] tabular-nums">
                        {row.plot}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[#6E6B62]">Homes</span>
                      <span className="font-medium text-[#141517] tabular-nums">
                        {row.homes}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-0.5">
                      <span className="text-[#6E6B62]">Price</span>
                      <button
                        type="button"
                        onClick={() =>
                          setModalProject(
                            `The Grounds by Aldar — Unlock ${row.home} Price`
                          )
                        }
                        aria-label={`Unlock ${row.home} price`}
                        className="inline-flex items-center gap-1.5 cursor-pointer group"
                      >
                        <span aria-hidden="true" className="text-[12px]">
                          &#128274;
                        </span>
                        <span
                          aria-hidden="true"
                          className="blur-[4px] select-none font-bold text-[#141517] group-hover:opacity-80 transition-opacity"
                        >
                          {row.blurredPrice}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <table className="hidden md:table w-full border-collapse">
              <thead>
                <tr className="text-left text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#6E6B62] border-b border-[#E2D9C5]">
                  <th className="py-3 pr-4">Home</th>
                  <th className="py-3 px-4">Avg size</th>
                  <th className="py-3 px-4">Plot</th>
                  <th className="py-3 px-4">Homes</th>
                  <th className="py-3 pl-4 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {UNIT_COUNTS_TABLE.map((row) => (
                  <tr
                    key={row.home}
                    className="border-b last:border-b-0 border-[#E2D9C5] text-[14px]"
                  >
                    <td className="py-4 pr-4 font-display font-bold text-[#141517]">
                      {row.home}
                    </td>
                    <td className="py-4 px-4 text-[#46453F]">{row.avgSize}</td>
                    <td className="py-4 px-4 text-[#46453F]">{row.plot}</td>
                    <td className="py-4 px-4 font-semibold text-[#141517]">
                      {row.homes}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          setModalProject(
                            `The Grounds by Aldar — Unlock ${row.home} Price`
                          )
                        }
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F6F2E7] border border-[#CAA24B]/45 hover:border-[#CAA24B] hover:bg-[#EFE6D5] transition-colors cursor-pointer"
                      >
                        <span aria-hidden="true" className="text-[12px]">
                          &#128274;
                        </span>
                        <span
                          aria-hidden="true"
                          className="blur-[4px] select-none text-[12.5px] font-bold text-[#141517]"
                        >
                          {row.blurredPrice}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#9A6300]">
                          Unlock
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[12px] text-[#6E6B62] leading-relaxed">
              Sizes are averages. Prices indicative until Aldar&apos;s official release. Prices blurred — Unlock opens the lead form.
            </p>
            <button
              type="button"
              onClick={() =>
                setModalProject("The Grounds by Aldar — Unlock All Unit Prices")
              }
              className="shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
            >
              Unlock prices &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* ================= FLOOR PLANS & INSIDE AN ALDAR HOME ================= */}
      <section className="py-[88px] bg-[#EFE6D5]" id="floorplans">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            FLOOR PLANS
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            The Grounds by Aldar Floor Plans — Confirmed Home Types
          </h2>
          <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
            Official furnished floor plans of the same home types at Aldar’s Haven, Athlon and The Wilds. The 4 BR semi-detached villa plan comes with the launch brochure. Pick a community and a floor to compare. Tap any plan to see it full size.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">
            {FLOOR_PLAN_CARDS.map((fp) => {
              const cur = fpState[fp.id];
              const [bua, plot] = fp.specs[cur.comm] ?? ["—", "—"];
              const fpImage = fp.images[cur.comm]?.[cur.floor] ?? fp.image;
              return (
                <div
                  key={fp.id}
                  className="bg-white border border-[#E2D9C5] rounded-xl p-5 shadow-[0_4px_20px_rgba(17,18,20,0.06)]"
                >
                  <span className="inline-block bg-[#111214] text-white text-[11px] font-extrabold tracking-[0.07em] uppercase px-3 py-1 rounded-md mb-2">
                    {fp.pill}
                  </span>
                  <div className="text-[13px] text-[#46453F] mb-3.5">
                    {fp.sub}
                  </div>
                  <div className="flex justify-between items-center gap-2.5 flex-wrap mb-3.5">
                    <div className="inline-flex bg-[#F3F4F6] p-0.5 rounded-full border border-[#E2D9C5]">
                      {fp.communities.map((comm) => (
                        <button
                          key={comm}
                          type="button"
                          onClick={() =>
                            setFpState((prev) => ({
                              ...prev,
                              [fp.id]: { ...prev[fp.id], comm },
                            }))
                          }
                          className={`text-[11.5px] font-semibold px-3 py-1 rounded-full transition-all cursor-pointer ${
                            cur.comm === comm
                              ? "bg-[#111214] text-white"
                              : "text-[#46453F]"
                          }`}
                        >
                          {comm}
                        </button>
                      ))}
                    </div>
                    <div className="inline-flex bg-[#F3F4F6] p-0.5 rounded-full border border-[#E2D9C5]">
                      {(["Ground", "First"] as const).map((floor) => (
                        <button
                          key={floor}
                          type="button"
                          onClick={() =>
                            setFpState((prev) => ({
                              ...prev,
                              [fp.id]: { ...prev[fp.id], floor },
                            }))
                          }
                          className={`text-[11.5px] font-semibold px-3 py-1 rounded-full transition-all cursor-pointer ${
                            cur.floor === floor
                              ? "bg-[#111214] text-white"
                              : "text-[#46453F]"
                          }`}
                        >
                          {floor}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    onClick={() =>
                      setLightbox({
                        src: fpImage,
                        cap: `${fp.pill} — ${cur.comm} (${cur.floor} Floor)`,
                      })
                    }
                    className="relative rounded-[10px] overflow-hidden bg-[#ECEAE4] h-[310px] cursor-zoom-in mb-4 group"
                  >
                    <img
                      src={fpImage}
                      alt={`${fp.pill} — ${cur.comm} (${cur.floor} Floor) Plan`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 text-[#141517] text-[10.5px] font-extrabold tracking-[0.06em] px-2.5 py-1 rounded">
                      {cur.comm.toUpperCase()} &middot; {cur.floor.toUpperCase()} FLOOR
                    </span>
                    <span className="absolute right-3 bottom-3 bg-[#111214] text-white text-[10px] font-bold tracking-[0.08em] px-3 py-1 rounded-full">
                      TAP TO ZOOM
                    </span>
                  </div>

                  <div className="grid grid-cols-3 border-y border-[#E2D9C5] py-3 mb-3.5">
                    <div className="pr-3 border-r border-[#E2D9C5]">
                      <div className="text-[10px] font-bold tracking-[0.08em] text-[#6E6B62] uppercase mb-0.5">
                        BEDROOMS
                      </div>
                      <div className="font-display text-[16px] font-extrabold">
                        {fp.beds}
                      </div>
                    </div>
                    <div className="px-3.5 border-r border-[#E2D9C5]">
                      <div className="text-[10px] font-bold tracking-[0.08em] text-[#6E6B62] uppercase mb-0.5">
                        BUILT-UP
                      </div>
                      <div className="font-display text-[16px] font-extrabold">
                        {bua}
                      </div>
                    </div>
                    <div className="pl-3.5">
                      <div className="text-[10px] font-bold tracking-[0.08em] text-[#6E6B62] uppercase mb-0.5">
                        PLOT
                      </div>
                      <div className="font-display text-[16px] font-extrabold">
                        {plot}
                      </div>
                    </div>
                  </div>

                  <p className="text-[13px] text-[#46453F] mb-4 min-h-[38px]">
                    {fp.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalProject(fp.modalProject)}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
                  >
                    {fp.cta}
                  </button>
                </div>
              );
            })}
          </div>

          <p className="text-[11.5px] text-[#6E6B62] mt-3.5 leading-relaxed">
            Plans from Aldar’s 3D sales platform (World of Aldar) for its sold-out Dubai communities, shown for reference. Areas are Aldar’s saleable area. The new launch’s own plans come with the launch brochure.
          </p>

          {/* Inside an Aldar home */}
          <div className="mt-18 pt-16 border-t border-[#E2D9C5]">
            <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
              INSIDE AN ALDAR HOME
            </span>
            <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
              See exactly what
              <br />
              you’re buying
            </h2>
            <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
              Real furnished layouts from Aldar’s sold-out Dubai communities, taken from Aldar’s own 3D sales platform. Expect this standard of space and finish at the new launch.
            </p>

            <div className="flex gap-2.5 my-6">
              {Object.keys(INSIDE_HOME_TABS).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setInsideTab(tab);
                    setInsideThumbIdx(0);
                  }}
                  className={`px-5 py-2 rounded-full border-[1.5px] border-[#111214] text-[13px] font-bold transition-all cursor-pointer ${
                    insideTab === tab
                      ? "bg-[#111214] text-white"
                      : "bg-white text-[#111214]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-start">
              <div
                onClick={() =>
                  setLightbox({
                    src: activeInside.floorplanImage,
                    cap: `${activeInside.title} — ${activeInside.sub}`,
                  })
                }
                className="relative rounded-xl overflow-hidden bg-[#E8E5DF] h-[420px] md:h-[560px] cursor-zoom-in border border-[#E2D9C5]"
              >
                <img
                  src={activeInside.floorplanImage}
                  alt={`${activeInside.sub} floor plan`}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-white/95 text-[#141517] text-[10.5px] font-extrabold tracking-[0.06em] px-2.5 py-1 rounded">
                  {activeInside.floorplanBadge}
                </span>
                <span className="absolute right-3 bottom-3 bg-[#111214] text-white text-[10px] font-bold tracking-[0.08em] px-3 py-1 rounded-full">
                  TAP TO ZOOM
                </span>
              </div>

              <div>
                <div className="relative rounded-xl overflow-hidden h-[235px] mb-2.5">
                  <img
                    src={
                      (activeInside.thumbs[insideThumbIdx] ??
                        activeInside.thumbs[0]
                      ).src
                    }
                    alt={
                      (activeInside.thumbs[insideThumbIdx] ??
                        activeInside.thumbs[0]
                      ).cap
                    }
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute left-3 bottom-3 bg-[#111214]/85 text-white text-[11.5px] font-semibold px-2.5 py-1 rounded">
                    {
                      (activeInside.thumbs[insideThumbIdx] ??
                        activeInside.thumbs[0]
                      ).cap
                    }
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3.5">
                  {activeInside.thumbs.map((t, idx) => (
                    <button
                      key={t.src}
                      type="button"
                      onClick={() => setInsideThumbIdx(idx)}
                      className={`h-[76px] rounded-lg overflow-hidden border-2 cursor-pointer ${
                        insideThumbIdx === idx
                          ? "border-[#111214]"
                          : "border-transparent"
                      }`}
                    >
                      <img
                        src={t.src}
                        alt={t.cap}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                <div className="bg-white border border-[#E2D9C5] rounded-xl p-5">
                  <h3 className="text-[22px] font-extrabold mb-0.5 font-display">
                    {activeInside.title}
                  </h3>
                  <div className="text-[12.5px] text-[#6E6B62] mb-3.5">
                    {activeInside.sub}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#E2D9C5] rounded-lg p-3 gap-2 mb-3.5">
                    <div>
                      <small className="block text-[9px] font-bold uppercase text-[#6E6B62] mb-0.5">
                        BEDROOMS
                      </small>
                      <strong className="font-display text-[14.5px] font-extrabold text-[#111214]">
                        {activeInside.beds}
                      </strong>
                    </div>
                    <div>
                      <small className="block text-[9px] font-bold uppercase text-[#6E6B62] mb-0.5">
                        TOTAL AREA
                      </small>
                      <strong className="font-display text-[14.5px] font-extrabold text-[#111214]">
                        {activeInside.area}
                      </strong>
                      <span className="block text-[10.5px] text-[#6E6B62]">
                        {activeInside.sqft}
                      </span>
                    </div>
                    <div>
                      <small className="block text-[9px] font-bold uppercase text-[#6E6B62] mb-0.5">
                        DOWN PAYMENT
                      </small>
                      <strong className="font-display text-[14.5px] font-extrabold text-[#111214]">
                        {activeInside.down}
                      </strong>
                    </div>
                    <div>
                      <small className="block text-[9px] font-bold uppercase text-[#6E6B62] mb-0.5">
                        PLAN
                      </small>
                      <strong className="font-display text-[14.5px] font-extrabold text-[#111214]">
                        {activeInside.plan}
                      </strong>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-3.5">
                    {[
                      "Living room opening to the garden",
                      "Formal dining for 8",
                      "Family kitchen",
                      "Ground-floor guest suite",
                      "Maid's room",
                      "Private garden & terrace",
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="bg-[#F6F2E7] text-[#111214] text-[11.5px] font-semibold px-2.5 py-1 rounded-full"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <p className="text-[11.5px] text-[#6E6B62] mb-3.5 leading-snug">
                    {activeInside.note}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      setModalProject("The Grounds by Aldar — New Launch Floor Plans")
                    }
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
                  >
                    GET FLOOR PLANS FOR THE NEW LAUNCH &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LIFE IN THE COMMUNITY ================= */}
      <section className="py-[88px] bg-[#111214] text-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            LIFE IN THE COMMUNITY
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-white mb-4">
            Planned for wellness, fitness
            <br />
            and sustainable living
          </h2>
          <p className="text-[16px] text-white/85 max-w-[620px] leading-relaxed">
            Aldar builds its Dubai communities around a green spine of parks and trails. Expect the same here, with clubhouses, pools and sports within a short walk of every home.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5 my-8">
            {[
              [
                "/images/the-grounds/life-wellness.jpg",
                "Wellness",
                "Water features and shaded walks",
              ],
              [
                "/images/the-grounds/life-fitness.jpg",
                "Fitness",
                "Gyms, courts and running tracks",
              ],
              [
                "/images/the-grounds/life-sustainable.jpg",
                "Sustainable",
                "Parks and play areas for families",
              ],
            ].map(([src, title, sub]) => (
              <div
                key={title}
                className="relative rounded-xl overflow-hidden h-[360px] bg-[#042537]"
              >
                <img
                  src={src}
                  alt={title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/90 via-transparent to-transparent flex flex-col justify-end p-5.5">
                  <h3 className="text-[20px] font-extrabold text-white mb-1 font-display">
                    {title}
                  </h3>
                  <p className="text-[13px] text-white/85">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 mb-4">
            {[
              "Central park",
              "Running & cycling tracks",
              "Clubhouses",
              "Community pools",
              "Padel & sports courts",
              "Kids' play areas",
              "Yoga & wellness spaces",
              "Schools & nurseries planned",
              "Retail & dining",
              "Mosque",
            ].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full border border-white/25 text-[12.5px] font-medium text-white/90 bg-white/5"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-[11.5px] text-white/60">
            Photos from Aldar’s Athlon and The Wilds communities in Dubai, shown for reference. The final amenity list is confirmed by Aldar at launch.
          </p>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="py-[88px]">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            GALLERY
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            The Aldar standard, in Dubai
          </h2>
          <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
            Homes and streets from Haven, Athlon and The Wilds. Expect the same design quality in Aldar’s next community. Tap any photo to see it full size.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-[1.95fr_1fr_1fr] gap-3 md:gap-3.5 mt-8">
            {GALLERY_GRID_ITEMS.map((g) => (
              <div
                key={g.src}
                onClick={() => setLightbox({ src: g.src, cap: g.cap })}
                className={`relative rounded-xl overflow-hidden cursor-zoom-in bg-[#E5E7EB] group ${g.cls}`}
              >
                <img
                  src={g.src}
                  alt={g.cap}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-white text-[#141517] text-[10px] font-extrabold tracking-[0.08em] uppercase px-2.5 py-1 rounded-sm shadow-sm">
                  {g.badge}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-3.5 mt-3 md:mt-3.5">
            {[
              {
                src: "/images/the-grounds/gallery-athlon-bike.jpg",
                cap: "Athlon by Aldar — Cycling tracks",
                badge: "ATHLON",
              },
              {
                src: "/images/the-grounds/gallery-haven-villa.jpg",
                cap: "Haven by Aldar — Detached villas",
                badge: "HAVEN",
              },
            ].map((g) => (
              <div
                key={g.src}
                onClick={() => setLightbox({ src: g.src, cap: g.cap })}
                className="relative rounded-xl overflow-hidden cursor-zoom-in bg-[#E5E7EB] h-[195px] md:h-[230px] group"
              >
                <img
                  src={g.src}
                  alt={g.cap}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-white text-[#141517] text-[10px] font-extrabold tracking-[0.08em] uppercase px-2.5 py-1 rounded-sm shadow-sm">
                  {g.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LOCATION ================= */}
      <section className="pb-[88px] pt-6" id="location">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            LOCATION
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            Aldar Silicon Oasis — East Dubai&apos;s Growth Corridor
          </h2>
          <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
            The Grounds sits next to Aldar DSO — Dubai Silicon Oasis and Academic City.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-9 items-center">
            <div className="flex justify-center items-center py-4">
              <svg viewBox="0 0 460 400" className="w-full max-w-[440px] h-auto">
                <circle cx="220" cy="210" r="65" fill="none" stroke="#DCE6EC" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx="220" cy="210" r="105" fill="none" stroke="#DCE6EC" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx="220" cy="210" r="145" fill="none" stroke="#DCE6EC" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx="220" cy="210" r="185" fill="none" stroke="#DCE6EC" strokeWidth="1.2" strokeDasharray="4 4" />
                <text x="220" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8A99A4">5 MIN</text>
                <text x="220" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8A99A4">12 MIN</text>
                <text x="220" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8A99A4">15 MIN</text>
                <text x="220" y="20" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8A99A4">20 MIN</text>
                <line x1="220" y1="210" x2="285" y2="210" stroke="#CBD8E0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="220" y1="210" x2="265" y2="265" stroke="#CBD8E0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="220" y1="210" x2="180" y2="165" stroke="#CBD8E0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="220" y1="210" x2="275" y2="120" stroke="#CBD8E0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="220" y1="210" x2="95" y2="155" stroke="#CBD8E0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="220" y1="210" x2="95" y2="305" stroke="#CBD8E0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="220" y1="210" x2="130" y2="65" stroke="#CBD8E0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="220" y1="210" x2="235" y2="32" stroke="#CBD8E0" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="285" cy="210" r="4.5" fill="#FFFFFF" stroke="#111214" strokeWidth="2" />
                <text x="295" y="214" fontSize="11" fontWeight="700" fill="#141517">DSO</text>
                <circle cx="265" cy="265" r="4.5" fill="#FFFFFF" stroke="#111214" strokeWidth="2" />
                <text x="275" y="269" fontSize="11" fontWeight="700" fill="#141517">Academic City</text>
                <circle cx="180" cy="165" r="4.5" fill="#FFFFFF" stroke="#111214" strokeWidth="2" />
                <text x="170" y="169" textAnchor="end" fontSize="11" fontWeight="700" fill="#141517">Nad Al Sheba</text>
                <circle cx="275" cy="120" r="4.5" fill="#FFFFFF" stroke="#111214" strokeWidth="2" />
                <text x="285" y="124" fontSize="11" fontWeight="700" fill="#141517">Meydan</text>
                <circle cx="95" cy="155" r="4.5" fill="#FFFFFF" stroke="#111214" strokeWidth="2" />
                <text x="85" y="159" textAnchor="end" fontSize="11" fontWeight="700" fill="#141517">Festival City</text>
                <circle cx="95" cy="305" r="4.5" fill="#FFFFFF" stroke="#111214" strokeWidth="2" />
                <text x="85" y="309" textAnchor="end" fontSize="11" fontWeight="700" fill="#141517">Global Village</text>
                <circle cx="130" cy="65" r="4.5" fill="#FFFFFF" stroke="#111214" strokeWidth="2" />
                <text x="120" y="69" textAnchor="end" fontSize="11" fontWeight="700" fill="#141517">DXB Airport</text>
                <circle cx="235" cy="32" r="4.5" fill="#FFFFFF" stroke="#111214" strokeWidth="2" />
                <text x="245" y="36" fontSize="11" fontWeight="700" fill="#141517">Downtown Dubai</text>
                <circle cx="220" cy="210" r="32" fill="#111214" stroke="#CAA24B" strokeWidth="1.5" />
                <text x="220" y="206" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFFFFF">ALDAR</text>
                <text x="220" y="220" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#CAA24B">THE GROUNDS</text>
              </svg>
            </div>

            <div>
              <div className="border border-[#E2D9C5] rounded-xl overflow-hidden bg-white">
                {DRIVE_TIMES.map((d) => (
                  <div
                    key={d.place}
                    className="flex justify-between items-center px-5.5 py-3.5 border-b last:border-b-0 border-[#E2D9C5]"
                  >
                    <div>
                      <div className="font-display text-[14.5px] font-bold text-[#141517]">
                        {d.place}
                      </div>
                      <div className="text-[12px] text-[#6E6B62]">{d.sub}</div>
                    </div>
                    <div className="font-display text-[18px] font-extrabold text-[#111214]">
                      {d.time}{" "}
                      <span className="text-[12px] font-medium text-[#6E6B62]">
                        min
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11.5px] text-[#6E6B62] mt-3.5">
                Approximate off-peak drive times. The exact plot boundary is confirmed at launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRICE & PAYMENT ================= */}
      <section className="py-[88px] bg-[#EFE6D5]" id="pricing">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            PRICE &amp; PAYMENT
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            Off-Plan Townhouses in Dubai — The Grounds by Aldar Price (Indicative)
          </h2>
          <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
            Aldar&apos;s Dubai starting prices have risen every launch. The Grounds by Aldar payment plan is shared on WhatsApp at launch.
          </p>

          <div className="bg-white border border-[#E2D9C5] rounded-xl p-5 sm:p-7 mt-8 shadow-[0_4px_20px_rgba(17,18,20,0.06)]">
            <h3 className="text-[20px] font-extrabold mb-1 font-display">
              What Aldar charged last time, home by home
            </h3>
            <p className="text-[13px] text-[#46453F] mb-5">
              Launch prices at Athlon, Aldar’s most recent townhouse and villa release in Dubai (May 2024). Expect the new launch to be priced against these.
            </p>

            {/* Mobile 3-column table matching reference (hides PRICE / SQ FT on mobile so all 3 columns fit cleanly) */}
            <table className="md:hidden w-full border-collapse">
              <thead>
                <tr className="text-[9.5px] font-bold tracking-[0.08em] uppercase text-[#6E6B62] border-b border-[#E2D9C5]">
                  <th className="py-2.5 text-left align-bottom">HOME TYPE</th>
                  <th className="py-2.5 text-right align-bottom leading-tight">
                    SIZE
                    <br />
                    FROM
                  </th>
                  <th className="py-2.5 text-right align-bottom leading-tight">
                    LAUNCH PRICE
                    <br />
                    FROM
                  </th>
                </tr>
              </thead>
              <tbody>
                {ATHLON_LAUNCH_GROUPS.map((g) => (
                  <React.Fragment key={g.group}>
                    <tr>
                      <td
                        colSpan={3}
                        className="pt-4 pb-2 text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#CAA24B]"
                      >
                        {g.group}
                      </td>
                    </tr>
                    {g.rows.map(([type, size, , price]) => (
                      <tr
                        key={type}
                        className="border-b border-[#E2D9C5] text-[13px]"
                      >
                        <td className="py-3 pr-2 align-middle">
                          <strong className="block text-[#141517] font-display text-[13.5px] leading-snug">
                            {type}
                          </strong>
                          <button
                            type="button"
                            onClick={() =>
                              setModalProject(
                                `${type} — Price & Layout Details`
                              )
                            }
                            className="text-[10px] font-bold tracking-[0.06em] uppercase text-[#111214] underline mt-0.5 inline-block cursor-pointer"
                          >
                            GET DETAILS
                          </button>
                        </td>
                        <td className="py-3 px-1.5 text-right text-[12.5px] text-[#46453F] whitespace-nowrap align-middle">
                          {size}
                        </td>
                        <td className="py-3 pl-2 text-right font-display text-[14.5px] font-extrabold text-[#111214] whitespace-nowrap align-middle">
                          {price}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>

            {/* Desktop table */}
            <table className="hidden md:table w-full border-collapse">
              <thead>
                <tr className="text-left text-[10px] font-bold tracking-[0.08em] uppercase text-[#6E6B62] border-b border-[#E2D9C5]">
                  <th className="py-2.5">HOME TYPE</th>
                  <th className="py-2.5">SIZE FROM</th>
                  <th className="py-2.5">PRICE / SQ FT</th>
                  <th className="py-2.5 text-right">LAUNCH PRICE FROM</th>
                </tr>
              </thead>
              <tbody>
                {ATHLON_LAUNCH_GROUPS.map((g) => (
                  <React.Fragment key={g.group}>
                    <tr>
                      <td
                        colSpan={4}
                        className="text-[10.5px] font-extrabold tracking-[0.1em] uppercase text-[#CAA24B] pt-4 pb-1.5"
                      >
                        {g.group}
                      </td>
                    </tr>
                    {g.rows.map(([type, size, psf, price]) => (
                      <tr key={type} className="border-b border-[#E2D9C5] text-[14px]">
                        <td className="py-3.5">
                          <strong>{type}</strong>
                          <br />
                          <button
                            type="button"
                            onClick={() =>
                              setModalProject(`${type} — Price & Layout Details`)
                            }
                            className="text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#111214] underline mt-0.5 cursor-pointer"
                          >
                            GET DETAILS
                          </button>
                        </td>
                        <td className="py-3.5">{size}</td>
                        <td className="py-3.5">{psf}</td>
                        <td className="py-3.5 text-right font-display text-[16.5px] font-extrabold text-[#111214]">
                          {price}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
            <p className="text-[11.5px] text-[#6E6B62] mt-3.5">
              Athlon launch prices as listed in 2024. The new launch’s price list is released by Aldar on launch day.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-white border border-[#E2D9C5] rounded-xl p-7 shadow-[0_4px_20px_rgba(17,18,20,0.06)] flex flex-col">
              <h3 className="text-[20px] font-extrabold mb-3.5 font-display">
                Starting prices
              </h3>
              <table className="w-full border-collapse mb-3.5">
                <thead>
                  <tr className="text-left text-[10px] font-bold tracking-[0.08em] uppercase text-[#6E6B62] border-b border-[#E2D9C5]">
                    <th className="py-2.5">COMMUNITY</th>
                    <th className="py-2.5">LAUNCH</th>
                    <th className="py-2.5 text-right">FROM</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Haven", "3 BR townhouse", "2023", "AED 2.5M", "at launch", false],
                    ["Athlon", "Villas & townhouses", "May 2024", "AED 2.8M", "at launch", false],
                    ["The Wilds", "3 BR villa", "2025", "AED 5.5M", "at launch", false],
                    ["The Grounds", "Townhouses, starting", "2026", "AED 2.65M", "expected", true],
                  ].map(([name, sub, yr, pr, note, hl]) => (
                    <tr
                      key={String(name)}
                      className={
                        hl
                          ? "bg-[#F6F2E7] rounded-lg"
                          : "border-b border-[#E2D9C5]"
                      }
                    >
                      <td className={`py-3 ${hl ? "px-2.5" : ""}`}>
                        <strong>{name}</strong>
                        <br />
                        <span className="text-[12px] text-[#6E6B62]">{sub}</span>
                      </td>
                      <td className="py-3 text-[14px]">{yr}</td>
                      <td className={`py-3 text-right ${hl ? "px-2.5" : ""}`}>
                        <span className="font-display text-[16.5px] font-extrabold text-[#111214]">
                          {pr}
                        </span>
                        <br />
                        <span className="text-[11px] text-[#6E6B62]">{note}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-[11.5px] text-[#6E6B62] mb-5">
                Launch prices of earlier communities as reported at the time. The new launch price is pre-launch guidance.
              </p>
              <button
                type="button"
                onClick={() =>
                  setModalProject("The Grounds by Aldar — Priority Price List")
                }
                className="mt-auto w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
              >
                GET THE PRICE LIST FIRST &rarr;
              </button>
            </div>

            <div className="bg-white border border-[#E2D9C5] rounded-xl p-7 shadow-[0_4px_20px_rgba(17,18,20,0.06)] flex flex-col">
              <h3 className="text-[20px] font-extrabold mb-3.5 font-display">
                Payment plan
              </h3>
              <p className="text-[13.5px] text-[#46453F] mb-4.5">
                Aldar’s Dubai launches have used construction-linked plans with a large share paid on handover. At Athlon that meant 5% on booking, 55% during construction and 40% on handover; the largest premium villas ran a steeper 70/30. For The Grounds, we share the expected payment plan with everyone on the priority list. Aldar confirms the final plan on launch day.
              </p>

              {[
                ["Haven & Athlon townhouses, villas", "60%", "40%"],
                ["Athlon premium villas", "70%", "30%"],
                ["The Wilds", "65%", "35%"],
              ].map(([label, left, right]) => (
                <div key={label} className="mb-4">
                  <div className="flex justify-between text-[12.5px] mb-1.5">
                    <strong className="text-[#141517]">{label}</strong>
                    <span className="text-[#6E6B62]">
                      during construction / on handover
                    </span>
                  </div>
                  <div className="flex h-[26px] rounded-md overflow-hidden border border-[#D1E3EE]">
                    <div
                      className="bg-[#111214] text-white text-[11px] font-bold flex items-center pl-2.5"
                      style={{ width: left }}
                    >
                      {left}
                    </div>
                    <div className="bg-[#F6F2E7] text-[#111214] text-[11px] font-bold flex items-center justify-end pr-2.5 flex-1">
                      {right}
                    </div>
                  </div>
                </div>
              ))}

              <div className="mb-4">
                <div className="flex justify-between text-[12.5px] mb-1.5">
                  <strong className="text-[#141517]">The Grounds</strong>
                  <span className="text-[#6E6B62]">expected plan</span>
                </div>
                <div className="flex h-[26px] rounded-md overflow-hidden border border-[#E2D9C5]">
                  <div className="w-full striped-plan-bar text-[#111214] text-[11.5px] font-bold flex items-center justify-center">
                    Shared on WhatsApp
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setModalProject(
                    "The Grounds by Aldar — Expected Payment Plan"
                  )
                }
                className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
              >
                GET THE PAYMENT PLAN &rarr;
              </button>

              <div className="mt-4 bg-[#E3F1E5] rounded-lg px-4 py-3.5 flex gap-3 items-start text-[12.5px] text-[#141517]">
                <span className="text-lg">&#128196;</span>
                <div>
                  <strong className="block text-[#1F6E3D] mb-0.5">
                    UAE 10-year Golden Visa
                  </strong>
                  Property worth AED 2 million or more can qualify an owner for the Golden Visa, subject to eligibility rules.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ADD-ON 2: PAYMENT EXAMPLE IN DIRHAMS ================= */}
      <section className="py-[84px] bg-[#111214] text-white">
        <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
              PAYMENT PLAN
            </span>
            <h2 className="font-display text-[clamp(28px,3.5vw,40px)] font-extrabold leading-[1.12] text-white mb-4">
              What 5% Down Looks Like in Dirhams (Indicative)
            </h2>
            <p className="text-[15.5px] text-white/80 leading-relaxed mb-7 max-w-[460px]">
              Aldar&apos;s recent Dubai launches used 5% down on a 60/40 plan. On the indicative starting price:
            </p>
            <button
              type="button"
              onClick={() =>
                setModalProject("The Grounds by Aldar — Full Payment Schedule")
              }
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
            >
              Get the Full Payment Schedule &rarr;
            </button>
          </div>

          <div className="bg-[#1A1B1D] border border-[#CAA24B]/25 rounded-2xl p-6 sm:p-7">
            <div className="grid grid-cols-[1.5fr_1fr] rounded-xl overflow-hidden mb-5 border border-white/10">
              <div className="bg-[#CAA24B] text-[#111214] p-4 sm:p-5">
                <div className="font-display text-[28px] sm:text-[34px] font-extrabold leading-none mb-1">
                  60%
                </div>
                <div className="text-[13px] font-bold">During construction</div>
                <div className="text-[11.5px] text-[#111214]/80 mt-0.5">
                  Includes your 5% down payment
                </div>
              </div>
              <div className="bg-[#23252A] text-white p-4 sm:p-5">
                <div className="font-display text-[28px] sm:text-[34px] font-extrabold leading-none mb-1">
                  40%
                </div>
                <div className="text-[13px] font-bold">On handover</div>
                <div className="text-[11.5px] text-white/70 mt-0.5">
                  The balance when your home is ready
                </div>
              </div>
            </div>

            <div className="text-[13px] font-semibold text-white/90 mb-3.5">
              Example: 3-bedroom townhouse at AED 2.65M
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-4 mb-4">
              <div>
                <div className="font-display text-[19px] font-extrabold text-[#CAA24B]">
                  AED 132,500
                </div>
                <div className="text-[12px] text-white/75 mt-0.5">
                  5% down payment
                </div>
              </div>
              <div>
                <div className="font-display text-[19px] font-extrabold text-white">
                  AED 1,590,000
                </div>
                <div className="text-[12px] text-white/75 mt-0.5">
                  60% during construction (including down payment)
                </div>
              </div>
              <div>
                <div className="font-display text-[19px] font-extrabold text-white">
                  AED 1,060,000
                </div>
                <div className="text-[12px] text-white/75 mt-0.5">
                  40% on handover
                </div>
              </div>
            </div>

            <p className="text-[11.5px] text-white/55 leading-relaxed">
              Illustration only, based on Aldar&apos;s recent launch structure. Excludes DLD 4% and other fees. Confirmed at launch.
            </p>
          </div>
        </div>
      </section>

      {/* ================= HOW IT COMPARES ================= */}
      <section className="py-[88px]">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            HOW IT COMPARES
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            Aldar against the other
            <br />
            big villa launches
          </h2>
          <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
            Buyers looking at Aldar’s next community are usually also weighing these townhouse and villa communities on Dubai’s inland corridor. Here is how they line up.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-7 mt-8 items-start">
            <div className="bg-white border border-[#E2D9C5] rounded-xl p-5 sm:p-5.5">
              <div className="md:hidden divide-y divide-[#E2D9C5]">
                {COMPARISON_ROWS.map((r) => (
                  <div
                    key={r.community}
                    className={`py-3.5 ${
                      r.highlight
                        ? "bg-[#F6F2E7] px-3 rounded-lg border-l-[3px] border-l-[#CAA24B]"
                        : ""
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <div>
                        <strong className="text-[15px] text-[#141517]">
                          {r.community}
                        </strong>{" "}
                        <span className="text-[11.5px] text-[#6E6B62]">
                          ({r.location})
                        </span>
                      </div>
                      <span className="font-display text-[15.5px] font-extrabold text-[#111214] shrink-0">
                        {r.from}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px] text-[#46453F]">
                      <span>
                        {r.developer} &middot; {r.homes}
                      </span>
                      <span className="text-[#6E6B62]">
                        Handover: {r.handover}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <table className="hidden md:table w-full border-collapse">
                <thead>
                  <tr className="text-left text-[10px] font-bold tracking-[0.08em] uppercase text-[#6E6B62] border-b border-[#E2D9C5]">
                    <th className="py-2.5">COMMUNITY</th>
                    <th className="py-2.5">DEVELOPER</th>
                    <th className="py-2.5">HOMES</th>
                    <th className="py-2.5">FROM</th>
                    <th className="py-2.5 text-right">HANDOVER</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((r) => (
                    <tr
                      key={r.community}
                      className={
                        r.highlight
                          ? "bg-[#F6F2E7] border-l-[3px] border-l-[#CAA24B]"
                          : "border-b border-[#E2D9C5]"
                      }
                    >
                      <td className={`py-3.5 ${r.highlight ? "pl-2.5" : ""}`}>
                        <strong>{r.community}</strong>
                        <br />
                        <span className="text-[11.5px] text-[#6E6B62]">
                          {r.location}
                        </span>
                      </td>
                      <td className="py-3.5 text-[14px]">{r.developer}</td>
                      <td className="py-3.5 text-[14px]">{r.homes}</td>
                      <td className="py-3.5">
                        <span className="font-display text-[16.5px] font-extrabold text-[#111214]">
                          {r.from}
                        </span>
                        {r.note ? (
                          <>
                            <br />
                            <span className="text-[11px] text-[#6E6B62]">
                              {r.note}
                            </span>
                          </>
                        ) : null}
                      </td>
                      <td className="py-3.5 text-right text-[14px]">
                        {r.handover}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-[11.5px] text-[#6E6B62] mt-3.5">
                Entry prices are launch or current asking guidance for townhouses and villas only, as reported by market sources in 2026, and may have changed. Handover dates are developer guidance.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {[
                [
                  "Lowest villa-community entry",
                  "The Grounds starts from about AED 2.65M for townhouses. Villa-only rivals start well above AED 5M.",
                ],
                [
                  "A track record to check",
                  "Athlon has a live resale market with 1,000+ villa deals in a year, so you can see how Aldar homes trade.",
                ],
                [
                  "Townhouse and villa in one place",
                  "Start with a townhouse or step up to a villa within the same community and clubhouses.",
                ],
              ].map(([t, d]) => (
                <div
                  key={t}
                  className="border border-[#E2D9C5] rounded-xl p-4.5 bg-white"
                >
                  <h4 className="text-[15px] font-extrabold text-[#111214] mb-1 font-display">
                    {t}
                  </h4>
                  <p className="text-[13px] text-[#46453F]">{d}</p>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setModalProject(
                    "The Grounds by Aldar — Full Community Comparison"
                  )
                }
                className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
              >
                GET A FULL COMPARISON &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PARTNER EXPERTISE ================= */}
      <section className="pb-[88px] pt-6">
        <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
              FS ADVISORY EXPERTISE
            </span>
            <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
              Your partner for Aldar
              <br />
              launches in Dubai
            </h2>
            <p className="text-[16px] text-[#46453F] max-w-[620px] leading-relaxed">
              FS Real Estate Advisory works with Aldar and leading developers across the UAE. We help you pick the right home on launch day and stay with you through handover, visa and rental.
            </p>

            <div className="grid grid-cols-2 border border-[#E2D9C5] rounded-xl overflow-hidden mt-7 bg-white">
              {[
                ["400+", "Projects"],
                ["150+", "Developers"],
                ["1,700+", "Customers"],
                ["AED 2.3B", "Property sold"],
              ].map(([num, label], idx) => (
                <div
                  key={label}
                  className={`p-4 sm:p-6 ${idx % 2 === 0 ? "border-r border-[#E2D9C5]" : ""} ${
                    idx < 2 ? "border-b border-[#E2D9C5]" : ""
                  }`}
                >
                  <strong className="block font-display text-[24px] sm:text-[32px] whitespace-nowrap font-extrabold text-[#111214] mb-1">
                    {num}
                  </strong>
                  <span className="text-[12.5px] text-[#6E6B62]">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[20px] font-extrabold mb-4.5 font-display">
              How the priority list works
            </h3>
            <ul>
              {[
                [
                  "1",
                  "Join the priority list",
                  "Free and no obligation. Share your name, number and the home type you want.",
                ],
                [
                  "2",
                  "Get the details first",
                  "We send the brochure, price list and floor plans on WhatsApp the moment Aldar releases them.",
                ],
                [
                  "3",
                  "Get your documents ready",
                  "Your FS Advisory specialist tells you on WhatsApp which documents and booking amount you need, so you are ready before launch day.",
                ],
                [
                  "4",
                  "Book on launch day",
                  "We help you pick your home and submit your booking early, before Phase 1 sells out.",
                ],
              ].map(([n, t, d]) => (
                <li
                  key={n}
                  className="flex gap-4 py-4 border-b last:border-b-0 border-[#E2D9C5]"
                >
                  <span className="w-8 h-8 rounded-lg border border-[#CBBFA6] flex items-center justify-center font-display text-[13px] font-extrabold text-[#CAA24B] shrink-0">
                    {n}
                  </span>
                  <div>
                    <h4 className="text-[15px] font-extrabold mb-0.5 font-display">
                      {t}
                    </h4>
                    <p className="text-[13.5px] text-[#46453F]">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= LAUNCH UPDATE ================= */}
      <section className="pb-[88px] pt-6">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            FS ADVISORY LAUNCH DESK
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            Launch update from FS Advisory
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_0.72fr] gap-6 mt-7">
            <div className="border border-[#E2D9C5] border-l-4 border-l-[#CAA24B] rounded-xl p-8 bg-white">
              <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-2">
                LAUNCH INSIGHT &middot; NOVEMBER 2026
              </span>
              <h3 className="text-[22px] font-extrabold mb-3.5 font-display">
                The Grounds by Aldar: what buyers should know before launch
              </h3>
              <p className="text-[14.5px] text-[#46453F] mb-3.5 leading-relaxed">
                Aldar has named its biggest townhouse and villa community in Dubai The Grounds, built with Dubai Holding around wellness and outdoor living. Launch is expected in early December 2026. It follows Haven, Athlon and The Wilds, which all sold out their first phases.
              </p>
              <p className="text-[14.5px] text-[#46453F] mb-3.5 leading-relaxed">
                The community sits next to Dubai Silicon Oasis (DSO), near the planned Dubai Metro Blue Line (Dubai Silicon Oasis station, expected 2029). Five home types are confirmed: 3 BR middle and 4 BR corner townhouses, 3 BR and 4 BR independent villas, and 4 BR semi-detached villas.
              </p>
              <p className="text-[14.5px] text-[#46453F] mb-5 leading-relaxed">
                <strong className="text-[#111214]">Our advice:</strong> Phase 1 usually carries the lowest entry price of any phase. Join the priority list so you get the brochure, price list and plot map the day Aldar releases them, and are ready to book early.
              </p>
              <button
                type="button"
                onClick={() =>
                  setModalProject("The Grounds by Aldar — Launch Updates")
                }
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
              >
                GET LAUNCH UPDATES &rarr;
              </button>
            </div>

            <div className="grid grid-cols-2 border border-[#E2D9C5] rounded-xl bg-[#EFE6D5] overflow-hidden">
              {[
                ["Early Dec 2026", "Expected launch"],
                ["4th Dubai project", "After Haven, Athlon and The Wilds"],
                ["Dubai Holding", "Aldar’s partner on the project"],
                ["Metro Blue Line", "DSO station expected 2029"],
              ].map(([t, s], idx) => (
                <div
                  key={t}
                  className={`p-6 flex flex-col justify-center ${
                    idx % 2 === 0 ? "border-r border-[#E2D9C5]" : ""
                  } ${idx < 2 ? "border-b border-[#E2D9C5]" : ""}`}
                >
                  <strong className="font-display text-[16.5px] font-extrabold text-[#111214] mb-1">
                    {t}
                  </strong>
                  <span className="text-[12.5px] text-[#6E6B62]">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= ADD-ON 3: DOCUMENTS TOGGLE ================= */}
      <section className="py-[76px] bg-[#111214] text-white" id="documents">
        <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
              REQUEST A DOCUMENT
            </span>
            <h2 className="font-display text-[clamp(28px,3.5vw,40px)] font-extrabold leading-[1.12] text-white mb-4">
              Get the Documents First — You Choose
            </h2>
            <p className="text-[15.5px] text-white/80 leading-relaxed mb-6 max-w-[460px]">
              Pick the document you want first and enter your WhatsApp number below.
            </p>
            <div
              className="flex flex-wrap gap-2.5"
              role="group"
              aria-label="Select document type"
            >
              {(["Brochure", "Floor Plans", "Master Plan"] as const).map(
                (choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setDocChoice(choice)}
                    className={`px-5 py-2.5 rounded-lg border text-[13px] font-bold transition-all cursor-pointer ${
                      docChoice === choice
                        ? "bg-[#CAA24B] border-[#CAA24B] text-[#111214]"
                        : "bg-[#1A1B1D] border-white/20 text-white hover:border-[#CAA24B]"
                    }`}
                  >
                    {choice}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="bg-white text-[#141517] rounded-2xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#CAA24B] mb-1">
              SELECTED: {docChoice.toUpperCase()}
            </div>
            <h3 className="font-display text-[20px] font-extrabold text-[#141517] mb-4">
              Send {docChoice} on WhatsApp
            </h3>

            <form onSubmit={handleDocSubmit} noValidate>
              <div className="mb-3">
                <input
                  type="text"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-3.5 py-3 border-[1.5px] border-[#E2D9C5] rounded-[10px] text-[14px] text-[#141517] outline-none focus:border-[#CAA24B]"
                />
              </div>
              <div className="mb-3">
                <PhoneInputWithCountry
                  country={docCountry}
                  onCountryChange={setDocCountry}
                  phone={docPhone}
                  onPhoneChange={setDocPhone}
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  value={docEmail}
                  onChange={(e) => setDocEmail(e.target.value)}
                  placeholder="Email Address (optional)"
                  className="w-full px-3.5 py-3 border-[1.5px] border-[#E2D9C5] rounded-[10px] text-[14px] text-[#141517] outline-none focus:border-[#CAA24B]"
                />
              </div>
              <button
                type="submit"
                disabled={docSubmitting}
                className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
              >
                {docSubmitting ? "Sending..." : "Send It to Me →"}
              </button>
              {docMsg && (
                <div
                  className={`text-[12.5px] mt-2 font-medium ${
                    docMsg.type === "error"
                      ? "text-red-600"
                      : "text-[#1F6E3D]"
                  }`}
                >
                  {docMsg.text}
                </div>
              )}
            </form>

            <p className="text-[11.5px] text-[#6E6B62] mt-3 text-center">
              Faraz sends it on WhatsApp within minutes, 9am–9pm GST.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="pb-[88px] pt-16" id="faq">
        <div className="max-w-[1240px] mx-auto px-6">
          <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
            FAQ
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-[#141517] mb-4">
            Questions buyers ask us
          </h2>

          <div className="mt-8 max-w-[820px]">
            {FAQS.map((item, idx) => {
              const isOpen = !!openFaq[idx];
              return (
                <div key={item.q} className="border-b border-[#E2D9C5]">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="w-full flex justify-between items-center gap-4 py-5 text-left font-display text-[15.5px] font-bold text-[#141517] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`text-[20px] text-[#CAA24B] font-medium transition-transform shrink-0 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-[14.5px] text-[#46453F] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= EARLY ACCESS BOTTOM CTA ================= */}
      <section
        className="relative bg-[#111214] text-white py-[88px] pb-[96px] overflow-hidden"
        id="register"
      >
        <svg
          className="absolute left-0 right-0 bottom-0 h-[110px] opacity-15 pointer-events-none w-full"
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
        >
          <path
            fill="#FFFFFF"
            d="M0,110 L0,85 L40,85 L40,60 L70,60 L70,85 L100,85 L100,40 L125,40 L125,85 L180,85 L180,50 L215,50 L215,85 L270,85 L270,30 L295,15 L320,30 L320,85 L390,85 L390,55 L440,55 L440,85 L520,85 L520,20 L535,5 L550,20 L550,85 L620,85 L620,65 L680,65 L680,85 L750,85 L750,42 L790,42 L790,85 L860,85 L860,55 L920,55 L920,85 L1000,85 L1000,25 L1035,25 L1035,85 L1120,85 L1120,48 L1165,48 L1165,85 L1250,85 L1250,35 L1285,35 L1285,85 L1360,85 L1360,60 L1410,60 L1410,85 L1440,85 L1440,110 Z"
          />
        </svg>

        <div className="relative z-10 max-w-[1240px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[#CAA24B] mb-3">
              EARLY ACCESS
            </span>
            <h2 className="font-display text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12] text-white mb-4">
              Join The Grounds
              <br />
              priority list before
              <br />
              Aldar opens bookings
            </h2>
            <p className="text-[16px] text-white/85 max-w-[620px] leading-relaxed">
              Registration is free and doesn’t commit you to anything. You get the launch details first, on WhatsApp, from an FS Advisory specialist.
            </p>

            <ul className="mt-7 flex flex-col gap-3 text-[14px] text-white/90">
              <li className="flex items-center gap-3">
                <span>&#128222;</span>
                <strong>+971 52 447 4422</strong>
                <span className="opacity-75">
                  WhatsApp us, 9am to 9pm Dubai time
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span>&#9993;</span>
                <strong>info@fsadvisory.ae</strong>
              </li>
              <li className="flex items-center gap-3">
                <span>&#128205;</span>
                <span>Dubai, United Arab Emirates</span>
              </li>
            </ul>
          </div>

          <PriorityQuizCard
            title="Join the priority list"
            subtitle="3 quick questions, about 20 seconds. We reply within 15 minutes in working hours."
            projectLabel="The Grounds by Aldar (Bottom Form)"
          />
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#0A0B0F] text-white/80 pt-16 pb-24 md:pb-10 border-t border-[#977B3D]">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr] gap-10 pb-11 border-b border-white/15">
            <div>
              <p className="text-[14px] text-white/70 mb-4 max-w-[340px]">
                Stay informed about upcoming new launches! Subscribe to our Newsletter and WhatsApp Broadcast for the latest updates.
              </p>
              <form
                onSubmit={handleFooterSubscribe}
                className="relative flex items-center bg-[#1A1B1D] border border-[#CAA24B]/25 rounded-full p-1 max-w-[440px] mb-2"
              >
                <PhoneInputWithCountry
                  variant="footer"
                  country={footerCountry}
                  onCountryChange={setFooterCountry}
                  phone={footerPhone}
                  onPhoneChange={setFooterPhone}
                />
                <button
                  type="submit"
                  className="bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[11px] font-bold tracking-[0.08em] uppercase px-4 sm:px-5 py-2.5 rounded-full cursor-pointer shrink-0 whitespace-nowrap"
                >
                  SUBSCRIBE &rarr;
                </button>
              </form>
              {footerMsg && (
                <div
                  className={`text-[12.5px] font-medium ${
                    footerMsg.type === "error"
                      ? "text-red-400"
                      : "text-[#34D399]"
                  }`}
                >
                  {footerMsg.text}
                </div>
              )}

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.facebook.com/fsrealestateadvisory"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="FS Real Estate Advisory on Facebook"
                  className="w-9 h-9 rounded-full bg-[#1A1B1D] border border-[#CAA24B]/30 text-white/85 hover:bg-[#CAA24B] hover:text-[#111214] flex items-center justify-center transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/fsrealestateadvisoryuae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="FS Real Estate Advisory on Instagram"
                  className="w-9 h-9 rounded-full bg-[#1A1B1D] border border-[#CAA24B]/30 text-white/85 hover:bg-[#CAA24B] hover:text-[#111214] flex items-center justify-center transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/fsrealestateadvisory/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="FS Real Estate Advisory on LinkedIn"
                  className="w-9 h-9 rounded-full bg-[#1A1B1D] border border-[#CAA24B]/30 text-white/85 hover:bg-[#CAA24B] hover:text-[#111214] flex items-center justify-center transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[13.5px] font-extrabold mb-3.5 text-[#CAA24B] font-display">
                Useful links
              </h4>
              <ul className="flex flex-col gap-2.5 text-[13.5px]">
                <li><a href="#top" className="hover:text-[#CAA24B]">Home</a></li>
                <li><a href="#sellouts" className="hover:text-[#CAA24B]">Aldar Sell-Outs</a></li>
                <li><a href="#project" className="hover:text-[#CAA24B]">The Project</a></li>
                <li><a href="#homes" className="hover:text-[#CAA24B]">Homes</a></li>
                <li><a href="#floorplans" className="hover:text-[#CAA24B]">Floor Plans</a></li>
                <li><a href="#faq" className="hover:text-[#CAA24B]">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[13.5px] font-extrabold mb-3.5 text-[#CAA24B] font-display">
                Other links
              </h4>
              <ul className="flex flex-col gap-2.5 text-[13.5px]">
                <li><a href="#register" className="hover:text-[#CAA24B]">Priority List</a></li>
                <li><a href="#location" className="hover:text-[#CAA24B]">Location</a></li>
                <li><a href="#pricing" className="hover:text-[#CAA24B]">Pricing</a></li>
                <li><Link href="/privacy-policy" className="hover:text-[#CAA24B]">Privacy Policy</Link></li>
                <li><Link href="/terms-conditions" className="hover:text-[#CAA24B]">Terms &amp; Conditions</Link></li>
                <li><Link href="/cookies" className="hover:text-[#CAA24B]">Cookies Policy</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[13.5px] font-extrabold mb-3.5 text-[#CAA24B] font-display">
                Contact
              </h4>
              <ul className="flex flex-col gap-2.5 text-[13.5px]">
                <li>Dubai, United Arab Emirates</li>
                <li>
                  <a href="tel:+971524474422" className="hover:text-[#CAA24B]">
                    +971 52 447 4422
                  </a>
                </li>
                <li>
                  <a href="mailto:info@fsadvisory.ae" className="hover:text-[#CAA24B]">
                    info@fsadvisory.ae
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 gap-6">
            <a href="#top" aria-label="FS Real Estate Advisory">
              <img
                src="/images/Logo-light.png"
                alt="FS Real Estate Advisory"
                className="h-14 w-auto object-contain"
              />
            </a>

            <div className="flex flex-col md:items-end gap-2 text-[13px] text-white/65">
              <div>&copy; 2026 FS Real Estate Advisory. All Rights Reserved.</div>
              <div className="flex flex-wrap items-center gap-3 text-[12px]">
                <Link href="/privacy-policy" className="hover:text-[#CAA24B]">
                  Privacy Policy
                </Link>
                <span className="text-white/25">&bull;</span>
                <Link href="/terms-conditions" className="hover:text-[#CAA24B]">
                  Terms &amp; Conditions
                </Link>
                <span className="text-white/25">&bull;</span>
                <Link href="/cookies" className="hover:text-[#CAA24B]">
                  Cookies Policy
                </Link>
              </div>
            </div>
          </div>

          <p className="text-[11.5px] text-white/55 leading-relaxed">
            This page is published by FS Real Estate Advisory, a Dubai real estate brokerage, to collect interest in an upcoming Aldar Properties community. It is not the developer’s official website. Project name, prices, payment plan, unit mix, sizes, amenities and handover are pre-launch information and may change; Aldar’s official launch documents prevail. Images are illustrative.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp (desktop & above sticky bar on mobile) */}
      <a
        href="https://wa.me/971524474422?text=Hello%2C%20I%20would%20like%20to%20join%20the%20priority%20list%20for%20The%20Grounds%20by%20Aldar."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5.5 bottom-20 md:bottom-5.5 z-40 w-[54px] h-[54px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:scale-105 transition-transform"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.055-.99-.028-.231-.055-.534-.146-.928-.314-1.63-.7-2.688-2.351-2.769-2.461-.081-.11-.662-.88-.662-1.677 0-.796.417-1.189.566-1.353.149-.164.325-.205.433-.205.109 0 .217.001.312.006.101.005.236-.039.369.28.136.326.463 1.13.504 1.213.041.082.068.178.013.288-.054.109-.081.177-.162.272-.081.096-.171.215-.245.288-.081.082-.167.172-.072.336.095.163.424.7.912 1.134.627.558 1.156.731 1.32.813.164.082.26.068.356-.041.095-.11.408-.476.517-.639.109-.164.218-.137.368-.082.149.055.951.448 1.115.53.164.082.273.123.313.191.04.068.04.396-.104.801z" />
        </svg>
      </a>

      {/* Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2D9C5] px-4 py-2.5 flex items-center gap-2.5 shadow-[0_-8px_24px_rgba(17,18,20,0.12)]">
        <a
          href="https://wa.me/971524474422?text=Hello%2C%20I%20would%20like%20to%20join%20the%20priority%20list%20for%20The%20Grounds%20by%20Aldar."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#25D366] text-white text-[11.5px] font-bold tracking-[0.06em] uppercase"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.055-.99-.028-.231-.055-.534-.146-.928-.314-1.63-.7-2.688-2.351-2.769-2.461-.081-.11-.662-.88-.662-1.677 0-.796.417-1.189.566-1.353.149-.164.325-.205.433-.205.109 0 .217.001.312.006.101.005.236-.039.369.28.136.326.463 1.13.504 1.213.041.082.068.178.013.288-.054.109-.081.177-.162.272-.081.096-.171.215-.245.288-.081.082-.167.172-.072.336.095.163.424.7.912 1.134.627.558 1.156.731 1.32.813.164.082.26.068.356-.041.095-.11.408-.476.517-.639.109-.164.218-.137.368-.082.149.055.951.448 1.115.53.164.082.273.123.313.191.04.068.04.396-.104.801z" />
          </svg>
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() =>
            setModalProject("The Grounds by Aldar — Priority List")
          }
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-[#111214] text-white text-[11.5px] font-bold tracking-[0.06em] uppercase cursor-pointer"
        >
          <span>Priority List &rarr;</span>
        </button>
      </div>

      {/* Lead Modal */}
      {modalProject && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalProject(null);
          }}
          className="fixed inset-0 z-50 bg-[#011927]/75 backdrop-blur-sm flex items-center justify-center p-5"
        >
          <div className="relative w-full max-w-[460px] bg-white rounded-2xl p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setModalProject(null)}
              className="absolute top-3.5 right-4 text-[26px] text-[#6E6B62] leading-none cursor-pointer"
              aria-label="Close"
            >
              &times;
            </button>
            <h3 className="text-[22px] font-extrabold text-[#141517] mb-1.5 font-display">
              {modalProject}
            </h3>
            <p className="text-[13.5px] text-[#46453F] mb-4">
              Register now to receive the brochure, floor plans and Phase 1 priority list details on WhatsApp.
            </p>
            <form onSubmit={handleModalSubmit} noValidate>
              <div className="mb-3">
                <input
                  type="text"
                  value={modalName}
                  onChange={(e) => setModalName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-3.5 py-3 border-[1.5px] border-[#E2D9C5] rounded-[10px] text-[14px] text-[#141517] outline-none focus:border-[#CAA24B]"
                />
              </div>
              <div className="mb-3">
                <PhoneInputWithCountry
                  country={modalCountry}
                  onCountryChange={setModalCountry}
                  phone={modalPhone}
                  onPhoneChange={setModalPhone}
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  value={modalEmail}
                  onChange={(e) => setModalEmail(e.target.value)}
                  placeholder="Email Address (optional)"
                  className="w-full px-3.5 py-3 border-[1.5px] border-[#E2D9C5] rounded-[10px] text-[14px] text-[#141517] outline-none focus:border-[#CAA24B]"
                />
              </div>
              <button
                type="submit"
                disabled={modalSubmitting}
                className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
              >
                {modalSubmitting ? "Submitting..." : "JOIN THE PRIORITY LIST →"}
              </button>
              {modalMsg && (
                <div
                  className={`text-[12.5px] mt-2 font-medium ${
                    modalMsg.type === "error"
                      ? "text-red-600"
                      : "text-[#1F6E3D]"
                  }`}
                >
                  {modalMsg.text}
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Image Zoom Lightbox */}
      {lightbox && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
          className="fixed inset-0 z-50 bg-[#011927]/80 backdrop-blur-sm flex items-center justify-center p-5"
        >
          <div className="relative max-w-[960px] w-full bg-[#081C28] rounded-xl overflow-hidden p-3">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-2.5 right-4 text-[28px] text-white leading-none cursor-pointer"
              aria-label="Close"
            >
              &times;
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.cap}
              className="w-full max-h-[82vh] object-contain rounded-lg"
            />
            <div className="text-white text-[13px] pt-2.5 pb-1 text-center">
              {lightbox.cap}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
