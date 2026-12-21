// Projects: the home page cards AND the case-study pages at /projects/<slug>.
//
// Every project fills the same boxes (the "content model"). The page, its SEO, its structured
// data and the sitemap are built from these boxes, so a new project only needs a new entry here
// (plus one line in public/llms.txt). How to write each box: docs/CONTENT-GUIDE.md.
// Only real facts: never present an estimate or a guess as a result.
//
// Required boxes
//   slug            URL name, lowercase-with-dashes: /projects/<slug>
//   title           Project name
//   subtitle        One line: what it is
//   seoTitle        Search result title, under ~45 characters (" — Ahmad Ali Javed" is added)
//   metaDescription Search result text, 120–155 characters, with the main keyword and one number
//   timeline        "Sep 2026 – Present", "2025"…
//   updated         Date the page last changed, "YYYY-MM-DD". Change it on every edit: the sitemap
//                   sends it to Google so changed pages are re-crawled first.
//   role            What I did, one line
//   team            "Solo", "Team of 3"…
//   description     Home page card text (one paragraph)
//   techStack       Tools, most important first
//   caseStudy       The page itself:
//     problem       2–3 sentences: who has the problem, why it costs them
//     solution      2–3 sentences: what I built, in plain words
//     myRole        2–4 sentences: my part, naming the team when there is one
//     howItWorks    3–6 steps: { title, text }
//     results       3–6 numbers or concrete facts: { value, label }. Real and measured.
//     lessons       1–3 things that went wrong or that I learned (optional, recommended)
//     faqs          2–4 questions people would type into Google: { q, a }
// Optional boxes
//   github, live, blog, image (a file in /public; 1917×827 screenshots work best)

