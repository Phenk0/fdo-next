import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export default function RatingPage() {
  return (
    <PageContainer>
      <PageHeading title="Рейтинг успішності" />
      <PageHeading2 title="Спеціальність А2 Дошкільна освіта" />
      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/student%2Frating%2Frating-students-a2.pdf?alt=media" />
      <hr />
      <PageHeading2 title="Спеціальність А4 Середня освіта (Фізична культура)" />
      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/student%2Frating%2Frating-students-a4.pdf?alt=media" />
    </PageContainer>
  );
}
