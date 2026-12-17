import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { BranchLinks } from "@/components/shared/branch-links";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { programGroups } from "../../../../features/programs/data/data";

export default function ProgramsPage() {
  return (
    <PageContainer>
      <PageHeading title="Освітні програми" />

      <section className="space-y-5">
        <PageHeading2 title="Спеціальність А2 Дошкільна освіта" />

        {Object.values(programGroups.preschool).map(({ title, programs }) => (
          <div key={title} className="space-y-3">
            <PageHeading3 title={title} />
            <BranchLinks items={programs} />
          </div>
        ))}
      </section>

      <hr />

      <section className="space-y-5">
        <PageHeading2 title="Предметна спеціальність А4.11 Середня освіта (Фізична культура)" />

        {Object.values(programGroups.physical).map(({ title, programs }) => (
          <div key={title} className="space-y-3">
            <PageHeading3 title={title} />
            <BranchLinks items={programs} />
          </div>
        ))}
      </section>
    </PageContainer>
  );
}
