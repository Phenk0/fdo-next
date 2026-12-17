import type { AlumniReview, Specialty } from "@/generated/prisma/client";
import { AlumniReviewCard } from "./alumni-review-card";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { Pagination } from "@/components/shared/pagination";

type Props = {
  alumniReviews: AlumniReview[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  specialty: Specialty;
};

export function AlumniReviewsList({
  alumniReviews,
  totalCount,
  totalPages,
  currentPage,
  specialty,
}: Props) {
  const title =
    specialty === "physical"
      ? 'Відгуки випускників спеціальності "Середня освіта (фізична культура)"'
      : 'Відгуки випускників спеціальності "Дошкільна освіта"';

  return (
    <section className="space-y-5">
      <PageHeading2 title={title} />

      {alumniReviews.length > 0 ? (
        alumniReviews.map((alumniReview) => (
          <AlumniReviewCard key={alumniReview.id} alumniReview={alumniReview} />
        ))
      ) : (
        <PageParagraph className="py-8 text-center text-muted-foreground">
          Відгуків поки немає.
        </PageParagraph>
      )}

      <Pagination
        totalCount={totalCount}
        totalPages={totalPages}
        currentPage={currentPage}
        ariaLabel="Відгуки віпускників"
      />
    </section>
  );
}
