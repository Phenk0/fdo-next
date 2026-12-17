"use client";

import { useQueryStates } from "nuqs";
import { alumniSearchParams } from "../search-params";

type Props = {
  totalPages: number;
  currentPage: number;
  totalCount: number;
};

export function AlumniPagination({
  totalPages,
  currentPage,
  totalCount,
}: Props) {
  const [, setParams] = useQueryStates(alumniSearchParams, {
    shallow: false,
    scroll: false,
  });

  if (totalPages <= 1) return null;

  function changePage(page: number) {
    void setParams({ page });
  }

  return (
    <nav
      aria-label="Пагінація випускників"
      className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between"
    >
      <p className="text-sm text-muted-foreground">
        Сторінка {currentPage} з {totalPages} · Усього: {totalCount}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => changePage(currentPage - 1)}
          className="rounded-md border px-3 py-2 text-sm disabled:pointer-events-none disabled:opacity-40"
        >
          Попередня
        </button>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => changePage(currentPage + 1)}
          className="rounded-md border px-3 py-2 text-sm disabled:pointer-events-none disabled:opacity-40"
        >
          Наступна
        </button>
      </div>
    </nav>
  );
}
