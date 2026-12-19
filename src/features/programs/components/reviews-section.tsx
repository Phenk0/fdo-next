import { PageHeading3 } from "@/components/shared/page-heading-3";
import { DocumentLink } from "./document-link";
import type { ProgramReview } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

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
              <p className="font-medium">{review.reviewer}</p>

              {review.description && (
                <p className="text-sm text-muted-foreground">
                  {review.description}
                </p>
              )}

              <DocumentLink document={review.document} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
