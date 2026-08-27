import PageMeta from "@/seo/PageMeta";
import PortfolioDetailLayout, { type PortfolioDetailData } from "@/shared/portfolio/PortfolioDetailLayout";
import PortfolioRelatedProjects, { type RelatedCard } from "@/shared/portfolio/PortfolioRelatedProjects";

const DATA: PortfolioDetailData = {
    title: "Do Task For Me",
    subtitle: "Full-Stack Task Management & Assignment Platform",
    liveDemoHref: "https://dotaskforme.onrender.com",
    client: "Do Task For Me",
    releaseDate: "2025",
    role: "Full-Stack Development",
    duration: "10 Weeks",
    intro: "Do Task For Me is a full-stack task management platform that takes academic and professional assignments from submission through to delivery. Built on Node.js, Express, and MongoDB with server-rendered EJS views, it gives users a clear view of every task's status and gives an internal team a single dashboard to manage the entire queue.",
    sliderImages: [
        { src: "/assets/imgs/pages/portfolio/dtfm-slide-1.jpg", alt: "Laptop open to a calendar view for scheduling tasks" },
        { src: "/assets/imgs/pages/portfolio/dtfm-slide-2.jpg", alt: "Hand checking off items on a digital checklist" },
        { src: "/assets/imgs/pages/portfolio/dtfm-slide-3.jpg", alt: "Calendar marked with deadline reminders" },
        { src: "/assets/imgs/pages/portfolio/dtfm-slide-4.jpg", alt: "Laptop showing a task board with cards and due dates" },
        { src: "/assets/imgs/pages/portfolio/dtfm-slide-5.jpg", alt: "Reviewing task notes on a phone alongside a laptop" },
    ],
    challengeParagraphs: [
        "The brief was to replace a manual, email-driven intake process with a system that could handle file submissions, deadlines, and status updates for many concurrent tasks without losing anything in the shuffle. Every assignment needed a clear lifecycle — submitted, in progress, completed, paid — visible to both the requester and the internal team in real time.",
        "Authentication had to support how people actually sign in — Google, Facebook, or LinkedIn — while keeping the admin side locked down behind its own security layer, separate from the regular user session.",
    ],
    challengeBullets: [
        "Multi-provider OAuth (Google, Facebook, LinkedIn) alongside traditional email/password accounts",
        "MongoDB-backed session store for reliable, horizontally scalable authentication",
        "Google Drive API integration for permissioned, per-task file storage",
        "An automated email pipeline built on Nodemailer and EJS templates",
    ],
    fullWidthImage: { src: "/assets/imgs/pages/portfolio/dtfm-fullwidth.jpg", alt: "Calendar page marked with a circled deadline" },
    solutionParagraph: "The result is a two-sided platform: a user dashboard for submitting tasks, uploading files, and tracking status and payment in real time, and a full admin dashboard for managing the queue, updating statuses, and delivering completed work — all backed by Google Drive for storage and automated email notifications at every step.",
    keyFeatures: [
        "Full task lifecycle tracking — Not Started → Started → Completed — with payment status tracked in parallel",
        "Google Drive API integration with automatic file permissioning and generated download links",
        "Automated, templated email notifications for every task event",
        "Token-based password reset alongside multi-provider OAuth sign-in",
    ],
    solutionImages: [
        { src: "/assets/imgs/pages/portfolio/dtfm-slide-2.jpg", alt: "Digital checklist being reviewed" },
        { src: "/assets/imgs/pages/portfolio/dtfm-slide-3.jpg", alt: "Calendar with deadline reminders" },
    ],
    outcomeParagraph: "Do Task For Me now runs as a live platform handling real submissions end-to-end, from sign-in through file delivery, with an admin team managing the full task queue from one dashboard. The automated status and payment tracking removed the manual back-and-forth that used to slow every assignment down.",
};

const RELATED_PROJECTS: RelatedCard[] = [
    {
        img: "/assets/imgs/pages/portfolio/samcard-listing.jpg",
        alt: "SamCard",
        tag: "Web Development",
        title: "Digital business card platform with custom QR codes",
        description: "We deliver reliable, scalable technology solutions tailored to your business needs",
        projectName: "SamCard",
        link: "/portfolio/samcard",
        contentMt15: true,
    },
    {
        img: "/assets/imgs/pages/img-185.webp",
        alt: "Voidline",
        tag: "Mobile App",
        title: "Cross-platform mobile app with real-time data sync",
        description: "We deliver reliable, scalable technology solutions tailored to your business needs",
        projectName: "Voidline",
        link: "/portfolio-details-1",
        contentMt15: true,
    },
    {
        img: "/assets/imgs/pages/img-186.webp",
        alt: "Nebula",
        tag: "AI & Machine Learning",
        title: "AI-powered analytics platform for digital businesses",
        description: "We deliver reliable, scalable technology solutions tailored to your business needs",
        projectName: "Nebula",
        link: "/portfolio-details-1",
        contentMt15: false,
    },
];

export default function DoTaskForMePage() {
    return (
        <>
            <PageMeta
                title="Do Task For Me - Case Study - AICE XPERT"
                description="How AICE XPERT built Do Task For Me, a full-stack Node.js and MongoDB task management platform with Google Drive integration and automated email notifications."
            />
            <PortfolioDetailLayout data={DATA} />
            <PortfolioRelatedProjects items={RELATED_PROJECTS} />
        </>
    );
}
