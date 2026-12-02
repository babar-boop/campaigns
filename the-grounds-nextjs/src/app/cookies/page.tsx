import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Cookies Policy | FS Real Estate Advisory",
  description:
    "Cookies Policy for FS Real Estate Advisory explaining how cookies and analytics tools are used on this website.",
};

export default function CookiesPolicyPage() {
  return (
    <LegalPageLayout eyebrow="Legal & Cookies" title="Cookies Policy">
      <p>
        This Cookies Policy explains how FS Real Estate Advisory uses cookies
        and similar tracking technologies on our website to improve site
        functionality, understand visitor behavior, and measure advertising
        performance.
      </p>

      <h2>What Are Cookies?</h2>
      <p>
        Cookies are small text files stored on your browser or device when you
        visit a website. They help websites remember preferences, analyze
        traffic, and ensure forms and pages operate reliably.
      </p>

      <h2>Types of Technologies We Use</h2>
      <ul>
        <li>
          <strong>Essential Technologies:</strong> Required for core site
          navigation, form submission, and security.
        </li>
        <li>
          <strong>Analytics &amp; Experience Tools:</strong> Google Analytics
          (GA4) and Microsoft Clarity help us understand page engagement,
          scroll behavior, and usability improvements.
        </li>
        <li>
          <strong>Advertising &amp; Conversion Measurement:</strong> Google Tag
          and Meta Pixel help measure inquiry conversions from advertising
          campaigns.
        </li>
      </ul>

      <h2>Managing Cookies</h2>
      <p>
        You can control, block, or delete cookies anytime through your browser
        settings. Please note that disabling certain cookies may affect some
        interactive features on the website.
      </p>

      <h2>More Information</h2>
      <p>
        For details on how we handle personal data submitted through our forms,
        please review our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>Contact Information</h2>
      <div className="bg-[#F6F2E7] border border-[#E2D9C5] rounded-xl p-5 space-y-1.5 text-[14.5px]">
        <p className="font-bold text-[#141517]">FS Real Estate Advisory</p>
        <p>
          Email: <a href="mailto:faraz@fsadvisory.ae">faraz@fsadvisory.ae</a>
        </p>
        <p>
          WhatsApp:{" "}
          <a
            href="https://wa.me/971524474422"
            target="_blank"
            rel="noopener noreferrer"
          >
            +971 52 447 4422
          </a>
        </p>
        <p>Address: Dubai, United Arab Emirates</p>
      </div>
    </LegalPageLayout>
  );
}

