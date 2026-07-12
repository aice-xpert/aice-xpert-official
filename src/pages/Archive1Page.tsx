import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/archive-1/Section1";
import Section2 from "@/shared/sections/archive-1/Section2";
import Section3 from "@/shared/sections/index-3/Section12";

export default function Archive1Page() {
  return (
    <>
      <PageMeta
        title="Blog & Insights - AICE XPERT"
        description="Insights and articles from AICE XPERT on AI applications, web development, mobile app development, and machine learning."
      />
                <Section1 />
                <Section2 />
                <Section3 />
            
    </>
  );
}
