import { PageHeading3 } from "@/components/shared/page-heading-3";
import { DocumentLink } from "./document-link";
import type {
  ProgramPerson,
  PublicDiscussion,
} from "@/app/(site)/discipline/programs/preschool-bachelor/data";

type Props = {
  discussion: PublicDiscussion;
};

function PersonDetails({
  title,
  person,
}: {
  title: string;
  person: ProgramPerson;
}) {
  return (
    <div className="space-y-1">
      <h4 className="font-semibold">{title}</h4>

      {person.href ? (
        <a
          href={person.href}
          className="text-primary underline underline-offset-4 hover:text-primary/80"
        >
          {person.name}
        </a>
      ) : (
        <p>{person.name}</p>
      )}

      {person.description && (
        <p className="text-sm text-muted-foreground">{person.description}</p>
      )}

      {person.email && (
        <p>
          <a
            href={`mailto:${person.email}`}
            className="text-primary underline underline-offset-4 hover:text-primary/80"
          >
            {person.email}
          </a>
        </p>
      )}
    </div>
  );
}

export function PublicDiscussionSection({ discussion }: Props) {
  return (
    <section className="space-y-3">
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

      {discussion.discussionRepresentative && (
        <PersonDetails
          title="Представник для обговорення"
          person={discussion.discussionRepresentative}
        />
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
