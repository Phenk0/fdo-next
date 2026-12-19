import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { BranchLinks } from "@/components/shared/branch-links";
import { PageHeading3 } from "@/components/shared/page-heading-3";
import { routes } from "@/config/routes";

const programGroups = {
  preschool: {
    bachelor: {
      title: "ОС Бакалавр",
      programs: [
        {
          title: "Дошкільна освіта та мова і література (англійська)",
          href: routes.discipline.programs.preschool.english,
        },
        {
          title: "Дошкільна освіта та психолого-педагогічний супровід",
          href: routes.discipline.programs.preschool.psychology,
        },
        {
          title: "Дошкільна освіта та фізична культура",
          href: routes.discipline.programs.preschool.physical,
        },
        {
          title: "Дошкільна освіта",
          href: routes.discipline.programs.preschool.bachelor,
        },
        {
          title: "Дошкільна освіта та початкова освіта",
          href: routes.discipline.programs.preschool.primary,
        },
      ],
    },
    master: {
      title: "ОС Магістр",
      programs: [
        {
          title: "Дошкільна освіта",
          href: routes.discipline.programs.preschool.master,
        },
      ],
    },
    phd: {
      title: "ОС Доктор філософії",
      programs: [
        {
          title: "Дошкільна освіта",
          href: routes.discipline.programs.preschool.phd,
        },
      ],
    },
  },
  physical: {
    bachelor: {
      title: "ОС Бакалавр",
      programs: [
        {
          title:
            "Середня освіта (Фізична культура та організація спортивно масової і туристичної роботи)",
          href: routes.discipline.programs.physical.bachelor,
        },
      ],
    },
    master: {
      title: "ОС Магістр",
      programs: [
        {
          title: "Фізична культура",
          href: routes.discipline.programs.physical.master,
        },
      ],
    },
  },
};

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
