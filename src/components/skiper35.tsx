"use client";

import Image from "next/image";

import { useMediaQuery } from "@/lib/useMediaQuery";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { useTheme } from "next-themes";
import { projects as projectData } from "@/data/projects";

const Skiper35 = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const { resolvedTheme } = useTheme();
  const isDark = (resolvedTheme ?? "dark") !== "light";

  const activeColor = isDark ? "#F1F1F1" : "#1c1916";
  // Dimmed, but still readable: at least 4.5:1 contrast on the page background (WCAG AA).
  const inactiveColor = isDark
    ? "rgba(241,241,241,0.55)"
    : "rgba(28,25,22,0.65)";

  const allProjects = [...projectData.webApp];

  return (
    <section className="relative h-full w-full bg-[var(--p-bg-primary)] text-[var(--p-text-primary)] overflow-hidden">

      {/* Right Side Vertical Title */}
      <motion.div
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 items-center justify-center pointer-events-none"
        animate={{ y: [0, -20, 0] }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <h2 className="origin-center text-[6vw] font-extrabold tracking-widest uppercase select-none text-transparent stroke-text leading-[0.9]">
          Featured <br /> Projects.
        </h2>
      </motion.div>

      <div className="overflow-hidden md:h-full">
        <motion.div className="mx-auto flex w-full flex-col md:h-full md:flex-row lg:min-w-[1600px]">
          {allProjects.map((project, index) => (
            <motion.div
              key={index}
              className="relative h-full w-full cursor-pointer border-0 border-[var(--p-card-border)] lg:border-r"
              onClick={isMobile ? () => setSelectedIndex(index) : undefined}
              onMouseEnter={
                !isMobile ? () => setSelectedIndex(index) : undefined
              }
              initial={
                isMobile
                  ? { height: "4rem", width: "100%" }
                  : { width: "4rem", height: "100%" }
              }
              animate={
                isMobile
                  ? {
                      height: selectedIndex === index ? "640px" : "4rem",
                      width: "100%",
                    }
                  : {
                      width: selectedIndex === index ? "50rem" : "4rem",
                    }
              }
              transition={{ stiffness: 200, damping: 25, type: "spring" }}
            >
              {/* ── Mobile: full-width header at top ── */}
              <motion.div
                className="md:hidden absolute top-0 left-0 w-full flex items-center justify-between px-4 py-3 border-b border-[var(--p-card-border)] z-10"
                animate={{
                  color:
                    selectedIndex === index ? activeColor : inactiveColor,
                }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-semibold text-xl truncate pr-2">
                  {project.title}
                </p>
                <AnimatePresence>
                  {selectedIndex === index && (
                    <motion.p
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.3 }}
                      className="font-mono text-sm shrink-0 text-[var(--p-text-secondary)]"
                    >
                      {project.timeline}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* ── Desktop: rotated sidebar label at bottom-left ── */}
              <motion.div
                className="hidden md:flex absolute bottom-6 left-6 w-max origin-bottom-left -rotate-90 origin-left justify-between gap-6 text-[1.8vw] font-semibold"
                animate={{
                  color:
                    selectedIndex === index ? activeColor : inactiveColor,
                }}
                transition={{ duration: 0.3 }}
              >
                <p>{project.title}</p>

                <AnimatePresence>
                  {selectedIndex === index && (
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {project.timeline}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* ── Expanded content ── */}
              <motion.div
                className="h-full p-3 md:p-6 flex flex-col"
                animate={{
                  opacity: selectedIndex === index ? 1 : 0,
                }}
              >
                {selectedIndex === index && (
                  <div className="ml-2 md:ml-20 h-full flex flex-col overflow-y-auto pt-12 md:pt-0">

                    {/* Project image */}
                    {project.image && (
                      <div className="mt-6 mb-2">
                        <Image
                          src={project.image}
                          alt={`Screenshot of ${project.title}`}
                          width={1917}
                          height={827}
                          sizes="400px"
                          className="rounded-sm h-40 w-auto object-cover opacity-85 border border-[var(--p-card-border)] shadow-sm dark:shadow-none"
                        />
                      </div>
                    )}

                    {/* Subtitle */}
                    {project.subtitle && (
                      <p className="mt-4 text-xs font-mono text-red-500 uppercase tracking-widest">
                        {project.subtitle}
                      </p>
                    )}

                    {/* Description */}
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Links */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] px-3 py-1.5 text-xs font-mono text-[var(--p-text-secondary)] hover:bg-[var(--p-pill-bg)] transition-colors"
                      >
                        Project details →
                      </a>
                      {project.blog && (
                        <a
                          href={project.blog}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-red-700/60 bg-red-700/10 px-3 py-1.5 text-xs font-mono text-red-500 dark:text-red-400 hover:bg-red-700/20 transition-colors"
                        >
                          Read the write-up →
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm border border-red-700/60 bg-red-700/10 px-3 py-1.5 text-xs font-mono text-red-500 dark:text-red-400 hover:bg-red-700/20 transition-colors"
                        >
                          Live →
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] px-3 py-1.5 text-xs font-mono text-[var(--p-text-secondary)] hover:bg-[var(--p-pill-bg)] transition-colors"
                        >
                          GitHub →
                        </a>
                      )}
                    </div>

                    {/* Tech Stack — mt-4 (no mt-auto, no bottom-fighting) */}
                    <div className="mt-4 flex flex-wrap gap-2 pb-4 pt-4">
                      {project.techStack?.map((tech, i) => (
                        <span
                          key={i}
                          className="rounded bg-[var(--p-pill-bg)] px-2 py-1 text-xs text-[var(--p-text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export { Skiper35 };
