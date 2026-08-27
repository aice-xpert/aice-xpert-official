import PageMeta from "@/seo/PageMeta";
import PortfolioDetailLayout, { type PortfolioDetailData } from "@/shared/portfolio/PortfolioDetailLayout";
import PortfolioRelatedProjects, { type RelatedCard } from "@/shared/portfolio/PortfolioRelatedProjects";

const DATA: PortfolioDetailData = {
    title: "SamCard",
    subtitle: "Digital Business Card Platform with Custom QR Codes",
    client: "SamCard",
    releaseDate: "2025",
    role: "Full-Stack Product Development",
    duration: "12 Weeks",
    intro: "SamCard is a digital business card platform built to replace the stack of paper cards professionals carry to every meeting. Every card comes with a custom QR code, contactless sharing over NFC, text, email, and social, and an analytics dashboard that tracks views and shares — all managed from a phone.",
    sliderImages: [
        { src: "/assets/imgs/pages/portfolio/samcard-slide-1.jpg", alt: "Scanning a QR code with a smartphone" },
        { src: "/assets/imgs/pages/portfolio/samcard-slide-2.jpg", alt: "Tapping a phone against a contactless terminal" },
        { src: "/assets/imgs/pages/portfolio/samcard-slide-3.jpg", alt: "Blank business cards on a desk, ready for a custom template" },
        { src: "/assets/imgs/pages/portfolio/samcard-slide-4.jpg", alt: "Two professionals shaking hands after a networking exchange" },
        { src: "/assets/imgs/pages/portfolio/samcard-slide-5.jpg", alt: "Professionals greeting each other at a networking event" },
    ],
    challengeParagraphs: [
        "The goal was to make sharing a professional profile as fast as a tap or a scan, with zero friction for the person receiving it — no app to install, no account to create, just a link that opens instantly in the browser.",
        "At the same time, the platform needed to feel serious enough for sales teams and enterprise accounts: branded QR codes, unlimited cards, real analytics, and the ability to plug into a CRM rather than sit next to it.",
    ],
    challengeBullets: [
        "Contactless sharing across NFC, QR code, text, email, and social — with no app required to view a card",
        "A template system flexible enough for individual branding and full enterprise white-labeling",
        "An analytics layer tracking views, shares, and follow-up engagement per card",
        "Tiered plans — Free, Premium, and Enterprise — with API access and SSO for larger teams",
    ],
    fullWidthImage: { src: "/assets/imgs/pages/portfolio/samcard-fullwidth.jpg", alt: "Professionals shaking hands while holding coffee cups" },
    solutionParagraph: "The final product is a card builder with dozens of customizable templates, a QR code generator that matches each card's branding, and a dashboard that shows exactly how a card is performing — from first scan to follow-up. Instant updates mean a changed job title or phone number reaches every card that's already been shared, with nothing to reprint.",
    keyFeatures: [
        "Custom, branded QR codes generated per card, with NFC and link-based sharing built in",
        "Real-time analytics on views, shares, and engagement, visible from a single dashboard",
        "Unlimited cards and custom branding on Premium; API access, SSO, and white-labeling on Enterprise",
        "Instant updates — change your details once and every shared card reflects it immediately",
    ],
    solutionImages: [
        { src: "/assets/imgs/pages/portfolio/samcard-slide-3.jpg", alt: "Blank business cards ready for a custom template" },
        { src: "/assets/imgs/pages/portfolio/samcard-slide-1.jpg", alt: "Scanning a QR code with a smartphone" },
    ],
    outcomeParagraph: "SamCard now supports tens of thousands of professionals sharing cards across networking events, sales floors, and conferences worldwide. Teams that switched report faster follow-up and fewer lost connections — the kind of outcome that's hard to get from a stack of paper cards sitting in a drawer.",
    testimonial: {
        quote: "The custom QR codes are a game-changer. Our entire sales team uses SamCard now, and we've seen a 40% increase in follow-up conversions.",
        name: "Emily Rodriguez",
        role: "Sales Manager, GlobalSales Co.",
    },
};

const RELATED_PROJECTS: RelatedCard[] = [
    {
        img: "/assets/imgs/pages/portfolio/dtfm-listing.jpg",
        alt: "Do Task For Me",
        tag: "Web Development",
        title: "Full-stack task management & assignment platform",
        description: "We deliver reliable, scalable technology solutions tailored to your business needs",
        projectName: "Do Task For Me",
        link: "/portfolio/do-task-for-me",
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

export default function SamCardPage() {
    return (
        <>
            <PageMeta
                title="SamCard - Case Study - AICE XPERT"
                description="How AICE XPERT built SamCard, a digital business card platform with custom QR codes, contactless sharing, and engagement analytics."
            />
            <PortfolioDetailLayout data={DATA} />
            <PortfolioRelatedProjects items={RELATED_PROJECTS} />
        </>
    );
}
