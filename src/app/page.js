"use client";
"page.js"
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import HeroPage from "@/components/HeroPage";
import Projects from "./Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import PublicationsCertifications from "@/components/PublicationsCertifications";
import { PreLoader_006 } from "@/components/skiper15";
import Navbar from "@/components/Navbar";
import { JsonLd, profilePageJsonLd } from "@/lib/seo";

// The loading screen plays once per visit (browser tab). Coming back from the
// blog in the same tab skips it: `introShown` covers in-app navigation, and the
// sessionStorage key covers a full page load (layout.js hides it before paint).
const INTRO_KEY = "pf-intro-seen";
let introShown = false;

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(() => !introShown);

  useEffect(() => {
    let seen = introShown;
    try {
      seen = seen || sessionStorage.getItem(INTRO_KEY) === "1";
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    introShown = true;

    if (seen) {
      setShowPreloader(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowPreloader(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative w-full">
      <JsonLd data={profilePageJsonLd} />
      <AnimatePresence mode="popLayout">
        {showPreloader && (
          <motion.div
            key="preloader"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease: [0.785, 0.135, 0.15, 0.86] }}
            className="preloader-wrap fixed inset-0 z-[999]"
          >
            <PreLoader_006 />
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      <div className="w-full">
        <div id="home"><HeroPage /></div>
        <div id="projects" className="scroll-mt-16"><Projects /></div>
        <div id="experience" className="scroll-mt-16"><Experience /></div>
        <div id="skills" className="scroll-mt-16"><Skills /></div>
        <div id="publications" className="scroll-mt-16"><PublicationsCertifications /></div>
      </div>
    </main>
  );
}
