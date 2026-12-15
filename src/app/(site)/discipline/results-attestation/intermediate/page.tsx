import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export default function IntermediatePage() {
  return (
    <PageContainer>
      <PageHeading title="Результати проміжної атестації здобувачів освіти" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fstudy-results%2FIntermediate_attestation_012_2024_I_semester.pdf?alt=media" />
      <hr />
      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fstudy-results%2FIntermediate_attestation_014_2024_I_semester.pdf?alt=media" />
    </PageContainer>
  );
}
