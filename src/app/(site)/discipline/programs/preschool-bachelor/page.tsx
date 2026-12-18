import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { programInfo, academicYears } from "./data";
import { ProgramMainInfo } from "@/features/programs/componetns/program-main-info";
import { ProgramYearSection } from "@/features/programs/componetns/program-year-section";

export default function ProgramPreschoolBachelorPage() {
  return (
    <PageContainer>
      <PageHeading title="Освітня програма «Дошкільна освіта»" />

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
