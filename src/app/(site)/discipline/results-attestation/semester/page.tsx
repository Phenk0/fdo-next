import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export default function SemesterPage() {
  return (
    <PageContainer>
      <PageHeading title="Результати семестрової атестації здобувачів освіти" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fstudy-results%2Fresults-semi.pdf?alt=media" />
    </PageContainer>
  );
}
