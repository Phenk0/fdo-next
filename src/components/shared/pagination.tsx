"use client";

import { useQueryState, parseAsInteger } from "nuqs";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

type Props = {
  totalPages: number;
  currentPage: number;
  totalCount: number;
  ariaLabel: string;
};

const buttonStyles = cn(
  buttonVariants({ variant: "outline" }),
  "disabled:pointer-events-none disabled:opacity-40 lg:h-10",
);

export function Pagination({
  totalPages,
  currentPage,
  totalCount,
  ariaLabel,
}: Props) {
  const [, setPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1).withOptions({
      shallow: false,
      scroll: false,
    }),
  );

  if (totalPages <= 1) return null;

  async function handlePageChange(page: number) {
    await setPage(page);

    document.getElementById("page-heading")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <nav
      aria-label={`Пагінація: ${ariaLabel}`}
      className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between"
    >
      <PageParagraph className="text-muted-foreground">
        Сторінка {currentPage} з {totalPages} · Усього: {totalCount}
      </PageParagraph>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => void handlePageChange(currentPage - 1)}
          className={buttonStyles}
        >
          Попередня
        </button>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => void handlePageChange(currentPage + 1)}
          className={buttonStyles}
        >
          Наступна
        </button>
      </div>
    </nav>
  );
}
