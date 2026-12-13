import { PageHeading } from "@/components/shared/page-heading";
import { PageContainer } from "@/components/shared/page-container";
import { PagePdf } from "@/components/shared/page-pdf";

export default function AcademicCouncilPage() {
  return (
    <PageContainer>
      <PageHeading title="Вчена рада факультету" />
      <PagePdf url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Facademic-council%2Facademic-council-personnel-2025.pdf?alt=media" />
    </PageContainer>
  );
}
