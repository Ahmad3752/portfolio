export const projects = {
    webApp: [
        {
            title: "DevLens",
            subtitle: "AI Developer CV Scoring Platform",
            timeline: "2025 – Present",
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

        {
            title: "EKS Microservices Platform",
            subtitle: "Cloud-Native Kubernetes Deployment on AWS",
            timeline: "2026",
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
    ],
};
