import type { Metadata } from "next";
import GroundsLandingClient from "@/components/GroundsLandingClient";
import { getBaseUrl } from "@/lib/siteUrl";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = await getBaseUrl();
  const title =
    "The Grounds by Aldar — Townhouses & Villas for Sale in Dubai | FS Advisory";
  const description =
    "The Grounds by Aldar — townhouses for sale in Dubai next to Dubai Silicon Oasis. 3–4 bedroom Aldar townhouses and villas, indicative from AED 2.65M. Join the priority list for prices, floor plans and payment details.";

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    alternates: {
      canonical: `${baseUrl}/the-grounds-by-aldar`,
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/the-grounds-by-aldar`,
      images: ["/images/the-grounds/hero-lagoon.jpg"],
    },
  };
}

export default function TheGroundsByAldarPage() {
  return <GroundsLandingClient />;
}
