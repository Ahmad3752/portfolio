"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Records the clicks that matter for a portfolio, wherever the link is on the page:
//   cv_download   - any link to a .pdf (the CV)
//   hire_me_click - the "Hire me" buttons (mailto)
//   contact_click - any other mailto: link
//   profile_click - links to GitHub or LinkedIn
// Each event goes to Vercel Analytics (custom events show on paid Vercel plans) and to
// Google Analytics when NEXT_PUBLIC_GA_ID is set (see layout.js).
function eventFor(href) {
    if (/\.pdf($|\?)/i.test(href)) return ["cv_download", {}];
    if (href.startsWith("mailto:")) return ["contact_click", {}];
    if (/linkedin\.com/i.test(href)) return ["profile_click", { profile: "linkedin" }];
    if (/github\.com/i.test(href)) return ["profile_click", { profile: "github" }];
    return null;
}

export default function ConversionTracking() {
    useEffect(() => {
        const onClick = (event) => {
            const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
            if (!link) return;
            const found = eventFor(link.getAttribute("href") || "");
            if (!found) return;

            let [name, params] = found;
            const label = (link.getAttribute("aria-label") || link.textContent || "").trim().slice(0, 40);
            if (name === "contact_click" && /hire/i.test(label)) name = "hire_me_click";
            const data = { ...params, label };

            track(name, data);
            if (typeof window.gtag === "function") window.gtag("event", name, data);
        };

        // Capture phase, so the event is recorded before the browser leaves the page.
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);

    return null;
}
