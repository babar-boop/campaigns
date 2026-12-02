import type { Metadata } from "next";
import Link from "next/link";
import ThankYouConversions from "@/components/ThankYouConversions";

export const metadata: Metadata = {
  title: "Thank You | The Grounds by Aldar — FS Advisory",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#111214] text-white flex items-center justify-center px-6 py-16">
      <ThankYouConversions />
      <div className="max-w-lg w-full bg-[#1A1B1D] border border-[#CAA24B]/35 rounded-2xl p-8 sm:p-10 text-center shadow-2xl">
        <img
          src="/images/Logo-light.png"
          alt="FS Real Estate Advisory"
          className="h-16 w-auto mx-auto mb-6 object-contain"
        />
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#CAA24B]/15 text-[#CAA24B] text-[11px] font-bold tracking-[0.12em] uppercase mb-4">
          PRIORITY LIST CONFIRMED
        </span>
        <h1 className="text-3xl font-extrabold mb-3 font-display">
          Thank you for registering
        </h1>
        <p className="text-white/80 text-[15px] leading-relaxed mb-8">
          Our Aldar launch specialist will reach out to you on WhatsApp shortly
          with the brochure, floor plans, and Phase 1 priority allocation
          details for <strong className="text-white">The Grounds by Aldar</strong>.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://wa.me/971524474422?text=Hello%2C%20I%20just%20registered%20for%20The%20Grounds%20by%20Aldar."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[12px] font-bold tracking-[0.08em] uppercase transition-all"
          >
            CHAT ON WHATSAPP &rarr;
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#CAA24B] text-white hover:bg-[#CAA24B]/10 text-[12px] font-bold tracking-[0.08em] uppercase transition-all"
          >
            BACK TO PAGE
          </Link>
        </div>
      </div>
    </main>
  );
}
