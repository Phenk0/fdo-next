import { cacheLife, cacheTag } from "next/cache";
import type { Specialty } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

type Props = {
  specialty: Specialty;
};

export async function getAlumniReviews({ specialty }: Props) {
  "use cache: remote";

  cacheLife("max");
  cacheTag("alumni-reviews", `alumni-reviews:${specialty}`);

  const alumniReviews = await prisma.alumniReview.findMany({
    where: { specialty },
    orderBy: { sortOrder: "desc" },
  });

  return { alumniReviews };
}
