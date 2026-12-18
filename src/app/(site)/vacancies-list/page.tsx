import { NewsCard } from "@/features/news/components/news-card";
import { NewsTag } from "@/generated/prisma/enums";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { cn } from "@/lib/utils";
import { getNewsList } from "@/features/news/queries/get-news-list";

export default async function VacanciesPage() {
  const { items } = await getNewsList({
    tags: [NewsTag.vacancies],
  });
  return (
    <PageContainer>
      <PageHeading title="Запити роботодавців" />

      {items.length > 0 ? (
        <SuspenseRectangle>
          <PageHeading3 title="Публікації" className="text-foreground/70" />
          <div
            className={cn(
              "grid grid-cols-1 gap-5",
              items.length > 1 && "lg:grid-cols-2",
            )}
          >
            {items.map((item) => (
              <NewsCard news={item} featured key={item.id} />
            ))}
          </div>
        </SuspenseRectangle>
      ) : null}

      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/aside%2Fvacancies-list-2024-03.pdf?alt=media" />

      <PageHeading3 title="Запити роботодавців" />
      <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/aside%2Fvacancies-list.pdf?alt=media" />
    </PageContainer>
  );
}
