import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/seo/siteConfig";

type Props = {
  title: string;
  description?: string;
  /** Absolute URL to a 1200x630 share image. Defaults to the site's OG image. */
  image?: string;
  /** Open Graph type. Use "article" for blog posts, "website" for everything else. */
  type?: "website" | "article";
};

/**
 * Page-level <title> / meta tags. React 19 hoists <title>, <meta>, and <link>
 * rendered anywhere in the tree into <head> automatically — no portal needed.
 *
 * Route-level tags that don't vary with page content (canonical URL, robots,
 * og:url) are handled separately by SeoRouteDefaults in MainLayout, so there's
 * no overlap or precedence conflict with what's rendered here.
 */
export default function PageMeta({ title, description, image, type = "website" }: Props) {
  const shareImage = image ?? DEFAULT_OG_IMAGE;

  return (
    <>
      <title>{title}</title>
      {description ? <meta name="description" content={description} /> : null}

      <meta property="og:title" content={title} />
      {description ? <meta property="og:description" content={description} /> : null}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:image" content={shareImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description ? <meta name="twitter:description" content={description} /> : null}
      <meta name="twitter:image" content={shareImage} />
    </>
  );
}
