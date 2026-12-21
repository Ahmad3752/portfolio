// Shared SEO data: the site URL and the JSON-LD (schema.org) blocks search engines and AI tools read.
// Every fact here also appears on the site itself (src/data/*.js).

export const SITE_URL = "https://ahmadjaved.vercel.app";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const siteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": WEBSITE_ID,
            url: `${SITE_URL}/`,
            name: "Ahmad Ali Javed",
            inLanguage: "en",
            publisher: { "@id": PERSON_ID },
        },
        {
            "@type": "Person",
            "@id": PERSON_ID,
            name: "Ahmad Ali Javed",
            url: `${SITE_URL}/`,
            image: `${SITE_URL}/Ahmad_ali_profile.png`,
            jobTitle: "Software & Product Engineer",
            description:
                "Software and product engineer and Data Science student at NUST SEECS, Islamabad. Works on Imagine Computer at ImagineArt and is building AquaPense, a computer-vision fish feeder.",
            worksFor: {
                "@type": "Organization",
                name: "ImagineArt (Vyro AI)",
                url: "https://www.imagine.art/",
            },
            affiliation: {
                "@type": "CollegeOrUniversity",
                name: "National University of Sciences and Technology (NUST), School of Electrical Engineering and Computer Science (SEECS)",
            },
            address: {
                "@type": "PostalAddress",
                addressLocality: "Islamabad",
                addressCountry: "PK",
            },
            knowsAbout: [
                "Product engineering",
                "Computer vision",
                "YOLO object detection",
                "Federated learning",
                "Retrieval-augmented generation",
                "React",
                "Python",
                "FastAPI",
                "AWS",
                "Docker",
                "Kubernetes",
            ],
            sameAs: ["https://github.com/Ahmad3752", "https://www.linkedin.com/in/ahmad-ali-javed"],
        },
    ],
};

// The home page is the profile page about the person above.
export const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: `${SITE_URL}/`,
    name: "Ahmad Ali Javed — Software & Product Engineer",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
};

export function blogPostingJsonLd(post, image) {
    const url = `${SITE_URL}/blog/${post.slug}`;
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        ...(image ? { image: `${SITE_URL}${image}` } : {}),
        datePublished: post.date,
        inLanguage: "en",
        keywords: post.tags,
        author: { "@type": "Person", "@id": PERSON_ID, name: "Ahmad Ali Javed", url: `${SITE_URL}/` },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
    };
}

// A project page: the project itself (SoftwareSourceCode, or SoftwareApplication when it is live),
// made by the person above. Only facts from src/data/projects.js are used.
export function projectJsonLd(project) {
    const url = `${SITE_URL}/projects/${project.slug}`;
    return {
        "@context": "https://schema.org",
        "@type": project.live ? "SoftwareApplication" : "SoftwareSourceCode",
        "@id": `${url}#project`,
        name: project.title,
        alternateName: project.subtitle,
        description: project.description,
        url,
        ...(project.live ? { applicationCategory: "WebApplication", operatingSystem: "Web" } : {}),
        ...(project.github ? { codeRepository: project.github } : {}),
        ...(project.image ? { image: `${SITE_URL}${project.image}` } : {}),
        keywords: project.techStack,
        author: { "@type": "Person", "@id": PERSON_ID, name: "Ahmad Ali Javed", url: `${SITE_URL}/` },
        isPartOf: { "@id": WEBSITE_ID },
    };
}

// Renders one JSON-LD block. "<" is escaped so text in the data can never close the script tag.
export function JsonLd({ data }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}