export const projects = {
    webApp: [
        {
            slug: "aquapense",
            title: "AquaPense",
            subtitle: "Smart Fish Feeder: Final Year Project",
            seoTitle: "AquaPense: YOLO fish detection feeder",
            metaDescription:
                "Case study: a fish feeder that watches the fish and tests the water first. YOLO11n detector at 94.5% mAP50 on unseen footage, ESP32 sensors, two cameras.",
            timeline: "Sep 2026 – Present",
            updated: "2026-12-21",
            role: "Data pipeline, sensing and hardware; detector and dashboard work",
            team: "Team of 3, NUST SEECS with NARC",
            description:
                "Final year project at NUST SEECS with NARC (team of 3). A multimodal system that uses computer vision and water-quality data to decide when, where and how much to feed fish. Trained a YOLO11 fish detector on a custom annotated aquarium dataset of 535 images and estimated fish length, weight and daily feed from the detections. Built the data pipeline that time-aligns camera frames with live sensor readings from ESP32 nodes into a labelled multimodal dataset, and improved the React monitoring dashboard.",
            techStack: ["Python", "PyTorch", "YOLO11", "OpenCV", "FastAPI", "React", "ESP32"],
            blog: "/blog/aquapense-part-1",
            caseStudy: {
                problem:
                    "Feed is up to 40% of what a fish farm spends, and most feeders drop the same amount on a timer without looking. Too little and the fish grow slowly and fight; too much and uneaten pellets rot and spoil the water.",
                solution:
                    "A feeder that looks before it feeds. Two cameras watch the fish, an ESP32 node measures the water (pH, temperature, turbidity), and the system turns both into a suggested feed amount, then checks how the fish responded to shape the next one.",
                myRole:
                    "AquaPense is built by Asif Khan, Muhammad Afaan and me, in the SEECS lab at NUST with NARC. My part is sensing and hardware: the ESP32 sensor and feeder nodes, choosing the load cell, and the data pipeline that records the cameras and calibrated sensors together on one clock. I also worked on the detector and the React dashboard.",
                howItWorks: [
                    {
                        title: "Record",
                        text: "Two network cameras record the 110-litre tank at 5 frames a second while the ESP32 sends water readings. The laptop's clock is the master, so every frame and reading share one timeline.",
                    },
                    {
                        title: "Detect",
                        text: "A YOLO11n model finds every fish in each frame in about 38 ms on the laptop GPU, fully offline.",
                    },
                    {
                        title: "Measure",
                        text: "Both cameras are calibrated from the tank's own edges, so each fish is placed in 3D and measured along its body. Length becomes weight with the FishBase formula for goldfish.",
                    },
                    {
                        title: "Decide",
                        text: "From the fish weights it suggests a daily ration (about 2.7 g for the test tank at 2% of body weight), then adjusts the next feed by how much was eaten.",
                    },
                    {
                        title: "Watch",
                        text: "A React and TypeScript dashboard shows live cameras, water readings, each feed and alerts.",
                    },
                ],
                results: [
                    { value: "94.5%", label: "mAP50 on a feed the model never saw (front camera)" },
                    { value: "38 ms", label: "to analyse one camera frame on the laptop GPU" },
                    { value: "535", label: "hand-labelled images, 7,564 fish boxes" },
                    { value: "0.35 cm", label: "average error of the two-camera calibration" },
                    { value: "49 / 52", label: "release 1 requirements built" },
                ],
                lessons: [
                    "Our first model scored 98.5%, but frames from the same recording were in both training and test. Split by recording, it scored 90.6%, so we now always split by recording.",
                    "Feed settling on the glass blurred the camera. Retraining on blurred recordings raised the front camera from 90.6% to 94.5% and the side camera from 59.2% to 73.7%.",
                    "Still open: the side camera is below target, and no fish has been weighed on a scale yet, so weights are estimates.",
                ],
                faqs: [
                    {
                        q: "How accurate is YOLO11 at detecting fish in a tank?",
                        a: "In AquaPense, YOLO11n reached 94.5% mAP50 on a front-camera recording it never saw in training, trained on 535 labelled images. The side camera, which sees fish stacked behind each other, reached 73.7%.",
                    },
                    {
                        q: "Can a camera estimate a fish's weight?",
                        a: "Yes, approximately. AquaPense measures each fish's length from two calibrated cameras and converts it with the FishBase length-weight formula for goldfish. The estimates have not been checked on a scale yet.",
                    },
                    {
                        q: "Does it need the internet?",
                        a: "No. A laptop next to the tank runs detection and the data pipeline offline, and the ESP32 gets its time from the local backend.",
                    },
                ],
            },
        },

        {
            slug: "devlens",
            title: "DevLens",
            subtitle: "AI Developer CV Scoring Platform",
            seoTitle: "DevLens: AI developer CV scoring",
            metaDescription:
                "Case study: an AI app that reads developer CVs and scores them across 8 categories for 8 job roles. LangGraph, FastAPI, React, Redis. Used by 300+ people.",
            timeline: "Apr – May 2026",
            updated: "2026-12-21",
            role: "Built it end to end: AI pipeline, back end, front end, deployment",
            team: "Solo",
            description:
                "AI-powered developer evaluation and profiling platform that automatically extracts structured information from CVs and scores developers across 8 categories for 8 job roles. Built with a two-step LangGraph extraction pipeline, multiple LLM providers (OpenRouter with AWS Bedrock fallback), Redis caching for performance, and deployed with Docker on Render. Used by 300+ users.",
            techStack: [
                "FastAPI",
                "React",
                "LangGraph",
                "Python",
                "OpenRouter",
                "AWS Bedrock",
                "Redis",
                "Docker",
                "GitHub Actions",
            ],
            github: "https://github.com/Ahmad3752/DevLens",
            live: "https://devlens-82ur.onrender.com/",
            image: "/devlens.png",
            caseStudy: {
                problem:
                    "Reading developer CVs by hand is slow, and two reviewers often judge the same CV differently. There is no consistent way to compare a candidate's skills, experience and practices against the role they applied for.",
                solution:
                    "DevLens reads a PDF CV, pulls out a structured developer profile, and scores it across 8 categories for 8 job roles such as full-stack, backend, frontend and DevOps, so every CV is judged the same way.",
                myRole:
                    "I built DevLens end to end: the LangGraph extraction pipeline, the scoring modules, the FastAPI back end, the React front end, and the Docker deployment on Render with GitHub Actions.",
                howItWorks: [
                    { title: "Upload", text: "A recruiter uploads a PDF CV in the React app." },
                    {
                        title: "Extract",
                        text: "A two-step LangGraph pipeline reads the text with PyMuPDF and asks an LLM for a structured profile: skills, experience, education, projects.",
                    },
                    {
                        title: "Score",
                        text: "Separate modules score technical skills, experience, education and certifications, engineering practices and role fit, then combine them into one result for the chosen role.",
                    },
                    {
                        title: "Stay up",
                        text: "Requests go to OpenRouter with AWS Bedrock as a fallback, and Redis caches results so the same CV is not processed twice.",
                    },
                ],
                results: [
                    { value: "300+", label: "people have used it" },
                    { value: "8 × 8", label: "scoring categories across job roles" },
                    { value: "2", label: "LLM providers, with automatic fallback" },
                    { value: "1", label: "Docker service serving the API and the app on Render" },
                ],
                faqs: [
                    {
                        q: "Can AI score a developer's CV?",
                        a: "Yes. DevLens extracts a structured profile from the CV with an LLM and scores it across 8 categories for 8 developer roles, so every CV is compared on the same criteria. A person should still make the final decision.",
                    },
                    {
                        q: "What happens if the AI provider is down?",
                        a: "DevLens sends requests to OpenRouter and falls back to AWS Bedrock automatically, so one provider failing does not stop the app.",
                    },
                ],
            },
        },

        {
            slug: "eks-microservices-platform",
            title: "EKS Microservices Platform",
            subtitle: "Cloud-Native Kubernetes Deployment on AWS",
            seoTitle: "EKS microservices platform on AWS",
            metaDescription:
                "Case study: a React and Node.js app deployed on Amazon EKS with Docker, ECR, Helm and GitHub Actions, using GitHub OIDC so no AWS keys are stored in CI.",
            timeline: "Jul – Aug 2026",
            updated: "2026-12-21",
            role: "Designed and built the deployment platform and CI/CD",
            team: "Solo",
            description:
                "Production-style microservices deployment platform on AWS EKS. Containerizes frontend (React) and backend (Node.js/Express) services, builds and pushes Docker images to Amazon ECR, and deploys using Helm charts with environment-specific values. Automates CI/CD via GitHub Actions with GitHub OIDC for keyless AWS authentication.",
            techStack: [
                "Docker",
                "Kubernetes",
                "Amazon EKS",
                "Amazon ECR",
                "Helm",
                "GitHub Actions",
                "AWS IAM",
                "GitHub OIDC",
                "React",
                "Node.js",
                "Express",
            ],
            github: "https://github.com/Ahmad3752/eks-microservices-platform",
            caseStudy: {
                problem:
                    "Getting an app from a laptop to a reliable cloud setup takes more than a server: images have to be built and stored, releases rolled out without downtime, and CI needs AWS access without long-lived keys that can leak.",
                solution:
                    "A production-style platform that runs a React front end and a Node.js/Express back end as separate services on Amazon EKS. Every push builds Docker images, stores them in Amazon ECR and deploys them with Helm through GitHub Actions.",
                myRole:
                    "I built the whole platform: the Dockerfiles, the EKS cluster setup, the Helm charts with values per environment, and the GitHub Actions pipeline with GitHub OIDC authentication to AWS.",
                howItWorks: [
                    { title: "Push", text: "Code pushed to GitHub starts the GitHub Actions pipeline." },
                    {
                        title: "Authenticate",
                        text: "The pipeline gets short-lived AWS credentials through GitHub OIDC and AWS STS, so no AWS keys are stored in GitHub.",
                    },
                    {
                        title: "Build",
                        text: "Docker builds the frontend and backend images and pushes them to Amazon ECR with versioned tags.",
                    },
                    {
                        title: "Deploy",
                        text: "Helm releases both services to EKS, with replica counts, resource limits and health checks set per environment, and rolling updates with rollback.",
                    },
                ],
                results: [
                    { value: "0", label: "long-lived AWS keys stored in CI (GitHub OIDC)" },
                    { value: "2", label: "services deployed independently with Helm" },
                    { value: "Multi-AZ", label: "EKS cluster inside its own VPC" },
                    { value: "Rolling", label: "updates with readiness and liveness checks, and rollback" },
                ],
                faqs: [
                    {
                        q: "How do you deploy to EKS from GitHub Actions without AWS keys?",
                        a: "Use GitHub OIDC: GitHub Actions asks AWS STS for short-lived credentials by assuming an IAM role that trusts the repository, so no access keys are stored as secrets.",
                    },
                    {
                        q: "Why use Helm for Kubernetes deployments?",
                        a: "Helm packages the Kubernetes files into charts with values per environment, so the same chart deploys to each environment and a bad release can be rolled back with one command.",
                    },
                ],
            },
        },

        {
            slug: "talash",
            title: "TALASH",
            subtitle: "AI-Powered CV Processing & Candidate Evaluation",
            seoTitle: "TALASH: AI CV processing",
            metaDescription:
                "Case study: an AI platform that reads academic CVs, extracts 15+ fields into PostgreSQL and scores candidates on education, research and experience.",
            timeline: "2025",
            updated: "2026-12-21",
            role: "Full-stack developer: back end, AI pipeline and front end",
            team: "Team project",
            description:
                "AI-powered CV processing and candidate evaluation platform. Reads PDF CVs, extracts 15+ structured data fields into a normalized PostgreSQL database, and evaluates candidates through a 6-module scoring engine. Uses a 3-way LLM fallback chain (Amazon Bedrock → Groq → Gemini) orchestrated with LangGraph, Redis caching, and GitHub Actions CI/CD.",
            techStack: [
                "FastAPI",
                "Python",
                "PostgreSQL",
                "SQLAlchemy",
                "LangGraph",
                "LangChain",
                "Amazon Bedrock",
                "Groq",
                "Gemini",
                "Redis",
                "GitHub Actions",
            ],
            github: "https://github.com/Ahmad3752/Talash",
            caseStudy: {
                problem:
                    "Screening academic and professional CVs by hand is slow and inconsistent, and it does not scale when hundreds arrive. Judging research output fairly, such as where papers were published and who led them, is especially hard to do by eye.",
                solution:
                    "TALASH reads PDF CVs, extracts 15+ structured fields into a PostgreSQL database, and scores each candidate with a 6-module engine covering education, research, experience, skill fit, topic variety and co-author collaboration.",
                myRole:
                    "I worked as a full-stack developer: the FastAPI back end, the LangGraph extraction pipeline with LLM fallbacks, the PostgreSQL schema and the React front end.",
                howItWorks: [
                    {
                        title: "Read",
                        text: "PyMuPDF extracts the text, and a heuristic finds where each CV starts when one PDF holds several. A SHA-256 fingerprint, cached in Redis, stops the same CV being processed twice.",
                    },
                    {
                        title: "Extract",
                        text: "A LangGraph pipeline asks an LLM for structured output: education, experience, skills, publications, books, patents and supervised students. If one provider fails, the next in the chain takes over.",
                    },
                    {
                        title: "Enrich",
                        text: "Publications are matched through CrossRef and OpenAlex, venues are ranked with Scimago and CORE, and institutions with the QS rankings.",
                    },
                    {
                        title: "Score",
                        text: "Six modules score the candidate, weighted towards research (35%) and education (25%), and the React app shows each score with a grade.",
                    },
                ],
                results: [
                    { value: "15+", label: "structured fields extracted per CV" },
                    { value: "6", label: "scoring modules, weighted per area" },
                    { value: "3", label: "LLM providers in the fallback chain" },
                    { value: "SHA-256", label: "fingerprints so no CV is processed twice" },
                ],
                faqs: [
                    {
                        q: "Can AI evaluate academic CVs and research output?",
                        a: "It can help. TALASH extracts publications from the CV, finds them through CrossRef and OpenAlex, ranks the venues with Scimago and CORE, and scores authorship and collaboration, so reviewers start from consistent numbers.",
                    },
                    {
                        q: "How do you keep an LLM pipeline running when a provider fails?",
                        a: "Use a fallback chain: TALASH tries one LLM provider and automatically moves to the next if it fails or times out, with LangChain enforcing the same structured output from each.",
                    },
                ],
            },
        },
    ],
};
