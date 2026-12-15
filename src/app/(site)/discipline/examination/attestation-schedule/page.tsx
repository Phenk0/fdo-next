import { PageHeading } from "@/components/shared/page-heading";
import { PageContainer } from "@/components/shared/page-container";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export default function AttestationSchedulePage() {
  return (
    <PageContainer>
      <PageHeading title="Розклад підсумкової атестації для студентів факультету дошкільної освіти" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fexamination-schedule%2Fattestation-schedule-jun-2026.pdf?alt=media" />
      <hr />
      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fexamination-schedule%2Fattestation-schedule-dec-jan-2025-26.pdf?alt=media" />
      <hr />
      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fexamination-schedule%2Forder-preliminary-defense-FDO-2025.pdf?alt=media" />
      <hr />
      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fexamination-schedule%2Fattestation-schedule-oct-nov-2025.pdf?alt=media" />
    </PageContainer>
  );
}
