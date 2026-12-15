import { PageContainer } from "@/components/shared/page-container";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { PageHeading } from "@/components/shared/page-heading";

export default function EducationalSchedulePage() {
  return (
    <PageContainer>
      <PageHeading title="Графік освітнього процесу для студентів факультету дошкільної освіти" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Feducational-schedule%2Feducational-schedules.pdf?alt=media" />
    </PageContainer>
  );
}
