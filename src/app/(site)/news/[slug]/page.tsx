import { Suspense } from "react";

import { NewsArticle } from "@/features/news/components/news-article";

type Props = {
  params: Promise<{ slug: string }>;
};

export default function NewsArticlePage({ params }: Props) {
  return (
    <Suspense
      fallback={<div className="min-h-96 animate-pulse rounded-xl bg-muted" />}
    >
      <NewsArticle params={params} />
    </Suspense>
  );
}
