"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import PhoneInputWithCountry from "@/components/PhoneInputWithCountry";
import { validatePhoneForCountry, type CountryCode } from "@/lib/phoneUtils";
import {
  N8N_AUTH_TOKEN,
  N8N_WEBHOOK_URL,
  WEBHOOK_TOKEN,
  WEBHOOK_URL,
} from "@/data/groundsData";

export function dispatchLeadWebhooks(payload: Record<string, string>) {
  fetch(N8N_WEBHOOK_URL, {
    method: "POST",
    mode: "cors",
    keepalive: true,
    headers: {
      "Content-Type": "application/json",
      Authorization: N8N_AUTH_TOKEN,
    },
    body: JSON.stringify(payload),
  }).catch(() => {});

  fetch(WEBHOOK_URL, {
    method: "POST",
    mode: "cors",
    keepalive: true,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + WEBHOOK_TOKEN,
    },
    body: JSON.stringify(payload),
  }).catch(() => {});
}

interface PriorityQuizCardProps {
  title: string;
  subtitle: string;
  projectLabel: string;
}

export default function PriorityQuizCard({
  title,
  subtitle,
  projectLabel,
}: PriorityQuizCardProps) {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [homeType, setHomeType] = useState("");
  const [budget, setBudget] = useState("");
  const [purpose, setPurpose] = useState("");
  const [name, setName] = useState("");
  const [country, setCountry] = useState<CountryCode>("AE");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [statusMsg, setStatusMsg] = useState<{
    text: string;
    type: "error" | "success";
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setStatusMsg({ text: "Please enter your full name.", type: "error" });
      return;
    }
    const phoneCheck = validatePhoneForCountry(phone, country);
    if (!phoneCheck.valid) {
      setStatusMsg({
        text: phoneCheck.error,
        type: "error",
      });
      return;
    }
    setSubmitting(true);
    setStatusMsg({ text: "Thank you! Redirecting...", type: "success" });

    dispatchLeadWebhooks({
      name: name.trim(),
      phone: phoneCheck.e164,
      email: email.trim(),
      project: projectLabel,
      unit_type: homeType,
      budget,
      purpose,
      source_url: typeof window !== "undefined" ? window.location.href : "",
    });

    setTimeout(() => {
      router.push("/thank-you");
    }, 600);
  }

  return (
    <div className="bg-white text-[#141517] rounded-2xl p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
      <h2 className="text-[22px] font-extrabold text-[#141517] mb-1.5 font-display">
        {title}
      </h2>
      <p className="text-[13.5px] text-[#46453F] mb-4 leading-snug">
        {subtitle}
      </p>

      <div className="w-full h-1 bg-[#E5E7EB] rounded overflow-hidden mb-3.5">
        <div
          className="h-full bg-[#CAA24B] transition-all duration-300"
          style={{ width: `${step * 25}%` }}
        />
      </div>

      {step === 1 && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#6E6B62]">
              QUESTION 1 OF 3
            </span>
          </div>
          <div className="text-[16.5px] font-bold text-[#111214] mb-3.5 font-display">
            What are you looking for?
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
            {[
              ["3 BR Middle Townhouse", "Starting from AED 2.65M", false],
              ["4 BR Corner Townhouse", "Corner plot, more space", false],
              ["3 BR Independent Villa", "Detached, own plot", false],
              ["4 BR Semi-Detached Villa", "Twin villa, one shared wall", false],
              ["4 BR Independent Villa", "Largest homes in this launch", true],
            ].map(([val, desc, full]) => (
              <button
                key={String(val)}
                type="button"
                onClick={() => {
                  setHomeType(String(val));
                  setTimeout(() => setStep(2), 140);
                }}
                className={`text-left p-3.5 rounded-[10px] border-[1.5px] transition-all ${
                  full ? "sm:col-span-2" : ""
                } ${
                  homeType === val
                    ? "border-[#111214] bg-[#F6F2E7] shadow-[inset_0_0_0_1px_#111214]"
                    : "border-[#E2D9C5] bg-white hover:border-[#CAA24B] hover:bg-[#F6F2E7]"
                }`}
              >
                <span className="block text-[13.5px] font-bold text-[#141517] mb-0.5 font-display">
                  {val}
                </span>
                <span className="block text-[11.5px] text-[#6E6B62]">
                  {desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#6E6B62]">
              QUESTION 2 OF 3
            </span>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#141517] hover:text-[#CAA24B]"
            >
              &larr; BACK
            </button>
          </div>
          <div className="text-[16.5px] font-bold text-[#111214] mb-3.5 font-display">
            What is your budget?
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
            {[
              ["AED 2.65M – 3.5M", "Entry townhouses"],
              ["AED 3.5M – 5M", "Large townhouses, villas"],
              ["AED 5M – 8M", "Villas"],
              ["AED 8M +", "Premium plots"],
            ].map(([val, desc]) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setBudget(val);
                  setTimeout(() => setStep(3), 140);
                }}
                className={`text-left p-3.5 rounded-[10px] border-[1.5px] transition-all ${
                  budget === val
                    ? "border-[#111214] bg-[#F6F2E7] shadow-[inset_0_0_0_1px_#111214]"
                    : "border-[#E2D9C5] bg-white hover:border-[#CAA24B] hover:bg-[#F6F2E7]"
                }`}
              >
                <span className="block text-[13.5px] font-bold text-[#141517] mb-0.5 font-display">
                  {val}
                </span>
                <span className="block text-[11.5px] text-[#6E6B62]">
                  {desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#6E6B62]">
              QUESTION 3 OF 3
            </span>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#141517] hover:text-[#CAA24B]"
            >
              &larr; BACK
            </button>
          </div>
          <div className="text-[16.5px] font-bold text-[#111214] mb-3.5 font-display">
            Who is the home for?
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
            {[
              ["My family", "To live in"],
              ["Investment", "Rental or resale"],
              ["Golden Visa", "Residency + home"],
              ["Not decided", "Help me choose"],
            ].map(([val, desc]) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setPurpose(val);
                  setTimeout(() => setStep(4), 140);
                }}
                className={`text-left p-3.5 rounded-[10px] border-[1.5px] transition-all ${
                  purpose === val
                    ? "border-[#111214] bg-[#F6F2E7] shadow-[inset_0_0_0_1px_#111214]"
                    : "border-[#E2D9C5] bg-white hover:border-[#CAA24B] hover:bg-[#F6F2E7]"
                }`}
              >
                <span className="block text-[13.5px] font-bold text-[#141517] mb-0.5 font-display">
                  {val}
                </span>
                <span className="block text-[11.5px] text-[#6E6B62]">
                  {desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <form onSubmit={handleSubmit} noValidate>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#6E6B62]">
              FINAL STEP
            </span>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#141517] hover:text-[#CAA24B]"
            >
              &larr; BACK
            </button>
          </div>
          <div className="text-[16.5px] font-bold text-[#111214] mb-3.5 font-display">
            Where should we send your brochure &amp; floor plans?
          </div>
          <div className="mb-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name *"
              className="w-full px-3.5 py-3 border-[1.5px] border-[#E2D9C5] rounded-[10px] text-[14px] text-[#141517] outline-none focus:border-[#CAA24B]"
            />
          </div>
          <div className="mb-3">
            <PhoneInputWithCountry
              country={country}
              onCountryChange={setCountry}
              phone={phone}
              onPhoneChange={setPhone}
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address (optional)"
              className="w-full px-3.5 py-3 border-[1.5px] border-[#E2D9C5] rounded-[10px] text-[14px] text-[#141517] outline-none focus:border-[#CAA24B]"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer"
          >
            {submitting ? "Submitting..." : "JOIN THE PRIORITY LIST →"}
          </button>
          {statusMsg && (
            <div
              className={`text-[12.5px] mt-2 font-medium ${
                statusMsg.type === "error"
                  ? "text-red-600"
                  : "text-[#1F6E3D]"
              }`}
            >
              {statusMsg.text}
            </div>
          )}
        </form>
      )}

      <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#6E6B62] mt-3">
        <span>&#9432;</span>
        <span>Free, no obligation. Your details stay with FS Advisory.</span>
      </div>
    </div>
  );
}
