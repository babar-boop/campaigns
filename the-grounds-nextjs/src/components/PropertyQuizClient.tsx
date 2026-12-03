"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import PhoneInputWithCountry from "@/components/PhoneInputWithCountry";
import { dispatchLeadWebhooks } from "@/components/PriorityQuizCard";
import { validatePhoneForCountry, type CountryCode } from "@/lib/phoneUtils";

const QUIZ_QUESTIONS = [
  {
    id: 1,
    title: "What type of property are you buying?",
    subtitle:
      "Zero commission. Developer-direct prices. Your search starts here.",
    options: [
      { id: "apartment", label: "Apartment", emoji: "🏢" },
      { id: "villa", label: "Villa", emoji: "🏡" },
      { id: "townhouse", label: "Townhouse", emoji: "🏘️" },
      { id: "not_sure", label: "Not sure, advise me", emoji: "💡" },
    ],
  },
  {
    id: 2,
    title: "Which part of Dubai do you prefer?",
    subtitle:
      "The right area does the heavy lifting — location drives your return.",
    options: [
      { id: "downtown", label: "Downtown Dubai", emoji: "🏙️" },
      { id: "marina_jbr", label: "Dubai Marina & JBR", emoji: "🌊" },
      { id: "palm", label: "Palm Jumeirah", emoji: "🌴" },
      { id: "hills", label: "Dubai Hills Estate", emoji: "⛳" },
      { id: "business_bay", label: "Business Bay", emoji: "💼" },
      { id: "jvc", label: "JVC (Jumeirah Village Circle)", emoji: "🏠" },
      { id: "creek", label: "Dubai Creek Harbour", emoji: "🌆" },
      { id: "mbr_city", label: "MBR City", emoji: "🌇" },
      { id: "ranches", label: "Arabian Ranches", emoji: "🐎" },
      { id: "best_value", label: "Best value — advise me", emoji: "✨" },
    ],
  },
  {
    id: 3,
    title: "What's your budget?",
    subtitle:
      "There's a strong option at every budget — from AED 950K (~USD 258K).",
    options: [
      { id: "b1", label: "AED 950K – 1.5M (~USD 258K – 408K)", emoji: "💰" },
      { id: "b2", label: "AED 1.5M – 2.5M (~USD 408K – 680K)", emoji: "💰" },
      { id: "b3", label: "AED 2.5M – 4M (~USD 680K – 1.09M)", emoji: "💰" },
      { id: "b4", label: "AED 4M – 5M (~USD 1.09M – 1.36M)", emoji: "💎" },
      { id: "b5", label: "AED 5M – 10M (~USD 1.36M – 2.72M)", emoji: "💎" },
      { id: "b6", label: "AED 10M – 15M (~USD 2.72M – 4.08M)", emoji: "👑" },
      { id: "b7", label: "AED 15M+ (~USD 4.08M+)", emoji: "👑" },
      { id: "b8", label: "Not sure yet", emoji: "🧭" },
    ],
  },
  {
    id: 4,
    title: "What's the property for?",
    subtitle:
      "A home, an investment, or both — Dubai rewards all three.",
    options: [
      { id: "p1", label: "A home to live in", emoji: "🏠" },
      { id: "p2", label: "Investment — rental returns", emoji: "📈" },
      { id: "p3", label: "Golden Visa & residency", emoji: "🛂" },
      { id: "p4", label: "A mix of these", emoji: "🎯" },
    ],
  },
  {
    id: 5,
    title: "When are you looking to buy?",
    subtitle:
      "Early movers get first pick of the best units and payment plans.",
    options: [
      { id: "t1", label: "I'm ready now", emoji: "🚀" },
      { id: "t2", label: "In 1–3 months", emoji: "📅" },
      { id: "t3", label: "In 3–6 months", emoji: "🗓️" },
      { id: "t4", label: "Just exploring", emoji: "🔍" },
    ],
  },
  {
    id: 6,
    title: "How would you prefer to pay?",
    subtitle:
      "Cash, mortgage or developer plan — there's a flexible route to your keys.",
    options: [
      { id: "pay1", label: "Cash", emoji: "💵" },
      { id: "pay2", label: "Mortgage", emoji: "🏦" },
      { id: "pay3", label: "Developer payment plan", emoji: "📉" },
      { id: "pay4", label: "Not sure — advise me", emoji: "🤔" },
    ],
  },
];

