"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import profilePhoto from "../../public/Ahmad_ali_profile.png";
import { TextLoop } from "../../components/motion-primitives/text-loop";
import FloatingActions from "./FloatingActions";
import { FaGithubAlt, FaLinkedinIn } from "react-icons/fa";
import { HiMail, HiOutlineDocumentDownload } from "react-icons/hi";
import { Loader2, Pause, Volume2, X } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useTheme } from "next-themes";
import useVoiceIntro from "@/lib/useVoiceIntro";

// three.js is large and the canvas only works in the browser, so it loads after the page text
// has painted. The placeholder keeps the same size, so nothing jumps when the canvas arrives.
const InteractiveMeshCanvas = dynamic(() => import("./InteractiveMeshCanvas"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});


// Shared "front page" stack — identical on mobile layout and desktop reveal overlay.
// The page's <h1> is the desktop name card, which is in the HTML on every screen size. On phones
// that card is hidden, so here the name is marked as the level-1 heading for screen readers.
const ProfileStack = ({ large = false }: { large?: boolean }) => {
  return (
  <>
    <span className="font-mono text-sm text-[var(--p-text-secondary)] mb-1">
      Hello, I&apos;m
    </span>
    <p
      {...(large ? {} : { role: "heading", "aria-level": 1 })}
      className={`font-mono ${
        large ? "text-5xl" : "text-4xl"
      } font-bold text-[var(--p-text-primary)] leading-tight mb-5`}
    >
      Ahmad Ali <span className="text-red-600">Javed</span>
    </p>

    {/* Profile photo — rounded square */}
    <div
      className={`mb-5 ${
        large ? "h-56 w-48" : "h-44 w-40"
      } rounded-2xl overflow-hidden border border-[var(--p-card-border)] shadow-[0_0_20px_rgba(220,38,38,0.15)]`}
    >
      {/* next/image serves a small WebP/AVIF at the displayed size instead of the 197 KB PNG.
          On phones this photo is the largest thing on screen, so it loads straight away. */}
      <Image
        src={profilePhoto}
        alt="Ahmad Ali Javed"
        sizes={large ? "192px" : "160px"}
        placeholder="blur"
        loading={large ? "lazy" : "eager"}
        fetchPriority={large ? "auto" : "high"}
        className="h-full w-full object-cover object-top"
      />
    </div>

    {/* Red divider */}
    <div className="w-14 h-px bg-red-700 mb-3" />

    {/* I'm a [role] */}
    <p className="font-mono text-base text-[var(--p-text-secondary)] mb-1">
      I&apos;m a
    </p>
    <div
      className={`font-mono ${
        large ? "text-2xl" : "text-xl"
      } font-bold text-red-600 mb-5`}
    >
      <TextLoop>
        <span>Product Engineer</span>
        <span>Software Engineer</span>
        <span>ML Engineer</span>
      </TextLoop>
    </div>

    {/* Bio */}
    <p
      className={`${
        large ? "text-base max-w-sm" : "text-sm max-w-xs"
      } text-[var(--p-text-secondary)] leading-snug mb-8 px-2`}
    >
      Software &amp; product engineer and Data Science student at NUST SEECS,
      building AI products, computer vision systems and cloud deployments.
    </p>
  </>
  );
};

