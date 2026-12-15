import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export default function SessionSchedulePage() {
  return (
    <PageContainer>
      <PageHeading title="Розклад заліково-екзаменаційної сесії" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fexamination-schedule%2Fsession-examination-schedule.pdf?alt=media" />
    </PageContainer>
  );
}
