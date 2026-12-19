import { PageHeading3 } from "@/components/shared/page-heading-3";
import { DocumentLink } from "./document-link";
import type { Curriculum } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

type Props = {
  curriculum: Curriculum;
};

export function CurriculumSection({ curriculum }: Props) {
  const documents = [curriculum.fullTime, curriculum.partTime].filter(
    (document) => document !== undefined,
  );

  if (documents.length === 0) return null;

  return (
    <section className="space-y-3">
      <hr />
      <PageHeading3 title="Навчальний план" />

      <ul className="list-disc space-y-1 pl-6">
        {curriculum.fullTime && (
          <li>
            <DocumentLink document={curriculum.fullTime} />
          </li>
        )}

        {curriculum.partTime && (
          <li>
            <DocumentLink document={curriculum.partTime} />
          </li>
        )}
      </ul>
    </section>
  );
}
