import { NewsCard } from "@/features/news/components/news-card";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PageHeading3 } from "@/components/shared/page-heading-3";

import type { News } from "@/generated/prisma/client";
import { cn } from "@/lib/utils";

type Props = {
  news: News[];
};

export function Physical({ news }: Props) {
  return (
    <section className="space-y-3">
      <PageHeading2 title="Студентська наука здобувачів спеціальності 014.11/А 4.11 Середня освіта (Фізична культура)" />
      {news.length > 0 ? (
        <>
          <PageHeading3 title="Публікації" className="text-foreground/70" />
          <div
            className={cn(
              "grid grid-cols-1 gap-5",
              news.length > 1 && "lg:grid-cols-2",
            )}
          >
            {news.map((item) => (
              <NewsCard news={item} featured key={item.id} />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
