"use client";

import { useQueryStates, debounce } from "nuqs";
import { alumniSearchParams } from "../search-params";

export function AlumniControls() {
  const [params, setParams] = useQueryStates(alumniSearchParams, {
    shallow: false,
    scroll: false,
  });

  function handleSearch(value: string) {
    void setParams(
      { search: value, page: 1 },
      { limitUrlUpdates: debounce(350) },
    );
  }

  function handleSort(value: "name" | "year") {
    void setParams({ sort: value, page: 1 });
  }

  function handleOrder(value: "asc" | "desc") {
    void setParams({ order: value, page: 1 });
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <input
        type="search"
        value={params.search}
        onChange={(event) => handleSearch(event.target.value)}
        placeholder="Пошук за ім'ям..."
        aria-label="Пошук випускників за ім'ям"
        className="h-10 min-w-0 flex-1 rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      <select
        value={params.sort}
        onChange={(event) => handleSort(event.target.value as "name" | "year")}
        aria-label="Сортування"
        className="h-10 rounded-md border bg-background px-3 text-sm"
      >
        <option value="name">За ім&apos;ям</option>
        <option value="year">За роком закінчення</option>
      </select>

      <select
        value={params.order}
        onChange={(event) => handleOrder(event.target.value as "asc" | "desc")}
        aria-label="Порядок сортування"
        className="h-10 rounded-md border bg-background px-3 text-sm"
      >
        <option value="asc">За зростанням</option>
        <option value="desc">За спаданням</option>
      </select>
    </div>
  );
}
