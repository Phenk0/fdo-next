import type { Alumni } from "@/generated/prisma/client";
import { AlumniCard } from "./alumni-card";
import { AlumniControls } from "./alumni-controls";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { Pagination } from "@/components/shared/pagination";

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
      <Pagination
        totalCount={totalCount}
        totalPages={totalPages}
        currentPage={currentPage}
        ariaLabel="Ассоціація випускників"
      />
    </section>
  );
}
