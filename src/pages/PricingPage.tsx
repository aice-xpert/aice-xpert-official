import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/index-2/Section12";
import Section2 from "@/shared/sections/services-details/Section4";
import Section3 from "@/shared/sections/about-3/Section7";

export default function PricingPage() {
  return (
    <>
      <PageMeta
        title="Pricing - AICE XPERT"
        description="Transparent pricing plans for AICE XPERT's AI, web development, mobile app, and machine learning services — built to fit projects of every size."
      />
                <h1 className="visually-hidden">Pricing</h1>
                <Section1 className="pt-100" showNoise={false} />
                <Section2 />
                <Section3 />
            
    </>
  );
}
