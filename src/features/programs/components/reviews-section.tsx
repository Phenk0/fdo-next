import type { ProgramReview } from "@/features/programs/types/types";
import { DocumentLink } from "./document-link";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageHeading4 } from "@/components/shared/page-heading-4";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  reviews: ProgramReview[];
};

export function ReviewsSection({ reviews }: Props) {
  if (reviews.length === 0) return null;

  return (
    <section className="space-y-3">
      <hr />
      <PageHeading3 title="Рецензії на освітню програму" />

      <ul className="list-disc space-y-3 pl-6">
        {reviews.map((review) => (
          <li key={review.document.href}>
            <div className="space-y-1">
              <PageHeading4 title={review.reviewer} />

              {review.description && (
                <PageParagraph className="text-muted-foreground">
                  {review.description}
                </PageParagraph>
              )}
              <PageParagraph>
                <DocumentLink document={review.document} />
              </PageParagraph>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
