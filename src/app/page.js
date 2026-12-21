"use client";
"page.js"
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import HeroPage from "@/components/HeroPage";
import Projects from "@/components/ProjectsSection";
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
const INTRO_MS = 1500; // matches the loader's progress steps in skiper15.tsx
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

    // Skip the intro for repeat views and for visitors who ask for less motion.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduceMotion) {
      setShowPreloader(false);
      return;
    }

    // Short intro (the page is already rendered underneath). A tap, click or Escape ends it early.
    const hide = () => setShowPreloader(false);
    const onKey = (event) => {
      if (event.key === "Escape") hide();
    };
    const timer = setTimeout(hide, INTRO_MS);
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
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
            transition={{ duration: 0.7, ease: [0.785, 0.135, 0.15, 0.86] }}
            className="preloader-wrap fixed inset-0 z-[999]"
            onPointerDown={() => setShowPreloader(false)}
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
