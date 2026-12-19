import type { ProgramDocument } from "@/features/programs/types/types";
import { DocumentLink } from "./document-link";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  documents: ProgramDocument[];
};

export function MonitoringSection({ documents }: Props) {
  if (documents.length === 0) return null;

  return (
    <section className="space-y-2">
      <hr />
      <PageHeading3 title="Постакредитаційний моніторинг" />

      {documents.map((document) => (
        <PageParagraph key={document.href} className="pl-6">
          <DocumentLink document={document} />
        </PageParagraph>
      ))}
    </section>
  );
}
