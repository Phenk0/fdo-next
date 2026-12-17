import { cacheLife, cacheTag } from "next/cache";
import type { Specialty } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma"; // use your actual Prisma client import

type Props = {
  specialty: Specialty;
};

export async function getAlumniAssociation({ specialty }: Props) {
  "use cache: remote";

  cacheLife("max");
  cacheTag("alumni-association", `alumni-association:${specialty}`);

  const alumniAssociation = await prisma.alumni.findMany({
    where: { specialty },
    orderBy: { name: "asc" },
  });

  return { alumniAssociation };
}
