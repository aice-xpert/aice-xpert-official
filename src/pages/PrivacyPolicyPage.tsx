import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/privacy-policy/Section1";
import Section2 from "@/shared/sections/privacy-policy/Section2";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy - AICE XPERT"
        description="Learn how AICE XPERT (Private) Limited collects, uses, and protects your information when you visit our site or contact us."
      />
      <Section1 />
      <Section2 />
    </>
  );
}
