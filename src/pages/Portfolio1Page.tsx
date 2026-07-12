import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/portfolio-1/Section1";
import Section2 from "@/shared/sections/about-3/Section7";

export default function Portfolio1Page() {
  return (
    <>
      <PageMeta
        title="Portfolio - AICE XPERT"
        description="See how AICE XPERT has helped businesses unlock the potential of AI, web, mobile, and machine learning solutions to drive growth."
      />
            <Section1 />
            <Section2 />
        
    </>
  );
}
