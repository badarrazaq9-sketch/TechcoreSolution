import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Footer, Header, SupportBar } from "@/components/site/SiteChrome";
import ChatWidget from "@/components/site/ChatWidget";
import ClickHook from "@/components/ClickHook";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "4Tte3TwfZgIFMhox4oVzHcXpbIKBA2rapainBSqHQKQ";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "CoreTechSolution Ltd | Websites, Software and Automation", template: "%s | CoreTechSolution Ltd" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_GB", url: site.url, siteName: site.legalName,
    title: "CoreTechSolution Ltd | Websites, Software and Automation",
    description: site.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CoreTechSolution Ltd" }],
  },
  twitter: { card: "summary_large_image", title: "CoreTechSolution Ltd", description: site.description, images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
  verification: googleVerification ? { google: googleVerification } : undefined,
  icons: {
    icon: [
      { url: "/favicon.ico?v=20261222", sizes: "any" },
      { url: "/icon.svg?v=20261222", type: "image/svg+xml" },
      { url: "/icon?v=20261222", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon?v=20261222", type: "image/png", sizes: "180x180" }],
    shortcut: "/favicon.ico?v=20261222",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#0d4f4a", colorScheme: "light" };

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.legalName,
  url: site.url,
  telephone: site.phoneDisplay,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postcode,
    addressCountry: site.address.countryCode,
  },
  areaServed: ["GB", "US"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}</Script>
          </>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Header />
        <SupportBar />
        {children}
        <Footer />
        <ChatWidget />
        <ClickHook />
      </body>
    </html>
  );
}
