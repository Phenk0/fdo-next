import { PageHeading2 } from "@/components/shared/page-heading-2";
import { RegulatoryOkTable } from "./regulatory-ok-table";
import {
  ROKPhysical2026Bachelor,
  ROKPhysical2026Master,
  ROKPhysical2025Bachelor,
  ROKPhysical2025Master,
} from "./regulatory-ok-syllabus";
import { PageHeading3 } from "@/components/shared/page-heading-3";

export function Physical() {
  return (
    <>
      <section className="space-y-3">
        <PageHeading2 title="Вступ 2026" />
        <section className="space-y-3">
          <PageHeading3 title="Перший (бакалаврський) рівень вищої освіти." />
          <RegulatoryOkTable syllabusList={ROKPhysical2026Bachelor} />
        </section>
        <section className="space-y-3">
          <PageHeading3 title="Другий (магістерський) рівень вищої освіти" />
          <RegulatoryOkTable syllabusList={ROKPhysical2026Master} />
        </section>
      </section>
      <hr />
      <section className="space-y-3">
        <PageHeading2 title="Вступ 2025" />
        <section className="space-y-3">
          <PageHeading3 title="Перший (бакалаврський) рівень вищої освіти." />
          <RegulatoryOkTable syllabusList={ROKPhysical2025Bachelor} />
        </section>
        <section className="space-y-3">
          <PageHeading3 title="Другий (магістерський) рівень вищої освіти" />
          <RegulatoryOkTable syllabusList={ROKPhysical2025Master} />
        </section>
      </section>
    </>
  );
}