export default function PropertyQuizClient() {
  const router = useRouter();
  const [step, setStep] = useState(0); // 0..5 questions, 6 lead form
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [contactOpen, setContactOpen] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState<CountryCode>("AE");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const progressPercent =
    step < totalQuestions ? ((step + 1) / totalQuestions) * 100 : 100;

  function handleOptionSelect(qId: number, label: string) {
    setAnswers((prev) => ({ ...prev, [qId]: label }));
    setTimeout(() => {
      setStep((s) => s + 1);
    }, 160);
  }

  function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    const phoneCheck = validatePhoneForCountry(phone, country);
    if (!phoneCheck.valid) {
      setErrorMsg(phoneCheck.error || "Please enter a valid WhatsApp / mobile number.");
      return;
    }

    setSubmitting(true);

    dispatchLeadWebhooks({
      name: fullName.trim(),
      phone: phoneCheck.e164,
      email: email.trim(),
      project: "Dubai Property Finder (Main Quiz)",
      unit_type: answers[1] || "Residential",
      budget: answers[3] || "Not specified",
      purpose: answers[4] || "Investment",
      form_name: "Main Property Quiz",
      extra_requirements: [
        `Preferred Area: ${answers[2] || "Dubai"}`,
        `Timeline: ${answers[5] || "Immediate"}`,
        `Payment Method: ${answers[6] || "Flexible"}`,
      ],
      source_url: typeof window !== "undefined" ? window.location.href : "",
    });

    try {
      const w = window as unknown as {
        fbq?: (a: string, b: string) => void;
      };
      if (typeof w.fbq === "function") w.fbq("track", "Lead");
    } catch {}

    setTimeout(() => {
      router.push("/thank-you");
    }, 650);
  }

  const currentQuestion = QUIZ_QUESTIONS[step];

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between antialiased bg-[#F8F6F0] text-[#2D2A26]"
    >
      {/* Background with Dubai image + Gold Gradient */}
      <div
        className="fixed inset-0 z-0 opacity-75 pointer-events-none bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.25) 25%, rgba(255,255,255,0) 50%),
          linear-gradient(to top, #BFA16A 0%, rgba(191,161,106,0.79) 20%, rgba(191,161,106,0.45) 40%, rgba(191,161,106,0.21) 60%, rgba(191,161,106,0.06) 80%, rgba(191,161,106,0) 100%),
          url('/background.png')`,
        }}
      />

      {/* HEADER */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5 flex items-center justify-between z-20 shrink-0 relative">
        <a href="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="FS Real Estate Advisory Logo"
            className="h-9 w-auto object-contain"
          />
        </a>
        <button
          type="button"
          onClick={() => setContactOpen(true)}
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-gray-800 bg-white hover:bg-gray-50 border border-gray-300 rounded-md shadow-sm transition-all cursor-pointer"
        >
          <span className="w-5 h-5 rounded-full border border-gray-800 flex items-center justify-center">
            <svg width="10" height="10" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
          </span>
          <span className="tracking-wide uppercase">Contact</span>
        </button>
      </header>

      {/* MAIN */}
      <main className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-10 flex flex-col items-center flex-1 justify-center relative z-10">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border mb-2 sm:mb-3 text-[11px] sm:text-xs font-semibold uppercase tracking-wide"
          style={{
            borderColor: "rgba(154,123,57,0.5)",
            background: "rgba(197,160,89,0.3)",
            backdropFilter: "blur(8px)",
            color: "#2D2A26",
          }}
        >
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          <span>Property In Dubai</span>
        </div>

        {/* Headline */}
        <h1
          className="text-xl sm:text-4xl md:text-5xl font-bold text-center leading-tight mb-4 sm:mb-6 tracking-tight max-w-3xl text-[#23201D]"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Property in Dubai matched to
          <br className="hidden sm:inline" /> you in 30 seconds
        </h1>

        {/* QUIZ CARD */}
        <div
          className="w-full bg-white overflow-hidden rounded-[1.25rem]"
          style={{
            boxShadow: "0 25px 50px -12px rgba(120,80,20,0.15)",
            border: "1px solid rgba(251,191,36,0.2)",
          }}
        >
          {/* Gold Banner */}
          <div
            className="px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between"
            style={{
              background:
                "linear-gradient(90deg, #BFA16A 0%, #B2945D 50%, #A3854C 100%)",
            }}
          >
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                Dubai Property Finder
              </h2>
              <p className="text-[11px] sm:text-xs font-medium mt-0.5 text-[#FFF1C6]/90">
                Free shortlist + current price list
              </p>
            </div>
            <div className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider border border-white/40 bg-white/10 text-white whitespace-nowrap">
              TAKES ~30S
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-[#BFA16A]/20">
            <div
              className="bg-[#BFA16A] h-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Card Body */}
          <div className="p-4 sm:p-7">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="flex items-center gap-1.5 text-xs font-bold mb-3 uppercase tracking-wide text-[#BFA16A] cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                <span>Previous Question</span>
              </button>
            )}

            {step < totalQuestions && currentQuestion ? (
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#BFA16A] mb-1">
                  Question {step + 1} of {totalQuestions}
                </div>
                <h3
                  className="text-lg sm:text-2xl font-bold text-[#23201D] mb-1"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {currentQuestion.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280] mb-5">
                  {currentQuestion.subtitle}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = answers[currentQuestion.id] === opt.label;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          handleOptionSelect(currentQuestion.id, opt.label)
                        }
                        className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border-[1.5px] text-left transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#BFA16A] border-[#BFA16A] text-white shadow-[0_6px_18px_rgba(191,161,106,0.35)]"
                            : "bg-white border-[#E6E1D6] text-[#4A463F] hover:border-[#BFA16A] hover:shadow-[0_4px_14px_rgba(191,161,106,0.18)]"
                        }`}
                      >
                        <span className="text-lg shrink-0">{opt.emoji}</span>
                        <span className="text-sm font-semibold">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 text-center text-xs font-medium text-[#9CA3AF]">
                  Tap an option to continue
                </div>
              </div>
            ) : (
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#BFA16A] mb-1">
                  FINAL STEP &middot; YOUR SHORTLIST IS READY
                </div>
                <h3
                  className="text-lg sm:text-2xl font-bold text-[#23201D] mb-1"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  Where should we send your matched shortlist?
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280] mb-5">
                  Get developer-direct prices, floor plans, and VIP availability on WhatsApp.
                </p>

                <form onSubmit={handleLeadSubmit} className="space-y-3.5" noValidate>
                  <div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full h-12 px-4 rounded-xl border border-gray-300 text-sm text-[#23201D] outline-none focus:border-[#BFA16A]"
                    />
                  </div>
                  <div>
                    <PhoneInputWithCountry
                      country={country}
                      onCountryChange={setCountry}
                      phone={phone}
                      onPhoneChange={setPhone}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address (optional)"
                      className="w-full h-12 px-4 rounded-xl border border-gray-300 text-sm text-[#23201D] outline-none focus:border-[#BFA16A]"
                    />
                  </div>

                  {errorMsg && (
                    <div className="text-xs font-semibold text-red-600">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-12 rounded-xl text-white font-bold text-sm uppercase tracking-wider transition-all cursor-pointer shadow-lg"
                    style={{
                      background:
                        "linear-gradient(90deg, #BFA16A 0%, #A3854C 100%)",
                    }}
                  >
                    {submitting
                      ? "Sending Your Shortlist..."
                      : "Get My Dubai Property Shortlist →"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="w-full max-w-5xl mx-auto px-4 py-5 text-center shrink-0 relative z-10">
        <p
          className="text-xs leading-relaxed max-w-4xl mx-auto text-white/90"
          style={{ textShadow: "0 1px 2px rgba(0,0,0,0.15)" }}
        >
          Prices, availability and payment plans are indicative, set by developers and subject to change without notice. This page is marketing information, not financial, legal, tax or investment advice; property values and rental income can fall as well as rise. Golden Visa eligibility is determined by the relevant UAE authorities. Purchase-related fees apply. &copy; FS Advisory
        </p>
      </footer>

      {/* CONTACT MODAL */}
      {contactOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setContactOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
        >
          <div className="bg-white p-6 sm:p-8 max-w-md w-full shadow-2xl relative rounded-3xl border border-amber-400/20">
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              className="absolute top-4 right-4 text-[#9CA3AF] cursor-pointer"
              aria-label="Close"
            >
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-[#fffbeb] text-[#BD9B57]">
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3
              className="text-2xl font-bold mb-1 text-[#23201D]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Speak with a Dubai Property Expert
            </h3>
            <p className="text-xs mb-6 text-[#6B7280]">
              Our advisory team provides developer-direct pricing, floor plans, and VIP availability.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+971524474422"
                className="flex items-center gap-3 p-3.5 font-semibold text-sm rounded-2xl bg-[#fffbeb] border border-[#d9b35f]/40 text-[#23201D]"
              >
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-[#BFA16A] text-white">
                  📞
                </span>
                <span>Call Advisory Desk (+971 52 447 4422)</span>
              </a>
              <a
                href="https://wa.me/971524474422?text=Hi%2C%20I%20just%20submitted%20my%20property%20enquiry%20and%20would%20like%20to%20speak%20with%20a%20property%20advisor%20about%20suitable%20options."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 font-semibold text-sm rounded-2xl bg-[#f0fdf4] border border-[#a7f3d0] text-[#064e3b]"
              >
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-[#16a34a] text-white">
                  💬
                </span>
                <span>Instant WhatsApp Advisory (+971 52 447 4422)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
