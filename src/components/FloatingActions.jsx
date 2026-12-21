"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    HiOutlineDocumentDownload,
    HiMail,
} from "react-icons/hi";
import {
    FaGithubAlt,
} from "react-icons/fa";
import { Loader2, Pause, Sun, Moon, Volume2, BookOpen } from "lucide-react";
import { useMediaQuery } from "@custom-react-hooks/use-media-query";
import { useTheme } from "next-themes";
import useVoiceIntro from "@/lib/useVoiceIntro";

export default function FloatingActions() {
    const [downloading, setDownloading] = useState(false);
    const [voiceState, toggleVoiceIntro] = useVoiceIntro();
    const isMobile = useMediaQuery("(max-width: 639px)");
    const { resolvedTheme, setTheme } = useTheme();
    const isDark = (resolvedTheme ?? "dark") !== "light";

    const handleDownload = () => {
        if (downloading) return;
        setDownloading(true);

        setTimeout(() => {
            const link = document.createElement("a");
            link.href = "/ahmad_ali_.pdf";
            link.download = "Ahmad-Ali-Javed-CV.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(() => setDownloading(false), 2000);
        }, 800);
    };

    const handleThemeToggle = () => {
        setTheme(isDark ? "light" : "dark");
    };

    const ExpandButton = ({ icon, text, onClick, href, internal = false, alwaysExpanded = false }) => {
        // On mobile: all buttons are icon-only (40px). On desktop: alwaysExpanded buttons stay open.
        const shouldExpand = !isMobile && alwaysExpanded;
        // Actions without a destination are buttons, not links (search engines expect every <a> to have an href).
        const Tag = href ? motion.a : motion.button;

        return (
            <Tag
                type={href ? undefined : "button"}
                aria-label={text}
                initial={shouldExpand ? "hover" : "rest"}
                animate={shouldExpand ? "hover" : "rest"}
                whileHover={!isMobile ? "hover" : undefined}
                variants={{
                    rest: { width: 40 },
                    hover: { width: 150 },
                }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                onClick={onClick}
                href={href}
                target={href && !internal ? "_blank" : undefined}
                rel={href && !internal ? "noopener noreferrer" : undefined}
                className="flex items-center overflow-hidden cursor-pointer h-10 bg-black/10 dark:bg-black/10 text-[var(--p-text-primary)] rounded-sm border border-[var(--p-card-border)] shadow-[0_4px_10px_var(--p-shadow-color)] hover:scale-[1.03] transition-transform"
            >
                {/* Icon */}
                <div className="flex items-center justify-center min-w-[40px]">
                    {icon}
                </div>

                {/* Text — hidden on mobile */}
                {!isMobile && (
                    <motion.span
                        variants={{
                            rest: { opacity: 0, x: -6 },
                            hover: { opacity: 1, x: 0 },
                        }}
                        transition={{ duration: 0.2, delay: 0.12 }}
                        className="whitespace-nowrap pr-4 font-mono text-[13px]"
                    >
                        {text}
                    </motion.span>
                )}
            </Tag>
        );
    };

    return (
        <div className="fixed bottom-6 left-4 sm:bottom-8 sm:left-8 z-[9999] hidden sm:flex flex-row gap-2 sm:gap-3">
            <ExpandButton
                text={downloading ? "Downloading..." : "Download CV"}
                onClick={handleDownload}
                alwaysExpanded={true}
                icon={
                    downloading ? (
                        <Loader2 size={22} className="animate-spin" />
                    ) : (
                        <HiOutlineDocumentDownload size={22} />
                    )
                }
            />

            <ExpandButton
                text={voiceState === "playing" ? "Pause Intro" : "Play Intro"}
                onClick={toggleVoiceIntro}
                alwaysExpanded={true}
                icon={
                    voiceState === "loading" ? (
                        <Loader2 size={22} className="animate-spin" />
                    ) : voiceState === "playing" ? (
                        <Pause size={22} />
                    ) : (
                        <Volume2 size={22} />
                    )
                }
            />

            <ExpandButton
                text="GitHub"
                href="https://github.com/Ahmad3752"
                icon={<FaGithubAlt size={22} />}
            />

            <ExpandButton
                text="Blog"
                href="/blog"
                internal={true}
                icon={<BookOpen size={20} />}
            />

            <ExpandButton
                text="Contact"
                href="mailto:ajaved.bsds23seecs@seecs.edu.pk"
                icon={<HiMail size={22} />}
            />

            <ExpandButton
                text={isDark ? "Light Mode" : "Dark Mode"}
                onClick={handleThemeToggle}
                icon={isDark ? <Sun size={22} /> : <Moon size={22} />}
            />
        </div>
    );
}
