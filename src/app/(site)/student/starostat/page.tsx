import { Suspense } from "react";

import { getStarostat } from "@/features/students/starostat/queries/get-starostat";
import { Specialty } from "@/generated/prisma/enums";

import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

import { StarostatList } from "@/features/students/starostat/components/starostat-list";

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

  const specialty =
    department === "physical-education"
      ? Specialty.physical
      : Specialty.preschool;

  const { starostat } = await getStarostat({ specialty });

  return <StarostatList starostat={starostat} specialty={specialty} />;
}
