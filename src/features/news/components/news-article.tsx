import Link from "next/link";
import { notFound } from "next/navigation";

import { routes } from "@/config/routes";
import { getDate } from "@/lib/get-date";
import { getNewsBySlug } from "@/features/news/queries/get-news-by-slug";
import { NewsContent } from "./news-content";
import type { NewsContent as NewsContentType } from "@/features/news/schemas/news-content.schema";
import { NewsTags } from "@/features/news/components/news-tags";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function NewsArticle({ params }: Props) {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) notFound();

  return (
    <article className="mx-auto w-full max-w-4xl space-y-8">
      <nav aria-label="Хлібні крихти" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={routes.home} className="hover:text-primary">
              Головна
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={routes.news.index} className="hover:text-primary">
              Новини факультету
            </Link>
          </li>
        </ol>
      </nav>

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
          {getDate(news.createdAt)}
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
