import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/services-1/Section1";
import Section2 from "@/shared/sections/index-3/Section9";
import Section3 from "@/shared/sections/index-5/Section7";

export default function TeamPage() {
  return (
    <>
      <PageMeta
        title="Our Team - AICE XPERT"
        description="Meet the engineers, designers, and strategists at AICE XPERT building AI applications, web platforms, and mobile apps for ambitious businesses."
      />
                <Section1 title="Our Team" bannerAlt="The AICE XPERT team collaborating" />
                <Section2 />
                <Section3 />
            
    </>
  );
}
