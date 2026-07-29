import { useLocation } from "react-router-dom";
import { SITE_URL, isCanonicalPath } from "@/seo/siteConfig";

/**
 * Route-driven tags that don't depend on page content: canonical URL, robots
 * directive, and og:url. Rendered once per navigation for every route, so
 * individual pages never need to think about them.
 *
 * The template ships ~60 demo/layout-variant routes (index-2..15, portfolio-2..6,
 * services-1..3, etc.) that duplicate a handful of "real" pages. Rather than
 * hand-edit every demo page, non-canonical routes are automatically marked
 * noindex here — they stay browsable, just excluded from search.
 */
export default function SeoRouteDefaults() {
  const { pathname } = useLocation();
  const canonicalUrl = `${SITE_URL}${pathname === "/" ? "" : pathname}` || SITE_URL;
  const indexable = isCanonicalPath(pathname);

  return (
    <>
      <link rel="canonical" href={canonicalUrl} />
      <meta name="robots" content={indexable ? "index, follow" : "noindex, follow"} />
      <meta property="og:url" content={canonicalUrl} />
    </>
  );
}
