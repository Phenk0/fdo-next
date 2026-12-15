import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export function Physical() {
  return (
    <>
      <PageHeading2 title="Неформальна освіта здобувачів спеціальності 014.11/А4.11 Середня освіта (Фізична культура)" />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fnon-formal-education%2Fnonformaleducation_list_a4.pdf?alt=media" />
    </>
  );
}
