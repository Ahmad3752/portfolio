"layput.js"
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Providers } from "./providers";
import { JsonLd, SITE_URL, siteJsonLd } from "@/lib/seo";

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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Skip the home loading screen if it already played in this tab (see page.js). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('pf-intro-seen')==='1')document.documentElement.classList.add('intro-seen')}catch(e){}",
          }}
        />
        <JsonLd data={siteJsonLd} />
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
