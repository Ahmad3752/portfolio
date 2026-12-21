export const projects = {
    webApp: [
        {
            slug: "aquapense",
            seoTitle: "AquaPense: smart fish feeder", // search result title, kept short
            title: "AquaPense",
            subtitle: "Smart Fish Feeder: Final Year Project",
            timeline: "Sep 2026 – Present",
            description:
                "Final year project at NUST SEECS with NARC (team of 3). A multimodal system that uses computer vision and water-quality data to decide when, where and how much to feed fish. Trained a YOLO11 fish detector on a custom annotated aquarium dataset of 535 images and estimated fish length, weight and daily feed from the detections. Built the data pipeline that time-aligns camera frames with live sensor readings from ESP32 nodes into a labelled multimodal dataset, and improved the React monitoring dashboard.",
            techStack: [
                "Python",
                "PyTorch",
                "YOLO11",
                "OpenCV",
                "FastAPI",
                "React",
                "ESP32",
            ],
            blog: "/blog/aquapense-part-1",
        },

        {
            slug: "devlens",
            seoTitle: "DevLens: AI developer CV scoring", // search result title, kept short
            title: "DevLens",
            subtitle: "AI Developer CV Scoring Platform",
            timeline: "Apr – May 2026",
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
        },

        {
            slug: "eks-microservices-platform",
            seoTitle: "EKS microservices platform on AWS", // search result title, kept short
            title: "EKS Microservices Platform",
            subtitle: "Cloud-Native Kubernetes Deployment on AWS",
            timeline: "Jul – Aug 2026",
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
        },

        {
            slug: "talash",
            seoTitle: "TALASH: AI CV processing", // search result title, kept short
            title: "TALASH",
            subtitle: "AI-Powered CV Processing & Candidate Evaluation",
            timeline: "2025",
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
        },
    ],
};
