import "server-only";
import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";

export async function getDeaneryEmployees() {
  "use cache: remote";
  cacheLife("max");
  cacheTag("employees", "deanery");

  return prisma.deaneryProfile.findMany({
    select: {
      deaneryRole: true,
      sortOrder: true,
      employee: {
        select: {
          id: true,
          name: true,
          photoUrl: true,
          academicTitle: true,
          emails: true,
          phones: true,
        },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { employee: { name: "asc" } }],
  });
}
