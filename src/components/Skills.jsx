"use client";

import React from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/skills";

const groups = [
  {
    key: "aiml",
    label: "AI / ML / Vision",
    accent: true,
  },
  {
    key: "backend",
    label: "Backend",
    accent: false,
  },
  {
    key: "cloudDevOps",
    label: "Cloud / DevOps",
    accent: false,
  },
  {
    key: "programming",
    label: "Languages",
    accent: false,
  },
  {
    key: "frontend",
    label: "Frontend",
    accent: false,
  },
  {
    key: "research",
    label: "Research",
    accent: false,
  },
];

export default function Skills() {
  return (
    <section className="w-full bg-[var(--p-bg-primary)] text-[var(--p-text-primary)] py-24 px-6 md:px-16">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-600 mb-3">
          Technical Inventory
        </p>
        <h2 className="font-mono text-4xl md:text-5xl font-extrabold uppercase tracking-tight">
          Skills
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl">
        {groups.map((group, i) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            {/* Group label */}
            <div className={`flex items-center gap-2 mb-4`}>
              {group.accent && (
                <span className="block w-1 h-4 bg-red-600 rounded-sm shrink-0" />
              )}
              <p
                className={`font-mono text-xs uppercase tracking-[0.25em] ${
                  group.accent ? "text-red-500" : "text-[var(--p-text-secondary)]"
                }`}
              >
                {group.label}
              </p>
            </div>

            {/* Pills */}
            <div className="flex flex-wrap gap-2">
              {skills[group.key]?.map((skill, j) => (
                <span
                  key={j}
                  className={`rounded px-2.5 py-1 text-xs font-mono ${
                    group.accent
                      ? "bg-red-700/15 border border-red-700/30 text-red-500 dark:text-red-300"
                      : "bg-[var(--p-pill-bg)] border border-[var(--p-card-border)] text-[var(--p-text-secondary)]"
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
