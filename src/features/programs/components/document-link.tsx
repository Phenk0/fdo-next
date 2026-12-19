import { ProgramDocument } from "@/app/(site)/discipline/programs/preschool-bachelor/data";
import { PageExternalLink } from "@/components/shared/page-external-link";

type Props = {
  document: ProgramDocument;
};

export function DocumentLink({ document }: Props) {
  return (
    <PageExternalLink href={document.href}>
      {document.title || "Переглянути"}
    </PageExternalLink>
  );
}
