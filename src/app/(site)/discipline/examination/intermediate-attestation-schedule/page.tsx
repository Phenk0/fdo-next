import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export default function IntermediateAttestationSchedulePage() {
  return (
    <PageContainer>
      <PageHeading title="Розклад проміжної атестації" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fexamination-schedule%2Fattestation-schedule-intermediate-1st_half-012.pdf?alt=media" />
      <hr />
      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fexamination-schedule%2Fattestation-schedule-intermediate-1st_half-014.pdf?alt=media" />
    </PageContainer>
  );
}
