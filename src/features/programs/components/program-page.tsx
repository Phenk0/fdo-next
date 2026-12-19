import type { AcademicYear, ProgramInfo } from "../types/types";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageContainer } from "@/components/shared/page-container";
import { ProgramMainInfo } from "./program-main-info";
import { ProgramYearSection } from "./program-year-section";
import { routes } from "@/config/routes";

type Props = {
  programInfo: ProgramInfo;
  academicYears: AcademicYear[];
};

export function ProgramPage({ programInfo, academicYears }: Props) {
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
