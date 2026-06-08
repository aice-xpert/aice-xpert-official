import PageMeta from "@/seo/PageMeta";
import ServiceDetailLayout from "@/shared/services/ServiceDetailLayout";

export default function DotNetMigrationPage() {
    return (
        <>
            <PageMeta
                title=".NET Application Migration & Modernization - AICE XPERT"
                description="Modernize legacy .NET Framework applications — migrate to .NET 8+, move to the cloud, and re-architect for maintainability without disrupting the business."
            />
            <ServiceDetailLayout
                title=".NET Application Migration & Modernization"
                excerpt="We modernize legacy .NET applications — upgrading outdated frameworks, migrating to .NET 8+, and re-architecting for the cloud — without disrupting the business that depends on them."
                capabilities={[
                    { title: ".NET Framework to .NET 8+", description: "Systematic migration off .NET Framework onto current, supported .NET versions." },
                    { title: "Monolith decomposition", description: "Breaking apart tightly-coupled legacy systems into maintainable, independently deployable services." },
                    { title: "Cloud re-platforming", description: "Moving on-premise .NET applications to Azure App Service or containers." },
                    { title: "Database modernization", description: "Upgrading legacy SQL Server setups and data access layers (Entity Framework Core)." },
                    { title: "Dependency & security updates", description: "Clearing out unsupported NuGet packages and known vulnerabilities." },
                    { title: "Zero-downtime cutover", description: "Migration plans that keep the existing system running until the new one is proven." },
                ]}
                toolGroups={[
                    { category: "Framework", tools: [".NET 8", "ASP.NET Core", "Entity Framework Core", "C#"] },
                    { category: "Cloud & hosting", tools: ["Azure App Service", "Azure Container Apps", "Docker"] },
                    { category: "Data", tools: ["SQL Server", "Azure SQL", "Cosmos DB"] },
                    { category: "Quality", tools: ["xUnit", "Azure DevOps", "CI/CD"] },
                ]}
                relatedServices={[
                    { title: "Cloud Services", href: "/services/cloud-services" },
                    { title: "Automation & QA Testing", href: "/services/automation-testing" },
                ]}
            />
        </>
    );
}
