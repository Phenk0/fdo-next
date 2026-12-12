import "server-only";
import type { Department } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export async function getDepartmentEmployees(department?: Department) {
  return prisma.facultyProfile.findMany({
    where: department ? { department } : undefined,
    select: {
      department: true,
      jobTitle: true,
      sortOrder: true,
      employee: {
        select: {
          id: true,
          name: true,
          slug: true,
          photoUrl: true,
          academicTitle: true,
          emails: true,
        },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { employee: { name: "asc" } }],
  });
}
