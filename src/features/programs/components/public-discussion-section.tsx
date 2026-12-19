import type { PublicDiscussion } from "../types/types";
import { DocumentLink } from "./document-link";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { PersonDetails } from "./person-details";

type Props = {
  discussion: PublicDiscussion;
};

export function PublicDiscussionSection({ discussion }: Props) {
  return (
    <section className="space-y-3 bg-secondary/50 p-2 shadow inset-shadow-xs shadow-secondary-foreground/50">
      <PageHeading3 title="Громадське обговорення освітньої програми" />

      {discussion.description.map((paragraph, index) => (
        <PageParagraph key={index}>{paragraph}</PageParagraph>
      ))}

      {discussion.project && (
        <PageParagraph className="space-y-1 pl-6">
          <DocumentLink document={discussion.project} />
        </PageParagraph>
      )}

      {discussion.projectGroupHead && (
        <PersonDetails
          title="Керівник проєктної групи"
          person={discussion.projectGroupHead}
        />
      )}
    </section>
  );
}
