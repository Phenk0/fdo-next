import { cacheLife, cacheTag } from "next/cache";
import type { Specialty } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma"; // use your actual Prisma client import

type Props = {
  specialty: Specialty;
};

export async function getLocalGovernment({ specialty }: Props) {
  "use cache: remote";

  cacheLife("max");
  cacheTag("local-government", `local-government:${specialty}`);

  const localGovernors = await prisma.localGovernment.findMany({
    where: { specialty },
    orderBy: { sortOrder: "asc" },
  });

  return { localGovernors };
}
