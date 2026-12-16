import { Suspense } from "react";

import { getNewsList } from "@/features/news/queries/get-news-list";

import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

import { Physical } from "./_components/physical";
import { Preschool } from "./_components/preschool";

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default function SciencePage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Студентська наука" />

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
  const { items } = await getNewsList({
    tags: [
      isModePreschool
        ? "student_science_preschool"
        : "student_science_physical",
    ],
  });

  return isModePreschool ? (
    <Preschool news={items} />
  ) : (
    <Physical news={items} />
  );
}
