import { PageHeading2 } from "@/components/shared/page-heading-2";
import type { AlumniReview } from "@/generated/prisma/client";
import { AlumniReviewCard } from "@/app/(site)/alumni/reviews/_components/alumni-review-card";

type Props = {
  alumniReviews: AlumniReview[];
};

export function Physical({ alumniReviews }: Props) {
  return (
    <>
      <PageHeading2 title='Відгуки випускників спеціальності "Середня освіта (фізична культура)"' />
      <div className="space-y-5">
        {alumniReviews.map((alumniReview) => (
          <AlumniReviewCard key={alumniReview.id} alumniReview={alumniReview} />
        ))}
      </div>
    </>
  );
}
