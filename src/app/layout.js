"layput.js"
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://ahmadjaved.vercel.app"),
  title: "Ahmad Ali Javed — Software & Product Engineer",
  description:
    "Software & product engineer and Data Science student at NUST SEECS. Works on Imagine Computer at ImagineArt, building AquaPense, a computer-vision fish feeder, and built DevLens (300+ users).",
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
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
