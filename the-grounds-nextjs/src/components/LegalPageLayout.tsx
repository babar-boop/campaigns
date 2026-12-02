import React from "react";
import Link from "next/link";

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  updated?: string;
  children: React.ReactNode;
}

/**
 * Shared layout shell for legal and policy routes (/privacy-policy, /terms-conditions, /cookies).
 */
export default function LegalPageLayout({
  eyebrow,
  title,
  updated = "FS Real Estate Advisory • Last Updated: 2026",
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F2E7] text-[#141517]">
      {/* Same navbar as the landing page (anchors point back to the landing sections) */}
      <header className="sticky top-0 z-40 h-[80px] md:h-[100px] bg-[#111214]/95 backdrop-blur-md border-b border-[#CAA24B]/20">
        <div className="max-w-[1240px] mx-auto px-4 md:px-6 h-full flex items-center justify-between gap-3 md:gap-6">
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label="FS Real Estate Advisory"
          >
            <img
              src="/images/Logo-light.png"
              alt="FS Real Estate Advisory"
              className="h-[46px] md:h-[72px] w-auto object-contain"
            />
          </Link>

          <ul className="hidden md:flex md:flex-row items-center gap-6">
            {[
              ["/#sellouts", "Aldar sell-outs"],
              ["/#project", "The project"],
              ["/#homes", "Homes"],
              ["/#floorplans", "Floor plans"],
              ["/#location", "Location"],
              ["/#pricing", "Pricing"],
              ["/#faq", "FAQ"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-[13.5px] font-medium text-white/90 hover:text-[#CAA24B] transition-colors whitespace-nowrap"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/#register"
            className="inline-flex items-center justify-center px-4 py-2.5 md:px-5 rounded-full bg-[#CAA24B] hover:bg-[#B58D37] text-[#111214] text-[10.5px] md:text-[11.5px] font-bold tracking-[0.06em] md:tracking-[0.08em] uppercase transition-all shrink-0 whitespace-nowrap"
          >
            <span>JOIN THE PRIORITY LIST</span>
            <span className="hidden md:inline">&nbsp;&rarr;</span>
          </Link>
        </div>
      </header>

      <section className="pt-12 pb-8 text-center px-6">
        <div className="max-w-[1000px] mx-auto">
          <span className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#CAA24B] mb-2.5">
            {eyebrow}
          </span>
          <h1 className="font-display text-[clamp(30px,4vw,44px)] font-extrabold text-[#141517] leading-tight mb-2.5">
            {title}
          </h1>
          <p className="text-[13.5px] text-[#6E6B62]">{updated}</p>
        </div>
      </section>

      <main className="flex-1 px-6 pb-16">
        <div className="max-w-[1000px] mx-auto bg-white border border-[#E2D9C5] rounded-2xl p-7 sm:p-11 shadow-[0_12px_36px_rgba(17,18,20,0.06)] space-y-6 text-[15px] text-[#46453F] leading-relaxed [&_h2]:font-display [&_h2]:text-[21px] [&_h2]:font-extrabold [&_h2]:text-[#141517] [&_h2]:pt-6 [&_h2]:mt-6 [&_h2]:border-t [&_h2]:border-[#E2D9C5] [&_h2:first-of-type]:pt-0 [&_h2:first-of-type]:mt-0 [&_h2:first-of-type]:border-t-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-[#9A6300] [&_a]:font-semibold hover:[&_a]:underline">
          {children}
        </div>
      </main>

      <footer className="bg-[#0A0B0F] text-white/75 py-8 border-t border-[#977B3D]">
        <div className="max-w-[1000px] mx-auto px-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[13px]">
          <div>&copy; 2026 FS Real Estate Advisory. All Rights Reserved.</div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#CAA24B]">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-[#CAA24B]">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookies" className="hover:text-[#CAA24B]">
              Cookies Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

