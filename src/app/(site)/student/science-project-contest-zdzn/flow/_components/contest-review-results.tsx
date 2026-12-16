import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { ContestResultsTable } from "./contest-results-table";

import { contestWorks } from "../_data/contest-works";

export function ContestReviewResults() {
  return (
    <section className="space-y-3">
      <PageHeading2
        title="Результати рецензування конкурсних робіт*"
        className="text-muted-foreground"
      />

      <PageParagraph className="text-muted-foreground">
        * конкурсні роботи, які в рейтингових списках зазначені червоним
        кольором запрошуються до Публічного дистанційного захисту робіт у формі
        підсумкової науково-практичної конференції.
      </PageParagraph>

      {contestWorks.map((category) => (
        <section key={category.title} className="space-y-4">
          <PageHeading3 title={category.title} />
          <ContestResultsTable contestWorks={category.works} />
        </section>
      ))}
    </section>
  );
}
