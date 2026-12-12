import "server-only";
import type { Department } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export async function getFacultyEmployee(department: Department, slug: string) {
  return prisma.facultyProfile.findFirst({
    where: {
      department,
      employee: {
        is: { slug },
      },
    },
    select: {
      department: true,
      jobTitle: true,

      educationInfo: true,
      degreeInfo: true,
      dissertationTopic: true,
      academicTitleInfo: true,
      awardsAndHonors: true,
      supervisions: true,

      scientificWorksPDF: true,
      scientificWorksUrl: true,

      professionalActivities: true,
      professionalDevelopment: true,

      certificationInfo: true,
      certificates: true,

      googleAcademy: true,
      orcid: true,
      WoSRID: true,
      rGate: true,
      scopusID: true,
      bibliometrics: true,
      scienceUkr: true,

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
  });
}
