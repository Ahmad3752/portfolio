import Link from "next/link";
import BlogThemeToggle from "@/components/BlogThemeToggle";
import { JsonLd, hireJsonLd } from "@/lib/seo";

// The page that answers "who can build this for me?" questions in Google and AI search.
// Every claim here comes from src/data (projects, experience, skills). Keep it that way:
// no made-up clients, prices or reviews.

const EMAIL = "ajaved.bsds23seecs@seecs.edu.pk";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Project or role enquiry")}`;

const services = [
    {
        name: "Computer vision systems",
        summary:
            "Camera systems that detect, count and measure things: objects on a line, animals, people, products. From collecting and labelling your own images to a trained model running on a laptop, server or small device.",
        proof: {
            text: "AquaPense: a YOLO11 fish detector that reaches 94.5% mAP50 on footage it never saw in training, trained on a custom dataset of 535 annotated images, with fish length and weight estimated from two cameras.",
            href: "/projects/aquapense",
        },
    },
    {
        name: "Private AI assistants",
        summary:
            "AI assistants and document search (RAG) that run on your own servers or cloud account, so company data never goes to an outside AI service.",
        proof: {
            text: "At Systems Limited I built RAG pipelines with locally hosted LLMs on sensitive telecom data, inside a security-compliant on-premise environment where no data left the company's infrastructure.",
            href: "/#experience",
        },
    },
    {
        name: "AI products and LLM apps",
        summary:
            "Apps that read documents, extract structured data and score or rank it, with fallbacks between AI providers so the app keeps working when one fails.",
        proof: {
            text: "DevLens scores developer CVs across 8 categories for 8 job roles and has been used by 300+ people. TALASH extracts 15+ fields from PDF CVs with a 3-way LLM fallback chain.",
            href: "/projects/devlens",
        },
    },
    {
        name: "Full-stack web apps",
        summary:
            "Complete web apps in TypeScript, JavaScript and Python: React and Next.js front ends, FastAPI or Node.js back ends, PostgreSQL, MongoDB and Redis.",
        proof: {
            text: "DevLens (React + FastAPI + Redis) and TALASH (FastAPI + PostgreSQL) were built end to end, from database to deployed app.",
            href: "/projects/talash",
        },
    },
    {
        name: "Cloud deployment and DevOps",
        summary:
            "Getting your app online and keeping it there: Docker, Kubernetes, CI/CD pipelines and infrastructure as code on AWS or Azure.",
        proof: {
            text: "A microservices platform on AWS EKS with Helm and keyless GitHub Actions deploys, plus a DevOps internship at Systems Limited (Docker, Kubernetes, Terraform, Azure DevOps, AWS).",
            href: "/projects/eks-microservices-platform",
        },
    },
    {
        name: "Product engineering",
        summary:
            "Turning a rough idea into something people can use: deciding what to build first, testing it the way real users would, and fixing what breaks.",
        proof: {
            text: "At ImagineArt I work on Imagine Computer, an AI app builder, building real products on it to find where it fails and turning those failures into roadmap fixes with the engineers.",
            href: "/#experience",
        },
    },
];

const steps = [
    ["A short call", "You explain the problem. I tell you honestly whether AI or computer vision is the right fit, and what a first version would look like."],
    ["A working prototype in about 3–4 weeks", "A first version you can try on your own data, not slides. The exact time depends on the scope and on how much data already exists."],
    ["Handover", "You get the code, the trained model if there is one, and notes on how to run it. I can also help deploy it."],
];

const faqs = [
    {
        q: "Who can build a computer vision prototype for a small business?",
        a: "I build computer vision prototypes for small teams: detection, counting and measuring from cameras. For AquaPense I trained a YOLO11 detector that reaches 94.5% mAP50 on unseen footage. A first working prototype usually takes about 3–4 weeks.",
    },
    {
        q: "How long does a computer vision prototype take?",
        a: "Usually about 3–4 weeks for a first working version. It is faster when labelled images already exist and slower when they have to be collected and labelled first.",
    },
    {
        q: "Can an AI assistant keep company data on our own servers?",
        a: "Yes. The model and the document search can run on your own servers or your own cloud account, so data never goes to an outside AI service. I have built RAG pipelines with locally hosted LLMs in an on-premise, security-compliant environment.",
    },
    {
        q: "Can the model run on a small device like a Raspberry Pi?",
        a: "Often yes, with a small model such as YOLO11n exported to a lighter format. Whether it is fast enough depends on the camera resolution and how many frames per second you need, so that is tested early in the prototype.",
    },
    {
        q: "Do you work remotely?",
        a: "Yes. I am based in Islamabad, Pakistan, and work remotely with clients and teams worldwide.",
    },
    {
        q: "Are you open to full-time roles?",
        a: "Yes. I am open to AI engineer, computer vision engineer and product engineer roles, remote or in Islamabad.",
    },
];

