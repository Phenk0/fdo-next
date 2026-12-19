import { LucideMail } from "lucide-react";
import { PageExternalLink } from "@/components/shared/page-external-link";
import { PageHeading4 } from "@/components/shared/page-heading-4";
import { PageInternalLink } from "@/components/shared/page-internal-link";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { ProgramPerson } from "@/features/programs/types/types";

type Props = {
  title: string;
  person: ProgramPerson;
};

export function PersonDetails({ title, person }: Props) {
  return (
    <div className="space-y-1">
      <PageHeading4 title={title} />
      <div className="ml-6">
        {person.href ? (
          person.href.startsWith("/") ? (
            <PageParagraph>
              <PageInternalLink href={person.href}>
                {person.name}
              </PageInternalLink>
            </PageParagraph>
          ) : (
            <PageParagraph>
              <PageExternalLink href={person.href}>
                {person.name}
              </PageExternalLink>
            </PageParagraph>
          )
        ) : (
          <PageParagraph>{person.name}</PageParagraph>
        )}

        {person.description && (
          <PageParagraph className="text-muted-foreground">
            {person.description}
          </PageParagraph>
        )}

        {person.email && (
          <PageParagraph>
            <a
              href={`mailto:${person.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-primary dark:text-sidebar-primary underline-offset-4 hover:underline"
            >
              <LucideMail
                className="relative size-4 shrink-0 opacity-80"
                aria-hidden="true"
              />
              <span>{person.email}</span>
            </a>
          </PageParagraph>
        )}
      </div>
    </div>
  );
}
