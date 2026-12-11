import Link from "next/link";

import type { NewsTag } from "@/generated/prisma/enums";
import { getNewsUrl } from "@/features/news/lib/news-url";
import { cn } from "@/lib/utils";

type Props = {
  currentPage: number;
  totalPages: number;
  tags: NewsTag[];
};

export function NewsPagination({ currentPage, totalPages, tags }: Props) {
  if (totalPages <= 1) return null;

  // <- Show first, last, and nearby pages
  const pages = [
    ...new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages]),
  ]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const pageItems = pages.flatMap((page, index) => {
    const previousPage = pages[index - 1];

    return previousPage && page - previousPage > 1
      ? ["ellipsis" as const, page]
      : [page];
  });

  const linkClass =
    "flex size-10 items-center justify-center rounded-lg border text-sm transition-colors hover:border-primary hover:text-primary";

  return (
    <nav
      aria-label="Навігація сторінками"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 ? (
        <Link
          href={getNewsUrl({ tags, page: currentPage - 1 })}
          aria-label="Попередня сторінка"
          className={cn(linkClass, "px-3")}
        >
          ←
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className={cn(linkClass, "cursor-not-allowed opacity-40")}
        >
          ←
        </span>
      )}

      {pageItems.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            className="px-1 text-muted-foreground"
          >
            …
          </span>
        ) : (
          <Link
            key={item}
            href={getNewsUrl({ tags, page: item })}
            aria-current={item === currentPage ? "page" : undefined}
            className={cn(
              linkClass,
              item === currentPage &&
                "border-primary bg-primary text-primary-foreground hover:text-primary-foreground",
            )}
          >
            {item}
          </Link>
        ),
      )}

      {currentPage < totalPages ? (
        <Link
          href={getNewsUrl({ tags, page: currentPage + 1 })}
          aria-label="Наступна сторінка"
          className={cn(linkClass, "px-3")}
        >
          →
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className={cn(linkClass, "cursor-not-allowed opacity-40")}
        >
          →
        </span>
      )}
    </nav>
  );
}