const Skiper36 = () => {
  // Only used to decide whether to load the 3D canvas (desktop only). The layout itself is
  // chosen by CSS (md:hidden / hidden md:flex), so phones get the phone layout in the first
  // paint instead of the desktop one followed by a swap once JavaScript runs.
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { resolvedTheme } = useTheme();
  const isDark = (resolvedTheme ?? "dark") !== "light";
  const [voiceState, toggleVoiceIntro] = useVoiceIntro();
  const [profileRevealed, setProfileRevealed] = useState(false);

  useEffect(() => {
    if (!profileRevealed) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileRevealed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [profileRevealed]);

  // Canvas colors adapt to theme
  const canvasBg = isDark ? "#141414" : "#e3ddd6";
  const canvasCubeColor = isDark ? "#666666" : "#9c9490";
  const canvasRollOver = isDark ? "#000000" : "#5c5650";

  return (
    <>
      {/* ── Mobile: compact centered layout ───────────────────────────────── */}
      <div
        className="relative flex md:hidden flex-col items-center justify-center min-h-full w-full px-6 py-8 text-center"
        style={{ backgroundColor: "var(--p-bg-primary)" }}
      >
        {/* Theme toggle lives in the top Navbar on phones */}

        {/* Hello, I'm + Name + Photo + Role + Bio (shared stack) */}
        <ProfileStack />

        {/* Social icon row */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={toggleVoiceIntro}
            aria-label={voiceState === "playing" ? "Pause voice intro" : "Play voice intro"}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-red-600 text-red-600 bg-[var(--p-card-bg)] hover:bg-red-600 hover:text-white transition-colors"
          >
            {voiceState === "loading" ? (
              <Loader2 size={20} className="animate-spin" />
            ) : voiceState === "playing" ? (
              <Pause size={20} />
            ) : (
              <Volume2 size={20} />
            )}
          </button>
          <a
            href="https://github.com/Ahmad3752"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          >
            <FaGithubAlt size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/ahmad-ali-javed"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          >
            <FaLinkedinIn size={20} />
          </a>
          <a
            href="mailto:ajaved.bsds23seecs@seecs.edu.pk"
            aria-label="Email Ahmad"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          >
            <HiMail size={20} />
          </a>
          <a
            href="/ahmad_ali_.pdf"
            download="Ahmad-Ali-Javed-CV.pdf"
            aria-label="Download CV (PDF)"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          >
            <HiOutlineDocumentDownload size={20} />
          </a>
        </div>

        {/* CTA button */}
        <button
          onClick={() =>
            window.scrollBy({ top: window.innerHeight, behavior: "smooth" })
          }
          className="mb-8 px-7 py-2.5 border border-red-700 text-red-700 dark:border-red-500 dark:text-red-500 font-mono text-sm rounded-sm hover:bg-red-600 hover:text-white transition-colors"
        >
          Explore My Work
        </button>

        {/* Scroll Down indicator */}
        <motion.div
          className="flex flex-col items-center gap-1 opacity-90 pointer-events-none"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--p-text-secondary)]">
            Scroll Down
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="text-[var(--p-text-muted)]"
          >
            <path
              d="M7 1v12M1 7l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>

      {/* ── Desktop: original layout ─────────────────────────────────────── */}
    <div
      className="relative hidden md:flex h-full w-full flex-col justify-end overflow-hidden text-[var(--p-text-primary)]"
      style={{ backgroundColor: "var(--p-bg-wrapper)" }}
    >
      {/* Name card */}
      <div
        className="
          absolute left-4 md:left-8 top-20 z-10 pl-4 md:pl-6
          rounded-sm
          bg-black/10
          px-3 py-2
          font-mono text-2xl sm:text-4xl md:text-6xl text-[#FFF]
          backdrop-blur-sm
          border border-[var(--p-card-border)]
          border-l-[5px] border-l-red-700
          shadow-[0_0_20px_rgba(220,38,38,0.15)]
        "
      >
        <span className="block">Hello, I&apos;m</span>
        {/* The page's one H1 on desktop (and in the server HTML that search engines read) */}
        <h1 className="block">Ahmad Ali Javed</h1>
      </div>

      {/* Role card */}
      <div
        className="
          absolute left-4 md:left-8 top-36 sm:top-48 md:top-60 z-10 pl-4 md:pl-6
          rounded-sm
          bg-black/10
          px-3 py-2
          font-mono text-xl sm:text-2xl md:text-4xl text-[#FFF]
          backdrop-blur-sm
          border border-[var(--p-card-border)]
          border-l-[5px] border-l-red-700
          shadow-[0_0_20px_rgba(220,38,38,0.15)]
        "
      >
        I&apos;m a <span className="mx-2 text-red-600 font-bold">|</span>
        <TextLoop className="font-mono text-xl sm:text-2xl md:text-4xl">
          <span>Product Engineer</span>
          <span>Software Engineer</span>
          <span>ML Engineer</span>
        </TextLoop>
      </div>

      {/* Desktop cube instructions */}
      <div className="hidden md:block absolute right-8 top-20 z-10 rounded-sm bg-black/10 px-3 py-2 font-mono text-sm text-[#FFD700] backdrop-blur-sm">
        <strong>Click</strong>: add cube <strong>Shift + Click</strong>: remove
        cube
      </div>

      {/* Background — canvas (same colour underneath, so there is no flash while three.js loads) */}
      <div
        className="absolute top-0 h-full w-full"
        style={{ backgroundColor: canvasBg }}
      >
        {isDesktop && <InteractiveMeshCanvas
          backgroundColor={canvasBg}
          textColor="#ffffff/50"
          cubeColor={canvasCubeColor}
          rollOverColor={canvasRollOver}
          cubeSize={30}
          gridSize={800}
          initialCubesCount={8}
          enablePan={true}
          enableZoom={false}
          enableRotate={true}
        />}

        {/* Meet Ahmad — opens the profile reveal */}
        <motion.button
          onClick={() => setProfileRevealed(true)}
          className="absolute right-6 top-1/2 z-10 flex -translate-y-1/2 cursor-pointer items-center gap-3 rounded-sm border border-[var(--p-card-border)] border-l-[3px] border-l-red-600 bg-black/10 px-5 py-3.5 font-mono text-base text-[#FFD700] backdrop-blur-sm shadow-[0_0_24px_rgba(220,38,38,0.2)]"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.96 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
          </span>
          Meet Ahmad
        </motion.button>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-2/3 w-full" />

      {/* Footer */}
      <div className="z-90 absolute bottom-6 flex w-full flex-col items-center justify-center gap-5 text-[var(--p-text-secondary)]">
        <div className="relative">
          <FloatingActions />
        </div>
        <p className="max-w-3xl text-center text-sm md:text-xl leading-snug bg-black/10 px-4 md:px-0 text-[#a4a4a4]">
          Software &amp; product engineer and Data Science student at NUST SEECS.
          I work on Imagine Computer, ImagineArt&apos;s AI app builder, and I&apos;m
          building AquaPense, a computer-vision fish feeder, as my final year project.
        </p>
        <p className="max-w-2xl text-center text-xs md:text-sm leading-relaxed px-4 md:px-0 text-[#a4a4a4]">
          I work across the stack: React and TypeScript front ends, Python and
          FastAPI back ends, computer vision models, and AWS deployments with
          Docker, Kubernetes and CI/CD.
        </p>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center gap-1 opacity-40 pointer-events-none"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest">
            scroll
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="text-[#a4a4a4]"
          >
            <path
              d="M7 1v12M1 7l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>

      {/* Profile reveal overlay (triggered by clicking the special cube) */}
      <AnimatePresence>
        {profileRevealed && (
          <motion.div
            key="profile-reveal"
            className="absolute inset-0 z-[200] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Clicking anywhere on the dimmed background closes the view */}
            <div
              onClick={() => setProfileRevealed(false)}
              aria-hidden="true"
              className={`absolute inset-0 cursor-pointer backdrop-blur-md ${
                isDark ? "bg-black/60" : "bg-white/70"
              }`}
            />

            {/* Sits below the fixed 64px navbar so it never lands on "Hire me" */}
            <button
              onClick={() => setProfileRevealed(false)}
              aria-label="Close profile view"
              className="absolute right-4 top-20 z-20 flex h-11 items-center gap-2 rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] px-3 font-mono text-sm text-[var(--p-text-primary)] hover:border-red-600 hover:text-red-600 transition-colors md:right-8 md:top-24"
            >
              <X size={18} />
              Close
            </button>

            <motion.div
              className="relative flex flex-col items-center text-center"
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 12, opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <ProfileStack large />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </>
  );
};

export { Skiper36 };
