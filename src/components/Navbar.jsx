"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

// Section links scroll within the home page; Blog is its own page.
const sections = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "publications", label: "Publications" },
];

const CV_PATH = "/ahmad_ali_.pdf";
const CV_NAME = "Ahmad-Ali-Javed-CV.pdf";
const EMAIL = "mailto:ajaved.bsds23seecs@seecs.edu.pk";

export default function Navbar() {
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const { resolvedTheme, setTheme } = useTheme();
    const isDark = (resolvedTheme ?? "dark") !== "light";

    // Highlight the section in view.
    useEffect(() => {
        const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        els.forEach((el) => observer.observe(el));

        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    // Close the phone menu with Escape.
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const goTo = (e, id) => {
        const el = document.getElementById(id);
        if (!el) return;
        e.preventDefault();
        setOpen(false);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", id === "home" ? "/" : `#${id}`);
    };

    const linkClass = (id) =>
        `relative px-1 py-2 transition-colors ${
            active === id
                ? "text-[var(--p-text-primary)]"
                : "text-[var(--p-text-secondary)] hover:text-[var(--p-text-primary)]"
        }`;

    return (
        <header
            className={`fixed inset-x-0 top-0 z-[900] transition-colors duration-300 ${
                open
                    ? "bg-[var(--p-bg-deep)] border-b border-[var(--p-card-border)]"
                    : scrolled
                      ? "bg-[var(--p-bg-deep)]/85 backdrop-blur-md border-b border-[var(--p-card-border)]"
                      : "bg-transparent border-b border-transparent"
            }`}
        >
            <nav
                aria-label="Main"
                className="mx-auto flex h-16 items-center justify-between gap-6 px-4 md:px-8"
            >
                {/* Monogram */}
                <a
                    href="#home"
                    onClick={(e) => goTo(e, "home")}
                    aria-label="AJ, Ahmad Ali Javed, back to top"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-red-700/70 bg-red-700/10 font-mono text-sm font-extrabold tracking-tight text-[var(--p-text-primary)] transition-colors hover:bg-red-700/25"
                >
                    AJ
                </a>

                {/* Desktop links */}
                <ul className="hidden flex-1 items-center gap-6 font-mono text-[13px] lg:flex lg:gap-8 lg:pl-8">
                    {sections.map((s) => (
                        <li key={s.id}>
                            <a
                                href={`#${s.id}`}
                                onClick={(e) => goTo(e, s.id)}
                                aria-current={active === s.id ? "true" : undefined}
                                className={linkClass(s.id)}
                            >
                                {s.label}
                                {active === s.id && (
                                    <span className="absolute inset-x-1 -bottom-0.5 h-0.5 bg-red-600" aria-hidden="true" />
                                )}
                            </a>
                        </li>
                    ))}
                    <li>
                        <Link
                            href="/blog"
                            className="px-1 py-2 text-[var(--p-text-secondary)] transition-colors hover:text-[var(--p-text-primary)]"
                        >
                            Blog
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/hire"
                            className="px-1 py-2 text-[var(--p-text-secondary)] transition-colors hover:text-[var(--p-text-primary)]"
                        >
                            Services
                        </Link>
                    </li>
                </ul>

                {/* Desktop actions */}
                <div className="hidden items-center gap-5 lg:flex">
                    <a
                        href={CV_PATH}
                        download={CV_NAME}
                        className="font-mono text-[13px] text-[var(--p-text-secondary)] transition-colors hover:text-[var(--p-text-primary)]"
                    >
                        Download CV
                    </a>
                    <a
                        href={EMAIL}
                        className="inline-flex h-10 items-center rounded-sm border border-[var(--p-text-primary)] px-5 font-mono text-[13px] font-bold text-[var(--p-text-primary)] transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white"
                    >
                        Hire me
                    </a>
                </div>

                {/* Phone and tablet: theme toggle (phones only, the floating bar has one from sm up) and menu button */}
                <div className="flex items-center gap-2 lg:hidden">
                <button
                    type="button"
                    onClick={() => setTheme(isDark ? "light" : "dark")}
                    aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                    className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--p-card-border)] text-[var(--p-text-primary)] sm:hidden"
                >
                    {isDark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? "Close menu" : "Open menu"}
                    className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--p-card-border)] text-[var(--p-text-primary)]"
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
                </div>
            </nav>

            {/* Phone and tablet menu */}
            {open && (
                <div id="mobile-menu" className="border-t border-[var(--p-card-border)] px-4 pb-6 pt-2 lg:hidden">
                    <ul className="font-mono text-[15px]">
                        {sections.map((s) => (
                            <li key={s.id}>
                                <a
                                    href={`#${s.id}`}
                                    onClick={(e) => goTo(e, s.id)}
                                    aria-current={active === s.id ? "true" : undefined}
                                    className={`flex min-h-12 items-center border-b border-[var(--p-card-border)] ${
                                        active === s.id ? "text-[var(--p-text-primary)]" : "text-[var(--p-text-secondary)]"
                                    }`}
                                >
                                    {active === s.id && <span className="mr-3 h-4 w-0.5 bg-red-600" aria-hidden="true" />}
                                    {s.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="/blog"
                                onClick={() => setOpen(false)}
                                className="flex min-h-12 items-center border-b border-[var(--p-card-border)] text-[var(--p-text-secondary)]"
                            >
                                Blog
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/hire"
                                onClick={() => setOpen(false)}
                                className="flex min-h-12 items-center border-b border-[var(--p-card-border)] text-[var(--p-text-secondary)]"
                            >
                                Services
                            </Link>
                        </li>
                    </ul>
                    <div className="mt-5 flex gap-3 font-mono text-[13px]">
                        <a
                            href={CV_PATH}
                            download={CV_NAME}
                            className="inline-flex h-11 flex-1 items-center justify-center rounded-sm border border-[var(--p-card-border)] text-[var(--p-text-primary)]"
                        >
                            Download CV
                        </a>
                        <a
                            href={EMAIL}
                            className="inline-flex h-11 flex-1 items-center justify-center rounded-sm bg-red-600 font-bold text-white"
                        >
                            Hire me
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
