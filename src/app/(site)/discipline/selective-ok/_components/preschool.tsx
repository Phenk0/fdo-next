import { PageHeading2 } from "@/components/shared/page-heading-2";
import { SelectiveOkTable } from "@/app/(site)/discipline/selective-ok/_components/selective-ok-table";
import {
  preschool,
  preschoolMaster,
} from "@/app/(site)/discipline/selective-ok/_components/selective-ok-syllabus";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageExternalLink } from "@/components/shared/page-external-link";

export function Preschool() {
  return (
    <>
      <PageHeading2 title="Вибіркові ОК спеціальності A2 Дошкільна освіта" />

      <section className="w-fit mx-auto p-4 space-y-2 bg-muted-foreground/10 text-center border rounded border-border">
        <PageHeading3 title="Шановні студенти!" />
        <p className="text-foreground/80">
          Оголошується вибір навчальних дисциплін на 2025-2026 навчальний рік!
        </p>
        <p className="text-muted-foreground">
          Зробіть свій вибір до 20 квітня 2025 року.
        </p>
      </section>
      <hr />

      <section className="space-y-2">
        <PageHeading2 title="Каталог загальноуніверситетських дисциплін" />
        <PageExternalLink href="https://gnpu.edu.ua/osvitnij-proczes/katalog-zagalnouniversytetskyh-dysczyplin/">
          Перейти за посиланням на сайт університету
        </PageExternalLink>
        <p className="text-muted-foreground">
          Студенти у 5 семестрі обирають 1 дисципліну (3 кредити).
        </p>
      </section>
      <hr />

      <section className="space-y-3">
        <PageHeading2 title="Каталог вибіркових ОК фахової підготовки" />
        <PageHeading3 title="Для здобувачів ОС Бакалавр" />
        <SelectiveOkTable syllabusList={preschool} />
      </section>

      <hr />

      <section className="space-y-3">
        <PageHeading3 title="Для здобувачів ОС Магістр" />
        <SelectiveOkTable syllabusList={preschoolMaster} />
      </section>
    </>
  );
}
