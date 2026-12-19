import { PageHeading2 } from "@/components/shared/page-heading-2";
import { SelectiveOkTable } from "@/app/(site)/discipline/selective-ok/_components/selective-ok-table";
import {
  physical,
  physicalMaster,
} from "@/app/(site)/discipline/selective-ok/_components/selective-ok-syllabus";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { PageExternalLink } from "@/components/shared/page-external-link";

export function Physical() {
  return (
    <>
      <PageHeading2 title="Вибіркові ОК спеціальності А4.11 Середня освіта (Фізична культура)" />

      <section className="w-fit mx-auto p-4 space-y-2 bg-muted/50 text-center border rounded">
        <PageHeading3 title="Шановні студенти!" />
        <p className="text-foreground/80">
          Оголошується вибір навчальних дисциплін на 2026-2027 навчальний рік!
        </p>
        <p className="text-muted-foreground">
          Зробіть свій вибір до 1 квітня 2026 року.
        </p>
      </section>
      <hr />

      <section className="space-y-2">
        <PageHeading2 title="Каталог загальноуніверситетських дисциплін" />
        <PageExternalLink href="https://gnpu.edu.ua/osvitnij-proczes/katalog-zagalnouniversytetskyh-dysczyplin/">
          покликання на сайт університету
        </PageExternalLink>
        <p className="text-muted-foreground">
          Студенти в 7 семестрі обирають 1 дисципліну (3 кредити).
        </p>
      </section>
      <hr />

      <section className="space-y-3">
        <PageHeading2 title="Каталог вибіркових ОК професійної підготовки здобувачів ОС «Бакалавр»" />

        <div className="space-y-3 rounded-lg border p-4">
          <h3 className="text-lg font-semibold">
            Студенти обирають дисципліни за семестрами
          </h3>

          <p className="text-sm text-muted-foreground">
            Кількість дисциплін для вибору:
          </p>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {[
              { semester: "III", count: 2 },
              { semester: "IV", count: 3 },
              { semester: "V", count: 2 },
              { semester: "VI", count: 2 },
              { semester: "VII", count: 4 },
              { semester: "VIII", count: 3 },
            ].map(({ semester, count }) => (
              <div
                key={semester}
                className="flex flex-col items-center gap-1 rounded-md bg-muted/50 p-3 text-center"
              >
                <span className="text-sm font-medium">{semester} семестр</span>
                <span className="text-2xl font-bold tabular-nums">{count}</span>
                <span className="text-xs text-muted-foreground">
                  {count === 1
                    ? "дисципліна"
                    : count < 5
                      ? "дисципліни"
                      : "дисциплін"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <SelectiveOkTable syllabusList={physical} />
      </section>

      <hr />

      <section className="space-y-3">
        <PageHeading2 title="Каталог вибіркових ОК професійної підготовки здобувачів ОС «Магістр»" />

        <div className="space-y-3 rounded-lg border p-4">
          <h3 className="text-lg font-semibold">
            Магістранти обирають дисципліни за семестрами
          </h3>

          <p className="text-sm text-muted-foreground">
            Кількість дисциплін для вибору:
          </p>

          <div className="grid grid-cols-2 gap-2">
            {[
              { semester: "II", count: 2 },
              { semester: "III", count: 3 },
            ].map(({ semester, count }) => (
              <div
                key={semester}
                className="flex flex-col items-center gap-1 rounded-md bg-muted/50 p-3 text-center"
              >
                <span className="text-sm font-medium">{semester} семестр</span>
                <span className="text-2xl font-bold tabular-nums">{count}</span>
                <span className="text-xs text-muted-foreground">
                  {count === 1
                    ? "дисципліна"
                    : count < 5
                      ? "дисципліни"
                      : "дисциплін"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <SelectiveOkTable syllabusList={physicalMaster} />
      </section>
    </>
  );
}
