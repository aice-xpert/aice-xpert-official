import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/faqs/Section1";
import Section2 from "@/shared/sections/faqs/Section2";
import Section3 from "@/shared/sections/faqs/Section3";
import Section4 from "@/shared/sections/faqs/Section4";

export default function FaqsPage() {
  return (
    <>
      <PageMeta
        title="FAQs - AICE XPERT"
        description="Answers to common questions about AICE XPERT's AI, web, mobile, and machine learning services — process, timelines, pricing, and support."
      />
                <h1 className="visually-hidden">Frequently Asked Questions</h1>
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
            
    </>
  );
}
