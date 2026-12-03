import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "The Grounds by Aldar — Townhouses & Villas for Sale in Dubai | FS Advisory",
  description:
    "The Grounds by Aldar — townhouses for sale in Dubai next to Dubai Silicon Oasis. 3–4 bedroom Aldar townhouses and villas, indicative from AED 2.65M. Join the priority list for prices, floor plans and payment details.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title:
      "The Grounds by Aldar — Townhouses & Villas for Sale in Dubai | FS Advisory",
    description:
      "The Grounds by Aldar — townhouses for sale in Dubai next to Dubai Silicon Oasis. 3–4 bedroom Aldar townhouses and villas, indicative from AED 2.65M. Join the priority list for prices, floor plans and payment details.",
    images: ["/images/the-grounds/hero-lagoon.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${playfair.variable}`}>
      <head>
        <meta
          name="facebook-domain-verification"
          content="8nwrfo6ybkcizlhxjqc8loheem390f"
        />
        {/* Google Tag (Google Ads + GA4) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17236431031"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-17236431031');
              gtag('config', 'G-4SHHP4WMGN');
            `,
          }}
        />
        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '4351367071769310');
              fbq('track', 'PageView');
            `,
          }}
        />
        {/* Microsoft Clarity */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "zmr8xk6i29");
            `,
          }}
        />
      </head>
      <body className="antialiased overflow-x-hidden bg-[#F6F2E7] text-[#141517]">
        {children}
      </body>
    </html>
  );
}
