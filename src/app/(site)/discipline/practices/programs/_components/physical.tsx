import { PageHeading2 } from "@/components/shared/page-heading-2";

import { physicalPractices } from "../_data/data";
import { PhysicalPracticesTable } from "@/app/(site)/discipline/practices/programs/_components/physical-practices-table";

export function Physical() {
  return (
    <section className="space-y-6">
      <PageHeading2 title="Програми педагогічних практик спеціальності 014 / А4 Середня освіта (Фізична культура) та А4.11 Середня освіта (Фізична культура)" />

      <PhysicalPracticesTable
        title="ВСТУП 2026. ОПП Середня освіта
(фізична культура та організація спортивно-масової та туристичної роботи)
першого (бакалаврського) рівня вищої освіти"
        programsList={physicalPractices.practicesBachelor2026}
      />

      <PhysicalPracticesTable
        title="ВСТУП 2025. ОПП Середня освіта (фізична культура та організація спортивно-масової та туристичної роботи)
першого (бакалаврського) рівня вищої освіти"
        programsList={physicalPractices.practicesBachelor2025}
      />

      <PhysicalPracticesTable
        title="ВСТУП 2026 ОПП Середня освіта (фізична культура) другого (магістерського) рівня вищої освіти"
        programsList={physicalPractices.practicesMaster2026}
      />

      <PhysicalPracticesTable
        title="ВСТУП 2025 ОПП Середня освіта (фізична культура) другого (магістерського) рівня вищої освіти"
        programsList={physicalPractices.practicesMaster2025}
      />
    </section>
  );
}
