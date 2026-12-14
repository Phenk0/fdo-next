import { NewsFilters } from "@/features/news/components/news-filters";
import { NewsPagination } from "@/features/news/components/news-pagination";
import { NewsCard } from "@/features/news/components/news-card";
import { getNewsList } from "@/features/news/queries/get-news-list";
import {
  getNewsUrl,
  parseNewsPage,
  parseNewsTags,
} from "@/features/news/lib/news-url";
import { redirect } from "next/navigation";
import { PageHeading } from "@/components/shared/page-heading";
import { PageContainer } from "@/components/shared/page-container";

type Props = {
  searchParams: Promise<{
    tags?: string | string[];
    page?: string | string[];
  }>;
};

export async function NewsArchive({ searchParams }: Props) {
  const params = await searchParams;
  const tags = parseNewsTags(params.tags);
  const page = parseNewsPage(params.page);

  const { items, total, totalPages } = await getNewsList({
    tags: tags.length ? tags : undefined,
    page,
  });

  if (page > Math.max(totalPages, 1)) {
    redirect(getNewsUrl({ tags, page: Math.max(totalPages, 1) }));
  }

  return (
    <PageContainer>
      <header className="space-y-3">
        <PageHeading title="Новини факультету" />
        <p className="text-muted-foreground">
          Публікації, події та оголошення факультету.
        </p>
      </header>

      <NewsFilters selectedTags={tags} />

      {items.length > 0 ? (
        <>
          <p className="text-sm text-muted-foreground">
            Знайдено публікацій: {total}
          </p>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 space-y-4">
            {items.map((item) => (
              <NewsCard key={item.id} news={item} featured />
            ))}
          </div>

          <NewsPagination
            currentPage={page}
            totalPages={totalPages}
            tags={tags}
          />
        </>
      ) : (
        <p className="rounded-xl border p-8 text-center text-muted-foreground">
          За вибраними категоріями публікацій не знайдено.
        </p>
      )}
    </PageContainer>
  );
}
