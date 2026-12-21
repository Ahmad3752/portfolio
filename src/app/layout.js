"layput.js"
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Providers } from "./providers";
import Script from "next/script";
import { JsonLd, SITE_URL, siteJsonLd } from "@/lib/seo";
import ConversionTracking from "@/components/ConversionTracking";

// Set these in Vercel (Project → Settings → Environment Variables), then redeploy:
//   GOOGLE_SITE_VERIFICATION  the content="..." code from Search Console's "HTML tag" method
//   NEXT_PUBLIC_GA_ID         overrides the Google Analytics 4 measurement ID below
// The GA4 ID is public (it shows in every page), so the site's own ID is the default.
const GOOGLE_SITE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const GA_ID = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "")
  ? process.env.NEXT_PUBLIC_GA_ID.trim()
  : "G-6THVMCJL64";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Software & product engineer and NUST data science student. Works on ImagineArt's AI app builder; built AquaPense and DevLens (300+ users).";

// These are the home page's tags (page.js is a client component and cannot export metadata).
// Every other page must set its own alternates.canonical and openGraph, or it inherits the home page's.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ahmad Ali Javed — Software & Product Engineer",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Ahmad Ali Javed",
    title: "Ahmad Ali Javed — Software & Product Engineer",
    description,
    images: ["/Ahmad_ali_profile.png"],
  },
  twitter: { card: "summary_large_image" },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Skip the home loading screen if it already played in this tab, or the visitor asks
            for less motion (see page.js). Runs before paint, so the loader never flashes. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('pf-intro-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}",
          }}
        />
        <JsonLd data={siteJsonLd} />
        <Providers>{children}</Providers>
        <Analytics />
        <ConversionTracking />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
