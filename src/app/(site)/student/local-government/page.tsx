import { Suspense } from "react";

import { getLocalGovernment } from "@/features/students/local-government/queries/get-local-government";
import { Specialty } from "@/generated/prisma/enums";

import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

import { LocalGovernmentList } from "@/features/students/local-government/components/local-government-list";

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default function LocalGovernmentPage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Студентське самоврядування" />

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
  const { localGovernors } = await getLocalGovernment({ specialty });

  return (
    <LocalGovernmentList
      localGovernors={localGovernors}
      specialty={specialty}
    />
  );
}
