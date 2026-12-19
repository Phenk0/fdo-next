import { PageExternalLink } from "@/components/shared/page-external-link";
import { PageInternalLink } from "@/components/shared/page-internal-link";
import { ProgramDocument } from "@/features/programs/types/types";

type Props = {
  document: ProgramDocument;
};

export function DocumentLink({ document }: Props) {
  return document.href.startsWith("/") ? (
    <PageInternalLink href={document.href}>
      {document.title || "Переглянути"}
    </PageInternalLink>
  ) : (
    <PageExternalLink href={document.href}>
      {document.title || "Переглянути"}
    </PageExternalLink>
  );
}
