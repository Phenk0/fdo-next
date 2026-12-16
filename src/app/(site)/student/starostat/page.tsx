import { Suspense } from "react";

import { getStarostat } from "@/features/students/starostat/queries/get-starostat";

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

export default function StarostatPage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Старостат" />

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
  const { starostat } = await getStarostat({
    specialty: isModePhysical ? Specialty.physical : Specialty.preschool,
  });

  return isModePhysical ? (
    <Physical starostat={starostat} />
  ) : (
    <Preschool starostat={starostat} />
  );
}
