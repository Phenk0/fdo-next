import { Suspense } from "react";

import { getNewsList } from "@/features/news/queries/get-news-list";
import { NewsTag } from "@/generated/prisma/enums";

import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

import { StudentScienceNewsList } from "./_components/student-science-news-list";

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

  const newsTag =
    department === "physical-education"
      ? NewsTag.student_science_physical
      : NewsTag.student_science_preschool;
  const { items } = await getNewsList({
    tags: [newsTag],
  });

  return <StudentScienceNewsList news={items} newsTag={newsTag} />;
}
