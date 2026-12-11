import { Suspense } from "react";

import { NewsArchive } from "@/features/news/components/news-archive";

type Props = {
  searchParams: Promise<{
    tags?: string | string[];
    page?: string | string[];
  }>;
};

export default function NewsPage({ searchParams }: Props) {
  return (
    <Suspense
      fallback={<div className="min-h-96 animate-pulse rounded-xl bg-muted" />}
    >
      <NewsArchive searchParams={searchParams} />
    </Suspense>
  );
}
