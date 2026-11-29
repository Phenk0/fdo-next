import { Suspense } from "react";

import { NewsFeedSection } from "@/components/home/news-feed-section";
import { AboutShortSection } from "@/components/home/about-short-section";
import { ExploreSection } from "@/components/home/explore-section";

export default function SitePage() {
  return (
    <main className="flex flex-1 flex-col space-y-12">
      <Suspense
        fallback={<div className="h-64 animate-pulse rounded-lg bg-muted" />}
      >
        <NewsFeedSection />
      </Suspense>

      <AboutShortSection />

      <ExploreSection />
    </main>
  );
}
