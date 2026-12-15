import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { getNewsList } from "@/features/news/queries/get-news-list";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { NewsCard } from "@/features/news/components/news-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";

export default async function InternshipPage() {
  const { items } = await getNewsList({ tags: ["science_internship"] });

  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Наука", href: routes.science.index },
          {
            label: "Міжнародна діяльність",
            href: routes.science.international.index,
          },
        ]}
      />
      <PageHeading title="Стажування" />

      <div
        className={`grid grid-cols-1 gap-5 ${items.length < 1 && "lg:grid-cols-2"} space-y-4 text-foreground/70`}
      >
        <PageHeading3 title="Публікації" />
        {items.map((item) => (
          <SuspenseRectangle key={item.id}>
            <NewsCard news={item} featured />
          </SuspenseRectangle>
        ))}
      </div>
    </PageContainer>
  );
}
