import { cacheLife, cacheTag } from "next/cache";
import type { Specialty } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

const PAGE_SIZE = 10;

type Props = {
  specialty: Specialty;
  page: number;
};

export async function getAlumniReviews({ specialty, page }: Props) {
  "use cache: remote";

  cacheLife("max");
  cacheTag("alumni-reviews", `alumni-reviews:${specialty}`);

  const where = { specialty };
  const requestedPage = Math.max(1, page);

  const [totalCount, initialReviews] = await prisma.$transaction([
    prisma.alumniReview.count({ where }),
    prisma.alumniReview.findMany({
      where,
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      skip: (requestedPage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);
  const currentPage = Math.min(requestedPage, Math.max(totalPages, 1));

  // If the requested page is out of range, fetch the last valid page.
  const alumniReviews =
    currentPage === requestedPage
      ? initialReviews
      : await prisma.alumniReview.findMany({
          where,
          orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
          skip: (currentPage - 1) * PAGE_SIZE,
          take: PAGE_SIZE,
        });

  return {
    alumniReviews,
    totalCount,
    totalPages,
    currentPage,
  };
}
