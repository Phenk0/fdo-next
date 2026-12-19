import type { DiscussionGroup } from "@/features/programs/types/types";
import { DocumentLink } from "./document-link";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageHeading4 } from "@/components/shared/page-heading-4";
import { PageParagraph } from "@/components/shared/page-paragraph";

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
            <PageHeading4 title={group.title} />

            <div>
              {group.documents.map((document) => (
                <PageParagraph key={document.href} className="pl-6">
                  <DocumentLink document={document} />
                </PageParagraph>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