export const metadata = {
    title: "Hire a computer vision & AI engineer — Ahmad Ali Javed",
    description:
        "Computer vision systems, private AI assistants, full-stack apps and cloud deployment. Islamabad-based, working remotely worldwide. Prototypes in 3–4 weeks.",
    alternates: { canonical: "/hire" },
    openGraph: {
        type: "website",
        url: "/hire",
        siteName: "Ahmad Ali Javed",
        title: "Hire a computer vision & AI engineer — Ahmad Ali Javed",
        description:
            "Computer vision systems, private AI assistants, full-stack apps and cloud deployment. Prototypes in about 3–4 weeks.",
        images: ["/Ahmad_ali_profile.png"],
    },
};

export default function HirePage() {
    return (
        <main className="blog-wrap">
            <JsonLd data={hireJsonLd(services, faqs)} />
            <nav className="blog-nav" aria-label="Site">
                <Link href="/">← Ahmad Ali Javed</Link>
                <span className="blog-nav-end">
                    <Link href="/blog">Blog</Link>
                    <BlogThemeToggle />
                </span>
            </nav>

            <article>
                <header className="post-header">
                    <p className="blog-meta">Islamabad, Pakistan · Remote worldwide</p>
                    <h1 className="post-h1">Hire a computer vision &amp; AI engineer</h1>
                    <p className="post-dek">
                        I&apos;m Ahmad Ali Javed, a software and product engineer. I build computer vision systems,
                        private AI assistants and the web apps and cloud setup around them, and I get a working
                        prototype in front of you in about 3–4 weeks.
                    </p>
                    <p className="blog-meta" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
                        <a
                            href={MAILTO}
                            style={{ display: "inline-flex", alignItems: "center", minHeight: 44, padding: "0 20px", background: "#dc2626", color: "#fff", fontWeight: 700, textDecoration: "none", borderRadius: 2 }}
                        >
                            Hire me: send an email
                        </a>
                        <a href="/ahmad_ali_.pdf" download="Ahmad-Ali-Javed-CV.pdf">Download CV</a>
                    </p>
                </header>

                <div className="post">
                    <h2>What I build</h2>
                    {services.map((s) => (
                        <section key={s.name}>
                            <h3>{s.name}</h3>
                            <p>{s.summary}</p>
                            <p>
                                <strong>Done before:</strong> {s.proof.text}{" "}
                                <Link href={s.proof.href}>See it →</Link>
                            </p>
                        </section>
                    ))}

                    <h2>How it works</h2>
                    <ol>
                        {steps.map(([title, text]) => (
                            <li key={title}>
                                <strong>{title}.</strong> {text}
                            </li>
                        ))}
                    </ol>

                    <h2>Open to roles too</h2>
                    <p>
                        Besides project work, I&apos;m open to full-time AI engineer, computer vision engineer and
                        product engineer roles, remote or in Islamabad. I write TypeScript, JavaScript and Python,
                        and I&apos;m finishing a BS in Data Science at NUST SEECS.
                    </p>

                    <h2>Common questions</h2>
                    {faqs.map((f) => (
                        <section key={f.q}>
                            <h3>{f.q}</h3>
                            <p>{f.a}</p>
                        </section>
                    ))}

                    <h2>Get in touch</h2>
                    <p>
                        Email <a href={MAILTO}>{EMAIL}</a> with a few lines about what you need. Hire me for a
                        project, or tell me about a role.
                    </p>
                </div>

                <footer className="post-foot">
                    <p>
                        See the work behind this page: <Link href="/projects/aquapense">AquaPense</Link>,{" "}
                        <Link href="/projects/devlens">DevLens</Link>,{" "}
                        <Link href="/projects/eks-microservices-platform">EKS Microservices Platform</Link>,{" "}
                        <Link href="/projects/talash">TALASH</Link>, and the <Link href="/blog">blog</Link>.
                    </p>
                </footer>
            </article>
        </main>
    );
}
