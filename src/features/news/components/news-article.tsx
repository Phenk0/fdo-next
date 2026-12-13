import { notFound } from "next/navigation";

import { routes } from "@/config/routes";
import { getDate } from "@/lib/get-date";
import { getNewsBySlug } from "@/features/news/queries/get-news-by-slug";
import { NewsContent } from "./news-content";
import type { NewsContent as NewsContentType } from "@/features/news/schemas/news-content.schema";
import { NewsTags } from "@/features/news/components/news-tags";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function NewsArticle({ params }: Props) {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) notFound();

  return (
    <article className="mx-auto w-full max-w-4xl space-y-4 lg:space-y-8">
      <Breadcrumbs
        items={[
          { label: "Головна", href: routes.home },
          { label: "Новини факультету", href: routes.news.index },
        ]}
      />

      <header className="space-y-4">
        {news.title && (
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {news.title}
          </h1>
        )}
        <time
          dateTime={news.createdAt.toISOString()}
          className="text-sm text-muted-foreground"
        >
          Опубліковано: {getDate(news.createdAt)}
        </time>
      </header>

      <NewsTags tags={news.tags} />

      <NewsContent content={news.content as NewsContentType} />

      {news.sourceUrl && (
        <footer className="border-t pt-5">
          <a
            href={news.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline"
          >
            Джерело публікації
          </a>
        </footer>
      )}
    </article>
  );
}
