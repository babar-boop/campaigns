import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions | FS Real Estate Advisory",
  description:
    "Terms & Conditions for the FS Real Estate Advisory (FS Advisory for Real Estate L.L.C.) website and advisory services.",
};

export default function TermsConditionsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Governance"
      title="Terms & Conditions"
      updated="FS Real Estate Advisory • Last updated: December 2026"
    >
      <h2>1. Acceptance of These Terms</h2>
      <p>
        By accessing or using the FS Real Estate Advisory website or the
        services we offer (from here &ldquo;Site&rdquo;), or by engaging us for
        advisory services, you agree to be bound by these Terms &amp;
        Conditions. If you do not agree, please do not use the Site or our
        services.
      </p>

      <h2>2. Who We Are</h2>
      <p>
        FS Real Estate Advisory is the trading name of FS Advisory for Real
        Estate L.L.C., a licensed real estate company registered in Dubai,
        United Arab Emirates (DED License No: 1589638). We provide independent
        advisory and curation for Dubai&apos;s leading developers — we are an
        advisory intermediary, not the developer, seller, or principal
        counter-party in any transaction we assist with.
      </p>

      <h2>3. Our Role &amp; Fees</h2>
      <p>
        Our advisory services are generally free to buyers and investors —
        commission or referral remuneration is typically paid by the relevant
        developer or seller entity upon successful completion of your
        transaction. If any bespoke advisory service (such as detailed legal
        structuring, independent snagging, or property management) carries a
        separate fee, this will always be discussed and agreed with you before
        we engage together.
      </p>

      <h2>4. No Professional, Legal, Financial or Investment Advice</h2>
      <p>
        Nothing on this website or in our communications constitutes binding
        legal, tax, financial, or investment advice. FS Real Estate Advisory is
        purely a property advisory and marketing consultant, operating under
        general market information and data sourced from developers and
        official government sources. You should always consult independent
        licensed professionals (lawyer, tax advisor, certified accountant)
        before committing to any property purchase, investment, or contract.
      </p>

      <h2>5. Acceptable Use of This Site</h2>
      <p>You agree not to:</p>
      <ul>
        <li>
          Use this Site for any unlawful purpose or in violation of applicable
          laws.
        </li>
        <li>
          Attempt to gain unauthorized access to our hosting, servers, networks,
          or databases.
        </li>
        <li>
          Scrape, copy, or reproduce Site content for commercial purposes
          without our written permission.
        </li>
        <li>
          Submit false, misleading, or fraudulent information through our forms
          or contact channels.
        </li>
        <li>
          Use the Site to transmit malware or engage in any activity that
          damages the Site&apos;s operation.
        </li>
      </ul>

      <h2>6. Intellectual Property</h2>
      <p>
        All text, graphics, logos, and other content on this Site (other than
        third-party developer imagery and content used with permission or under
        fair use) is owned by or licensed to FS Real Estate Advisory and may not
        be reproduced without our written consent.
      </p>

      <h2>7. Third-Party Content &amp; Links</h2>
      <p>
        This Site may reference or display content from third-party developers
        (including Emaar Properties) and links to third-party websites. We do
        not control and are not responsible for the accuracy, reliability, or
        content of third-party material. Any property information sourced from a
        developer is subject to change by the developer without notice.
      </p>

      <h2>8. Submissions Through Our Forms</h2>
      <p>
        When you submit an enquiry, you confirm the information you provide is
        accurate and that you consent to being contacted by phone, email, or
        WhatsApp regarding your enquiry, in line with our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>9. Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, FS Real Estate Advisory is not
        liable for any indirect, incidental, or consequential loss arising from
        your use of this Site or reliance on any information published on it,
        including indicative pricing, yield estimates, or appreciation
        projections that do not materialize as expected. Nothing in these Terms
        excludes liability that cannot be excluded under applicable law.
      </p>

      <h2>10. Indemnification</h2>
      <p>
        You agree to indemnify and hold FS Real Estate Advisory harmless from
        any claims or demands arising from your misuse of the Site or breach of
        these Terms.
      </p>

      <h2>11. Governing Law &amp; Jurisdiction</h2>
      <p>
        These Terms are governed by the laws of the United Arab Emirates and,
        where applicable, the Emirate of Dubai. Any disputes arising from these
        Terms or your use of the Site shall be subject to the exclusive
        jurisdiction of the courts of Dubai, UAE, without prejudice to any
        mandatory consumer protection rights you may have under the law of your
        own country of residence.
      </p>

      <h2>12. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. Continued use of the Site
        after changes are posted constitutes acceptance of the updated Terms.
      </p>

      <h2>Contact Information</h2>
      <div className="bg-[#F6F2E7] border border-[#E2D9C5] rounded-xl p-5 space-y-1.5 text-[14.5px]">
        <p className="font-bold text-[#141517]">
          FS Real Estate Advisory (FS Advisory for Real Estate L.L.C.)
        </p>
        <p>DED License No: 1589638</p>
        <p>
          Email: <a href="mailto:faraz@fsadvisory.ae">faraz@fsadvisory.ae</a>
        </p>
        <p>
          WhatsApp / Phone:{" "}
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
