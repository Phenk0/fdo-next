import { PageHeading3 } from "@/components/shared/page-heading-3";
import { DocumentLink } from "./document-link";
import type { DiscussionGroup } from "@/app/(site)/discipline/programs/preschool-bachelor/data";

type Props = {
  discussions: DiscussionGroup[];
};

export function DiscussionGroupsSection({ discussions }: Props) {
  if (discussions.length === 0) return null;

  return (
    <section className="space-y-3">
      <hr />
      <PageHeading3 title="Обговорення освітньої програми" />

      <div className="space-y-4">
        {discussions.map((group) => (
          <div key={group.title} className="space-y-2">
            <h4 className="font-semibold">{group.title}</h4>

            <ul className="list-disc space-y-1 pl-6">
              {group.documents.map((document) => (
                <li key={document.href}>
                  <DocumentLink document={document} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
