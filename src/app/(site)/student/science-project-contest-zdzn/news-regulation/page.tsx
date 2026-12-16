import Image from "next/image";

import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { PagePdf } from "@/components/shared/page-pdf";

import { routes } from "@/config/routes";

export default function NewsRegulationPage() {
  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Здобувачам освіти", href: routes.student.index },
          {
            label: "Конкурс наукових робіт «Здорова дитина – здорова нація»",
            href: routes.student.scienceProjectContestZdzn.index,
          },
        ]}
      />
      <PageHeading title="Положення про конкурс, оголошення" />
      <section className="relative aspect-4/3 overflow-hidden rounded-lg border">
        <Image
          src="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/student%2Fscience%2FProjectContestZdzn-2026%2Fphoto_2026-01-14_06-48-30.jpg?alt=media"
          alt="Оголошення конкурс"
          fill
          loading="eager"
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover"
        />
      </section>
      <hr />
      <section className="space-y-3">
        <PageHeading2 title="Інформаційне повідомлення" />
        <PagePdf url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/student%2Fscience%2FProjectContestZdzn-2026%2Finfomessage-19-01-2026.pdf?alt=media" />
      </section>
      <hr />
      <section className="space-y-3">
        <PageHeading2 title="Положення про конкурс" />
        <PagePdf url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/student%2Fscience%2FProjectContestZdzn-2026%2Fregulation-2026.pdf?alt=media" />
      </section>
    </PageContainer>
  );
}
