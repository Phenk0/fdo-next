import { DepartmentsList } from "@/features/departments/components/departments-list";
import { Suspense } from "react";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";

export default function DepartmentsPage() {
  return (
    <PageContainer>
      <header>
        <PageHeading title="Кафедри факультету" />
      </header>

      <Suspense
        fallback={
          <div className="min-h-96 animate-pulse rounded-xl bg-muted" />
        }
      >
        <DepartmentsList />
      </Suspense>
    </PageContainer>
  );
}
