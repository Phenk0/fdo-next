import { AcademicYear } from "@/features/programs/types/types";
import { DocumentLink } from "./document-link";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageHeading4 } from "@/components/shared/page-heading-4";
import { PageParagraph } from "@/components/shared/page-paragraph";

type Props = {
  programs: NonNullable<AcademicYear["programs"]>;
};

export function ProgramDocuments({ programs }: Props) {
  if (!programs.current?.length && !programs.projects?.length) {
    return null;
  }

  return (
    <section className="space-y-3">
      <PageHeading3 title="Освітня програма" />

      {programs.current && programs.current.length > 0 && (
        <div className="space-y-2">
          <PageHeading4 title="Діюча освітня програма" />
          {programs.current.map((document) => (
            <PageParagraph key={document.href} className="space-y-1 pl-6">
              <DocumentLink document={document} />
            </PageParagraph>
          ))}
        </div>
      )}

      {programs.projects && programs.projects.length > 0 && (
        <div className="space-y-2">
          <PageHeading4 title="Проєкт освітньої програми" />
          {programs.projects.map((document) => (
            <PageParagraph key={document.href} className="space-y-1 pl-6">
              <DocumentLink document={document} />
            </PageParagraph>
          ))}
        </div>
      )}
    </section>
  );
}
