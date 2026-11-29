import { NewsStatus, NewsTag } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

type GetNewsListParams = {
  tags?: NewsTag[];
  page?: number;
};

export async function getNewsList({ tags, page = 1 }: GetNewsListParams = {}) {
  console.log(page); // TODO: <-Implement pagination
  return prisma.news.findMany({
    where: {
      status: NewsStatus.PUBLISHED,
      ...(tags?.length && {
        tags: { hasSome: tags }, // <- any selected tag matches
      }),
    },
    orderBy: { createdAt: "desc" },
    // pagination will be added here
  });
}
