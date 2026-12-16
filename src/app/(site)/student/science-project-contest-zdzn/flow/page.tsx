import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { ContestArticles } from "./_components/contest-articles";
import { ContestReviewResults } from "./_components/contest-review-results";

import { routes } from "@/config/routes";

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

      <PageHeading title="Перебіг конкурсного відбору" />

      <ContestArticles />

      <ContestReviewResults />
    </PageContainer>
  );
}
