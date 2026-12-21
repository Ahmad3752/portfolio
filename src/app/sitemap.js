import { posts } from "@/data/blog";
import { SITE_URL } from "@/lib/seo";

// Served at /sitemap.xml. New blog posts in src/data/blog.js are added automatically.
export default function sitemap() {
    return [
        { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
        { url: `${SITE_URL}/blog`, lastModified: posts[0]?.date, changeFrequency: "weekly", priority: 0.8 },
        ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: post.date,
            changeFrequency: "yearly",
            priority: 0.7,
        })),
    ];
}
