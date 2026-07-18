import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/terms-of-use/Section1";
import Section2 from "@/shared/sections/terms-of-use/Section2";

export default function TermsOfUsePage() {
  return (
    <>
      <PageMeta
        title="Terms of Use - AICE XPERT"
        description="The terms that govern your access to and use of the AICE XPERT (Private) Limited website."
      />
      <Section1 />
      <Section2 />
    </>
  );
}
