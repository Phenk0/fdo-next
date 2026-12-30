"use server";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { LucideArrowRight } from "lucide-react";
import { NewsCard } from "@/features/news/components/news-card";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { cn } from "@/lib/utils";
import { getHomeNews } from "@/features/news/queries/get-home-news";
import { routes } from "@/config/routes";
import { scrollbarStyles } from "@/lib/styles/scrollbar";

export async function NewsFeedSection() {
  const news = await getHomeNews();

  if (news.length === 0) return null;

  return (
    <section aria-labelledby="home-news-title" className="space-y-5">
      <header
        className="flex items-center justify-between gap-3"
        id="home-news-title"
      >
        <PageHeading2 title="Новини факультету" />

        <Button
          variant="secondary"
          nativeButton={false}
          render={
            <Link href={routes.news.index}>
              Усі новини <LucideArrowRight className="size-4" />
            </Link>
          }
        />
      </header>

      {/* Large articles: one normally, two from xl */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {news.slice(0, 2).map((item, index) => (
          <NewsCard
            key={item.id}
            news={item}
            featured
            className={cn(
              news.length === 1 && "xl:col-span-2",
              index === 1 && "hidden xl:block",
            )}
          />
        ))}
      </div>

      {/* Horizontal row below xl: starts with article 2 */}
      {news.length > 1 && (
        <div
          className={cn(
            "flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 xl:hidden",
            scrollbarStyles,
          )}
        >
          {news.slice(1).map((item) => (
            <NewsCard
              key={item.id}
              news={item}
              className="w-[40%] shrink-0 snap-start sm:w-[40%] lg:w-[28.5%]"
            />
          ))}
        </div>
      )}

      {/* Horizontal row at xl: starts with article 3 */}
      {news.length > 2 && (
        <div
          className={cn(
            "hidden snap-x snap-mandatory gap-3 overflow-x-auto pb-3 xl:flex",
            scrollbarStyles,
          )}
        >
          {news.slice(2).map((item) => (
            <NewsCard
              key={item.id}
              news={item}
              className="w-[22.25%] shrink-0 snap-start"
            />
          ))}
        </div>
      )}
    </section>
  );
}
