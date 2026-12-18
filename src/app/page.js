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

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPreloader(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative w-full">
      <AnimatePresence mode="popLayout">
        {showPreloader && (
          <motion.div
            key="preloader"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease: [0.785, 0.135, 0.15, 0.86] }}
            className="fixed inset-0 z-[999]"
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
