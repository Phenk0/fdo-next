import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";

import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";
import { ExternalLink } from "@/components/shared/external-link";
import { PageParagraph } from "@/components/shared/page-paragraph";
import Image from "next/image";
import Link from "next/link";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { LucideArrowUpRight } from "lucide-react";
import { getNewsBySlug } from "@/features/news/queries/get-news-by-slug";
import { NewsDate } from "@/features/news/components/news-date";
import { NewsTags } from "@/features/news/components/news-tags";
import { NewsContent } from "@/features/news/components/news-content";
import type { NewsContent as NewsContentType } from "@/features/news/schemas/news-content.schema";

const qualifiedList = [
  { name: "Куліш І.Д.", departmentLink: "ktmdo/kylish-inna" },
  { name: "Хлус Н.О", departmentLink: "ktmfv/khlus-natalia" },
  { name: "Дмитренко А.П.", departmentLink: "ktmdo/dmitrenko-alina" },
  { name: "Цись Н.О." },
  { name: "Цись Д.І.", departmentLink: "ktmfv/tsis-dmitro" },
  { name: "Любива В.В.", departmentLink: "ktmdo/liubyva-vitalina" },
  { name: "Тітаренко С.А.", departmentLink: "kdpp/titarenko-svitlana" },
];

export default async function JeanMonnetPage() {
  const news = await getNewsBySlug("anno-20240229-64-1");

  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Наука", href: routes.science.index },
          {
            label: "Міжнародна діяльність",
            href: routes.science.international.index,
          },
        ]}
      />
      <PageHeading title="Еразмус+, модуль Жан Моне" />
      <div className="relative aspect-11/4 overflow-hidden rounded-lg border">
        <Image
          src="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/science%2Finternational%2FErazmus.-ZHan-Mone..webp?alt=media"
          alt="модуль Жан Моне"
          loading="eager"
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <PageParagraph>
        «Реалізація стратегії екологічної безпеки: інтеграція європейського
        досвіду» 562284-EPP-1-2015-1-UA-EPPJMO-MODULE програми Європейського
        Союзу Еразмус+, напрямок «Жан Моне», має окремий{" "}
        <ExternalLink href="http://mone.gnpu.edu.ua">веб-сайт</ExternalLink>
      </PageParagraph>
      <hr />
      {news && (
        <section className="space-y-3">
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

          <NewsContent content={news.content as NewsContentType} />
        </section>
      )}

      <hr />
      <section className="space-y-3 text-justify">
        <PageHeading3
          title="Підвищення кваліфікації за програмою Jean Monnet
        Міжнародна Зимова школа «Соціальні виміри європейських студій»
        Загальна кількість – 180 годин, 6 кредитів ECTS"
        />

        <ol>
          {qualifiedList.map(({ name, departmentLink }) => (
            <li key={name} style={{ fontSize: "1.3em", textAlign: "start" }}>
              {departmentLink ? (
                <Link
                  href={`/about/departments/${departmentLink}`}
                  className="group flex gap-2 transition-colors hover:bg-muted/50"
                >
                  {name}
                  <LucideArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              ) : (
                <span>{name}</span>
              )}
            </li>
          ))}
        </ol>
      </section>
    </PageContainer>
  );
}
