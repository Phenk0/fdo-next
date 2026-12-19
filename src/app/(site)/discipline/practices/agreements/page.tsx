import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageExternalLink } from "@/components/shared/page-external-link";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PagePdf } from "@/components/shared/page-pdf";

export default function AgreementsPage() {
  return (
    <PageContainer>
      <PageHeading title="Угоди із закладами дошкільної освіти" />

      <div>
        <PagePdf url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fagreements-with-preschool-educational-institutions-2025.pdf?alt=media" />
      </div>
      <hr />
      <PageHeading2 title="Угоди про практичну підготовку здобувачів освіти з базами практик" />

      <ul>
        <li>
          <div>
            <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2Fpractices-bases.pdf?alt=media" />
          </div>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%93%D0%B0%D0%B4%D1%8F%D1%86%D0%BA%D0%B8%D0%B9%20%D0%92%D0%9E.pdf?alt=media">
            Відділ освіти Гадяцкої міської ради
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%92%D0%9E%20%D0%A1.%D0%91%D1%83%D0%B4%D1%81%D1%8C%D0%BA%D0%BE%D1%97%20%D0%A0%D0%94%D0%90.pdf?alt=media">
            Відділ освіти Середино-Будської районної держ.адміністрації
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%9D%D0%92%D0%9A%20%D0%93%D0%BB%D1%83%D1%85%D1%96%D0%B2.pdf?alt=media">
            НВК Глухів
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%9D%D0%92%D0%9A%20%D0%9A%D1%80%D0%BE%D0%BB%D0%B5%D0%B2%D0%B5%D1%86%D1%8C.pdf?alt=media">
            НВК Кролевець
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%9F%D1%83%D1%82%D0%B8%D0%B2%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9%20%D0%97%D0%94%D0%9E%204.pdf?alt=media">
            Путивльський ЗДО №4
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%A1%D1%83%D0%BC%D1%81%D1%8C%D0%BA%D0%B8%D0%B9%20%D0%97%D0%94%D0%9E%20%D0%9C%D0%B5%D1%82%D0%B5%D0%BB%D0%B8%D0%BA.pdf?alt=media">
            Сумський ЗДО Метелик
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%92%D0%9E%20%D0%93%D0%BB%D1%83%D1%85%D1%96%D0%B2.pdf?alt=media">
            Управління освіти Глухівської міської ради
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%92%D0%9E%20%D0%9A%D1%80%D0%BE%D0%BB%D0%B5%D0%B2%D0%B5%D1%86%D1%8C.pdf?alt=media">
            Управління освіти Кролевецької міської ради
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%93%D0%BB%D1%83%D1%85%D1%96%D0%B2.pdf?alt=media">
            Угода Глухів
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D1%83%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%93%D0%BB%D1%83%D1%85%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B0%20%D0%A0%D0%94%D0%90.pdf?alt=media">
            Угода Глухівська РДА
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%9F%D1%83%D1%82%D0%B8%D0%B2%D0%BB%D1%8C%20%D0%BF%D0%B5%D0%B4%20%D0%BA%D0%BE%D0%BB%D0%B5%D0%B4%D0%B6.pdf?alt=media">
            Угода Путивль пед коледж
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%9F%D1%83%D1%82%D0%B8%D0%B2%D0%BB%D1%8C%20%D0%A0%D0%94%D0%90.pdf?alt=media">
            Угода Путивль РДА
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%A1-%D0%91%D1%83%D0%B4%D0%B0.pdf?alt=media">
            Угода С-Буда
          </PageExternalLink>
        </li>
        <li>
          <PageExternalLink href="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fpractices%2F%D0%A3%D0%B3%D0%BE%D0%B4%D0%B0%20%D0%A8%D0%BE%D1%81%D1%82%D0%BA%D0%B8%D0%BD%D1%81%D1%8C%D0%BA%D0%B0%20%D0%94%D0%90.pdf?alt=media">
            Угода Шосткинська ДА
          </PageExternalLink>
        </li>
      </ul>
    </PageContainer>
  );
}
