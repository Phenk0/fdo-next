import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { routes } from "@/config/routes";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

export default function PlanPage() {
  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Наука", href: routes.science.index },
          {
            label: "Науково-дослідні лабораторії",
            href: routes.science.research.index,
          },
          {
            label: "Здоров'я дитини",
            href: routes.science.research.childHealth.index,
          },
        ]}
      />
      <PageHeading title="План роботи Науково-дослідної лабораторії: Здоров'я дитини" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/science%2Flaboratory%2Fchild-health-plan.pdf?alt=media" />
    </PageContainer>
  );
}
