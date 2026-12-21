import Link from "next/link";
import BlogThemeToggle from "@/components/BlogThemeToggle";
import { posts, formatDate } from "@/data/blog";

const title = "Blog: computer vision and ML — Ahmad Ali Javed";
const description =
    "Write-ups by Ahmad Ali Javed on computer vision, federated learning and product engineering: the decisions, the numbers, and what didn’t work.";

export const metadata = {
    title,
    description,
    alternates: { canonical: "/blog" },
    openGraph: {
        type: "website",
        url: "/blog",
        siteName: "Ahmad Ali Javed",
        title,
        description,
        images: ["/Ahmad_ali_profile.png"],
    },
};

export default function BlogIndex() {
    return (
        <main className="blog-wrap blog-wrap--wide">
            <nav className="blog-nav" aria-label="Site">
                <Link href="/">← Back to portfolio</Link>
                <span className="blog-nav-end">
                    <span className="name">Ahmad Ali Javed</span>
                    <BlogThemeToggle />
                </span>
            </nav>

            <p className="blog-eyebrow">Notes and write-ups</p>
            <h1 className="blog-title">
                <span className="brace" aria-hidden="true">
                    {"{"}
                </span>
                <span>Blog</span>
                <span className="brace" aria-hidden="true">
                    {"}"}
                </span>
            </h1>
            <p className="blog-intro">
                Write-ups on what I build and research, mostly computer vision, federated learning and product
                engineering: the decisions, the numbers, and what didn’t work.
            </p>

            <ul className="blog-list" aria-label="Posts">
                {posts.map((post) => (
                    <li key={post.slug}>
                        <Link href={`/blog/${post.slug}`} className="blog-card">
                            <p className="blog-meta">
                                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime}
                            </p>
                            <h2>{post.title}</h2>
                            <p className="sum">{post.summary}</p>
                            <ul className="blog-tags" aria-label="Tags">
                                {post.tags.map((tag) => (
                                    <li key={tag}>{tag}</li>
                                ))}
                            </ul>
                            <span className="go">Read the post →</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}
