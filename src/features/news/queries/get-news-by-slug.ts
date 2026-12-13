import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { NewsStatus } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export async function getNewsBySlug(slug: string) {
  "use cache: remote";
  cacheLife("max");
  cacheTag("news", `news:article:${slug}`);

  return prisma.news.findFirst({
    where: {
      slug,
      status: NewsStatus.PUBLISHED,
    },
  });
}
