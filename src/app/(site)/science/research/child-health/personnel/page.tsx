import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";

export default function PersonnelPage() {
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
      <PageHeading title="Професорсько-викладацький склад Науково-дослідної лабораторії: Здоров'я дитини" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/science%2Flaboratory%2Fchild-health-personnel.pdf?alt=media" />
    </PageContainer>
  );
}
