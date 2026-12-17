import { cacheLife, cacheTag } from "next/cache";
import type { Specialty } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma"; // use your actual Prisma client import

const PAGE_SIZE = 12;

type Props = {
  specialty: Specialty;
  search: string;
  page: number;
  sort: "name" | "year";
  order: "asc" | "desc";
};

export async function getAlumniAssociation({
  specialty,
  search,
  page,
  sort,
  order,
}: Props) {
  "use cache: remote";

  cacheLife("max");
  cacheTag("alumni-association", `alumni-association:${specialty}`);

  const normalizedSearch = search.trim().slice(0, 31);

  const where = {
    specialty,
    ...(normalizedSearch && {
      name: {
        contains: normalizedSearch,
        mode: "insensitive" as const,
      },
    }),
  };

  const orderBy =
    sort === "year"
      ? [
          { yearOfEducation: order },
          { name: "asc" as const },
          { id: "asc" as const },
        ]
      : [{ name: order }, { id: "asc" as const }];

  const [totalCount, initialItems] = await prisma.$transaction([
    prisma.alumni.count({ where }),
    prisma.alumni.findMany({
      where,
      orderBy,
      skip: (Math.max(page, 1) - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);
  const currentPage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));

  // Re-fetch if the requested page was outside the available range.
  const alumniAssociation =
    currentPage === Math.max(page, 1)
      ? initialItems
      : await prisma.alumni.findMany({
          where,
          orderBy,
          skip: (currentPage - 1) * PAGE_SIZE,
          take: PAGE_SIZE,
        });

  return { alumniAssociation, totalCount, totalPages, currentPage };
}
