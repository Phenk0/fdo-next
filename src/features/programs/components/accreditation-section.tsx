import { PageHeading3 } from "@/components/shared/page-heading-3";
import { DocumentLink } from "./document-link";
import type { ProgramDocument } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

type Props = {
  documents: ProgramDocument[];
};

export function AccreditationSection({ documents }: Props) {
  if (documents.length === 0) return null;

  return (
    <section className="space-y-3">
      <hr />
      <PageHeading3 title="Акредитація" />

      <ul className="list-disc space-y-1 pl-6">
        {documents.map((document) => (
          <li key={document.href}>
            <DocumentLink document={document} />
          </li>
        ))}
      </ul>
    </section>
  );
}
