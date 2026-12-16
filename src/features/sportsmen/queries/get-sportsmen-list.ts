import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma"; // use your existing Prisma client

import type { SportsmanGroup } from "@/generated/prisma/client";

export async function getSportsmenList(groupName: SportsmanGroup) {
  "use cache: remote";

  cacheLife("max");
  cacheTag("sportsmen", `sportsmen:${groupName}`);

  return prisma.sportsman.findMany({
    where: { groupName },
    orderBy: { name: "asc" },
  });
}
