import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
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

export const metadata: Metadata = {
  title: "The Grounds by Aldar | Townhouses & Villas in Dubai, Next to DSO",
  description:
    "The Grounds by Aldar — Aldar's biggest townhouse and villa community in Dubai, next to Dubai Silicon Oasis (DSO). Starting from AED 2.8M. Join the priority list for Phase 1.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "The Grounds by Aldar | FS Real Estate Advisory",
    description:
      "Aldar's new wellness community with Dubai Holding. 3 & 4 BR townhouses and villas starting from AED 2.8M. Join before launch for Phase 1 priority.",
    images: ["/images/the-grounds/hero-lagoon.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <meta name="facebook-domain-verification" content="8nwrfo6ybkcizlhxjqc8loheem390f" />
      </head>
      <body className="antialiased overflow-x-hidden bg-[#F6F2E7] text-[#141517]">
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-NFKLGFNK');`}
        </Script>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '4351367071769310');
          fbq('track', 'PageView');`}
        </Script>
        {children}
      </body>
    </html>
  );
}
