import "server-only";
import { prisma } from "@/lib/prisma";

export async function getDeaneryEmployees() {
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
