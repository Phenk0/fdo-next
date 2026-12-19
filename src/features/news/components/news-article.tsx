import { notFound } from "next/navigation";

import type { NewsContent as NewsContentType } from "../schemas/news-content.schema";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { NewsContent } from "./news-content";
import { NewsDate } from "./news-date";
import { NewsTags } from "./news-tags";
import { getNewsBySlug } from "../queries/get-news-by-slug";
import { routes } from "@/config/routes";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function NewsArticle({ params }: Props) {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) notFound();

  return (
    <article className="mx-auto w-full max-w-4xl space-y-4 py-4 md:py-6 3xl:py-8">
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

        <NewsDate
          date={news.createdAt}
          className="text-sm text-muted-foreground"
        />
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
