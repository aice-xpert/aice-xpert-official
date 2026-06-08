import PageMeta from "@/seo/PageMeta";
import ServiceDetailLayout from "@/shared/services/ServiceDetailLayout";

export default function WebDevelopmentPage() {
    return (
        <>
            <PageMeta
                title="Web Development Services - AICE XPERT"
                description="Custom web development: React, Next.js, and Node.js applications built for performance, security, and scale. See our stack and process."
            />
            <ServiceDetailLayout
                title="Web Development"
                excerpt="We design and build web applications — from marketing sites to complex internal platforms — using a modern, maintainable stack chosen for the problem, not for trend."
                capabilities={[
                    { title: "Custom web applications", description: "Full-stack applications built around your actual workflows, not a generic template." },
                    { title: "API & systems integration", description: "REST and GraphQL APIs, third-party integrations, and legacy system connectors." },
                    { title: "Performance & SEO", description: "Fast load times, clean semantic markup, and technical SEO built in from the start." },
                    { title: "E-commerce platforms", description: "Custom storefronts and checkout flows, or headless commerce on top of Shopify/Medusa." },
                    { title: "Ongoing maintenance", description: "Security patches, dependency upgrades, and monitoring after launch." },
                    { title: "Design systems", description: "Component libraries that keep a growing product visually and structurally consistent." },
                ]}
                toolGroups={[
                    { category: "Frontend", tools: ["React", "Next.js", "TypeScript", "Vite", "Tailwind CSS"] },
                    { category: "Backend", tools: ["Node.js", ".NET", "Express", "GraphQL", "REST APIs"] },
                    { category: "Data", tools: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
                    { category: "Infrastructure", tools: ["Azure", "AWS", "Docker", "CI/CD"] },
                ]}
                relatedServices={[
                    { title: "Mobile App Development", href: "/services/mobile-app-development" },
                    { title: "Cloud Services", href: "/services/cloud-services" },
                ]}
            />
        </>
    );
}
