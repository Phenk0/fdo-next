import { cn } from "@/lib/utils";

import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { NewsCard } from "@/features/news/components/news-card";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { getNewsList } from "@/features/news/queries/get-news-list";

import { routes } from "@/config/routes";
import { NewsTag } from "@/generated/prisma/enums";

export default function InternshipPage() {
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

      <SuspenseRectangle>
        <InternshipContent />
      </SuspenseRectangle>
    </PageContainer>
  );
}

async function InternshipContent() {
  const { items } = await getNewsList({ tags: [NewsTag.science_internship] });

  return (
    <section className="space-y-4">
      <PageHeading3 title="Публікації" />

      <div
        className={cn(
          "grid grid-cols-1 gap-5",
          items.length > 1 && "lg:grid-cols-2",
        )}
      >
        {items.map((item) => (
          <NewsCard key={item.id} news={item} featured />
        ))}
      </div>
    </section>
  );
}
