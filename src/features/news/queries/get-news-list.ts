import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { NewsStatus, NewsTag } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

const PAGE_SIZE = 12;

type GetNewsListParams = {
  tags?: NewsTag[];
  page?: number;
};

export async function getNewsList({ tags, page = 1 }: GetNewsListParams = {}) {
  "use cache: remote";
  cacheLife("max");
  cacheTag("news", "news:list");

  const currentPage = Math.max(1, page);

  const where = {
    status: NewsStatus.PUBLISHED,
    ...(tags?.length
      ? {
          tags: { hasSome: tags },
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.news.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { slug: "desc" }],
      skip: (currentPage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.news.count({ where }),
  ]);

  return {
    items,
    total,
    page: currentPage,
    pageSize: PAGE_SIZE,
    totalPages: Math.ceil(total / PAGE_SIZE),
  };
}
