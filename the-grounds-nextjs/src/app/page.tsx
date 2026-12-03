import type { Metadata } from "next";
import PropertyQuizClient from "@/components/PropertyQuizClient";
import { getBaseUrl } from "@/lib/siteUrl";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = await getBaseUrl();
  const title = "Dubai Property Finder | FS Real Estate Advisory";
  const description =
    "Find your ideal property in Dubai matched to your criteria in 30 seconds. Developer-direct prices with zero commission.";

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/`,
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/`,
      images: ["/background.png"],
    },
  };
}

export default function HomeQuizPage() {
  return <PropertyQuizClient />;
}
