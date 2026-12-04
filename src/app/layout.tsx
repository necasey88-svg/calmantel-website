import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import ChatWidget from "@/components/ChatWidget";
import HolidayHoursBanner from "@/components/HolidayHoursBanner";
import ChristmasTheme from "@/components/ChristmasTheme";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "California Mantel & Fireplace | Mantels & Fireplaces",
  description:
    "Aussie-American family-owned since 1987. We manufacture wood and precast concrete fireplace mantels and install gas & electric fireplaces across California and Nevada, including Reno & Lake Tahoe.",
  metadataBase: new URL("https://www.calmantel.com"),
  openGraph: {
    type: "website",
    url: "https://www.calmantel.com",
    siteName: "California Mantel & Fireplace",
    title: "California Mantel & Fireplace | Mantels & Fireplaces",
    description:
      "Aussie-American family-owned since 1987. Fireplace mantels, gas inserts & electric fireplaces across California and Nevada.",
    // og:image is supplied by src/app/opengraph-image.tsx (generated 1200×630).
  },
  twitter: {
    card: "summary_large_image",
    title: "California Mantel & Fireplace | Mantels & Fireplaces",
    description:
      "Aussie-American family-owned since 1987. Fireplace mantels, gas inserts & electric fireplaces across California and Nevada.",
    // twitter:image is supplied by src/app/twitter-image.tsx.
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZVJ97TZNZN"
          async
        />
        <script
          id="google-analytics"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            // The Google tag has a server-side consent default of "denied",
            // which silently downgrades every hit to a modeled ping (gcs=G100)
            // that never appears in reports. Grant consent explicitly on-page
            // (page-level wins over the remote default) — this matches the
            // effective behavior of the current live site, where Squarespace's
            // cookie banner grants consent. US/CA is an opt-out regime.
            gtag('consent', 'default', {
              ad_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
              analytics_storage: 'granted'
            });
            // The remote tag config still applied its own denied default over a
            // queued 'default' command; 'update' always takes precedence (it's
            // the same mechanism cookie banners use to override defaults).
            gtag('consent', 'update', {
              ad_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
              analytics_storage: 'granted'
            });
            gtag('js', new Date());
            // Route views are sent by AnalyticsEvents so client-side Next.js
            // navigation is measured without double-counting the first load.
            gtag('config', 'G-ZVJ97TZNZN', { send_page_view: false });
          `,
          }}
        />
        <Script
          src="//cdn.callrail.com/companies/736627927/dec286ffc96a36928e01/12/swap.js"
          strategy="afterInteractive"
        />
        {/* LocaliQ / ReachLocal capture script for paid-search attribution.
            Natalie still has active paid budget with LocaliQ (2026-10-19) —
            leave this in place until she has it removed on her end. */}
        <Script
          src="//cdn.rlets.com/capture_static/mms/mms.js"
          strategy="afterInteractive"
        />
        {/* Klaviyo Active on Site — identifies email click-throughs via _kx. */}
        <Script
          src="https://static.klaviyo.com/onsite/js/UBt8Pc/klaviyo.js"
          strategy="afterInteractive"
        />
        {/* Pinterest tag (ID carried over from the legacy GTM container) */}
        <Script id="pinterest-tag" strategy="afterInteractive">
          {`
            !function(e){if(!window.pintrk){window.pintrk = function () {
            window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var
            n=window.pintrk;n.queue=[],n.version="3.0";var
            t=document.createElement("script");t.async=!0,t.src=e;var
            r=document.getElementsByTagName("script")[0];
            r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");
            pintrk('load', '2614424139883');
            pintrk('page');
          `}
        </Script>
      </head>
      <body className="min-h-screen flex flex-col font-[var(--font-inter)]">
        <AnalyticsEvents />
        <HolidayHoursBanner />
        <ChristmasTheme slot="ribbon" />
        <Header />
        <ChristmasTheme slot="snow" />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
