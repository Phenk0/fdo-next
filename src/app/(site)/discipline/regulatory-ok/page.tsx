import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { Preschool } from "./_components/preschool";
import { Physical } from "./_components/physical";
import { Suspense } from "react";

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default function RegulatoryOkPage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Нормативні освітні компоненти" />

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

  const isModePreschool = department !== "physical-education";

  return isModePreschool ? <Preschool /> : <Physical />;
}
