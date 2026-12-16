import { ExternalLink } from "@/components/shared/external-link";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { PdfViewer } from "@/components/shared/pdf-viewer";

export default function EmergencySituationPage() {
  return (
    <PageContainer>
      <PageHeading
        title="Алгоритм дій учасників освітнього процесу Глухівського національного
        педагогічного університету імені Олександра Довженка у разі виникнення
        надзвичайних ситуацій техногенного, природного або воєнного характеру
        під час дистанційної форми навчання"
      />

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/aside%2Femergency-situation%2Femergency-situation-algorithm.pdf?alt=media" />

      <PageParagraph className="text-muted-foreground">
        Більше інформації на сайті ГНПУ:{" "}
        <ExternalLink href="https://gnpu.edu.ua">
          https://gnpu.edu.ua
        </ExternalLink>{" "}
        у розділі Безпека освітнього середовища.
      </PageParagraph>
    </PageContainer>
  );
}
