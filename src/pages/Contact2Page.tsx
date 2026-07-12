import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/about-1/Section4";

export default function Contact2Page() {
  return (
    <>
      <PageMeta
        title="Contact Us - AICE XPERT"
        description="Get in touch with AICE XPERT to discuss your AI, web, mobile, or machine learning project. Our team will respond within 1-2 business days."
      />
                <div className="pt-85">
                    <div className="at-banner-thumb overflow-hidden scale-up-img pt-md-0 pt-20">
                        <img className="img-cover scale-up" data-speed=".8" src="/assets/imgs/pages/img-166.webp" alt="AICE XPERT" width={1920} height={800} loading="lazy" />
                    </div>
                </div>
                <Section1 />
            
    </>
  );
}
