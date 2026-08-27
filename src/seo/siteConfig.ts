export const SITE_URL = "https://aicexpert.com";
export const SITE_NAME = "AICE XPERT";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/imgs/seo/og-default.jpg`;

/**
 * The site's real, unique-content pages — the only URLs that should be indexed.
 * Everything else is a template demo/layout variant (duplicate or near-duplicate
 * content) kept live for browsing but excluded from search via SeoRouteDefaults.
 */
export const CANONICAL_PATHS = [
  "/",
  "/about-3",
  "/services-details",
  "/portfolio-1",
  "/archive-1",
  "/pricing",
  "/careers",
  "/team",
  "/faqs",
  "/contact-2",
  "/privacy-policy",
  "/terms-of-use",
  "/blog/understanding-class-imbalance-machine-learning",
  "/blog/what-is-smote-and-why-it-matters",
  "/blog/borderline-smote-vs-smote",
  "/blog/adasyn-vs-smote",
  "/blog/hybrid-sampling-techniques",
  "/blog/data-augmentation-for-machine-learning",
  "/blog/synthetic-data-generation-using-ai",
  "/blog/gans-for-data-augmentation",
  "/blog/cloud-migrations-guide",
  "/blog/web-system-upgrades",
  "/services/web-development",
  "/services/mobile-app-development",
  "/services/cloud-services",
  "/services/dotnet-migration",
  "/services/automation-testing",
  "/services/machine-learning",
  "/portfolio/do-task-for-me",
  "/portfolio/samcard",
] as const;

export function isCanonicalPath(pathname: string): boolean {
  return (CANONICAL_PATHS as readonly string[]).includes(pathname);
}
