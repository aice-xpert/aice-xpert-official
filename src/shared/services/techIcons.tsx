import type { ReactNode } from "react";

const ICON_DIR = "/assets/imgs/tech-icons";

// Generic hand-drawn icons for tools with no clean brand mark (or where the
// brand mark is trademark-restricted, e.g. AWS/Azure sub-services reuse the
// parent platform's icon instead of inventing one per service).
const API_ICON = (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M8 3v4M16 3v4M4 9h16M6 9v9a3 3 0 003 3h6a3 3 0 003-3V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.5 13.5l1.5 1.5-1.5 1.5M14.5 13.5L13 15l1.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CICD_ICON = (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M8 17a5 5 0 100-10 5 5 0 000 10zM16 17a5 5 0 100-10 5 5 0 000 10z"
            stroke="currentColor"
            strokeWidth="1.6"
        />
        <path d="M8 9.5V7M16 14.5V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
);

const QA_ICON = (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
);

export type ToolIcon = { kind: "img"; src: string } | { kind: "svg"; node: ReactNode };

const img = (file: string): ToolIcon => ({ kind: "img", src: `${ICON_DIR}/${file}` });
const svg = (node: ReactNode): ToolIcon => ({ kind: "svg", node });

// Keyed by the exact label shown on the pill — simplest, most reliable mapping
// for a known, finite list of tools rather than fuzzy string matching.
export const TOOL_ICONS: Record<string, ToolIcon> = {
    // Frontend
    "React": img("react.svg"),
    "React Native": img("devicon-reactnative.svg"),
    "Next.js": img("nextdotjs.svg"),
    "TypeScript": img("typescript.svg"),
    "Vite": img("vite.svg"),
    "Tailwind CSS": img("tailwindcss.svg"),
    "Flutter": img("flutter.svg"),
    "Expo": img("expo.svg"),
    "Swift": img("swift.svg"),
    "SwiftUI": img("swift.svg"),
    "Kotlin": img("kotlin.svg"),
    "Jetpack Compose": img("jetpackcompose.svg"),

    // Machine learning
    "Python": img("python.svg"),
    "TensorFlow": img("tensorflow.svg"),
    "PyTorch": img("pytorch.svg"),
    "scikit-learn": img("scikitlearn.svg"),
    "Keras": img("keras.svg"),
    "NumPy": img("numpy.svg"),
    "Pandas": img("pandas.svg"),
    "Jupyter": img("jupyter.svg"),
    "Apache Spark": img("apachespark.svg"),
    "MLflow": img("mlflow.svg"),
    "Azure ML": img("devicon-azure.svg"),

    // Backend
    "Node.js": img("nodedotjs.svg"),
    ".NET": img("devicon-dotnetcore.svg"),
    ".NET 8": img("devicon-dotnetcore.svg"),
    "ASP.NET Core": img("devicon-dotnetcore.svg"),
    "C#": img("devicon-csharp.svg"),
    "Express": img("express.svg"),
    "GraphQL": img("graphql.svg"),
    "REST APIs": svg(API_ICON),

    // Data
    "PostgreSQL": img("postgresql.svg"),
    "MongoDB": img("mongodb.svg"),
    "Redis": img("redis.svg"),
    "Prisma": img("prisma.svg"),
    "Entity Framework Core": img("devicon-dotnetcore.svg"),
    "SQL Server": img("devicon-microsoftsqlserver.svg"),
    "Azure SQL": img("devicon-azuresqldatabase.svg"),
    "Cosmos DB": img("devicon-cosmosdb.svg"),
    "Firebase": img("firebase.svg"),

    // Cloud & infra
    "Azure": img("devicon-azure.svg"),
    "App Service": img("devicon-azure.svg"),
    "Azure Functions": img("devicon-azure.svg"),
    "Azure App Service": img("devicon-azure.svg"),
    "Azure Container Apps": img("devicon-azure.svg"),
    "Azure Mobile Apps": img("devicon-azure.svg"),
    "Entra ID": img("devicon-azure.svg"),
    "Azure DevOps": img("devicon-azuredevops.svg"),
    "AWS": img("devicon-amazonwebservices.svg"),
    "EC2": img("devicon-amazonwebservices.svg"),
    "Lambda": img("devicon-amazonwebservices.svg"),
    "RDS": img("devicon-amazonwebservices.svg"),
    "S3": img("devicon-amazonwebservices.svg"),
    "CloudFormation": img("devicon-amazonwebservices.svg"),
    "Google Cloud": img("googlecloud.svg"),
    "Cloud Run": img("googlecloud.svg"),
    "Cloud Storage": img("googlecloud.svg"),
    "BigQuery": img("googlebigquery.svg"),
    "Docker": img("docker.svg"),
    "Kubernetes": img("kubernetes.svg"),
    "Terraform": img("terraform.svg"),
    "GitHub Actions": img("githubactions.svg"),
    "CI/CD": svg(CICD_ICON),

    // Testing & QA
    "Playwright": img("devicon-playwright.svg"),
    "Cypress": img("devicon-cypressio.svg"),
    "Selenium": img("devicon-selenium.svg"),
    "Postman": img("postman.svg"),
    "Jest": img("jest.svg"),
    "k6": img("k6.svg"),
    "xUnit": svg(QA_ICON),
    "REST Assured": svg(QA_ICON),
    "JMeter": svg(QA_ICON),
    "Fastlane": img("fastlane.svg"),
    "TestFlight": svg(QA_ICON),
    "App Center": svg(QA_ICON),
};
