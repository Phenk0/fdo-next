import { Suspense } from "react";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { Preschool } from "./_components/_preschool";
import { Physical } from "./_components/_physical";

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default function PracticesProgramsPage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Програми педагогічних практик" />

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
