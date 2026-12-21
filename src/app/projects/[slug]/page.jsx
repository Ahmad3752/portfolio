import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogThemeToggle from "@/components/BlogThemeToggle";
import { projects } from "@/data/projects";
import { JsonLd, projectJsonLd } from "@/lib/seo";

// One page per project, so a search for the project's name has a page to land on.
// Everything shown comes from src/data/projects.js (the same text as the home page cards).
const all = projects.webApp;
const find = (slug) => all.find((p) => p.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
    return all.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = find(slug);
    if (!project) return {};

    const title = `${project.seoTitle ?? project.title} — Ahmad Ali Javed`;
    const description = shorten(project.description, 155);
    const image = project.image ?? "/Ahmad_ali_profile.png";
    return {
        title,
        description,
        alternates: { canonical: `/projects/${slug}` },
        openGraph: {
            type: "article",
            url: `/projects/${slug}`,
            siteName: "Ahmad Ali Javed",
            title,
            description,
            images: [image],
        },
    };
}

// Cut at a sentence or word boundary, so the description never ends mid-word.
function shorten(text, max) {
    if (text.length <= max) return text;
    const cut = text.slice(0, max);
    const sentence = cut.lastIndexOf(". ");
    if (sentence > max * 0.5) return cut.slice(0, sentence + 1);
    return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export default async function ProjectPage({ params }) {
    const { slug } = await params;
    const project = find(slug);
    if (!project) notFound();

    const others = all.filter((p) => p.slug !== slug);

    return (
        <main className="blog-wrap">
            <JsonLd data={projectJsonLd(project)} />
            <nav className="blog-nav" aria-label="Site">
                <Link href="/#projects">← All projects</Link>
                <span className="blog-nav-end">
                    <Link href="/blog">Blog</Link>
                    <BlogThemeToggle />
                </span>
            </nav>

            <article>
                <header className="post-header">
                    <p className="blog-meta">
                        Project · {project.timeline}
                    </p>
                    <h1 className="post-h1">{project.title}</h1>
                    <p className="post-dek">{project.subtitle}</p>
                </header>

                {project.image && (
                    <figure className="post-fig post-fig--hero">
                        <Image
                            src={project.image}
                            alt={`Screenshot of ${project.title}`}
                            width={1917}
                            height={827}
                            sizes="(max-width: 760px) 100vw, 664px"
                            priority
                        />
                    </figure>
                )}

                <div className="post">
                    <h2>What it is</h2>
                    <p>{project.description}</p>

                    <h2>Built with</h2>
                    <ul className="blog-tags" aria-label="Technologies">
                        {project.techStack.map((tech) => (
                            <li key={tech}>{tech}</li>
                        ))}
                    </ul>

                    {(project.blog || project.live || project.github) && (
                        <>
                            <h2>Links</h2>
                            <ul>
                                {project.blog && (
                                    <li>
                                        <Link href={project.blog}>Read the full write-up</Link>
                                    </li>
                                )}
                                {project.live && (
                                    <li>
                                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                                            Try the live app
                                        </a>
                                    </li>
                                )}
                                {project.github && (
                                    <li>
                                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                                            Source code on GitHub
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </>
                    )}
                </div>

                <footer className="post-foot">
                    <p>
                        Built by <Link href="/">Ahmad Ali Javed</Link>, a software and product engineer. Other
                        projects:{" "}
                        {others.map((p, i) => (
                            <span key={p.slug}>
                                <Link href={`/projects/${p.slug}`}>{p.title}</Link>
                                {i < others.length - 1 ? ", " : "."}
                            </span>
                        ))}
                    </p>
                    <p>
                        Need something like this built? <Link href="/hire">See what I can build for you</Link>.
                    </p>
                </footer>
            </article>
        </main>
    );
}
