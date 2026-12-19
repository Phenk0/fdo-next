import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PageExternalLink } from "@/components/shared/page-external-link";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

export function Preschool() {
  const pdfUrls = [
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fnon-formal-education%2Fnon-formal-education-list.pdf?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fnon-formal-education%2Fcertificates-2024-11.pdf?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fnon-formal-education%2Fphoto_2024-11-20_20-47-22.pdf?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fnon-formal-education%2Fnon-formal-education-certificates.pdf?alt=media",
  ];
  return (
    <>
      <PageHeading2 title="Неформальна освіта здобувачів спеціальності 012/А2 Дошкільна освіта" />

      <section className="space-y-3">
        <PageParagraph>
          Положення «Про порядок визнання результатів навчання, здобутих у
          неформальній та інформальній освіті в Глухівському НПУ ім. О.Довженка»{" "}
          <PageExternalLink href="https://docs.google.com/document/d/1oGLOsz2v-xyvOtFtuDN28tKjMFhsYT00/edit">
            переглянути
          </PageExternalLink>
        </PageParagraph>
        <PageParagraph>
          Керуючись «Положенням про порядок визнання результатів навчання,
          здобутих у неформальній та інформальній освіті в Глухівському
          національному педагогічному університеті імені Олександра Довженка»
          здобувачі вищої освіти факультету дошкільної освіти реалізують своє
          право на формування власної освітньої траєкторії.
        </PageParagraph>
      </section>
      {pdfUrls.map((url) => (
        <SuspenseRectangle key={url}>
          <hr />
          <PdfViewer url={url} />
        </SuspenseRectangle>
      ))}
    </>
  );
}
