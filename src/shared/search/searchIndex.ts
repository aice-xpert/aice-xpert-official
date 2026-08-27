export type SearchEntry = {
  title: string;
  description: string;
  url: string;
  keywords: string[];
};

// Curated index of the site's real pages (not the template's demo/duplicate routes).
export const SEARCH_INDEX: SearchEntry[] = [
  {
    title: "Home",
    description: "AI applications, web development, mobile apps, and machine learning for growing businesses.",
    url: "/",
    keywords: ["home", "homepage", "aice xpert", "start"],
  },
  {
    title: "About Us",
    description: "Who we are and how we build technology that businesses rely on.",
    url: "/about-3",
    keywords: ["about", "company", "story", "mission"],
  },
  {
    title: "Services",
    description: "AI Applications, Web Development, Mobile App Development, and Machine Learning.",
    url: "/services-details",
    keywords: [
      "services",
      "ai",
      "artificial intelligence",
      "web development",
      "mobile app development",
      "machine learning",
      "cloud solutions",
      "it consulting",
      "software",
    ],
  },
  {
    title: "Web Development",
    description: "Custom web applications built with React, Next.js, and Node.js.",
    url: "/services/web-development",
    keywords: ["web development", "react", "next.js", "node.js", "website"],
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform iOS/Android apps with React Native and Flutter.",
    url: "/services/mobile-app-development",
    keywords: ["mobile app", "ios", "android", "react native", "flutter"],
  },
  {
    title: "Cloud Services & Azure, AWS, GCP",
    description: "Cloud architecture, migration, and management on Azure, AWS, and Google Cloud.",
    url: "/services/cloud-services",
    keywords: ["cloud", "azure", "aws", "gcp", "google cloud", "migration", "devops"],
  },
  {
    title: ".NET Application Migration",
    description: "Modernizing legacy .NET applications and migrating them to .NET 8+ and the cloud.",
    url: "/services/dotnet-migration",
    keywords: [".net", "dotnet", "migration", "legacy", "modernization", "c#"],
  },
  {
    title: "Automation & QA Testing",
    description: "Automated testing pipelines and QA processes built into CI/CD.",
    url: "/services/automation-testing",
    keywords: ["automation", "testing", "qa", "quality assurance", "ci/cd"],
  },
  {
    title: "Machine Learning",
    description: "Machine learning model development, MLOps, and production deployment.",
    url: "/services/machine-learning",
    keywords: ["machine learning", "ml", "mlops", "python", "tensorflow", "pytorch", "ai", "data science"],
  },
  {
    title: "Portfolio",
    description: "Selected work and case studies from our team.",
    url: "/portfolio-1",
    keywords: ["portfolio", "work", "case studies", "projects", "works"],
  },
  {
    title: "Do Task For Me",
    description: "Full-stack task management & assignment platform built with Node.js and MongoDB.",
    url: "/portfolio/do-task-for-me",
    keywords: ["do task for me", "task management", "node.js", "mongodb", "google drive", "case study"],
  },
  {
    title: "SamCard",
    description: "Digital business card platform with custom QR codes and analytics.",
    url: "/portfolio/samcard",
    keywords: ["samcard", "digital business card", "qr code", "networking", "case study"],
  },
  {
    title: "Blog",
    description: "Insights and articles for founders and product teams.",
    url: "/archive-1",
    keywords: ["blog", "insights", "articles", "news"],
  },
  {
    title: "Pricing",
    description: "Plans and pricing for our services.",
    url: "/pricing",
    keywords: ["pricing", "plans", "cost", "packages", "quote"],
  },
  {
    title: "Careers",
    description: "Open roles — join our remote-first team.",
    url: "/careers",
    keywords: ["careers", "jobs", "hiring", "open roles", "join"],
  },
  {
    title: "Team",
    description: "Meet the people behind AICE XPERT.",
    url: "/team",
    keywords: ["team", "people", "staff", "experts"],
  },
  {
    title: "FAQs",
    description: "Frequently asked questions.",
    url: "/faqs",
    keywords: ["faq", "faqs", "questions", "help", "support"],
  },
  {
    title: "Contact",
    description: "Get in touch with our team.",
    url: "/contact-2",
    keywords: ["contact", "get in touch", "reach us", "email", "phone"],
  },
  {
    title: "Privacy Policy",
    description: "How we collect, use, and protect your information.",
    url: "/privacy-policy",
    keywords: ["privacy", "policy", "data protection", "gdpr"],
  },
  {
    title: "Terms of Use",
    description: "The terms that govern use of our website.",
    url: "/terms-of-use",
    keywords: ["terms", "terms of use", "legal", "conditions"],
  },
];

export function searchSite(query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return SEARCH_INDEX.filter((entry) => {
    if (entry.title.toLowerCase().includes(q)) return true;
    if (entry.description.toLowerCase().includes(q)) return true;
    return entry.keywords.some((keyword) => keyword.includes(q));
  });
}
