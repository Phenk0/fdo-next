import Link from "next/link";

import { newsFilterOptions } from "@/features/news/config/news-filters";
import { getNewsUrl } from "@/features/news/lib/news-url";
import type { NewsTag } from "@/generated/prisma/enums";
import { Button } from "@/components/ui/button";

type Props = {
  selectedTags: NewsTag[];
};

export function NewsFilters({ selectedTags }: Props) {
  const isAllSelected = selectedTags.length === 0;

  function toggleTag(tag: NewsTag) {
    const nextTags = selectedTags.includes(tag)
      ? selectedTags.filter((item) => item !== tag)
      : [...selectedTags, tag];

    return getNewsUrl({ tags: nextTags }); // <- Reset pagination on filter change
  }

  return (
    <nav aria-label="Фільтри публікацій" className="flex flex-wrap gap-2">
      <Button
        variant={isAllSelected ? "default" : "outline"}
        nativeButton={false}
        render={
          <Link href="/news" aria-current={isAllSelected ? "true" : undefined}>
            Усі публікації
          </Link>
        }
      />

      {newsFilterOptions.map((option) => {
        const isSelected = selectedTags.includes(option.value);

        return (
          <Button
            key={option.value}
            variant={isSelected ? "default" : "outline"}
            nativeButton={false}
            render={
              <Link
                href={toggleTag(option.value)}
                aria-current={isSelected ? "true" : undefined}
              >
                {option.label}
              </Link>
            }
          />
        );
      })}
    </nav>
  );
}
