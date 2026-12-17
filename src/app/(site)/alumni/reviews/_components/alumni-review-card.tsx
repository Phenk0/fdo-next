import Image from "next/image";
import type { AlumniReview } from "@/generated/prisma/client";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  alumniReview: AlumniReview;
};

export function AlumniReviewCard({ alumniReview }: Props) {
  return (
    <article className="flex flex-col gap-5 rounded border bg-card p-5 shadow sm:flex-row sm:gap-6 sm:p-6">
      {alumniReview.photoUrl && (
        <div className="shrink-0 sm:w-72 sm:max-w-[30%]">
          <Image
            src={alumniReview.photoUrl}
            alt={alumniReview.name}
            width={600}
            height={800}
            sizes="(max-width: 640px) 100vw, 30vw"
            className="mx-auto h-auto max-h-96 w-auto max-w-full rounded shadow object-contain sm:w-full sm:mx-0"
          />
        </div>
      )}

      <div className="min-w-0 flex-1 space-y-3">
        <PageHeading3 title={alumniReview.name} />

        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
          {alumniReview.text.map((paragraph, index) => (
            <PageParagraph key={index}>{paragraph}</PageParagraph>
          ))}
        </div>
      </div>
    </article>
  );
}
