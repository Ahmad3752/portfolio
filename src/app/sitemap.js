import { posts } from "@/data/blog";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/seo";

// Served at /sitemap.xml. New blog posts (src/data/blog.js) and projects (src/data/projects.js)
// are added automatically.
export default function sitemap() {
    return [
        { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
        { url: `${SITE_URL}/hire`, changeFrequency: "monthly", priority: 0.9 },
        { url: `${SITE_URL}/blog`, lastModified: posts[0]?.date, changeFrequency: "weekly", priority: 0.8 },
        ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: post.date,
            changeFrequency: "yearly",
            priority: 0.7,
        })),
        ...projects.webApp.map((project) => ({
            url: `${SITE_URL}/projects/${project.slug}`,
            changeFrequency: "monthly",
            priority: 0.6,
        })),
    ];
}
