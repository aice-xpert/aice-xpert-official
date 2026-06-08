import PageMeta from "@/seo/PageMeta";
import ServiceDetailLayout from "@/shared/services/ServiceDetailLayout";

export default function CloudServicesPage() {
    return (
        <>
            <PageMeta
                title="Cloud Services: Azure, AWS & GCP - AICE XPERT"
                description="Cloud architecture, migration, and management on Microsoft Azure, AWS, and Google Cloud — built for reliability, security, and predictable cost."
            />
            <ServiceDetailLayout
                title="Cloud Services & Azure, AWS, GCP"
                excerpt="We architect, migrate, and manage cloud infrastructure — with deep, hands-on experience on Microsoft Azure specifically, plus AWS and Google Cloud where that's the right fit."
                capabilities={[
                    { title: "Cloud migration", description: "Moving on-premise or legacy systems to the cloud without downtime you can't afford." },
                    { title: "Azure architecture", description: "App Services, Azure Functions, Azure SQL, and Entra ID configured for your actual load." },
                    { title: "Infrastructure as Code", description: "Reproducible environments defined in code — no more \"it worked on the old server.\"" },
                    { title: "Cost optimization", description: "Right-sizing resources and reserved-instance planning so your cloud bill matches your usage." },
                    { title: "DevOps & CI/CD", description: "Automated build, test, and deployment pipelines from commit to production." },
                    { title: "Monitoring & reliability", description: "Alerting, logging, and uptime monitoring that catches problems before your customers do." },
                ]}
                toolGroups={[
                    { category: "Microsoft Azure", tools: ["App Service", "Azure Functions", "Azure SQL", "Entra ID", "Azure DevOps"] },
                    { category: "AWS", tools: ["EC2", "Lambda", "RDS", "S3", "CloudFormation"] },
                    { category: "Google Cloud", tools: ["Cloud Run", "BigQuery", "Cloud Storage"] },
                    { category: "DevOps & IaC", tools: ["Terraform", "Docker", "Kubernetes", "GitHub Actions"] },
                ]}
                relatedServices={[
                    { title: ".NET Application Migration", href: "/services/dotnet-migration" },
                    { title: "Automation & QA Testing", href: "/services/automation-testing" },
                ]}
            />
        </>
    );
}
