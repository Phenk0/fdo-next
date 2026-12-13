import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { NewsStatus, NewsTag } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export async function getHomeNews() {
  "use cache: remote";
  cacheLife("max");
  cacheTag("news", "news:home");

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const where = {
    status: NewsStatus.PUBLISHED,
    tags: { has: NewsTag.news },
  };

  //TODO: SELECT ONLY NECESSARY DATA
  const recentNews = await prisma.news.findMany({
    where: {
      ...where,
      createdAt: { gte: thirtyDaysAgo },
    },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });

  if (recentNews.length > 5) return recentNews;

  return prisma.news.findMany({
    where,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: 6,
  });
}
