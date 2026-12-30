"use client";

import React from "react";
import { motion } from "framer-motion";
import { publications } from "@/data/publications";
import { certifications } from "@/data/certifications";

export default function PublicationsCertifications() {
  return (
    <section className="w-full bg-[var(--p-bg-deep)] text-[var(--p-text-primary)] py-24 px-6 md:px-16">

      {/* ── Publications ────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-600 mb-3">
          Peer-Reviewed Research
        </p>
        <h2 className="font-mono text-4xl md:text-5xl font-extrabold uppercase tracking-tight">
          Publications
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mb-24">
        {publications.map((pub, i) => (
          <motion.a
            key={i}
            href={pub.link}
            target={pub.link ? "_blank" : undefined}
            rel={pub.link ? "noopener noreferrer" : undefined}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="group block rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] p-6 hover:border-red-700/50 hover:bg-[var(--p-pill-bg)] transition-colors"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-red-500 mb-2">
              {pub.conference} · {pub.location}
            </p>
            <h3 className="font-mono text-sm font-semibold text-[var(--p-text-primary)] leading-snug mb-3 group-hover:text-[var(--p-text-primary)] transition-colors">
              {pub.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              {pub.description}
            </p>
            <p className="mt-4 font-mono text-xs text-red-600 group-hover:text-red-400 transition-colors">
              {pub.link ? (pub.linkLabel ?? "View on IEEE Xplore →") : "Publication link coming soon"}
            </p>
          </motion.a>
        ))}
      </div>

      {/* ── Certifications ──────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-600 mb-3">
          Verified Credentials
        </p>
        <h2 className="font-mono text-4xl md:text-5xl font-extrabold uppercase tracking-tight">
          Certifications
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
        {certifications.map((cert, i) => (
          <motion.a
            key={i}
            href={cert.link}
            target={cert.link ? "_blank" : undefined}
            rel={cert.link ? "noopener noreferrer" : undefined}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="group block rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] p-6 hover:border-red-700/50 hover:bg-[var(--p-pill-bg)] transition-colors"
          >
            <h3 className="font-mono text-sm font-semibold text-[var(--p-text-primary)] leading-snug mb-2 group-hover:text-[var(--p-text-primary)] transition-colors">
              {cert.name}
            </h3>
            <p className="font-mono text-xs text-[var(--p-text-secondary)] mb-4">
              {cert.issuer}
            </p>
            {cert.link && (
              <p className="font-mono text-xs text-red-600 group-hover:text-red-400 transition-colors">
                Verify credential →
              </p>
            )}
          </motion.a>
        ))}
      </div>

      {/* ── Education ───────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-24 mb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-600 mb-3">
          Academic Background
        </p>
        <h2 className="font-mono text-4xl md:text-5xl font-extrabold uppercase tracking-tight">
          Education
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="max-w-xl rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] p-6"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-red-500 mb-2">
          September 2023 – Expected 2027
        </p>
        <h3 className="font-mono text-base font-bold text-[var(--p-text-primary)] mb-1">
          B.S. in Data Science
        </h3>
        <p className="font-mono text-sm text-[var(--p-text-secondary)]">
          National University of Sciences and Technology (NUST), SEECS
        </p>
        <p className="font-mono text-xs text-[var(--p-text-muted)] mt-1">
          Islamabad, Pakistan
        </p>
      </motion.div>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-24 pt-10 border-t border-[var(--p-card-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      >
        <div>
          <p className="font-mono text-sm font-bold text-[var(--p-text-primary)]">Ahmad Ali Javed</p>
          <p className="font-mono text-xs text-[var(--p-text-secondary)]">Software &amp; Product Engineer · Islamabad, Pakistan</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[var(--p-text-secondary)]">
          <a
            href="mailto:ajaved.bsds23seecs@seecs.edu.pk"
            className="hover:text-red-400 transition-colors"
          >
            ajaved.bsds23seecs@seecs.edu.pk
          </a>
          <a
            href="https://github.com/Ahmad3752"
            target="_blank"
            rel="me noopener noreferrer"
            className="hover:text-red-400 transition-colors"
          >
            github.com/Ahmad3752
          </a>
          <a
            href="https://www.linkedin.com/in/ahmad-ali-javed"
            target="_blank"
            rel="me noopener noreferrer"
            className="hover:text-red-400 transition-colors"
          >
            linkedin.com/in/ahmad-ali-javed
          </a>
        </div>
      </motion.div>

    </section>
  );
}
