import { NewsTag } from "@/generated/prisma/enums";
import { publicNewsTags } from "@/features/news/config/news-filters";

type SearchParam = string | string[] | undefined;

export function parseNewsTags(value: SearchParam): NewsTag[] {
  const values = Array.isArray(value) ? value : (value?.split(",") ?? []);
  const requested = new Set(values.flatMap((value) => value.split(",")));

  // <- Only allow tags exposed in the public filter configuration
  return publicNewsTags.filter((tag) => requested.has(tag));
}

export function parseNewsPage(value: SearchParam): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number(raw);

  return Number.isInteger(page) && page > 0 ? page : 1;
}

type getNewsUrlParams = {
  tags?: NewsTag[];
  page?: number;
};
export function getNewsUrl({ tags = [], page = 1 }: getNewsUrlParams = {}) {
  const params = new URLSearchParams();

  if (tags.length) params.set("tags", tags.join(","));
  if (page > 1) params.set("page", String(page));

  const query = params.toString();

  return query ? `/news?${query}` : "/news";
}
