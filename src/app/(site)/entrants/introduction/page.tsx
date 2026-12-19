import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { PageExternalLink } from "@/components/shared/page-external-link";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { ImageGallery } from "@/components/shared/media/image-gallery";

const presentationTMDO = Array.from({ length: 12 }, (_, index) => ({
  url: `https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/entrants%2Fenglish-tmdo-${index + 1}.webp?alt=media`,
}));

export default function IntroductionPage() {
  return (
    <PageContainer>
      <PageHeading title="Department of Preschool Education invites you!" />
      <section className="bg-muted p-4 rounded border">
        <PageParagraph>
          <b>
            EDUCATIONAL AND PROFESSIONAL PROGRAM «Pre-school Education and
            Language and Literature (English)»
          </b>{" "}
          (First (bachelor) level of higher education){" "}
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/entrants%2FEDUCATIONAL_AND_PROFEIONAL_PROGRAM_%C2%ABPre_school_Education_and_Language.pdf?alt=media">
            Ознайомитися
          </PageExternalLink>
        </PageParagraph>
      </section>

      <section className="bg-muted p-4 rounded border">
        <PageParagraph>
          <b>
            EDUCATIONAL AND PROFESSIONAL PROGRAMME «Secondary
            Education(StarostatList Culture)»
          </b>{" "}
          (Second (master&apos;s) level of higher education){" "}
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/entrants%2FSecondary%20Education%20(Physical%20Culture).pdf?alt=media">
            Ознайомитися
          </PageExternalLink>
        </PageParagraph>
      </section>

      <section className="bg-muted rounded border">
        <div className="p-3 sm:p-5 text-center">
          <PageHeading2 title="Theory and Methodology Preschool Education Department presentation" />
        </div>

        <ImageGallery images={presentationTMDO} autoplay />
      </section>
    </PageContainer>
  );
}
