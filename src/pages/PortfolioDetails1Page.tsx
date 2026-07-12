import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/portfolio-details-1/Section1";
import Section2 from "@/shared/sections/portfolio-details-1/Section2";

export default function PortfolioDetails1Page() {
  return (
    <>
      <PageMeta
        title="Case Study - AICE XPERT"
        description="A closer look at how AICE XPERT delivered a tailored technology strategy that enhanced efficiency and drove measurable growth."
      />
                <Section1 />
                <Section2 />
            
    </>
  );
}
