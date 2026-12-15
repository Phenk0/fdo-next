import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";

export default function ReportPage() {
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
            label: "Інноваційні спортивно-педагогічні технології",
            href: routes.science.research.sportLab.index,
          },
        ]}
      />
      <PageHeading
        title="Звіт про діяльність Науково-дослідної лабораторії: Інноваційні
        спортивно-педагогічні технології"
      />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/science%2Flaboratory%2Fsport-lab-report.pdf?alt=media" />
    </PageContainer>
  );
}
