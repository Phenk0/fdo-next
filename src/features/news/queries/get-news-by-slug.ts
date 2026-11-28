import { NewsStatus } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export async function getNewsBySlug(slug: string) {
  return prisma.news.findFirst({
    where: {
      slug,
      status: NewsStatus.PUBLISHED,
    },
  });
}
