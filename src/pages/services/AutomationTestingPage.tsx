import PageMeta from "@/seo/PageMeta";
import ServiceDetailLayout from "@/shared/services/ServiceDetailLayout";

export default function AutomationTestingPage() {
    return (
        <>
            <PageMeta
                title="Automation & QA Testing Services - AICE XPERT"
                description="Automated testing pipelines and QA processes that catch issues before release — unit, integration, and end-to-end test automation built into CI/CD."
            />
            <ServiceDetailLayout
                title="Automation & QA Testing"
                excerpt="We build automated testing pipelines and QA processes that catch issues before your customers do, cutting release cycles down from weeks to days without sacrificing quality."
                capabilities={[
                    { title: "Test automation strategy", description: "Deciding what to automate — and what not to — based on where bugs actually happen." },
                    { title: "End-to-end testing", description: "Automated browser and mobile test suites covering real user flows." },
                    { title: "API & integration testing", description: "Contract and integration tests that catch breaking changes before they ship." },
                    { title: "CI/CD test integration", description: "Tests wired directly into your pipeline — failures block bad deploys automatically." },
                    { title: "Performance & load testing", description: "Finding the breaking point before your users do." },
                    { title: "Manual QA & test planning", description: "Structured test plans and exploratory QA for the things automation can't catch." },
                ]}
                toolGroups={[
                    { category: "E2E & UI", tools: ["Playwright", "Cypress", "Selenium"] },
                    { category: "API testing", tools: ["Postman", "REST Assured", "xUnit", "Jest"] },
                    { category: "Performance", tools: ["k6", "JMeter"] },
                    { category: "CI/CD", tools: ["GitHub Actions", "Azure DevOps", "Docker"] },
                ]}
                relatedServices={[
                    { title: ".NET Application Migration", href: "/services/dotnet-migration" },
                    { title: "Cloud Services", href: "/services/cloud-services" },
                ]}
            />
        </>
    );
}
