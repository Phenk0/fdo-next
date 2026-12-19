import { PageContainer } from "@/components/shared/page-container";
import { programInfo, academicYears } from "./data";
import { ProgramMainInfo } from "@/features/programs/components/program-main-info";
import { ProgramYearSection } from "@/features/programs/components/program-year-section";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { routes } from "@/config/routes";

export default function ProgramPreschoolBachelorPage() {
  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Навчання", href: routes.discipline.index },
          { label: "Освітні програми", href: routes.discipline.programs.index },
        ]}
      />

      <ProgramMainInfo programInfo={programInfo} />

      <div className="space-y-8">
        {academicYears.map((academicYear) => (
          <ProgramYearSection
            key={academicYear.year}
            academicYear={academicYear}
          />
        ))}
      </div>
    </PageContainer>
  );
}
