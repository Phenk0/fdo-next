import { Suspense } from "react";
import { DeaneryContent } from "@/features/deanery/components/deanery-content";
import { PageHeading } from "@/components/shared/page-heading";
import { PageContainer } from "@/components/shared/page-container";

export default function DeaneryPage() {
  return (
    <PageContainer>
      <PageHeading title="Деканат факультету" />

      <Suspense
        fallback={
          <div className="min-h-96 animate-pulse rounded-xl bg-muted" />
        }
      >
        <DeaneryContent />
      </Suspense>
    </PageContainer>
  );
}
