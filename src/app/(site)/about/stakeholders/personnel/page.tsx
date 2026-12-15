import { Suspense } from "react";

import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { DepartmentSwitcher } from "@/components/shared/department-switcher";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

const pdfFiles = {
  "preschool-education":
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fstakeholders%2Fstakeholders-personnel-preschool.pdf?alt=media",
  "physical-education":
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fstakeholders%2Fstakeholders-personnel-physical.pdf?alt=media",
};

type Props = {
  searchParams: Promise<{ department?: string }>;
};

export default function StakeholdersPersonnelPage({ searchParams }: Props) {
  return (
    <PageContainer>
      <PageHeading title="Склад ради стейкхолдерів" />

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

  const selectedDepartment =
    department === "physical-education"
      ? "physical-education"
      : "preschool-education";
  return <PdfViewer url={pdfFiles[selectedDepartment]} />;
}
