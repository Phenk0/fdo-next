import type { Alumni } from "@/generated/prisma/client";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { AlumniCard } from "./alumni-card";
import { AlumniControls } from "./alumni-controls";
import { AlumniPagination } from "./alumni-pagination";

type Props = {
  alumniAssociation: Alumni[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
};

export function AlumniList({
  alumniAssociation,
  totalCount,
  totalPages,
  currentPage,
}: Props) {
  return (
    <section className="space-y-5">
      <AlumniControls />

      {alumniAssociation.length > 0 ? (
        alumniAssociation.map((alumni) => (
          <AlumniCard key={alumni.id} alumni={alumni} />
        ))
      ) : (
        <PageParagraph className="py-8 text-center text-muted-foreground">
          За вашим запитом випускників не знайдено.
        </PageParagraph>
      )}
      <AlumniPagination
        totalCount={totalCount}
        totalPages={totalPages}
        currentPage={currentPage}
      />
    </section>
  );
}
