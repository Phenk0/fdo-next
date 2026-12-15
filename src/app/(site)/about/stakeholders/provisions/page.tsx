import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export default function ProvisionsPage() {
  return (
    <PageContainer>
      <PageHeading title="Положення про раду стейкхолдерів" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fstakeholders%2Fprovisions-gnpu-vs-stakeholdes.pdf?alt=media" />
    </PageContainer>
  );
}
