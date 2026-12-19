import type { Curriculum } from "@/features/programs/types/types";
import { DocumentLink } from "./document-link";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  curriculum: Curriculum;
};

export function CurriculumSection({ curriculum }: Props) {
  const documents = [curriculum.fullTime, curriculum.partTime].filter(
    (document) => document !== undefined,
  );

  if (documents.length === 0) return null;

  return (
    <section className="space-y-2">
      <hr />
      <PageHeading3 title="Навчальний план" />

      {curriculum.fullTime && (
        <PageParagraph className="space-y-1 pl-6">
          - <DocumentLink document={curriculum.fullTime} />
        </PageParagraph>
      )}

      {curriculum.partTime && (
        <PageParagraph className="space-y-1 pl-6">
          - <DocumentLink document={curriculum.partTime} />
        </PageParagraph>
      )}

      {curriculum.documents &&
        curriculum.documents.map((document) => (
          <PageParagraph key={document.href} className="pl-6">
            - <DocumentLink document={document} />
          </PageParagraph>
        ))}
    </section>
  );
}
