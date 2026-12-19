import { PageHeading3 } from "@/components/shared/page-heading-3";
import { DocumentLink } from "./document-link";
import { PersonDetails } from "./person-details";
import type { PublicDiscussion } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

type Props = {
  discussion: PublicDiscussion;
};

export function PublicDiscussionSection({ discussion }: Props) {
  return (
    <section className="space-y-3 bg-secondary/50 p-2 shadow inset-shadow-xs shadow-secondary-foreground/50">
      <PageHeading3 title="Громадське обговорення освітньої програми" />

      {discussion.description.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}

      {discussion.project && (
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <DocumentLink document={discussion.project} />
          </li>
        </ul>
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
