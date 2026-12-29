// Blog posts, newest first. Each post's page lives in src/app/blog/<slug>/page.jsx.
// seoTitle and description are what search results show (keep them under ~60 and ~160 characters);
// title and summary are what the blog itself shows.
export const posts = [
    {
        slug: "agent-harnesses",
        title: "Building effective agent harnesses",
        seoTitle: "Building effective agent harnesses: notes and checklist",
        description:
            "How to build an AI agent harness: the loop, tools, guardrails, caching, compaction and subagents, with a TypeScript skeleton and a build checklist.",
        date: "2026-12-29",
        readTime: "7 min read",
        summary:
            "The model only generates text; the harness around it runs the tools, manages the context and says no. Notes on building one layer by layer, from Tejas Kumar’s workshop, plus where I’d be careful, a starter skeleton and a checklist.",
        tags: ["AI agents", "Agent harness", "Claude API", "TypeScript"],
    },
    {
        slug: "aquapense-part-1",
        title: "Teaching a camera to feed fish: AquaPense, part 1",
        seoTitle: "AquaPense part 1: teaching a camera to feed fish",
        description:
            "A fish feeder that watches the fish and tests the water first: a YOLO11n detector at 94.5% mAP50 on unseen footage, plus ESP32 sensors.",
        date: "2026-12-18",
        readTime: "12 min read",
        summary:
            "Feed is up to 40% of what a fish farm spends, and most feeders drop it on a timer without looking. How we built one that watches the fish and tests the water first, with a YOLO11n detector that scores 94.5% mAP50 on footage it never saw.",
        tags: ["Computer vision", "YOLO11n", "ESP32", "Final year project"],
    },
    {
        slug: "federated-emotion-recognition",
        title: "Training on children’s faces without collecting them",
        seoTitle: "Federated emotion recognition in autistic children",
        description:
            "How we trained one emotion-recognition model across three simulated clinics with federated learning, no photo leaving its clinic: 84.9% accuracy.",
        date: "2026-06-26",
        readTime: "7 min read",
        summary:
            "Photos of autistic children’s faces are some of the most sensitive data there is, so clinics can’t pool them. How we trained one emotion-recognition model across three simulated clinics with federated learning, without a single photo leaving its clinic, and reached 84.9% accuracy.",
        tags: ["Federated learning", "Computer vision", "Privacy", "PyTorch", "Research"],
    },
];

export function formatDate(iso) {
    return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}
