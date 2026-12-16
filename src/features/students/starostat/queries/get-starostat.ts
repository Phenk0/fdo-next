import { cacheLife, cacheTag } from "next/cache";
import type { Specialty } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma"; // use your actual Prisma client import

type Props = {
  specialty: Specialty;
};

export async function getStarostat({ specialty }: Props) {
  "use cache: remote";

  cacheLife("max");
  cacheTag("starostat", `starostat:${specialty}`);

  const starostat = await prisma.starostat.findMany({
    where: { specialty },
    orderBy: { group: "asc" },
  });

  return { starostat };
}
