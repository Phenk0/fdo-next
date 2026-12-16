import type { NewsContent as NewsContentType } from "@/features/news/schemas/news-content.schema";
import { NewsDate } from "@/features/news/components/news-date";
import { NewsContent } from "@/features/news/components/news-content";
import { JsonValue } from "@/generated/prisma/internal/prismaNamespace";

export type NewsArticle = {
  title: string | null;
  content: NewsContentType | JsonValue;
  createdAt?: string | Date;
};

type PageArticlesProps = {
  article: NewsArticle;
};

export async function PageArticle({ article }: PageArticlesProps) {
  return (
    <section className="space-y-3">
      <header className="space-y-4">
        {article.title && (
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {article.title}
          </h1>
        )}

        {article.createdAt && (
          <NewsDate
            date={article.createdAt}
            className="text-sm text-muted-foreground"
          />
        )}
      </header>

      <NewsContent content={article.content as NewsContentType} />
    </section>
  );
}
