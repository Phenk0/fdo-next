import { Suspense } from "react";
// import Link from "next/link";

// import { Button } from "@/components/ui/button";
import { NewsFeedSection } from "@/components/home/news-feed-section";
import { AboutShortSection } from "@/components/home/about-short-section";
import { ExploreSection } from "@/components/home/explore-section";

export default function SitePage() {
  return (
    <main className="flex flex-1 flex-col space-y-12">
      {/*<section className="flex flex-col items-center justify-center gap-6 py-24 px-6 text-center bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-black">*/}
      {/*  <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">*/}
      {/*    Глухівський національний педагогічний університет*/}
      {/*    <br />*/}
      {/*    імені Олександра Довженка*/}
      {/*  </h1>*/}
      {/*  <p className="max-w-2xl text-lg text-muted-foreground ">*/}
      {/*    Освіта, наука та інновації для майбутнього. Ласкаво просимо на*/}
      {/*    офіційний сайт університету.*/}
      {/*  </p>*/}
      {/*  <div className="flex gap-4">*/}
      {/*    <Button*/}
      {/*      nativeButton={false}*/}
      {/*      render={<Link href="/entrants">Вступникам</Link>}*/}
      {/*    />*/}
      {/*    <Button*/}
      {/*      variant="outline"*/}
      {/*      nativeButton={false}*/}
      {/*      render={<Link href="/student">Студентам</Link>}*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*</section>*/}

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
