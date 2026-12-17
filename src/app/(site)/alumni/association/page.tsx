import { Suspense } from "react";

import { getAlumniAssociation } from "@/features/alumni/association/queries/get-alumni-association";

import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

import { Physical } from "./_components/physical";
import { Preschool } from "./_components/preschool";

import { Specialty } from "@/generated/prisma/enums";

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default function AlumniAssociationPage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Спілка випускників факультету" />
      <Suspense fallback={null}>
        <DepartmentSwitcher />
      </Suspense>
      <SuspenseRectangle>
        <PageContent searchParams={searchParams} />
      </SuspenseRectangle>
    </PageContainer>
  );
}

async function PageContent({ searchParams }: Props) {
  const { department } = await searchParams;

  const isModePhysical = department === "physical-education";
  const { alumniAssociation } = await getAlumniAssociation({
    specialty: isModePhysical ? Specialty.physical : Specialty.preschool,
  });

  return isModePhysical ? (
    <Physical alumniAssociation={alumniAssociation} />
  ) : (
    <Preschool alumniAssociation={alumniAssociation} />
  );
}
