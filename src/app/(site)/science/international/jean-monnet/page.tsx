import Link from "next/link";
import Image from "next/image";
import { LucideArrowUpRight } from "lucide-react";

import { getNewsBySlug } from "@/features/news/queries/get-news-by-slug";

import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageExternalLink } from "@/components/shared/page-external-link";
import { PageArticle } from "@/components/shared/page-article";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

import { routes } from "@/config/routes";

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
        <PageExternalLink href="http://mone.gnpu.edu.ua">
          веб-сайт
        </PageExternalLink>
      </PageParagraph>
      <hr />
      {news && (
        <SuspenseRectangle>
          <PageArticle article={news} />
        </SuspenseRectangle>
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
