import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PagePdf } from "@/components/shared/page-pdf";
import { getNewsList } from "@/features/news/queries/get-news-list";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { NewsCard } from "@/features/news/components/news-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";

export default async function ProjectImplementationPage() {
  const { items } = await getNewsList({ tags: ["lego"] });
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: "Наука", href: routes.science.index }]} />

      <PageHeading title="Міжнародна та проєктно-грантова діяльність кафедр факультету" />

      <PagePdf url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/science%2Fproject-implementation%2Finternational-report-2026H1.pdf?alt=media" />
      <PagePdf url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/science%2Fproject-implementation%2Finternational-report-2026H2.pdf?alt=media" />

      {items.length > 0 ? (
        <>
          <div
            className={`grid grid-cols-1 gap-5 ${items.length < 1 && "lg:grid-cols-2"} space-y-4 `}
          >
            <PageHeading3 title="Публікації" className="text-foreground/70" />
            {items.map((item) => (
              <SuspenseRectangle key={item.id}>
                <NewsCard news={item} featured />
              </SuspenseRectangle>
            ))}
          </div>
          <hr />
        </>
      ) : null}
    </PageContainer>
  );
}
