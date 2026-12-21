import { posts } from "@/data/blog";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/seo";

// Served at /sitemap.xml. New blog posts (src/data/blog.js) and projects (src/data/projects.js)
// are added automatically. lastModified tells search engines which pages changed, so they
// re-crawl those first: update a project's `updated` date, and SITE_UPDATED / HIRE_UPDATED below
// when the home or hire page changes.
const SITE_UPDATED = "2026-12-21";
const HIRE_UPDATED = "2026-12-21";
export default function sitemap() {
    return [
        { url: `${SITE_URL}/`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 1 },
        { url: `${SITE_URL}/hire`, lastModified: HIRE_UPDATED, changeFrequency: "monthly", priority: 0.9 },
        { url: `${SITE_URL}/blog`, lastModified: posts[0]?.date, changeFrequency: "weekly", priority: 0.8 },
        ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: post.updated ?? post.date,
            changeFrequency: "yearly",
            priority: 0.7,
        })),
        ...projects.webApp.map((project) => ({
            url: `${SITE_URL}/projects/${project.slug}`,
            lastModified: project.updated,
            changeFrequency: "monthly",
            priority: 0.6,
        })),
    ];
}
