import { PageHeading3 } from "@/components/shared/page-heading-3";
import { DocumentLink } from "./document-link";
import { AcademicYear } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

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
          <h4 className="font-semibold">Діюча освітня програма</h4>
          <ul className="list-disc space-y-1 pl-6">
            {programs.current.map((document) => (
              <li key={document.href}>
                <DocumentLink document={document} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {programs.projects && programs.projects.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-semibold">Проєкти освітньої програми</h4>
          <ul className="list-disc space-y-1 pl-6">
            {programs.projects.map((document) => (
              <li key={document.href}>
                <DocumentLink document={document} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
