import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageExternalLink } from "@/components/shared/page-external-link";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageParagraph } from "@/components/shared/page-paragraph";

import { routes } from "@/config/routes";
import { PageHeading3 } from "@/components/shared/page-heading-3";

export default function RegistrationPage() {
  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Здобувачам освіти", href: routes.student.index },
          {
            label: "Конкурс наукових робіт «Здорова дитина – здорова нація»",
            href: routes.student.scienceProjectContestZdzn.index,
          },
        ]}
      />
      <PageHeading title="Реєстрація учасників конкурсу" />

      <section className="p-4 space-y-2 bg-muted-foreground/10 text-center border rounded border-border lg:p-8">
        <PageHeading3 title="Шановні учасники Конкурсу " />
        <PageParagraph className="text-foreground/80 text-center">
          до 20 квітня 2026 року заповніть реєстраційну форму
        </PageParagraph>
        <PageExternalLink href="https://forms.gle/9BPSUD4KJ3Rk1W5H6">
          https://forms.gle/9BPSUD4KJ3Rk1W5H6
        </PageExternalLink>
      </section>
    </PageContainer>
  );
}
