import { Suspense } from "react";

import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PagePdf } from "@/components/shared/page-pdf";

const pdfFiles = {
  "preschool-education":
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fstakeholders%2Fstakeholders-personnel-preschool.pdf?alt=media",
  "physical-education":
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fstakeholders%2Fstakeholders-personnel-physical.pdf?alt=media",
};

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default async function StakeholdersPersonnelPage({
  searchParams,
}: Props) {
  return (
    <PageContainer>
      <PageHeading title="Склад ради стейкхолдерів" />

      <Suspense fallback={null}>
        <DepartmentSwitcher />
      </Suspense>
      <Suspense>
        <PageContent searchParams={searchParams} />
      </Suspense>
    </PageContainer>
  );
}

async function PageContent({ searchParams }: Props) {
  const { department } = await searchParams;

  const selectedDepartment =
    department === "physical-education"
      ? "physical-education"
      : "preschool-education";
  return <PagePdf url={pdfFiles[selectedDepartment]} />;
}
