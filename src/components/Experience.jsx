"use client";

import React from "react";
import { motion } from "framer-motion";
import { experience } from "@/data/experience";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: "easeOut" },
  }),
};

export default function Experience() {
  return (
    <section className="w-full bg-[var(--p-bg-deep)] text-[var(--p-text-primary)] pt-7 pb-24 md:py-24 px-6 md:px-16">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-600 mb-3">
          Work History
        </p>
        <h2 className="font-mono text-4xl md:text-5xl font-extrabold uppercase tracking-tight">
          Experience
        </h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-4xl">
        {/* Vertical line */}
        <div className="absolute left-0 top-0 h-full w-px bg-[var(--p-card-border)] hidden md:block" />

        <div className="flex flex-col gap-14">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="md:pl-10 relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[4.5px] top-2 hidden md:block w-2.5 h-2.5 rounded-full bg-red-700 border-2 border-[var(--p-dot-border)]" />

              {/* Header row */}
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
                <div>
                  <h3 className="font-mono text-lg font-bold text-[var(--p-text-primary)]">
                    {exp.title}
                  </h3>
                  <p className="font-mono text-sm text-red-500">
                    {exp.company}
                    {exp.location && (
                      <span className="text-[var(--p-text-secondary)] ml-2">· {exp.location}</span>
                    )}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--p-text-secondary)] whitespace-nowrap">
                  {exp.timeline}
                </span>
              </div>

              {/* Summary */}
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mt-3 max-w-2xl">
                {exp.summary}
              </p>

              {/* Highlights */}
              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <span className="text-red-600 mt-0.5 shrink-0">›</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech stack */}
              {exp.techStack && exp.techStack.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.techStack.map((tech, k) => (
                    <span
                      key={k}
                      className="rounded bg-[var(--p-pill-bg)] px-2 py-1 text-xs font-mono text-[var(--p-text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Bottom border */}
              {i < experience.length - 1 && (
                <div className="mt-12 border-b border-[var(--p-card-border)] md:hidden" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
