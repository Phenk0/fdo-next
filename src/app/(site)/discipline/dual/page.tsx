import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageExternalLink } from "@/components/shared/page-external-link";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { getNewsList } from "@/features/news/queries/get-news-list";
import { NewsCard } from "@/features/news/components/news-card";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageParagraph } from "@/components/shared/page-paragraph";
import { NewsTag } from "@/generated/prisma/enums";

export default async function DualPage() {
  const { items } = await getNewsList({ tags: [NewsTag.dual] });

  return (
    <PageContainer>
      <PageHeading title="ДУАЛЬНА ОСВІТА" />
      {items.length > 0 ? (
        <>
          <div
            className={`grid grid-cols-1 gap-5 ${items.length < 1 && "lg:grid-cols-2"} space-y-4`}
          >
            <PageHeading3 title="Публікації" className="text-foreground/70" />
            {items.map((item) => (
              <SuspenseRectangle key={item.id}>
                <NewsCard news={item} featured />
              </SuspenseRectangle>
            ))}
          </div>
          <hr />
        </>
      ) : null}
      <section className="space-y-6">
        <PageParagraph>
          Перелік закладів освіти для впровадження упродовж 2019-2023 рр.
          пілотного проєкту з підготовки фахівців за дуальною формою здобуття
          освіти за обраними спеціальностями (Наказ МОН України №991 від
          15.09.2021 «Про внесення змін до наказу Міністерства освіти і науки
          України від 15 жовтня 2019 1296»{" "}
          <PageExternalLink href="https://nmc-vfpo.com/wp-content/uploads/2019/09/nakaz-mon-991-15.09.2021-zminy-do-1296-1_compressed.pdf">
            ознайомитися
          </PageExternalLink>
        </PageParagraph>
        <PageParagraph>
          Положення про дуальну форму здобуття освіти в Глухівському
          національному педагогічному університеті імені Олександра Довженка{" "}
          <PageExternalLink href="https://docs.google.com/document/d/1DuCSj5E1AY4NbDMhJa6b0kFQymq3sEbe/view">
            ознайомитися
          </PageExternalLink>
        </PageParagraph>
      </section>
      <section>
        <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/discipline%2Fdual%2Fdual-students-list.pdf?alt=media" />
      </section>
    </PageContainer>
  );
}
