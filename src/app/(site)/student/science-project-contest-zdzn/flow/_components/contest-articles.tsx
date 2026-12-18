import { PageArticle } from "@/components/shared/page-article";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { getNewsList } from "@/features/news/queries/get-news-list";
import { NewsTag } from "@/generated/prisma/enums";

export async function ContestArticles() {
  const { items } = await getNewsList({ tags: [NewsTag.zdzn_flow] });
  return (
    <section className="space-y-6">
      <PageHeading2 title="Публікації" className="text-muted-foreground" />
      {items.length > 0
        ? items.map((article) => (
            <SuspenseRectangle key={article.title}>
              <PageArticle article={article} />
              <hr />
            </SuspenseRectangle>
          ))
        : null}
    </section>
  );
}
