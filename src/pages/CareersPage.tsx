import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/careers/Section1";
import Section2 from "@/shared/sections/careers/Section2";
import Section3 from "@/shared/sections/careers/Section3";
import Section4 from "@/shared/sections/careers/Section4";
import Section5 from "@/shared/sections/careers/Section5";
import Section6 from "@/shared/sections/careers/Section6";

export default function CareersPage() {
  return (
    <>
      <PageMeta
        title="Careers - AICE XPERT"
        description="Join AICE XPERT — a remote-first team building AI applications, web platforms, mobile apps, and machine learning systems. View open roles and apply today."
      />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
    </>
  );
}
