import { SITE_URL } from "@/lib/seo";

// Served at /robots.txt: every crawler may read the whole site, and the sitemap lists the pages.
export default function robots() {
    return {
        rules: { userAgent: "*", allow: "/" },
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
