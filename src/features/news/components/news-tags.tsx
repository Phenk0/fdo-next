import type { NewsTag } from "@/generated/prisma/enums";

import { newsTagLabels } from "@/features/news/config/news-tag-labels";

type Props = {
  tags: NewsTag[];
};

export function NewsTags({ tags }: Props) {
  if (!tags.length) return null;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Категорії публікації">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground lg:text-sm"
        >
          {newsTagLabels[tag] ?? tag.replaceAll("_", " ")} {/* <- fallback */}
        </li>
      ))}
    </ul>
  );
}
