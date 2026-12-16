import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageArticle } from "@/components/shared/page-article";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PagePdf } from "@/components/shared/page-pdf";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

import { routes } from "@/config/routes";
import { projectImplementationArticles as articles } from "@/app/(site)/science/project-implementation/_data/data";

export default function ProjectImplementationPage() {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: "Наука", href: routes.science.index }]} />

      <PageHeading title="Міжнародна та проєктно-грантова діяльність кафедр факультету" />

      <PagePdf url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/science%2Fproject-implementation%2Finternational-report-2026H1.pdf?alt=media" />
      <PagePdf url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/science%2Fproject-implementation%2Finternational-report-2026H2.pdf?alt=media" />

      {articles.length > 0
        ? articles.map((article) => (
            <SuspenseRectangle key={article.title}>
              <hr />
              <PageArticle article={article} />
            </SuspenseRectangle>
          ))
        : null}
    </PageContainer>
  );
}
